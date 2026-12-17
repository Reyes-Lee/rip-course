---
title: 首頁
hide:
  - navigation
  - toc
---

# RL 旋轉倒單擺 Sim2Real

<div class="rip-hero" markdown>

<div class="rip-lights" aria-hidden="true"></div>

<div markdown>

<span class="rip-hero__eyebrow">AI 概論 · 課程專題</span>

<h1><span class="rip-hero__big" data-text="SIM2REAL">SIM2REA<span class="rip-hat-on">L<svg viewBox="0 0 128 122" class="rip-hat" aria-hidden="true" focusable="false"><defs><linearGradient id="rhb" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#f4475e"/><stop offset=".5" stop-color="#d81b3b"/><stop offset="1" stop-color="#93102c"/></linearGradient><linearGradient id="rht" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d81b3b"/><stop offset="1" stop-color="#860a24"/></linearGradient><linearGradient id="rhf" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f4f0fb"/><stop offset="1" stop-color="#cfc6e4"/></linearGradient><linearGradient id="rhfb" x1="0" y1="88" x2="0" y2="111" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#f3eff9"/><stop offset="1" stop-color="#c9bfdf"/></linearGradient><radialGradient id="rhp" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eee9f7"/><stop offset="1" stop-color="#bdb2d6"/></radialGradient><linearGradient id="rhpb" x1="0" y1="72" x2="0" y2="104" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f1ecf8"/><stop offset="1" stop-color="#c3b8da"/></linearGradient><filter id="rhs" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="3.5"/></filter></defs><path d="M14 98 C18 66 36 30 64 12 L86 24 C91 48 95 74 98 98 Z" fill="#1a1430" stroke="#1a1430" stroke-width="5" stroke-linejoin="round"/><path d="M14 98 C18 66 36 30 64 12 L86 24 C91 48 95 74 98 98 Z" fill="url(#rhb)"/><clipPath id="rhc"><path d="M14 98 C18 66 36 30 64 12 L86 24 C91 48 95 74 98 98 Z"/></clipPath><path d="M30 80 C33 60 42 42 56 30" fill="none" stroke="#ff9aa7" stroke-opacity=".55" stroke-width="10" stroke-linecap="round" filter="url(#rhs)" clip-path="url(#rhc)"/><g class="rip-hat__tip" style="transform-origin:76px 18px"><path d="M61 14 C80 1 107 6 116 30 C121 45 120 62 115 78 L106 76 C109 61 107 48 101 40 C96 32 91 27 86 24 Z" fill="#1a1430" stroke="#1a1430" stroke-width="5" stroke-linejoin="round"/><path d="M61 14 C80 1 107 6 116 30 C121 45 120 62 115 78 L106 76 C109 61 107 48 101 40 C96 32 91 27 86 24 Z" fill="url(#rht)"/><path d="M63 14 C72 18 80 21 86 25" fill="none" stroke="#6d0820" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/><circle cx="110.0" cy="84.0" r="10.5" fill="#1a1430"/><circle cx="118.0" cy="87.0" r="10.5" fill="#1a1430"/><circle cx="115.0" cy="95.0" r="10.5" fill="#1a1430"/><circle cx="106.0" cy="94.0" r="10.5" fill="#1a1430"/><circle cx="103.0" cy="86.0" r="10.5" fill="#1a1430"/><circle cx="111.0" cy="78.0" r="10.5" fill="#1a1430"/><circle cx="110.0" cy="84.0" r="8" fill="url(#rhpb)"/><circle cx="118.0" cy="87.0" r="8" fill="url(#rhpb)"/><circle cx="115.0" cy="95.0" r="8" fill="url(#rhpb)"/><circle cx="106.0" cy="94.0" r="8" fill="url(#rhpb)"/><circle cx="103.0" cy="86.0" r="8" fill="url(#rhpb)"/><circle cx="111.0" cy="78.0" r="8" fill="url(#rhpb)"/></g><circle cx="11.0" cy="97.4" r="11.5" fill="#1a1430"/><circle cx="22.2" cy="100.6" r="11.5" fill="#1a1430"/><circle cx="33.4" cy="97.4" r="11.5" fill="#1a1430"/><circle cx="44.6" cy="100.6" r="11.5" fill="#1a1430"/><circle cx="55.8" cy="97.4" r="11.5" fill="#1a1430"/><circle cx="67.0" cy="100.6" r="11.5" fill="#1a1430"/><circle cx="78.2" cy="97.4" r="11.5" fill="#1a1430"/><circle cx="89.4" cy="100.6" r="11.5" fill="#1a1430"/><circle cx="100.6" cy="97.4" r="11.5" fill="#1a1430"/><circle cx="11.0" cy="97.4" r="9" fill="url(#rhfb)"/><circle cx="22.2" cy="100.6" r="9" fill="url(#rhfb)"/><circle cx="33.4" cy="97.4" r="9" fill="url(#rhfb)"/><circle cx="44.6" cy="100.6" r="9" fill="url(#rhfb)"/><circle cx="55.8" cy="97.4" r="9" fill="url(#rhfb)"/><circle cx="67.0" cy="100.6" r="9" fill="url(#rhfb)"/><circle cx="78.2" cy="97.4" r="9" fill="url(#rhfb)"/><circle cx="89.4" cy="100.6" r="9" fill="url(#rhfb)"/><circle cx="100.6" cy="97.4" r="9" fill="url(#rhfb)"/></svg></span></span><span class="rip-hero__zh">旋轉倒單擺</span></h1>

