# AGENTS.md

这是《武林幸存者》的源码仓库。**开始任何工作前，先完整读一遍 `HANDOFF.md`**：里面有作者定过的全部设定、偏好、不要做的事、待办，以及代码怎么改。

最要紧的规矩（详见 HANDOFF.md）：

- 用简单中文和作者交流，先说结果。
- 不要手改 `wulin.html`，它是构建产物。改 `build/` 下的源码，然后 `cd build && python3 build3.py`（需要 `pip install fonttools brotli`），看到 `syntax ok` 才算构建成功。
- 改函数直接改 `build/core/*.js` 或 `build/core/chain.js` 里的 `名字_vXX`，不要再加“保存旧函数再覆盖”的包裹层。
- `wulin_v2.html` 按行号切片读取，删内容时行数不能变。
- 测试：`cp wulin.html tests/g.html && cd tests && NODE_PATH=$(npm root -g) node t2.js`；不改玩法的重构用 `replay.js` + `rpcmp.py` 比对。
- 每个版本一个提交，信息写 `vNN: 改了什么`，`wulin.html` 一起提交。下一版是 v70。
- 不要在游戏里说出故事线名字；防秒杀用替身等可应对的玩法，不用硬性伤害上限；武功不加手动按键。
- 重新生成配乐前先看 HANDOFF.md 7.5 节，别覆盖掉作者喜欢的 b1a/b2a/b3a 战斗曲。
