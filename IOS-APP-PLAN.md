# Echo Tavern iOS App 上架计划

## 结论
可以。现有网页版（单机 GM 助手 + 多人联机 + 麦克风情绪判定）就是 App 的功能原型。Megan 注册 Apple Developer（$99/年）后即可走 TestFlight → App Store。

## 两条打包路线
| 路线 | 做法 | 优点 | 缺点 | 适合 |
|---|---|---|---|---|
| A. Unity 重做（推荐终局） | Megan 用 Summer Camp 的 Unity/C# 重建，SER 引擎端侧推理（ONNX/CoreML） | 真原生体验、portfolio 价值最高、审核最稳 | 4–6 周业余时间 | 正式上架版 |
| B. Capacitor 套壳（快速验证） | 现 HTML 直接打包成 iOS App（WKWebView） | 几天出 TestFlight | 审核 4.2「最低功能」风险，需加原生功能（推送/触觉/离线包）对冲；WebRTC+麦克风在 WKWebView 可用（iOS 14.3+ getUserMedia）但要真机测 | 先给家人朋友测 |

建议：B 先行拿 TestFlight 真实反馈，A 做正式版。两条路共用同一套设计/卡牌/判定逻辑，不浪费。

## 上架清单（Apple Developer 注册后）
- [ ] Apple Developer Program 注册（Megan 个人，$99/年；需 Apple ID + 双重认证）
- [ ] App 名称：Echo Tavern 回声酒馆（先在 App Store Connect 查重名）
- [ ] Bundle ID：com.meganho.echotavern
- [ ] 图标 1024×1024（酒馆招牌+声波元素）、截图 6.7"/6.1" 各 3–5 张（游戏/联机/判定瞬间）
- [ ] 隐私标签：麦克风音频「不收集」——端侧分析、不上传，这是卖点也是审核加分；NSMicrophoneUsageDescription 写清用途
- [ ] 年龄分级：4+ 或 9+（无暴力内容，恐惧卡牌轻微惊悚）
- [ ] 类别：Games > Family / Board；免费下载，后续 IAP 卡牌扩展包
- [ ] TestFlight 先测：家人 + 诊所候诊区二维码（牙齿游戏同渠道）
- [ ] 审核备注：说明麦克风判定是核心玩法、无账号、无第三方追踪、联机为点对点无服务器存数据

## 审核风险与对冲
1. **4.2 最低功能**（套壳嫌疑）：加原生触觉反馈、离线卡牌包、Game Center 成就/排行榜（集齐碎片次数）→ 明显超出网页。
2. **麦克风权限**：首次启动先讲清再请求；拒绝后手动模式完整可玩（已实现）。
3. **儿童**：定位家庭/全年龄，不进 Kids 类别，避免 COPPA 额外限制。
4. **AI 内容**：卡牌文案 AI 辅助需在审核备注如实说明（itch.io 已有披露先例）。

## 时间线（业余节奏）
- 注册开发者 + Capacitor 套壳 TestFlight：1 周内
- 家人联机实测 + 修 bug：1–2 周
- Unity 正式版：4–6 周（与牙齿游戏 Unity 简报共用框架）
- 提交审核：预留 1–2 轮往返（通常 24–48 小时/轮）
