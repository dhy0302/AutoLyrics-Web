# Auto Lyrics 官网（APP 介绍页）

Auto Lyrics 的开源项目展示页——从原来的 16:9 翻页演讲站（`../autolyrics-slides`，28 页、27 套转场）**重新排版**为适合浏览器直接打开、可被搜索、可在手机上阅读的纵向长页。

- 纯静态：HTML + CSS + 少量原生 JS，无构建步骤、零依赖
- 适配桌面 / 平板 / 手机（`@media` 断点 + `prefers-reduced-motion`）
- 截图全部为真机 1440 原生宽 JPEG，点击可放大灯箱
- 可一键部署到 Vercel（或 GitHub Pages / 任意静态托管）

## 目录

```
index.html          单页全部内容（导航 / 首屏 / 起因 / 定位 / 安装 / 功能 / 界面 / 取词 / 反馈 / 开源 / 问答 / 收尾 / 页脚）
styles.css          设计令牌与全部样式（亮色编辑杂志 × Apple HIG，绿色品牌强调 #1ed760）
main.js             灯箱、进场动效、数字滚动、导航高亮
assets/
  logo-192.png / logo-512.png
  fonts/            Bricolage Grotesque（标题）、JetBrains Mono（注脚）——自托管 woff2
  shots/            21 张真机截图（s0–s16、sp、f1/f2 反馈）
README.md
vercel.json         Vercel 静态配置（cleanUrls / 长缓存头）
.gitignore
```

## 本地预览

```bash
cd autolyrics-website
python -m http.server 5173
# 打开 http://127.0.0.1:5173
```

任何静态服务器都行（`npx serve` 亦可），不需要 `node server.mjs`（那是旧演讲站专用的）。

## 部署到 Vercel

方式 A（推荐）：把本目录推到 GitHub 仓库，在 Vercel 导入该仓库，**Framework Preset 选 `Other`**，Build Command 留空，Output Directory 保持默认（`.`）。之后每次 `git push` 自动重新部署。

方式 B：`vercel` CLI —— 在目录内执行 `vercel --prod`，按提示登录即可。

方式 C：GitHub Pages —— Settings → Pages → 选分支的 `/` 根目录。

`vercel.json` 已配置 `cleanUrls` 与 `assets/` 的长期缓存头，无需额外改动。

## 从旧版演讲站迁移过来改了什么

| 旧站（翻页演讲） | 新站（APP 介绍页） |
|---|---|
| 28 页 16:9 舞台，必须点键盘/圆钮翻页 | 单页纵向滚动，浏览器打开直接可读 |
| 27 套转场动画、Canvas 粒子、逐字擦亮 | 去掉全部全屏动效，只留轻量进场（可被 `prefers-reduced-motion` 关闭） |
| 每页自带 `.chrome` 页眉与页码 | 统一顶部导航（切糖），带锚点跳转与当前区块高亮 |
| 演讲口径（「下一页」「讲台上」） | 产品口径：是什么、为什么、功能、截图、下载、问答 |
| 每页自分散 | 统一 1180px 版心 + 5 个内容段落（soft/dark/white 交替） |

**保留了**：真机截图（21 张）、品牌绿 `#1ed760` 与亮色杂志风格、字体、全部核心事实与数据（五源、权重、八轮阈值、开源 8 项/22 项星数、真实反馈、常见问题）。

**删掉了**：翻页机制与转场、粒子、逐字擦亮、演讲者信息（「讲台上」「现场演示路线」）、开发过程时间轴与 CI 事故复盘、更新历史大表、架构目录树、开源许可长表等只有演讲现场才需要的页面。

## 数据来源

- 版本与安装包：GitHub `dhy0302/AutoLyrics` 最新 Release（v1.20.11 · build 302，release 约 2.3 MB）
- 功能与参数：仓库 `README_ZH.md`（五源、权重 0.55/0.25/0.20、八轮阈值、缓存有效期、三档精度等）
- 开源星数：旧站第 27 页（2026-12-26 GitHub API 实查）
- 用户反馈：用户提供的 QQ 群截图（原样展示）

## 许可

站点内容为 Auto Lyrics 项目介绍页；项目本身以 GPL-3.0-or-later 开源。截图中的歌曲/歌手信息属于各自版权方。
