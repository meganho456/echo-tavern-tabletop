# Echo Tavern — Tabletop · 回声酒馆桌游版

**Route B: a physical print-and-play tabletop game + a phone that listens.**
Physical cards + a phone GM assistant: the phone sits in the middle of the
table, listens to the GM read the narration, judges the tone of voice in real
time and switches the soundscape; when players cast spells, the emotion and
intensity of their voice decide whether the spell lands.

## Product overview
- **Players**: 2–6 (cooperative) · **Age**: 10+ · **Time**: 30–45 min
- **Win**: collect 5 Echo Shards · **Lose**: team morale hits zero
- **Core fantasy**: you are adventurers in the Echo Tavern, and voice is
  magic — the more in character you read, the stronger the spell.

## Components
| Component | Count | Notes |
|---|---|---|
| Event cards | 40 | 10 emotions × 4, see `data/cards.json`, printable via `print/cards.html` |
| Spell cards | 12 | see `data/spells.json` |
| Morale track | 1 | 0–20, any counter/coins will do |
| Echo shards | 5+ | glass beads/tokens will do |
| Treasure tokens | 20 | coins will do |
| Phone | 1 | runs the GM assistant (mic emotion test page / future app) |

## How the app listens
The phone runs the clean-room SER engine — **https://github.com/meganho456/echo-tavern-ser** (v0.2.0: emotion2vec+ backend + hybrid prosody fusion, 10 tones × 3 intensities). Live mic demo: https://meganho456.github.io/echo-tavern/mic-test.html — audio is analysed on-device, nothing is uploaded. The detected tone+intensity maps through codebook v3 to soundscape parameters (tempo/density/brightness/layers) and judges spellcasting.

## iOS app
The same web pages are packaged as an iPhone app with Capacitor. `npm install`,
then `npm run ios:sync` rebuilds it and `npm test` plays a multiplayer game in
test browsers. Release steps: [docs/testflight-setup.md](docs/testflight-setup.md).

## Multiplayer
**[app/multiplayer.html](app/multiplayer.html)** — one phone each, open it in
the browser and play online, no app to install:
- The host taps "Create room" and gets a **4-letter room code**; friends enter
  the code + a nickname to join (2–6 players; the host can also solo-test).
- The host device holds the game state and broadcasts it: shards/morale/
  round/scores stay in sync for everyone; **the GM rotates each round**, the
  event-card narration shows only on the GM's phone, and everyone else
  watches the live tone judgement.
- In the spell phase the next player casts; judging happens on the speaker's
  device (microphone prosody analysis or manual tone picking) and only the
  tone result is sent to the room — recordings never leave the device.
- Tech: PeerJS (WebRTC data channel + free cloud broker), host id
  `echo-tavern-<room code>`; if you drop out, rejoin with the same room code +
  same nickname to restore your score. If multiplayer is unavailable the page
  says so and links back to the single-phone version
  [app/index.html](app/index.html).
- Language is per-device (EN | 中文 toggle, top right): each player reads the
  game in their own language; it is never synced between devices.
- Live: https://meganho456.github.io/echo-tavern-tabletop/app/multiplayer.html

## Roadmap to Kickstarter
1. **Now**: print-and-play prototype (this repo) — playtest with family/friends, tune morale economy.
2. **Next**: Unity GM-assistant app (on-device SER, soundscape mixing, card scanning optional).
3. **Then**: art pass (Fang / tavern IP), blind playtests, print quotes.
4. **Kickstarter**: boxed edition (cards + tokens + map tiles) + free app; stretch goals = expansion decks (ocean / snow mountain / undead), bilingual cards.
   Do not manufacture before crowdfunding validates demand.

## License
Code: MIT. Rules/art licensing decision pending (consider CC BY-NC-SA for rules text to encourage fan expansions while reserving commercial print rights) — decide before Kickstarter. All card text in this repo is original writing.

---

## 中文说明

**路线 B：实体 print-and-play 桌游 + 一台会听的手机。**
实体卡牌 + 手机 GM 助手：手机放在桌子中央，听 GM 念旁白，实时判断语气情绪，
自动切换音景；玩家念咒语时，声音的情绪和强度决定施法成败。

### 产品概览
- **人数**：2–6（合作）· **年龄**：10+ · **时长**：30–45 分钟
- **胜利**：集齐 5 个回声碎片（Echo Shards）· **失败**：全队士气归零
- **核心幻想**：你们是回声酒馆的冒险者，声音即魔法——念得越入戏，魔法越强。

### 组件
| 组件 | 数量 | 说明 |
|---|---|---|
| 事件卡 Event cards | 40 | 10 种情绪 × 4，见 `data/cards.json`，可打印 `print/cards.html` |
| 咒语卡 Spell cards | 12 | 见 `data/spells.json` |
| 士气轨 Morale track | 1 | 0–20，任意计数器/硬币代替 |
| 回声碎片 Echo shards | 5+ | 玻璃珠/代币代替 |
| 宝藏代币 Treasure | 20 | 硬币代替 |
| 手机 Phone | 1 | 运行 GM 助手（麦克风情绪测试页 / 未来 App） |

### App 如何聆听
手机运行 clean-room SER 引擎 — **https://github.com/meganho456/echo-tavern-ser**（v0.2.0：emotion2vec+ 后端 + 混合韵律融合，10 种语气 × 3 档强度）。线上麦克风演示：https://meganho456.github.io/echo-tavern/mic-test.html — 语音在设备端分析，不上传。判定出的语气+强度经 codebook v3 映射为音景参数（速度/密度/明亮度/层次），并判定施法成败。

### 多人联机版
**[app/multiplayer.html](app/multiplayer.html)** — 每人一台手机，浏览器打开就能
联机，不用装 App：
- 房主点「创建房间」得到 **4 字母房间码**，朋友输入房间码+昵称加入（2–6 人；
  房主也可单人测试）。
- 房主设备持有游戏状态并广播：碎片/士气/轮次/分数全员同步；**GM 每轮轮换**，
  事件卡旁白只显示在 GM 手机上，其他人看实时语气判定直播。
- 咒语阶段由下一位玩家施法；判定在说话者设备上完成（麦克风韵律分析或手动选
  语气），只把语气结果发给同房间的人，录音不出设备。
- 技术：PeerJS（WebRTC data channel + 免费云 broker），房主 id 为
  `echo-tavern-<房间码>`；掉线后用同房间码+同昵称重连可恢复分数。联机不可用时
  页面会提示并链接回单机版 [app/index.html](app/index.html)。
- 语言是每台设备自己的设置（右上角 EN | 中文 切换）：每位玩家用自己的语言读
  游戏，语言不会在设备之间同步。
- 线上：https://meganho456.github.io/echo-tavern-tabletop/app/multiplayer.html

### Kickstarter 路线图
1. **现在**：print-and-play 原型（本仓库）— 和家人朋友试玩，调士气经济。
2. **下一步**：Unity GM 助手 App（设备端 SER、音景混音、可选扫卡）。
3. **然后**：美术升级（小牙/酒馆 IP）、盲测、印刷报价。
4. **Kickstarter**：盒装版（卡牌+代币+地图板块）+ 免费 App；解锁目标 = 扩展包
   （海洋/雪山/亡灵）、双语卡牌。众筹验证需求前不要量产。

### 许可证
代码：MIT。规则/美术授权待定（可考虑规则文本 CC BY-NC-SA，鼓励同人扩展同时保留
商业印刷权）— Kickstarter 前决定。本仓库所有卡牌文本均为原创。
