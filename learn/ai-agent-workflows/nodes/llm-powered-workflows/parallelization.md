# 平行化工作流程：以分段與投票併發呼叫 LLM 並彙整結果

如果應用程式需要多次呼叫 LLM，一個接一個排隊的提示詞鏈很容易讓使用者等到睡著。

許多事情其實不必慢慢等。同時把多個請求發出去，最後再收整結果，不僅省時間，品質還能更好。這就是平行化（parallelization）工作流。

平行化不只用在多代理人架構，在單一代理人的流程裡也很常見。它的核心概念就是同時併發多個 LLM 呼叫，完成後再把答案合在一起。

在設計上，平行化主要分成「分段（sectioning）」與「投票（voting）」兩種型態。

## 分段與投票的運作差異

如果一個大任務能拆成好幾個互不相干的子任務，就很適合「分段」。

因為子任務之間不需要互相等資料，你可以同時叫多個 LLM 各自處理一段，最後再拼裝起來。比起排隊慢慢跑，分段能大幅減少等待時間。

![第 1 段配圖](./parallelization-assets/image-1.webp)

但如果任務沒辦法乾淨拆開，就可以改用「投票」。

投票是把同一個任務，同時丟給多個 LLM 呼叫，再比對所有的回覆。你可以看哪些答案重複出現，也可以從不同角度做綜合取捨。

透過多重採樣帶來的冗餘度（redundancy），投票能有效拉高輸出的準確度。

## 投票型平行化的應用範例

以職涯諮詢為例。使用者輸入了特質、興趣與目標，想知道自己適合做什麼。

這種評估很難切成獨立的小碎片，拿來做投票最剛好。

系統會把這份資料，同時送給三個不同的 LLM 進行分析。這三次呼叫可以用不同提示詞，也可以掛載不同模型，端看你想測試什麼變數。

![第 2 段配圖](./parallelization-assets/image-2.webp)

三個模型同時開跑，各自產出推薦方向。系統等三個都回傳後再繼續處理。因為是同時跑，整體花的時間還是跟跑一次差不多。

## 彙整結果的兩種方式：程式碼或 LLM

全部收工後，流程進入「綜合彙整（synthesis）」階段。

這一步不一定要再叫一次 LLM，寫一段簡單的確定性程式碼也能處理得很好。

用一般程式碼彙整時，可以開個計數器：以職業名稱當 key，出現次數當 value。

比如統計後發現「軟體工程師」得 3 票、「UX 設計師」得 2 票、「教師」得 1 票。程式碼直接照得票數排序，挑出前幾名回給使用者。

![第 3 段配圖](./parallelization-assets/image-3.webp)

如果你想要像真人對話一樣的回覆體驗，也可以交給 LLM 來收尾。

把三個模型的結果塞進同一個提示詞，請 LLM 寫成一篇條理分明的建議，順便說明為什麼軟體工程師的呼聲最高。

無論用哪種方式，使用者最後都會拿到綜合調和後的答案（reconciled answer）。當多個模型給出一致的判斷時，我們對答案的把握度自然高出許多。

## 結合分段與投票的實作結構

在較完整的工作流裡，分段與投票可以前後串接使用：

先用投票選出最推薦的職業，再用分段同時去產出各面向的分析報告。

![第 4 段配圖](./parallelization-assets/image-4.webp)

<!-- source: sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerParallelWorkflow.js#L1-L154 -->

```javascript
// Parallelization has two variations, and this file uses both:
//   1. VOTING:     run the SAME task several times and combine the answers, for
//                  more confidence. (Here: 3 counselors each pick a career, majority wins.)
//   2. SECTIONING: split a task into DIFFERENT independent subtasks that don't
//                  need each other's output. (Here: roadmap, outlook, and day-to-day
//                  life for the winning career are written at the same time.)
...
async function describeCareer(career) {
  const [roadmap, outlook, dayToDay] = await Promise.all([
    callLLM(ROADMAP_PROMPT, `Career: ${career}`),
    callLLM(OUTLOOK_PROMPT, `Career: ${career}`),
    callLLM(DAY_TO_DAY_PROMPT, `Career: ${career}`),
  ]);
  return { roadmap, outlook, dayToDay };
}

// --- THE WORKFLOW: parallel stages, in an order decided by code --------------
// Sectioning needs the career first, so voting must finish before sectioning
// starts. Parallelism happens INSIDE each stage, never between dependent steps.
async function runCareerWorkflow(likesAndDislikes) {
  const career = await pickCareerByVote(likesAndDislikes); // Stage 1: voting
  const sections = await describeCareer(career);           // Stage 2: sectioning
  return { career, ...sections };
}
```

當步驟之間有前後因果時，兩大階段確實得排隊依序跑。

但只要在各自的階段內把併發拉滿，就能在產出扎實內容的同時，把使用者的等待時間壓到最低。
