# 工程与测试指南

[回到文档目录](README.md) · [查看版本记录](releases/history.md)

## 在电脑上启动

从仓库根目录运行。已在 Node.js 24 下验证，运行环境需要有 `tar`，并支持 gzip 和 xz 解压。工程直接使用 Node.js 内置模块。

```sh
npm run dev
```

默认仅在本机监听 8799 端口。按 Ctrl+C 停止。页面需要使用 HTTP 加载素材。测试入口与正常游戏进度隔离。

| 入口 | 用途 |
| --- | --- |
| [首页](http://127.0.0.1:8799/) | 走完整开局、章节流程和正式存档 |
| [第四幕](http://127.0.0.1:8799/?stage=4) | 验证第 36 至 44 层的塔图、奇遇和首领 |
| [第五幕](http://127.0.0.1:8799/?stage=5) | 验证剧情、战斗及关卡交接 |
| [白昼议长](http://127.0.0.1:8799/?stage=52) | 直接进入第 52 层，检查三阶段决战 |
| [动作图鉴](http://127.0.0.1:8799/foes.html?id=16&move=12&loop=1) | 查看白昼议长的天光裁决，可切换招式、暂停和慢放 |
| [静态造型对照](http://127.0.0.1:8799/compare79.html) · [动态对照](http://127.0.0.1:8799/compare.html) | 查看历史美术与动作资料 |

## 代码入口

| 要修改的内容 | 从哪里开始 |
| --- | --- |
| 技能决策、预判和弹道 | [ai104.js](../v104/release100/ai104.js) 处理选招、侧移、出手前预判、投射物运动 |
| 预警、特效和碰撞 | [ink104.js](../v104/dist/client/foes100/ink104.js) 定义共享路径、命中检测和技能绘制 |
| 景深、主角招式、敌人蓄力与命中 | [battle104.js](../v104/release100/battle104.js) 控制地面、角色前后景和特效预算 |
| 战斗接入与构建 | [upgrade104.cjs](../v104/release100/upgrade104.cjs) 把新逻辑接到原游戏，[build.cjs](../v104/release100/build.cjs) 组合客户端 |
| 角色动作 | [人物绘制](../v104/release100/actors.js) · [分部位动作](../v104/dist/client/foes100/rig103.js) · [动作表](../v104/dist/client/foes100/motion.js) |
| 敌人天赋、界面 | [天赋与颜色](../v104/release100/talents.js) · [界面](../v104/release100/shell.js) |
| V105 界面、特效、美术 | [说明](../v104/release105/README.md) · [模块](../v104/release105/src/) · [对旧代码的改动](../v104/release105/patch/) |
| 第四幕 | [塔图和节点](../v104/release99/tower.js) · [塔图样式](../v104/release99/tower.css) |
| 第五幕 | [章节](../v104/release98/chapter.js) · [对白](../v104/release98/plot98.js) · [战斗](../v104/release98/combat.js) |
| 武学、声望遗物和存档 | [合招](../v104/release97/fusions.js) · [遗物](../v104/release97/relics.js) · [存档](../v104/release97/save.js) |

### 构建边界

V105 以 V104 主脚本 `wulin-3b05019d8a8c.js` 为基准，`npm run build:client` 会运行 [release105/build.cjs](../v104/release105/build.cjs)。

V104 以已经包含前期改动的 [V99.1 脚本](../v104/dist/client/wulin-08ef5fc9ae8c.js) 为基准，按既定顺序接入后续改动。基准文件参与校验，修改它会导致构建停止。编辑早期的 `release97` 至 `release99` 源文件后，需要把对应改动接入当前构建器。直接运行旧版打包命令可能将入口退回旧版本。

```sh
npm run build:client
npm test
```

发布时以 [index.html](../v104/dist/client/index.html) 引用的脚本为准。原始 V104 的主脚本为 `wulin-3b05019d8a8c.js`。如有新的代码改动，脚本名随内容更新，提交时一并保留新文件和首页引用。

### 技能改动的回归重点

- 观察玩家连续横移、贴近和远离三种情况。敌人可以调整选招，但已锁定的危险区应保持稳定。
- 同一条曲线同时驱动红色预警和伤害判定。检查冲锋、扇形分叉、反射弹与安全区，避免空白处受伤。
- 调整画质时先减少装饰性粒子，保留落点和弹体。检查伤害数字、天赋色标与 HUD 是否仍能看清。
- 站桩、弱配装和完整配装需分别测试。测试脚本中的无敌模拟只用于比较输出和阶段推进，不能用作玩家平均通关时间。

## 还原与校验

游戏直接使用的主脚本、基准脚本、图片、音乐和源码按路径存放。另有 22 个历史脚本、143 张旧版静态对照图、288 个动态对照文件，分别存放在 [archive](../v104/archive/) 的七个归档中。启动、构建或测试时会补齐缺少的归档文件，不覆盖已有文件。

在未修改的副本中运行 `npm run restore`。还原程序检查归档，并使用 [SHA-256 清单](releases/v105-files.sha256) 复核全部工程文件。发布后的本地改动会导致校验失败，保留改动后请在新的副本里比较。

`npm run restore:pdf` 单独还原原始画册。原件 SHA-256 为 `d3dd7fbcb8254bd1bec53bd89c10ea7de0ab450f6974e50998f2e22db1d40a93`。

## 服务端与部署

单人战斗、普通地图和本地存档可以直接在静态网页中运行。要部署纯单机版，请在还原完成后以 `v104/dist/client/` 作为站点根目录，保留各子目录和文件名。换域名不会自动带走浏览器中原域名的本地存档。

双人联机从 V105 起取消，以下只用于旧版本。双人房间通过 `/twin-gate` 交换房间状态，需要 [Worker](../v104/worker/index.js) 和 [数据库表](../v104/drizzle/0000_twin_gates.sql)。将数据库绑定为 `DB`。静态预览命令没有启动 Worker。

TapTap 登录使用 `/tap-login`，依赖服务端设置的 `TAP_APP_ID`、`TAP_APP_SECRET`、`TAP_H5_ORIGINS`。云存档还需要平台环境提供的接口。仓库内没有放入实际密钥、玩家存档或在线数据库。

如需自行构建完整托管目录，先把 [配置示例](../v104/.openai/hosting.example.json) 复制为同目录下的 `hosting.json`，填入自己的项目标识，再从仓库根目录执行以下命令。输出目录应为空，且位于 `v104/` 之外。

```sh
npm run restore
node v104/build.mjs ./local-output/dist
```

该命令仅在本地生成部署目录。构建不会自行更新线上游戏。
