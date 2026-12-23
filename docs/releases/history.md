# 开发沿革与版本索引

[返回文档](../README.md) · [开发指南](../development.md)

这里按原仓库提交、保留的开发资料和实际构建文件整理。相同版本可能有多次调整。没有记录的细节留空，当前工程以 V105 为准。

## 早期开发

| 提交 | 改动 |
| --- | --- |
| [V61](https://github.com/qq5756198-sudo/wulin-survivor/commit/8cf7acd1ad4d380082df97a5d326ca7450b32eee) | 把源码、生成脚本、音乐和测试收进同一仓库，保留每局统计及错误日志。 |
| [V62](https://github.com/qq5756198-sudo/wulin-survivor/commit/5f5dacfd4be3cd98d4cb01db0626d3917603723f) | 调整国风配乐和音量。 |
| [V62](https://github.com/qq5756198-sudo/wulin-survivor/commit/82e4d10450692de5e212e21a3662ba8a8c98616b) | 合招使用固定搭档，两门武功升到五重后才能合招。 |
| [V63](https://github.com/qq5756198-sudo/wulin-survivor/commit/194beb2d0b3d1ad341e180e1b784b54e0a00306f) | 主角招式增加分档亮度，调整手机与电脑镜头。 |
| [V64](https://github.com/qq5756198-sudo/wulin-survivor/commit/17f3285853509e4b79f214d574169e87e3580749) | 扩充五重变招与通用机制。 |
| [V65](https://github.com/qq5756198-sudo/wulin-survivor/commit/78408aae7ed17abf283c9948efb57dc129023239) | 调整开场与三幕战斗配乐的切换方式。 |
| [V66](https://github.com/qq5756198-sudo/wulin-survivor/commit/2fe82836f2af63644d43e12a179672e2d71ecb72) | 处理锁屏、来电和切换后台后的声音恢复。 |
| [V67](https://github.com/qq5756198-sudo/wulin-survivor/commit/a2d2982ea91b97a26b005ccf721f699d007b8ba5) | 重写首领对白和分幕开场。 |
| [V68](https://github.com/qq5756198-sudo/wulin-survivor/commit/f77875fd39533fe16447462b7ca2f99073bd3ce4) | 扩充宿敌、首领天赋和保命能力，调整首领镜头与栏位。 |
| [V69](https://github.com/qq5756198-sudo/wulin-survivor/commit/e53972c7ba84627c40bf183cc07779c8c4e87c2f) | 三幕战斗曲回到 V62 的版本，保留当前开场和按幕连续播放。 |

[当时的开发说明](README-V69.md)还记录了 Python 构建、素材处理、配乐生成与固定随机数回放的做法。

## 角色重绘和章节演进

| 阶段 | 开发记录 |
| --- | --- |
| V70–V73 | 从像素、高清方案到移动端布局。[主角与全员图稿](../README.md)保存了部分对照结果。 |
| V74–V76 | 制作百怪动态、招式及身法。造型演变可查看[重绘画册](../visual/武林幸存者-百怪重绘预览.pdf)。 |
| V79–V80 | 留下[九组角色对照图](../visual/V79/)、静态对照页和动态回放素材。 |
| V81–V83 | 货舱开场、赴会试炼、战斗图层及连战逻辑。 |
| V84–V89 | 第四幕擂台、敌人天赋、声望遗物、奇遇与战斗显示逐步接入。 |
| V90–V92 | 双人操作和同场战斗。V92 是后续单主角路线恢复时使用的工程版本。 |
| V93–V96 | 历史开发阶段。后续工程回到 V92 继续迭代，这四个中间版本未列为当前可运行内容。 |
| V97 | 合招、遗物、剧情、存档与平台准备。参见[商店文案和实录分镜](TapTap-V97.md)。 |
| V98 | 第五幕、白昼议长和心魔，含[28 组场景对白](../story/act5.md)。 |
| V99 / V99.1 | 第四幕天骄塔、分支和奇遇。V99.1 成为后续构建基准。 |
| V100–V101 | 后两幕角色和动作图鉴接入，调整作战界面与动作时机。 |
| V102 | 不同天赋按颜色显示，检查精英、首领、宿敌的天赋生成。 |
| V103 | 五幕角色分部位运动、攻击时机和受击表现。 |
| V104 | 敌人按距离和移动方向选招，加入弯曲轨迹、分层景深、金龙掌风和议长的攻击预警。 |

## V104 的 24 份客户端脚本

主入口只加载当前脚本。早期脚本保留用于历史核对和分阶段构建，不能仅靠切换文件名还原对应版本的全部页面。表中存档脚本可运行 `npm run restore` 还原到 `v104/dist/client/`。

| 版本 | 脚本文件 | 用途 |
| --- | --- | --- |
| V81 | `wulin-0240fef19499.js` | 存档 |
| V82 | `wulin-ae528f8d2d68.js` | 存档 |
| V82.1 | `wulin-538b5736e9ae.js` | 存档 |
| V82.2 | `wulin-b1d8d185edaa.js` | 存档 |
| V83 | `wulin-d146c7d22736.js` | 存档 |
| V84 | `wulin-49a6eedc6b25.js` | 存档 |
| V85 | `wulin-8b487644e77b.js` | 存档 |
| V86 | `wulin-faee515880ee.js` | 存档 |
| V87 | `wulin-5d9d0e679a73.js` | 存档 |
| V88 | `wulin-0f9799f6adb3.js` | 存档 |
| V89 | `wulin-a0fe2b9abb6e.js` | 存档 |
| V90 | `wulin-49b79e207056.js` | 存档 |
| V91 | `wulin-badbf886a1a4.js` | 存档 |
| V92 | `wulin-465d078f14c3.js` | 存档 |
| V97 | `wulin-ffd5f3f108e2.js` | 存档 |
| V98 | `wulin-335c3b2c3c61.js` | 存档 |
| V99 | `wulin-70ecb244908c.js` | 存档 |
| V99.1 | `wulin-08ef5fc9ae8c.js` | 构建基准 |
| V100 | `wulin-bad3a1310305.js` | 存档 |
| V100.1 | `wulin-8b557816763f.js` | 存档 |
| V101 | `wulin-fd7608412f68.js` | 存档 |
| V102 | `wulin-ebc6af978a22.js` | 存档 |
| V103 | `wulin-2913b752efe4.js` | 存档 |
| V104 | `wulin-3b05019d8a8c.js` | V105 的构建基准 |
| V105 | `wulin-23e7b23dcd55.js` | 当前入口 |

## V105

一到五幕的界面、字体、配色、技能特效、预警、地面、机关和人物画风统一成前三幕的卡通风，新增升级推荐、合招进度、躲法提示和伤害数字合并。单人玩法和数值与 V104 一致。双人联机取消，入口已拿掉。详见 [V105 说明](../../v104/release105/README.md)。

## 验证范围

本次整理时，从独立副本还原旧版资源，核对工程文件并执行 V104 构建、存档迁移、房间接口模拟、五幕战斗和角色动作测试。再次生成的脚本与线上文件一致。自动化测试不能代替手机真机、实际双机联机及平台登录验收。
