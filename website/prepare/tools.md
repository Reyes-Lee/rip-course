# 工具一覽

Nano 用 USB-C 線接上電腦、燒好對應的韌體，再執行工具，就會由 Python 直接控制機台。執行方式：macOS 在 Finder 打開 `tools/macOS/<名稱>.command`，Windows 在檔案總管打開 `tools\Windows\<名稱>.bat`（兩者都是點兩下）。網站寫「執行 `tools/05_sysid`」時，指的是你的作業系統資料夾裡的那一個。每個工具開頭會提醒你該燒哪個韌體，結束時印出結果與檔案位置。

| 工具 | 先燒的韌體 | 做什麼 | 用在 |
| --- | --- | --- | --- |
| `00_setup` | — | 環境、序列埠 | [第一次](install.md#setup) |
| `01_check_serial` | TestSerial | 量 serial 來回延遲 | [上電測試](hardware.md#power-on) |
| `02_check_encoder` | EncoderCheck | 磁場強度、對心、轉圈連續性，逐項 PASS/FAIL | [上電測試、每次開工](hardware.md#encoder) |
| `03_check_motor` | LowLevelServer | 加速度分 3 級升到 150 rad/s²，檢查失步 | [上電測試](hardware.md#power-on) |
| `04_check_direction` | LowLevelServer | 擺錘方向跟模擬一致，結果存進 Nano 的 EEPROM。助教已經在每台跑過 | [需要時（換零件、工具提示）](hardware.md#direction) |
| `05_sysid` | LowLevelServer | 系統識別精靈 | [Step 0](../steps/step0-sysid.md) |
| `06_train_teacher` | — | 三階段模擬訓練＋印出檢查點數字（會問每階段步數；延遲設定是專題任務用的） | [Step 1](../steps/step1-train.md) |
| `07_finetune` | LowLevelServer | 實機微調，接續上一段（會問回合數、每回合秒數、從哪個模型接續等；換了 Step 1 的模型時可以從它重新開始一條） | [Step 2](../steps/step2-finetune.md) |
| `08_test_policy` | LowLevelServer | 接線測試（策略在筆電上算），印[誠實指標](../steps/step2-finetune.md#honest)（會問測試秒數） | [Step 2–3](../steps/step2-finetune.md) |
| `09_distill` | — | BC＋DAgger＋敏感度關卡（會問 SEED、蒸餾前的模型用哪個檔等） | [Step 3](../steps/step3-distill.md) |
| `10_export_weights` | — | 核對 sketch 常數，匯出 `policy_weights_student.h` | [Step 4](../steps/step4-deploy.md) |
| `11_score_onboard` | RLControl | 獨立執行評分。先問要做哪一種：一般評分（Step 4，會問評分秒數）、延遲階梯、甩上到平衡計時（後兩種是[專題任務](../advanced.md)用的） | [Step 4](../steps/step4-deploy.md)、[專題任務](../advanced.md#practice) |
| `12_view_policy` | — | 在 MuJoCo 視窗播放策略 30 秒 | [Step 1–2](../steps/step1-train.md#mujoco) |
| `13_check_sim` | — | 對稱性＋敏感度關卡，印出數字 | [Step 1–3](../steps/step1-train.md#checkpoint) |

!!! warning "點兩下後只看到 `no such file or directory` 或 `[程序完成]`"

    正常打開時，第一行是工具名稱，接著提醒要燒哪個韌體。只看到 `no such file or directory` 或 `[程序完成]`，代表**工具沒有執行**，`[程序完成]` 不代表成功。常見於裝了 oh-my-zsh、powerlevel10k 或 conda 的 macOS（終端機啟動較慢，吃掉了路徑的第一個字）。先回 Finder 再點兩下一次；還是一樣就打開終端機，等提示字元出現後輸入 `bash `（後面有空格），把 `.command` 檔拖進視窗，按 Enter。

## 所有工具共通的操作方式

<div class="grid cards" markdown>

-   :material-format-list-numbered:{ .lg .middle } **選檔案：輸入編號**

    ---

    需要選檔案的工具（例如要測哪一支策略）會列出編號清單，輸入編號按 Enter。**直接按 Enter 就是預設值，預設一律是最新的那一個。**

-   :material-keyboard-return:{ .lg .middle } **回答問題：`[ ]` 是預設值**

    ---

    例如畫面問 `run 名稱 [v1]:`，直接按 Enter 就是用 `v1`。

-   :material-stop-circle-outline:{ .lg .middle } **中途停止：++ctrl+c++**

    ---

    在工具的視窗裡按 ++ctrl+c++。macOS 也是 Ctrl，不是 Command。

    Windows 停止後會再問 `終止批次工作 (Y/N)?`：等工具印完收尾訊息（例如存檔、馬達斷電）再輸入 `Y` 按 Enter。

-   :material-console:{ .lg .middle } **「背後執行的指令」：工具實際做的事**

    ---

    工具只是把作者的指令包起來，方便你操作。每一步列出的指令就是工具實際執行的內容；看懂它，才知道檔案從哪裡來、往哪裡去。

</div>

!!! warning "工具和 Arduino IDE 不能同時用序列埠"

    執行工具前先關掉 Arduino IDE 的序列埠監控視窗。工具會自動找 Nano 的序列埠，接了不只一個裝置時會請你選。

會問設定的工具，`[ ]` 裡的預設值都是作者的設定，直接按 Enter 就照作者的流程走。每個設定改了會影響什麼，寫在用到它的那一步。工具沒有問的選項，可以照每一步「背後執行的指令」自己在 `policy/` 執行，加 `--help` 會列出全部選項。

reward：`06_train_teacher`、`07_finetune` 開始前會檢查 `policy/reward.py` 能不能正常算出數字，結束後把用到的 `reward.py` 存成結果資料夾裡的 `reward_used.py`，見 [Step 1 修改 reward](../steps/step1-train.md#edit-reward)。

模型檔：Step 1 的三個階段一律從前一階段的 `best_model.zip`（訓練中評估分數最高的版本）接續。Step 2 之後，`07_finetune`、`08_test_policy`、`09_distill` 會讓你選 `best_model.zip` 或 `last.zip`（最後一回合的版本），`08_test_policy` 另外可以選每 10 回合存的 `checkpoint_epNNN.zip`；兩者的差別見 [Step 2](../steps/step2-finetune.md#best-model)。
