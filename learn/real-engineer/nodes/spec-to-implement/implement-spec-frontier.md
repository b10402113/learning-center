# 把 Ticket 當 Task Graph：用 Worktree 與 Merger 平行推進規格實作

拿到包含一堆 ticket 的大規格時，很多人直覺就是叫 AI 照著清單從第一張慢慢做到最後一張。這樣做不只奇慢無比，你還得全程坐在螢幕前盯梢（babysit）。但只要換個角度，不要把 ticket 當成排排站的流水帳，而是看成帶有前後相依關係的「任務圖」（task graph），就能用極高的平行度放手讓系統自己跑。

這正是 `implement-spec` 技能的核心邏輯。在它的規範裡，實作流程被拆成了分工明確的角色與拓撲結構：

<!-- source: sources/real-engineer/20261116/supplement/cohort-005-project/.agents/skills/implement-spec/SKILL.md#L11-L36 -->

```markdown
The goal is the entire spec implemented on a single **integration branch**, with every ticket resolved the way the issue tracker closes work.

The tickets are not a list of steps. They are a **task graph** with blocking relationships between them. This means there is always a **frontier** of tickets which are ready to be grabbed.

Start every subagent with a fresh context window.

Communication to and from subagents should be sparse. Communicate primarily through **context pointers**: to the spec, tickets, research notes, and previous commits. Don't duplicate information already available via pointers.

...

4. Use a fresh **implementer subagent** for each ticket, each in its own worktree on its own branch. Each implementer subagent:
   - confirms its worktree is based on the integration branch before starting, and resets onto it if not;
   - calls the Skill tool with `tdd` to build the ticket;
   - merges the integration branch tip into its own branch before reporting done

5. Once an **implementer subagent** completes, merge its work to the integration branch with a **merger subagent**.

6. If this changes the **frontier** of available tickets, kick off more **implementer subagents** to work on the new tickets. This allows for maximum concurrency.
```

整個運作都圍繞著同一條整合分支（integration branch）。在任務圖裡，凡是相依前置作業已滿足、可以直接動工的 ticket，這幾張票就構成了當下的「前線邊界」（frontier）。協調者（orchestrator）會替 frontier 上的每張票各開一個實作 agent（implementer subagent）；每個 agent 都有自己專屬的 git worktree 與分支，在乾淨的 context 裡工作，只透過規格、筆記和 commit 指標（context pointers）來共享必要資訊。

![第 1 段配圖](./implement-spec-frontier-assets/image-1.webp)

當某個 implementer 完工，系統就會派專職的整併 agent（merger subagent）把成果合回整合分支。一旦合併讓任務圖的相依狀態改變，frontier 就會跟著往外推，解鎖下一批可以同時動工的 ticket。

## 實際執行與事後檢視

這種架構在實戰中有多強？在真實專案裡，開發者把任務交給系統後就可以直接出門喝咖啡，完全不必守著螢幕。幾小時後回來做「事後剖析」（autopsy），系統早就自動把一整座山的工作吃完了。

從執行紀錄從頭往下看，推進的節奏非常清楚：

1. **探索與記錄**：系統先去探索 NOC 原型，摸清所有細節後產出筆記，存進 `cohort 0 of 5 notes`。這是 `implement-spec` 動手敲鍵盤前必經的摸底階段。
2. **初步實作與驗證**：系統開出第一個 implementer 搞定第一塊程式碼並合進去，接著在 `feature notifications` 分支上搞定並整併第二塊實作。
3. **自己抓包與修正**：協調者展現了強大的自我調適能力。它注意到前面的 implementer 出包了：跑測試時不小心撈到 Claude 各個 worktree 裡的文件，造成測試被重複計數。協調者立刻交代後面的 agent 在 Vitest 設定（VTest config）裡把那個目錄排除掉。
4. **貫穿式雛形（Tracer Bullet）**：環境修好後，下一個 implementer agent 順利打出下一顆 tracer bullet，再由 merger agent 整併回 `feature notifications`。

![第 2 段配圖](./implement-spec-frontier-assets/image-2.webp)

## 平行開工與逐一整併

當底層架構跟前置 ticket 都搞定之後，frontier 瞬間大開。系統直接同時抓起五張 ticket 平行開工，一口氣處理摘要完整行為（feed full behavior）、討論問題（discussion questions）、退款通知（refund notifications）以及認領（seek claim）這些功能。

整併這些平行分支的策略非常乾脆，merger 採取了「誰先完成就先併誰」的策略：哪個分支的 implementer 先做完回報，merger 就立刻把它拉進來，接著再依序收拾剩下的分支。

![第 3 段配圖](./implement-spec-frontier-assets/image-3.webp)

整併時，系統會自動跑完程式能驗證的所有邏輯，像是翻頁檢查 `after` cursor，或是確認已讀（seen）狀態不會錯誤地跳成紅色。當然，最後真正的瀏覽器端到端操作，還是得由你親自把關；但從分支平行開發、自動整合到跑完整套 ticket 實作，task graph 配上 worktree 讓整個過程幾乎完全不用人肉干預。
