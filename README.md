# AppShow

fanxu 的独立应用展示网站。首页是可扩展的应用目录，每个应用拥有独立介绍页；目前收录 **漫架阅读（SeeComics）** 与 **HappyVPN**，并提供 **数独园地** 的技术支持和隐私政策。

[查看正式版下载](#正式版下载)

## 内容与目录

```text
dist/
  index.html                 应用展示首页
  apps/sudoku/index.html     数独园地技术支持与联系邮箱
  apps/sudoku/privacy/        数独园地隐私政策（简中、繁中、英文、日文）
  assets/sudoku.css           支持页和隐私页共用的响应式布局
  assets/sudoku/icon.png      数独园地 iOS 版应用图标
  apps/manjia/index.html     漫架阅读介绍、真实界面、下载状态与常见问题
  apps/happyvpn/index.html   HappyVPN 中文介绍、下载与 Telegram 入口
  apps/happyvpn/en/          HappyVPN 英文介绍与英文开源声明
  assets/happyvpn.css        HappyVPN 蓝色品牌页面与响应式布局
  assets/happyvpn-download.js  首页和 HappyVPN 页的鸿蒙应用市场直达逻辑
  assets/manjia.css          站点共用的暖白视觉基础与漫架阅读介绍页布局
  assets/home.css            应用目录首页布局和响应式样式
  assets/site.css            原版页面样式，保留历史兼容
  assets/site.js             截图切换（键盘及无 JavaScript 降级）
  assets/favicon.svg         AppShow 标识
  assets/manjia/             漫架阅读品牌与商店截图
  assets/happyvpn/           HappyVPN 正式图标与品牌素材
```

网站为原生 HTML、CSS、JavaScript，无第三方运行依赖、外部字体、分析脚本或后端。`dist` 是直接维护的源码和发布目录，不是生成缓存，须提交到版本控制。所有站内链接使用相对路径，适用于站点根目录，也兼容 GitHub Pages 的 `/appShow/` 项目路径。

## 本地预览

在本仓库执行：

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

访问 `http://127.0.0.1:4173/`，漫架阅读独立页面为 `http://127.0.0.1:4173/apps/manjia/`。纯静态网站无需安装依赖或编译。

## 正式版下载

### 漫架阅读

| 已上架平台 | 商店下载 | 适用范围 |
| --- | --- | --- |
| Windows | [Microsoft Store](https://apps.microsoft.com/detail/9n62c3shvr6n?hl=zh-CN&gl=US) | Windows 版 |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.fanxu.seecomics) | Android 版 |
| HarmonyOS | [华为应用市场](https://appgallery.huawei.com/app/detail?id=com.fanxu.seecomics) | HarmonyOS 5 及以上的手机、平板和电脑 |
| iOS、iPadOS、tvOS | [美区 App Store](https://apps.apple.com/us/app/seecomics/id6848156887) · [港区 App Store](https://apps.apple.com/hk/app/%E6%BC%AB%E6%9E%B6%E9%96%B1%E8%AE%80/id6848156887) | iPhone、iPad 和 Apple TV 已在海外上架，中国大陆区暂未上架 |

- 鸿蒙下载区为 `apps/manjia/#harmonyos`。更换商店链接时同步更新首页的 `data-appgallery`、介绍页两处直链及 `dist/assets/manjia/appgallery.png`，并解码核对二维码。
- Apple 设备的下载区为 `apps/manjia/#ios`。更换链接时同步更新首页、介绍页首屏、下载区和 `dist/assets/manjia/appstore.png`，并解码核对二维码。
- macOS 原生版、Android TV 尚未发布。App Store 中的 iPad 版 Mac 兼容性说明不代表独立 macOS 版本已上架。
- Xbox 已由所有者明确纳入上架计划，目前尚未发布，不将 Windows 商店链接当作 Xbox 下载入口。
- 多平台适配不等于各平台已上架，也不代表云端自动同步。
- 不展示未确认的售价、发布日期、用户数量或评价；价格、地区和系统要求以商店页面为准。

新平台发布时，修改 `dist/apps/manjia/index.html` 中该平台卡片，将“尚未发布”替换为真实商店链接，同时更新首屏、下载区说明、FAQ、首页发布标签和本节。保留外链 `rel="noopener noreferrer"`。

### HappyVPN

- 正式名称为 **HappyVPN**，定位为独立开发的纯鸿蒙网络代理客户端。
- **正式版已在华为应用市场上架**，中国大陆以外的地区可直接免费下载和安装。[下载 HappyVPN](https://appgallery.huawei.com/app/detail?id=com.taoying.happyrocket)
- [中文页](https://fanxu1218.github.io/appShow/apps/happyvpn/)与[英文页](https://fanxu1218.github.io/appShow/apps/happyvpn/en/)通过顶部导航切换，各自使用独立的分享预览图。更新介绍、协议或开源声明时请同步两种语言。
- 电脑端的下载按钮进入官网扫码区，鸿蒙设备可直接打开应用市场。更换商店链接时需同步更新目录首页和中英文介绍页的 `data-appgallery`、下载区直链和 `dist/assets/happyvpn/appgallery.png`，解码核对目标地址。
- 中英文首屏和下载区均提供 Telegram 官方频道及交流群入口。更换邀请链接时请同步核对两页的两处入口。
- 应用目录和官网 `#download` 区域的「请我吃炸鸡」直接链接到 [爱发电主页](https://afdian.com/a/fanxu1218)，与正式版下载入口分开。
- 反馈邮箱为 `fanxu1218@hotmail.com`，QQ 群为 `591507333`。
- 品牌画面为正式素材的网页排版，不作为应用实拍。文案未宣称与 Shadowrocket 官方存在关联。

## 增加下一个应用

1. 在 `dist/apps/<应用英文标识>/index.html` 新增应用介绍页。
2. 将该应用素材放入 `dist/assets/<应用英文标识>/`，复用共享布局；用独立的 body 类名隔离品牌样式。
3. 在首页 `#apps` 新增一个应用条目，链接到独立页面，并更新应用数量。
4. 更新独立页面标题、描述、图标和下载状态，保持手机、平板及桌面可用。

## 素材与文案来源

见 [ASSETS.md](ASSETS.md)。首页与介绍页使用真实应用截图与已确认的品牌 Logo，统一采用暖白、简洁的视觉样式；截图里的作品为第一方虚构示例，不暗示应用内提供在线内容。产品文案依据 SeeComicsShare 当前 README、品牌说明及商店截图说明整理，未将内部计划、测试完成度、平台凭证或审核资料复制进网站。

## 发布

网站使用 GitHub Pages，发布目录为 `dist/`：

- 首页：https://fanxu1218.github.io/appShow/
- 数独园地： [技术支持](https://fanxu1218.github.io/appShow/apps/sudoku/) · [隐私政策](https://fanxu1218.github.io/appShow/apps/sudoku/privacy/)
- 漫架阅读：https://fanxu1218.github.io/appShow/apps/manjia/
- HappyVPN：https://fanxu1218.github.io/appShow/apps/happyvpn/
- [发布工作流](https://github.com/fanxu1218/appShow/actions/workflows/deploy-pages.yml)

仓库 Settings → Pages → Source 设为 **GitHub Actions**。推送到 `main` 且修改了网站、校验脚本或部署工作流时自动发布，也可从 Actions 手动运行。工作流先检查站内资源与 JavaScript 语法，再上传 `dist/` 并部署；README、素材来源说明和本地验收记录不进入网站发布目录。

提交前可运行：

```sh
python3 scripts/validate-site.py
node --check dist/assets/site.js
```

公开发布已获所有者授权；最新部署结果以仓库 `github-pages` 环境及工作流状态为准。