<p class="rip-hero__tag">TRAIN IN SIM · BALANCE FOR REAL</p>

<p class="rip-hero__lead">用強化學習在 MuJoCo 裡訓練一支策略，搬到真實機台上微調，最後縮小成 16 個神經元的小網路，燒進 Arduino Nano 獨立執行。</p>

<!-- 截止前 24 小時才出現（html.rip-alert），數字由 assets/countdown.js 填 -->
<div class="rip-doom" aria-hidden="true">
<div class="rip-doom__head"><span class="rip-siren"></span><b>SUBMISSION CLOSES IN</b><span class="rip-doom__when">12 / 16 · 23:59</span></div>
<div class="rip-doom__clock"><b data-u="H">--</b><i>:</i><b data-u="m">--</b><i>:</i><b data-u="s">--</b></div>
<div class="rip-doom__bar"><span></span><em>最後 24 小時 · 剩 <b data-u="pct">--</b></em></div>
</div>

<!-- 截止後才出現（html.rip-final）：記分板定格在 00:00:00 -->
<div class="rip-board" aria-hidden="true">
<div class="rip-board__head"><span class="rip-board__dot"></span><b>SUBMISSIONS</b><span class="rip-board__final">FINAL</span></div>
<div class="rip-board__clock"><b>00</b><i>:</i><b>00</b><i>:</i><b>00</b></div>
<div class="rip-board__foot">12 / 16 · 23:59 收件結束 · 各組辛苦了</div>
<span class="rip-stamp"><b>收件結束</b><small>CLOSED · 2026.12.16</small></span>
</div>

<div class="rip-hero__actions" markdown>
[開始準備 :material-arrow-right:](prepare/index.md){ .md-button .md-button--primary }
[看五個步驟](steps/index.md){ .md-button }
<span class="rip-xmas-sticker" aria-hidden="true"><b>HO HO</b><b>HO!</b></span>
</div>

</div>

<div class="rip-hero__art rip-rig" role="img" aria-label="旋轉倒單擺的 3D 模型：擺錘從垂下甩上、平衡，再放手。可以用滑鼠拖曳旋轉。">
  <div class="rip-rig__hud" data-mode="hang"><b>READY</b><span>θ  180.0°</span></div>
  <div class="rip-rig__tag">SIM TWIN · 拖曳旋轉</div>
</div>

</div>

