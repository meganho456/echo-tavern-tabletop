# 回声酒馆 · 桌游版 Echo Tavern — Tabletop

**Route B: a physical print-and-play tabletop game + a phone that listens.**
实体卡牌 + 手机 GM 助手：手机放在桌子中央，听 GM 念旁白，实时判断语气情绪，自动切换音景；玩家念咒语时，声音的情绪和强度决定施法成败。

## Product overview
- **Players**: 2–6（合作） · **Age**: 10+ · **Time**: 30–45 min
- **Win**: 集齐 5 个回声碎片（Echo Shards） · **Lose**: 全队士气归零
- **Core fantasy**: 你们是回声酒馆的冒险者，声音即魔法——念得越入戏，魔法越强。

## Components
| 组件 | 数量 | 说明 |
|---|---|---|
| 事件卡 Event cards | 40 | 10 种情绪 × 4，见 `data/cards.json`，可打印 `print/cards.html` |
| 咒语卡 Spell cards | 12 | 见 `data/spells.json` |
| 士气轨 Morale track | 1 | 0–20，任意计数器/硬币代替 |
| 回声碎片 Echo shards | 5+ | 玻璃珠/代币代替 |
| 宝藏代币 Treasure | 20 | 硬币代替 |
| 手机 Phone | 1 | 运行 GM 助手（麦克风情绪测试页 / 未来 App） |

## How the app listens
The phone runs the clean-room SER engine — **https://github.com/meganho456/echo-tavern-ser** (v0.2.0: emotion2vec+ backend + hybrid prosody fusion, 10 tones × 3 intensities). Live mic demo: https://meganho456.github.io/echo-tavern/mic-test.html — audio is analysed on-device, nothing is uploaded. The detected tone+intensity maps through codebook v3 to soundscape parameters (tempo/density/brightness/layers) and judges spellcasting.

## Multiplayer （多人联机版）
**[app/multiplayer.html](app/multiplayer.html)** — 每人一台手机，浏览器打开就能联机，不用装 App：
- 房主点「创建房间」得到 **4 字母房间码**，朋友输入房间码+昵称加入（2–6 人；房主也可单人测试）。
- 房主设备持有游戏状态并广播：碎片/士气/轮次/分数全员同步；**GM 每轮轮换**，事件卡旁白只显示在 GM 手机上，其他人看实时语气判定直播。
- 咒语阶段由下一位玩家施法；判定在说话者设备上完成（麦克风韵律分析或手动选语气），只把语气结果发给同房间的人，录音不出设备。
- 技术：PeerJS（WebRTC data channel + 免费云 broker），房主 id 为 `echo-tavern-<房间码>`；掉线后用同房间码+同昵称重连可恢复分数。联机不可用时页面会提示并链接回单机版 [app/index.html](app/index.html)。
- Live: https://meganho456.github.io/echo-tavern-tabletop/app/multiplayer.html

## Roadmap to Kickstarter
1. **Now**: print-and-play prototype (this repo) — playtest with family/friends, tune morale economy.
2. **Next**: Unity GM-assistant app (on-device SER, soundscape mixing, card scanning optional).
3. **Then**: art pass （小牙/酒馆 IP), blind playtests, print quotes.
4. **Kickstarter**: boxed edition （卡牌+代币+地图板块） + free app; stretch goals = expansion decks （海洋/雪山/亡灵）, bilingual cards.
   Do not manufacture before crowdfunding validates demand.

## License
Code: MIT. Rules/art licensing decision pending (consider CC BY-NC-SA for rules text to encourage fan expansions while reserving commercial print rights) — decide before Kickstarter. All card text in this repo is original writing.
