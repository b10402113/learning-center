# 路由工作流：用分類器把請求精準分派到專案路徑

很多人開發 LLM 應用時，第一反應是寫一個包山包海的提示詞，巴不得它什麼都能回。

但這樣做的代價很高：上下文視窗被塞滿、回應變慢，每次呼叫的 token 費用也很驚人。

解決這問題的好方法就是「路由」（routing）：先對使用者的問題分類，再派送到專屬的路徑處理。

## 什麼是路由？分岔而非序列

路由的本質，就是照著規則替輸入分流。

分流之後的去處很有彈性，我們可以把請求丟給：

- 另一個專屬的 LLM
- 針對特定任務寫好的提示詞
- 寫死的確定性程式碼（deterministic code）

負責分類的這一步通常又快又便宜。一旦把路徑拆開，每一條線就能只做自己的事，把成本與延遲壓到最低。

常見的分類維度有這些：

- **主題或意圖**（topic or intent）
- **成本與複雜度**（cost and complexity）
- **信心度**（confidence）：分類器拿不定主意時，直接轉交給真人客服處理。

這裡要記住一個關鍵：**路由是一次「分岔」（fork），不是一條「序列」（sequence）。**

也就是說，系統只會選其中一條路走，不會先跑 A 路徑、再依序跑 B 路徑。

![第 1 段配圖](./routing-assets/image-1.webp)

使用者拿到回覆後可能再問新問題，但在路由決策的當下，它就是在預先排好的多條路裡，挑出唯一的方向前進。

## 分類模型：只給選項，不講廢話

以前大家會覺得路由得動用昂貴的大模型，免得語意判斷出錯。

但現在有很多專門的分類模型，或是能量模型可以使用。

這類分類模型很像在寫單選題：你給它一份清單，它就只挑出最符合的一項。

它不會跟你閒聊，更不會吐出一長串客套話，只單純交出分類標籤。這讓分類步驟既穩定又省錢。

![第 2 段配圖](./routing-assets/image-2.webp)

在可控的工作流程裡，這一點非常關鍵：

**LLM 只負責決定走哪條路，後續所有路徑的程式碼，都由我們事先寫好。**

## 實際案例：職涯諮詢服務的三條路徑

假設我們要做一個職涯諮詢系統，使用者的問題通常可以分成三類：

![第 3 段配圖](./routing-assets/image-3.webp)

1. **職涯方向**：「我對未來很迷惘，該做什麼工作？我喜歡這幾件事……」
2. **培訓與進修**：「我想當軟體工程師，該去哪裡進修？」
3. **資金與補助**：「我打算去職訓學校學技術，學費該怎麼籌？」

系統第一步就是讓分類器判斷：這是方向諮詢、進修選項，還是資金問題？

分類器只要回傳標籤就好。接下來程式碼會讀取標籤，決定要跑哪條分支：

- **職涯路徑**：載入專門分析特質的提示詞。如果對方只想聊興趣，就專心給建議，不必查學校資料。
- **培訓路徑**：呼叫外部 API，直接撈取相關機構或最新課程名單。
- **資金路徑**：專門去查獎學金、就學貸款或政府補助資料庫。

這樣分開處理，系統就不用在每次對話裡硬塞整本補助手冊。專注的邏輯帶來專注的回應，效能跟成本都會漂亮許多。

## 程式實作：分類與安全閘門

在寫程式時，通常會要求分類器只回傳 JSON 標籤。

但模型偶爾還是會出槌，給出不在清單上的怪答案。因此程式端一定要設一層安全閘門（gate），遇到未知標籤就退回預設路徑：

![第 4 段配圖](./routing-assets/image-4.webp)

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerRoutingWorkflow.js#L1-L150 -->

```javascript
// Router prompt: ONLY classifies the input. It does not answer the user.
// Asks for JSON so our code can check it. Listing every route and what it
// means is what makes the classification accurate.
const ROUTER_PROMPT = `You are a router for a career advice service. Classify the user's message into exactly ONE category:
- "explore": the user does NOT know what career they want and describes likes, dislikes, or interests.
- "roadmap": the user already names a specific career and wants to know how to get there.
- "switch": the user already has a job or career and wants to change to a different one.
Respond ONLY with JSON: {"route": "explore" | "roadmap" | "switch", "reason": "..."}`;
...
// --- GATE: plain code (NOT an LLM) checks the router's answer ----------------
// LLMs can return a category we don't have. Instead of crashing or passing junk
// forward, fall back to a safe default route.
function gate(routerOutput) {
  const route = routerOutput?.route?.trim();
  if (route in ROUTES) return { ...routerOutput, route };
  console.warn(`Router returned unknown route "${route}". Falling back to "${DEFAULT_ROUTE}".`);
  return { route: DEFAULT_ROUTE, reason: "Router output was invalid; used default route." };
}

// --- THE WORKFLOW: the LLM classifies, but CODE chooses the path -------------
// Only ONE route runs per input. The LLM never sees the other routes' prompts.
async function runCareerWorkflow(userInput) {
  const { route, reason } = gate(await classify(userInput)); // Step 1 + gate
  const answer = await ROUTES[route](userInput);             // Step 2: the one matching route
```

這樣一來，LLM 專心做好語意分類，程式碼穩穩接手分支調度，整套系統就能兼顧彈性與穩定度。
