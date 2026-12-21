---
id: cost-dependability-and-security
title: "成本、可靠性與安全"
subject: compute-architecture
tier: 1
order: 3
status: written
tone: gary-chen
goal: "用晶圓成本、良率、MTTF/MTTR 與 Spectre/row hammer 說明成本、可靠度與安全約束。"
digests:
  - Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.md
prerequisites:
  - learn/compute-architecture/nodes/introduction-and-definition.md
steps:
  - id: ic-cost-and-yield
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "估算單顆晶片成本：從每片晶圓裸晶數、良率到 IC 成本模型"
    purpose: "能用良率、每片晶圓裸晶數與 IC 成本方程式估算單顆晶片成本。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1387-L1613]]"
  - id: nre-and-chiplets
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "光罩成本飆升與量產門檻：Chiplet 如何改寫晶片經濟學，兼論成本、價格與 TCO"
    purpose: "說明光罩 NRE 與量產門檻如何推動 chiplet，並區分成本、價格與 TCO。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1614-L1749]]"
  - id: dependability-metrics
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "可靠度與可用性：用 MTTF、MTTR、MTBF 與 FIT 量化服務中斷"
    purpose: "區分可靠度與可用性，並用 MTTF、MTTR、MTBF、FIT 與可用性公式量化服務中斷。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1750-L1830]]"
  - id: redundancy-and-examples
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "從磁碟子系統到備援電源：用數值計算看冗餘如何大幅提升 MTTF"
    purpose: "用磁碟子系統與備援電源的計算範例，說明冗餘如何提升可用度與 MTTF。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1831-L1941]]"
  - id: hardware-security-rowhammer-spectre
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "突破虛擬保護與快取防線：Row Hammer 與 Spectre 如何形成硬體攻擊面"
    purpose: "說明 row hammer 與 Spectre 如何利用 DRAM 干擾、推測執行與快取狀態形成硬體攻擊面。"
    sources:
      - "[[sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.2.part.txt#L1942-L2001]]"
created: 2026-12-21
updated: 2026-12-21
---

# 成本、可靠性與安全

## Lesson

效能之外的取捨同樣決定架構能否落地：晶圓成本與良率決定晶片經濟學，可靠度與可用性決定系統能否長時間提供服務，安全面則來自微架構本身。這個 node 用成本公式、MTTF/MTTR、redundancy 與 Spectre、row hammer 說明這些約束。

## Steps

1. [估算單顆晶片成本：從每片晶圓裸晶數、良率到 IC 成本模型](cost-dependability-and-security/ic-cost-and-yield.md)
2. [光罩成本飆升與量產門檻：Chiplet 如何改寫晶片經濟學，兼論成本、價格與 TCO](cost-dependability-and-security/nre-and-chiplets.md)
3. [可靠度與可用性：用 MTTF、MTTR、MTBF 與 FIT 量化服務中斷](cost-dependability-and-security/dependability-metrics.md)
4. [從磁碟子系統到備援電源：用數值計算看冗餘如何大幅提升 MTTF](cost-dependability-and-security/redundancy-and-examples.md)
5. [突破虛擬保護與快取防線：Row Hammer 與 Spectre 如何形成硬體攻擊面](cost-dependability-and-security/hardware-security-rowhammer-spectre.md)
