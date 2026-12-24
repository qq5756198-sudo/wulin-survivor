# 武林幸存者 · V105

地球被摆上拍卖台，搬货的历飞雨拿起了扳手。闯过五幕，偷学对手的招式，向白昼议长发起挑战。

**[进入游戏](https://raw.githack.com/qq5756198-sudo/wulin-survivor/f04b82a1451b294e823b4046195b0900641f7fcb/v104/dist/client/index.html)**　[第四幕测试](https://raw.githack.com/qq5756198-sudo/wulin-survivor/f04b82a1451b294e823b4046195b0900641f7fcb/v104/dist/client/index.html?stage=4)　[第五幕测试](https://raw.githack.com/qq5756198-sudo/wulin-survivor/f04b82a1451b294e823b4046195b0900641f7fcb/v104/dist/client/index.html?stage=5)　[挑战白昼议长](https://raw.githack.com/qq5756198-sudo/wulin-survivor/f04b82a1451b294e823b4046195b0900641f7fcb/v104/dist/client/index.html?stage=52)　[百怪图鉴](https://raw.githack.com/qq5756198-sudo/wulin-survivor/f04b82a1451b294e823b4046195b0900641f7fcb/v104/dist/client/foes.html?id=16&move=12&loop=1)

## 开发入口

| 目标 | 位置 |
| --- | --- |
| 查看当前工程和线上入口 | [当前工程](v104/) · [客户端](v104/dist/client/) · [主脚本](v104/dist/client/wulin-d3140307aa4e.js) |
| 改技能、战斗 AI 和角色动作 | [开发指南](docs/development.md) · [战斗代码](v104/release100/) |
| 改界面、特效、人物画风 | [V105 界面改造](v104/release105/README.md) |
| 查剧情、设计稿、角色对照图 | [文档目录](docs/README.md) · [版本沿革](docs/releases/history.md) |
| 平台登录（双人联机从 V105 起已取消） | [服务端源码](v104/worker/index.js) · [建表脚本](v104/drizzle/0000_twin_gates.sql) |
| 查看三幕版本 | [V69 原工程](https://github.com/qq5756198-sudo/wulin-survivor/tree/e53972c7ba84627c40bf183cc07779c8c4e87c2f) · [原版说明](docs/releases/README-V69.md) |

## 本地试玩

下载整个仓库并解压，或在终端执行以下命令。建议使用 Node.js 24 和系统自带的 tar，无需安装游戏依赖。

```sh
git clone https://github.com/qq5756198-sudo/wulin-survivor.git
cd wulin-survivor
npm run dev
```

打开 [本地首页](http://127.0.0.1:8799/)。第一次启动会从仓库内的归档还原历史脚本和旧版对照页素材，无需再下载。需要单独托管时，运行 `npm run restore` 后使用整个 `v104/dist/client/` 目录。双人房间和平台登录需要相应的后端。

根目录原有的 `wulin.html`、`build/`、`music/` 和 `tests/` 保留了 V69 的开发流程。当前版本 V105 也在 `v104/` 目录里，请从那里开始。请勿用旧版构建命令覆盖当前版本。

## 校验与测试

```sh
npm run restore
npm run build:client
npm test
```

`restore` 对照 V105 清单校验全部工程文件。自行修改代码后，清单会提示差异。要查素材来源和随包许可，请看[鸣谢](v104/dist/client/CREDITS.txt)和[字体许可](v104/dist/client/LICENSE-fusion-pixel.txt)。