<div class="rip-tapes" aria-hidden="true">
<div class="rip-tape-back"><div class="rip-marquee__track"><span>DEADLINE TONIGHT 23:59</span><span>今晚 23:59 截止</span><span>UPLOAD groupNN.zip</span><span>FINAL CALL</span><span>DEADLINE TONIGHT 23:59</span><span>今晚 23:59 截止</span><span>UPLOAD groupNN.zip</span><span>FINAL CALL</span><span>DEADLINE TONIGHT 23:59</span><span>今晚 23:59 截止</span><span>UPLOAD groupNN.zip</span><span>FINAL CALL</span></div></div>
<div class="rip-marquee" aria-hidden="true"><div class="rip-marquee__track rip-marquee__track--normal"><span>SYSTEM ID</span><span>TRAIN IN SIM</span><span>FINE-TUNE ON THE RIG</span><span>DISTILL TO 16 NEURONS</span><span>FLASH THE NANO</span><span>BALANCE 300 S</span><span>SYSTEM ID</span><span>TRAIN IN SIM</span><span>FINE-TUNE ON THE RIG</span><span>DISTILL TO 16 NEURONS</span><span>FLASH THE NANO</span><span>BALANCE 300 S</span></div><div class="rip-marquee__track rip-marquee__track--alarm"><span>DEADLINE TONIGHT 23:59</span><span>今晚 23:59 截止</span><span>UPLOAD groupNN.zip</span><span>FINAL CALL</span><span>DEADLINE TONIGHT 23:59</span><span>今晚 23:59 截止</span><span>UPLOAD groupNN.zip</span><span>FINAL CALL</span><span>DEADLINE TONIGHT 23:59</span><span>今晚 23:59 截止</span><span>UPLOAD groupNN.zip</span><span>FINAL CALL</span></div><div class="rip-marquee__track rip-marquee__track--final"><span>SUBMISSIONS CLOSED</span><span>收件結束</span><span>GG · WELL PLAYED</span><span>各組辛苦了</span><span>SUBMISSIONS CLOSED</span><span>收件結束</span><span>GG · WELL PLAYED</span><span>各組辛苦了</span><span>SUBMISSIONS CLOSED</span><span>收件結束</span><span>GG · WELL PLAYED</span><span>各組辛苦了</span></div></div>
</div>

<div class="rip-stats">
  <div class="rip-stat"><b>1.000</b><span>作者冠軍：300 秒內 balanced fraction</span></div>
  <div class="rip-stat"><b>1.90°</b><span>平衡時擺錘角度標準差</span></div>
  <div class="rip-stat"><b>16</b><span>燒進 Nano 的蒸餾後模型神經元數</span></div>
  <div class="rip-stat"><b>50 Hz</b><span>訓練、微調、部署共用的控制頻率</span></div>
</div>

## 五個步驟

每一步都有檢查點，用來判斷這一步做得好不好、要不要回頭調整。每一步的產出檔就是下一步的輸入，最後的模型要燒進 Nano 獨立執行。

<ul class="rip-steps">
  <li><a class="rip-step" href="steps/step0-sysid/"><span class="rip-step__n">STEP 0 · 實機 15 分鐘</span><span class="rip-step__t">系統識別</span><span class="rip-step__d">量擺錘鉸鏈的摩擦，讓模擬對上你的機台。</span><span class="rip-step__out">sysid_params.json</span></a></li>
  <li><a class="rip-step" href="steps/step1-train/"><span class="rip-step__n">STEP 1 · CPU 0.5–2 小時</span><span class="rip-step__t">模擬訓練</span><span class="rip-step__d">三階段 domain randomization，訓練 256×256 的 SAC 策略。</span><span class="rip-step__out">v1_stage3/best_model.zip</span></a></li>
  <li><a class="rip-step" href="steps/step2-finetune/"><span class="rip-step__n">STEP 2 · 實機 · 段數自訂</span><span class="rip-step__t">實機微調</span><span class="rip-step__d">用真實回合繼續訓練，學會模擬沒涵蓋的動態。</span><span class="rip-step__out">ftN/best_model.zip</span></a></li>
  <li><a class="rip-step" href="steps/step3-distill/"><span class="rip-step__n">STEP 3 · CPU 3 分鐘</span><span class="rip-step__t">蒸餾成小網路</span><span class="rip-step__d">行為克隆＋DAgger，縮小成 16 個神經元的小網路。</span><span class="rip-step__out">distill_h16_dagger_dev/student.pt</span></a></li>
  <li><a class="rip-step" href="steps/step4-deploy/"><span class="rip-step__n">STEP 4 · 實機 5 分鐘</span><span class="rip-step__t">燒錄與評分</span><span class="rip-step__d">燒進 Nano，由 Nano 自己甩上、平衡。</span><span class="rip-step__out">policy_weights_student.h</span></a></li>
</ul>

## 你會用到的東西

<div class="grid cards" markdown>

