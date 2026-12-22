# 武林幸存者

幸存者类肉鸽网页游戏：一个单文件 HTML（`wulin.html`），加上 `music/` 里的 25 首配乐。

在线版：https://claude.ai/artifact/HVvCP2CKKkMA6WyN2nGH91

## 目录

| 路径 | 内容 |
|---|---|
| `wulin.html` | 构建好的游戏，直接发布这个文件 |
| `music/` | 25 首配乐 mp3 和 `loops.json`（每首的循环长度） |
| `build/build3.py` | 构建入口。读 `wulin_v2.html`、`part_head3.html`、`part_render3.js`，再按顺序执行 `build/v10…v61_*_logic.py`，生成 `wulin.html` |
| `build/v*_*.js`, `build/v*_logic.py` | 各版本的游戏代码和打补丁脚本（后面的版本会包裹或覆盖前面的函数） |
| `build/sprites*.json` | 处理好的人物精灵图（原始像素素材包很大，没放进来） |
| `build/icons/` | 图标：`gmap.py`（汉字→图标名）、`skm.py`，`python3 gen.py` 生成 `icdata.js`；图标库在 `icons/vendor/`（@iconify-json/game-icons，CC BY 3.0） |
| `build/font_src/` | 像素字体 Fusion Pixel（OFL），构建时按用到的字做子集 |
| `build/music_src/` | 配乐生成器：`decode.py` 下载并解码民乐采样（FluidR3_GM），`songs.py` 渲染 25 首曲子 |
| `tests/` | Playwright 测试脚本 |

## 构建

需要 Python 3（`fonttools`、`brotli`）。

```bash
cd build
python3 build3.py          # 生成 ../wulin.html
```

重新生成配乐（需要 `numpy`、`scipy`、`ffmpeg`）：

```bash
cd build/music_src
python3 decode.py          # 第一次：下载并解码采样到 /tmp/mz/s
python3 songs.py           # 全部 25 首；也可以只写几个 id，如 python3 songs.py title boss1
```

## 测试

需要 Node 和 Playwright。把 `wulin.html` 复制到测试目录下改名 `g.html` 再跑：

```bash
cp wulin.html tests/g.html && cd tests
NODE_PATH=$(npm root -g) node t2.js     # 三幕首领回归
NODE_PATH=$(npm root -g) node t9.js     # 精英/宿敌提前过关
NODE_PATH=$(npm root -g) node sime.js 9 1 7 run1   # 机器人三幕连打，结尾打印被记下的程序错误
```

### 对比测试（整理代码用）

固定随机数和虚拟时钟，机器人按固定剧本打三幕，每秒记一次状态。同一份代码每次结果完全一样，改了 1% 伤害也能查出来。

```bash
RP_K=0.2 NODE_PATH=$(npm root -g) node replay.js g.html /tmp/old.json   # RP_K 越大打得越久，1 约 7 分钟
python3 rpcmp.py /tmp/old.json /tmp/new.json
```

## 发布

在线版是一个多文件网页：`index.html` = `wulin.html`，外加 `music/*.mp3` 这 25 个文件。直接双击本地的 `wulin.html` 也能玩，但浏览器不让本地网页读取 `music/`，配乐会退回到旧的实时合成音乐。

## 调试

- 程序出错时，画面右下角会亮一个小红点（橙色表示卡住后自动恢复过），点开能看到并复制错误日志。日志也存在浏览器的 `localStorage` 里（`wlxcz_errlog`）。
- 每局的武功、遗物和打到的层数记在 `localStorage` 的 `wlxcz_stats`，名册里的「统计」页能看。
