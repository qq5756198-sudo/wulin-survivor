# 黑漆描金 · 界面素材怎么来的（V126 做的底子，V127 重做了全部图标）

游戏里只用烘好的图。要改样子才需要来这里，平时 `npm run build:client` 用不到这些脚本。

| 脚本 | 做什么 | 出来的东西 |
| --- | --- | --- |
| `frames.py` | 画边框、按钮、图标格、地图铜牌、印章、回纹 | `dist/client/art105/ui126/` |
| `icons.py` | 按 `recipes.py` 的配方出图标（`gild.py` 上材料，`own.py` 是令牌、琴身这些底板）；武功和几样药用游戏里画好的彩图 | `dist/client/art105/ic126/`、`skin126/icons.json` |
| `fonts.py` | 按游戏里出现过的字裁四款字体 | `dist/client/fonts/` |
| `hero126.py` | 拿掉主角头上用代码画的红头带，马尾发绳染红 | `hero-rig.webp`、`hero-bust.webp` |
| `icon126.py` | 桌面图标、启动页头像、分享图 | `dist/client/icon/` |
| `collect.py` | 换素材时，从开源图标库里收图形 | `shapes.json`、`f3/` |

- `recipes.py` 写着每件遗物、每种节点、每个菜单的配方：用哪几件素材、什么材料、怎么拼。想给某件遗物换样子，改这里，再跑 `python3 icons.py`；用到了新素材，先跑 `collect.py`。只看一两件，用 `python3 icons.py r-dagou r-tulong`。
- 几选一的选项牌画哪张图，写在 `release105/src/39-options.js`：左边是选项原话，右边是图标名。改了选项的字，这里要一起改，漏了 `test-skin126.cjs` 会不通过。
- `shapes.json` 是收进来的矢量图形，`by` 写着作者；`f3/` 是微软 Fluent Emoji 的 3D 小图。许可见 `dist/client/LICENSE-ui-icons.txt`。
- 需要 Python 3，以及 `pillow numpy scipy opencv-python fonttools brotli`。跑完以后回到仓库根目录执行 `npm run build:client`，再执行 `node v104/release105/manifest.cjs`。

样式在 `release105/skin126/`：`base` 颜色和按钮，`page` 整页，`card` 几选一，`menu` 主菜单各页，`trip` 商队和地图，`fight` 触屏按钮，`late` 剧情、结算和后两幕，`short` 手机浏览器带地址栏时的矮屏，`move` 动效，`who` 人名题签和图标尺寸，`book` 两张独立图鉴页。样式里 `&` 代表 `#ui`。