-   :material-engine:{ .lg .middle } **17HS3401S + TMC2209**

    ---

    步進馬達帶動手臂。策略送出的是速度指令，由韌體換成加速度來驅動馬達，不是位置指令。

-   :material-magnet:{ .lg .middle } **AS5600 磁性編碼器**

    ---

    量擺錘角度，12-bit（4096 格／圈），I²C。系統裡所有的擺錘角度都來自它。

-   :material-chip:{ .lg .middle } **Arduino Nano**

    ---

    ATmega328P、2 KB RAM、沒有浮點運算單元。最後的策略就在它上面執行。

-   :material-circle-multiple:{ .lg .middle } **10 元硬幣配重**

    ---

    貼在擺錘外側、距鉸鏈 64 mm。這是整台機台唯一需要你仔細對準的尺寸。

</div>

## 三個原則

!!! tip "做這個專題時記住"

    - **一次只處理一個問題。** 同時換兩樣東西，出問題時就不知道是哪一樣造成的。
    - **訓練、微調、部署的設定必須一致。** 控制頻率、動作尺度、堆疊幀數、平滑窗口三處要一樣；工具會檢查，不一致就中止，不要繞過它。
    - **用實機的誠實指標判斷好壞。** 模擬分數分不出策略的好壞：作者最好的蒸餾後模型在模擬只有 0.655，實機是 0.996（另一次 300 秒的獨立執行評分是 1.000）。

## 來源

整套流程與程式來自作者 ferrolho 的開源專案 [rotary-inverted-pendulum](https://github.com/ferrolho/rotary-inverted-pendulum)（[文件網站](https://ferrolho.github.io/rotary-inverted-pendulum/)，MIT License）。課程只改了硬體相關的常數，並加上一組測試與流程工具。作者的 reward、domain randomization、超參數是本專題的 **baseline**：照著做就能跑完整個流程，你也可以在這個基礎上修改。

<!-- 首頁右下角的公告鈴鐺；有未讀時旁邊會冒出最新一則的標題（assets/notices.js） -->
<div class="rip-notice-fab"><span class="rip-notice-fab__peek" aria-hidden="true"></span><button class="rip-notice-btn" type="button" aria-haspopup="dialog" aria-controls="rip-notices" aria-label="公告"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 19v1H3v-1l2-2v-6c0-3.1 2.03-5.83 5-6.71V4a2 2 0 0 1 4 0v.29c2.97.88 5 3.61 5 6.71v6l2 2m-7 2a2 2 0 0 1-4 0"/></svg><b class="rip-notice-btn__count"></b></button></div>

<!-- 公告：每則一個 <article data-id>，新的放最上面。data-id 不要重複，改了 id 大家會再看到一次「未讀」。 -->
<dialog class="rip-notices" id="rip-notices" aria-labelledby="rip-notices-title">
<div class="rip-notices__box" markdown>

<div class="rip-notices__head"><h2 id="rip-notices-title">NOTICE</h2><button class="rip-notices__close" type="button" aria-label="關閉公告">×</button></div>

<article class="rip-notice" data-id="2026-12-12-finetune-recenter" markdown>

<p class="rip-notice__meta"><time datetime="2026-12-12">12 / 12</time><span class="rip-notice__tag">實機</span></p>

<h3>07 微調：每回合結束都要手動把手臂轉回正中間</h3>

`07_finetune` 不會自動回正。手臂沒轉回中間，下一回合的「中間」就會偏掉，擺錘可能打到後方的接線，甚至把線扯斷。

</article>

<article class="rip-notice" data-id="2026-12-04-fix-rig" markdown>

<p class="rip-notice__meta"><time datetime="2026-12-04">12 / 04</time><span class="rip-notice__tag">實機</span></p>

<h3>實機操作時，機台一定要固定在桌上</h3>

手臂快速甩動時，沒固定的底座會跟著晃。在會晃的機台上做 Step 2 實機微調，策略學到的是「會晃的機台」；**demo 當天機台是固定住的**，動態跟你訓練時不一樣，表現可能會有差。

做 [Step 0](steps/step0-sysid.md)、[Step 2](steps/step2-finetune.md)、[Step 4](steps/step4-deploy.md) 這些馬達會動的步驟時，可以用膠帶等方式把底座固定好，不會明顯晃動就好。

</article>

</div>
</dialog>
