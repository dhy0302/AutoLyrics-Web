# Auto Lyrics 官网（APP 介绍页）

Auto Lyrics 的开源项目展示页——排版参照 [saltplayer.com](https://saltplayer.com/) 的「双栏圆角首屏 + 大标题 + 设备分组 + 图文长卡 + 三列细节网格 + 两列页脚」，全部换成 Auto Lyrics 的真实文案与真机截图。

- 纯静态：HTML + CSS + 少量原生 JS，无构建步骤、零依赖
- 中 / 英文切换（右上角 `中 / EN` 按钮，当前语言高亮）：整页文案、标题、SEO 元信息、图片说明与文档链接同步切换，选择记忆在 `localStorage.al-lang`，也可用 `?lang=en` / `?lang=zh` 直达指定语言（首次访问跟随浏览器语言）
- 亮色 / 暗色双主题（右上角切换，记忆在 localStorage）；主题色取自演讲站 `autolyrics-slides` 的浅绿底与品牌绿渐变（`#f4fbf6` / `#e7f8ee` / 渐变 `#dff5e7→#f3fbf0`、按钮 `#0a7d3a→#086c37`）
- 版本号自动同步：页面加载时请求 GitHub `releases/latest` API，更新「安装包」一行的版本名、构建号与 release APK 体积，缓存 5 分钟（`sessionStorage.al-release`）；请求失败或离线时回退到 HTML 里的静态版本号，发版后无需手动改站
- 版式骨架参照 Salt Player 官网的圆角卡片与留白节奏
- 适配桌面 / 平板 / 手机（600 / 840 / 1200 断点 + `prefers-reduced-motion`）
- 截图全部为真机 1440 原生宽 JPEG，点击可放大灯箱
- 可部署到 Vercel（或 GitHub Pages / 任意静态托管）

## 目录

```
index.html     单页内容（导航 / 首屏 / 为什么还需要 Auto Lyrics（Spotify 对照）/
               在你的设备上听 / 持续打磨逐字同步 / 歌词页与桌面悬浮窗 /
               五源取词与开源 / 真实反馈 / 页脚）
styles.css     设计令牌与全部样式（浅绿亮色 + 暗色，半径 28/48，响应式）
main.js        中英文词条字典与切换、明暗主题切换、灯箱预览、GitHub Release 版本号自动同步
assets/
  logo-192.png / logo-512.png
  fonts/        Inter 展示字体、JetBrains Mono 等宽字体——自托管 woff2
  shots/        21 张真机截图（s0–s16、sp、f1/f2 反馈）
README.md
vercel.json    Vercel 静态配置（cleanUrls / 长缓存头）
.gitignore
```

本地预览：`cd autolyrics-website && python -m http.server 5173`，打开 `http://127.0.0.1:5173`。

## 部署到 Vercel

导入 GitHub 仓库 `dhy0302/AutoLyrics-Web`，**Framework Preset 选 `Other`**，Build Command 留空，Output Directory 保持默认（`.`）。之后每次 `git push` 自动重新部署。也可在目录内用 `vercel --prod`。

## 排版参照 saltplayer.com 的具体对应

| Salt Player 官网 | Auto Lyrics 官网 |
|---|---|
| 「高山仰止，律动非凡 / 百万用户选择的本地音乐播放器品牌」 | 「歌词随声，逐字可见 / 不绑定播放器的开源安卓自动歌词工具」 |
| 双栏拼接圆角首屏（左文案 + 右手机 + 抽象色块） | 同结构，右栏放 s0 歌词页 |
| 「在你的设备上听」+ 手机平板 / 电脑两张分组卡 | 同布局：手机与平板 / 播放来源与显示；前置「为什么还需要 Auto Lyrics」对照 Spotify 自带歌词的局限 |
| 「从 2020 年起，持续打磨本地播放」+ 大图文卡 + 三列细节 | 「从 2026 年起，持续打磨逐字同步」+ 后台保活 + 五源/精度/流光三列 |
| 「曲库与逐字歌词」两张彩色图文长卡 | 「歌词页与桌面悬浮窗」两张图文长卡（s6、s7、s8） |
| 「开源组件、创意工坊与开发预览」+ 两列细节 | 「五源取词、开源组件与真实反馈」+ 两列细节 |
| 简洁两列页脚与版权行 | 同结构，链接指向 Auto Lyrics / 许可 / SaltUI / Miuix / 文档 |

## 链接策略

- 只保留有明确落点的链接：下载类指向 GitHub Releases（`/latest` 或全部版本），文档类在中文版指向 `README_ZH.md` 对应章节、英文版指向 `README.md` 对应章节；不再放只能落回仓库首页的模糊锚点
- 每个 README 锚点都按 GitHub 实际渲染的标题 id 核对过（如 `#后台自愈无需手动干预`、`#快速开始三步权限`）；说明内容在 README 里没有对应章节的卡片（如 App 内「歌词源」排查页）不放链接
- 发布记录指向 `CHANGELOG.md`，反馈指向仓库 `Issues`，页脚补充文档链接与许可证

**文案与数据均来自 `AutoLyrics/README_ZH.md`、`CHANGELOG.md` 与 GitHub Releases**：版本号与 APK 体积运行时自动获取（当前 v1.20.14 build 305、release 约 2.3 MB），Android 8.0+、五源 QQ→网易云→酷狗→酷我→Lrclib、0.55/0.25/0.20、八轮阈值 1.00→0.70、退避 3/10/30/60/120 秒、200/100/50 ms 三档精度、8 个核心依赖 Apache-2.0（152,983★）/ 22 项（302,175★）、真实用户反馈截图。

## 许可

站点内容为 Auto Lyrics 项目介绍页；项目本身以 GPL-3.0-or-later 开源。截图中的歌曲/歌手信息属于各自版权方。排版风格参照 Salt Player 官网，未复制其任何代码或图片资源。
