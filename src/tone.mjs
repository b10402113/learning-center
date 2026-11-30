import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

export const TONE_DIR = "prompts/tones";
export const TONE_SECTIONS = [
  "人稱與距離",
  "句子節奏",
  "轉場與段落開頭",
  "用詞與簽名詞",
  "比喻與具體化",
  "幽默與語氣",
  "禁止模仿",
];

function normalizeName(value) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");
}

export function toneDir(root) {
  return join(root, TONE_DIR);
}

export function tonePath(root, slug) {
  return join(toneDir(root), `${slug}.md`);
}

export function toneSlugs(root) {
  const dir = toneDir(root);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.slice(0, -".md".length))
    .sort();
}

function sectionNames(body) {
  return [...String(body).matchAll(/^##[ \t]+(.+?)[ \t]*$/gm)].map((match) => match[1].trim());
}

export function parseTone(text) {
  const parsed = matter(String(text));
  return {
    data: parsed.data ?? {},
    body: parsed.content,
    sections: sectionNames(parsed.content),
  };
}

/**
 * Validate one tone file's text. Returns structured issues (`{ id, message }`)
 * so the caller (verify) reports each with its own check id from a single
 * validation source. A malformed YAML frontmatter never throws: it becomes a
 * `tone-parse` issue.
 */
export function validateToneText(slug, text) {
  const problems = [];
  let parsed;
  try {
    parsed = parseTone(text);
  } catch (error) {
    return [{ id: "tone-parse", message: `tone frontmatter is not valid YAML: ${error?.message ?? error}` }];
  }
  const { data, sections } = parsed;
  for (const key of ["author", "slug", "aliases", "source", "updated"]) {
    if (data[key] === undefined || data[key] === null || data[key] === "") {
      problems.push({ id: "tone-frontmatter", message: `missing frontmatter key: ${key}` });
    }
  }
  if (typeof data.slug === "string" && data.slug.trim() && data.slug.trim() !== slug) {
    problems.push({
      id: "tone-slug",
      message: `frontmatter slug "${data.slug}" does not match filename "${slug}"`,
    });
  }
  if (data.aliases !== undefined) {
    if (!Array.isArray(data.aliases) || data.aliases.length === 0) {
      problems.push({ id: "tone-aliases", message: "aliases must be a non-empty list" });
    } else if (data.aliases.some((alias) => typeof alias !== "string" || !alias.trim())) {
      problems.push({ id: "tone-aliases", message: "every alias must be a non-empty string" });
    }
  }
  for (const section of TONE_SECTIONS) {
    if (!sections.includes(section)) {
      problems.push({ id: "tone-section", message: `missing ## section: ${section}` });
    }
  }
  return problems;
}

function addUnique(map, key, slug) {
  if (!key) return;
  const normalized = normalizeName(key);
  if (map.has(normalized) && map.get(normalized) !== slug) {
    map.set(normalized, null);
  } else {
    map.set(normalized, slug);
  }
}

/**
 * Read every registry file and return the valid entries plus the aliases that
 * collide. A collision means an alias or slug names two different authors, so
 * the name cannot be resolved unambiguously.
 */
export function readToneRegistry(root) {
  const entries = [];
  const problems = [];
  const names = new Map();
  for (const slug of toneSlugs(root)) {
    const file = tonePath(root, slug);
    const text = readFileSync(file, "utf8");
    const issues = validateToneText(slug, text);
    if (issues.length > 0) {
      problems.push({ file, slug, issues });
      continue;
    }
    const parsed = parseTone(text);
    const entry = {
      slug,
      author: String(parsed.data.author).trim(),
      aliases: parsed.data.aliases.map((alias) => String(alias).trim()),
      source: String(parsed.data.source).trim(),
      updated: String(parsed.data.updated).trim(),
      body: parsed.body,
      file,
    };
    entries.push(entry);
    addUnique(names, slug, slug);
    for (const alias of entry.aliases) addUnique(names, alias, slug);
  }
  const collisions = [...names.entries()].filter(([, slug]) => slug === null).map(([name]) => name);
  return { entries, problems, names, collisions };
}

export function availableToneNames(registry) {
  return registry.entries.flatMap((entry) => [entry.slug, ...entry.aliases]);
}

export function resolveToneName(root, name) {
  const wanted = normalizeName(name);
  if (!wanted) throw new Error("tone name is empty");
  const { entries, problems, names, collisions } = readToneRegistry(root);
  const slug = names.get(wanted);
  if (slug && slug !== null) return slug;
  // Only a collision that involves the requested name makes that name ambiguous.
  // An unrelated colliding pair does not block resolving a different author.
  if (collisions.includes(wanted)) {
    throw new Error(`tone name "${name}" is ambiguous (it names more than one author)`);
  }
  const broken = problems.find((problem) => normalizeName(problem.slug) === wanted);
  if (broken) {
    throw new Error(`tone "${name}" is invalid: ${broken.issues.map((issue) => issue.message).join("; ")}`);
  }
  const known = entries.flatMap((entry) => [entry.slug, ...entry.aliases]).join(", ");
  throw new Error(`unknown tone "${name}"; available names: ${known || "(none)"}`);
}

export function loadTone(root, slug) {
  const registry = readToneRegistry(root);
  const entry = registry.entries.find((item) => item.slug === slug);
  if (!entry) {
    throw new Error(`unknown tone "${slug}"; available names: ${availableToneNames(registry).join(", ") || "(none)"}`);
  }
  return entry;
}

export function loadToneRule(root, slug) {
  if (!slug) return null;
  return loadTone(root, slug).body.trim();
}

/**
 * Decide what prepare should do with a node.
 *
 * `force` alone means "rewrite the selected/compose-able steps again" and is
 * the caller's business (it clears intermediates and re-composes missing
 * originals). This function only decides the setting-driven rebuild: when a node
 * that already carries prose must be emptied wholesale so it never mixes
 * voices. A plain no-setting `--force` keeps the old behaviour (existing article
 * bodies are left for publish), so its action stays `prepare`/`force` and the
 * caller re-composes rather than blanking articles.
 *
 * desiredTone is undefined when the caller passed no --tone, null for
 * `--tone none`, and a slug otherwise. desiredHumanize is undefined when the
 * caller passed neither flag and a boolean otherwise; an absent `humanize:` key
 * means enabled, so `currentHumanize` defaults to true.
 */
export function planNodeApply({
  hasSteps,
  allStepsWritten,
  anyStepsWritten = false,
  currentTone = null,
  desiredTone,
  currentHumanize = true,
  desiredHumanize,
  force = false,
}) {
  const tone = currentTone || null;
  const humanize = currentHumanize !== false;
  const targetTone = desiredTone === undefined ? tone : desiredTone || null;
  const targetHumanize = desiredHumanize === undefined ? humanize : desiredHumanize !== false;
  const toneChanged = desiredTone !== undefined && targetTone !== tone;
  const humanizeChanged = desiredHumanize !== undefined && targetHumanize !== humanize;
  if (allStepsWritten && !force) {
    return { action: "skip", reason: "written", tone, humanize };
  }
  // Changing the voice or the humanize pass of a node that already has prose
  // forces a full rebuild, even under --step: one node must never mix settings.
  if (hasSteps && anyStepsWritten && (toneChanged || humanizeChanged)) {
    const reason = toneChanged && humanizeChanged ? "settings-changed" : toneChanged ? "tone-changed" : "humanize-changed";
    return { action: "regenerate", reason, tone: targetTone, humanize: targetHumanize };
  }
  if (force) return { action: "prepare", reason: "force", tone: targetTone, humanize: targetHumanize };
  return {
    action: "prepare",
    reason: hasSteps ? "missing-steps" : "empty",
    tone: targetTone,
    humanize: targetHumanize,
  };
}

function splitFrontmatter(text) {
  const match = String(text).match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error("node has no YAML frontmatter");
  return { block: match[1], rest: text.slice(match[0].length) };
}

export function setNodeField(root, subject, nodeId, key, value) {
  const file = join(root, "learn", subject, "nodes", `${nodeId}.md`);
  if (!existsSync(file)) throw new Error(`node not found: learn/${subject}/nodes/${nodeId}.md`);
  const before = readFileSync(file, "utf8");
  const { block, rest } = splitFrontmatter(before);
  const lines = block.split("\n").filter((line) => !new RegExp(`^${key}:`).test(line));
  if (value !== null && value !== undefined) {
    const statusIndex = lines.findIndex((line) => /^status:/.test(line));
    const at = statusIndex === -1 ? lines.length : statusIndex + 1;
    lines.splice(at, 0, `${key}: ${value}`);
  }
  const updatedIndex = lines.findIndex((line) => /^updated:/.test(line));
  if (updatedIndex !== -1) lines[updatedIndex] = `updated: ${new Date().toISOString().slice(0, 10)}`;
  const after = `---\n${lines.join("\n")}\n---${rest}`;
  if (after !== before) writeFileSync(file, after);
  return { file, changed: after !== before };
}
