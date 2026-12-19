# HANDOFF — Project D 网站复刻

最后更新：2026-12-19
当前版本：v6 极简单屏电影感版（`index.html` 已由原站美学 Theme A 预览定稿替换，约 693 KB）

## 1. 项目是什么

复刻《头文字D》Fourth Stage 里高桥凉介做的 Project D 网站（动画中网址 `www.project.d`）。
最终形态不是纯手绘仿版，而是**以真实粉丝站 [projectd.ac](https://www.projectd.ac/) 的原站资源为底**重做，再增补菜单、车手卡、战绩表和圈速榜。

单文件静态站：直接用浏览器打开 `index.html`，或丢到任意静态托管（GitHub Pages 等）即可，无后端、无构建步骤。页面运行时不依赖任何接口。

## 2. 版本演进

- **v1（2026-11-16）1:1 怀旧版**：老浏览器/CRT 框、地址栏敲 `http://www.project.d` 的加载动画、深蓝灰底、6 行日文菜单（按功能补，非原画原文——原画菜单文字是糊的假字，无法复原）、21戦0敗战绩表、手绘关东地图。
- **v2（2026-11-16）**：按 projectd.ac 版式重绘：去 CRT 框、近黑单屏、英文菜单、7 县标注 + 16 个标记、峠详情弹窗、车手卡。
- **v3（2026-11-16）**：换用 projectd.ac 原站资源：原版 PROJECT. D 字标 SVG、原版关东地图 SVG（18 个 pinpoint）、`stroke.svg`、`bg-vector.svg`、原站字体；18 条峠数据从原站公开接口取回写死进页面。首轮质检发现准星压县名、IBARAKI 被裁，已修正。
- **v4（2026-11-16）**：箱根一带密集标记的手机端点击遮挡修正（原准星只作显示，中心叠透明点击圆，悬停变黄）。
- **v5（2026-11-20）**：点击地图标记改为弹**圈速榜**（不再弹赛道信息）；全站日文清除，改为**中英双语**（英文为主、中文为次）。
- **v6（2026-12-19，当前）**：重做为极简单屏电影感版（沿用并提炼 projectd.ac 原站美学）：隐藏/移除左侧 6 项导航菜单、招募文案及下方 6 个下拉面板；桌面端锁定一屏（`100svh`），只留 `PROJECT. D` 字标与关东 18 峠地图；悬停准星弹出轻量浮签预览最快上山/下山时间；点击准星弹出极致纯粹的 4 要素弹窗（中英峠名、最快上山 & 最快下山纪录、原站 2 秒 `stroke-dashoffset` SVG 路线动态勾勒动画、可配置外链的「点击挑战」按钮）。同时内嵌全部 18 条路线 SVG（修复原 `fetch("assets/vectors/...")` 路径失效及离线 `file://` 问题），移除 12 处重复内联的 base64 `stroke.svg`，`index.html` 体积由约 4.4 MB 降至约 693 KB；修复点击准星后的默认焦点方框问题。

Muse 内的修改方式：后续改版在 Muse 里对同一 artifact 做 edit，再重新 export 覆盖本仓库 `index.html` 并重新 snapshot push（本仓库不保留 Muse 内部的版本历史）。

## 3. 文件结构

```
index.html                  # 自包含单文件（v6：内嵌字标/地图 SVG、18 条路线轮廓 SVG、18 条峠上/下山最快纪录示例数据、CHALLENGE_CONFIG 外链配置）
HANDOFF.md                  # 本文件
README.md
docs/plans/                 # 设计文档（2026-12-13 重设计方案）
.gitignore
assets/projectd-ac/         # projectd.ac 原站资源存档（2026-11-16 抓取）
  index.html                #   原站主页（内嵌字标 + 地图 SVG 的出处）
  style.css / script.js     #   原站样式与弹窗逻辑
  tracks.json               #   18 条峠接口数据的合并版
  api/*.json                #   每条峠的接口原始返回（18 个）
  resources/stroke.svg      #   菜单笔刷划线原图
  resources/bg-vector.svg   #   背景弧线原图
  vectors/*.svg             #   18 条峠的路线轮廓 SVG
```

未入仓的本地参考素材（PNG 二进制，snapshot 推送只接受 UTF-8 文本）：动画原画截图 `project-d-website.png`（1075×696，Initial D Wiki 的 "Team's website" 图）及 4 张局部放大图，存于 Muse 工作区 `~/workspace/initial-d-project-d/`。

## 4. 数据来源

projectd.ac 的公开接口（原站 `script.js` 里写死的）：

```
GET https://btbhmufmh7.execute-api.eu-north-1.amazonaws.com/v1/{pinpoint_id}
```

返回字段：`name`、`name_jp`、`description`、`rating`、`features`（JSON 字符串数组）、`length`、`std_time`、`home_turf`、`download`、`street_view`、`vector`（路线轮廓文件名，位于 `https://www.projectd.ac/resources/{vector}`）。

18 个 pinpoint id：`akina`、`akagi`、`myogi`、`usui`、`tsuchisaka`、`maze`、`sadamine`、`shomaru`、`irohazaka`、`momiji`、`enna`、`happogahara`、`tsukuba`、`yabitsu`、`nanamagari`、`hakone`、`tsubaki`、`nagao`。

刷新数据：逐个 curl 上述接口更新 `assets/projectd-ac/api/*.json` 与 `tracks.json`，再把新数据同步进 `index.html` 的内嵌数据（或在 Muse 里让 agent 重做一版后重新 export）。

## 5. 交互说明（v6）

- **单屏主界面**：无左侧菜单与下方下拉面板，桌面端一屏呈现 `PROJECT. D` 原版字标、关东 18 峠地图（保留 7 县中英标注与透明点击层 `#hitlayer`）、以及页脚 `D = DREAM` 与 `projectd.ac` 来源标注。
- **悬停预览（Hover）**：鼠标悬停任意准星，在旁弹出轻量浮签，直接显示峠名（英+中）以及 `▲ UPHILL`（最快上山）和 `▼ DOWNHILL`（最快下山）两个时间；自动避开视口上下左右边缘，不抢鼠标焦点。
- **点击弹窗（Click）**：点击任意准星弹出 4 要素弹窗（点遮罩 / `×` / `Esc` 关闭）：
  1. 峠名（英文主标 + 中文副标）
  2. 最快上山（`▲ UPHILL`）与最快下山（`▼ DOWNHILL`）双纪录（大号时间、车手英+中、车型；某方向为空时显示「暂无纪录」）
  3. 原站 2 秒 SVG 路线动态勾勒动画（`getTotalLength()` + `stroke-dashoffset`，点击路线图可重播，并遵循 `prefers-reduced-motion`）
  4. 「CHALLENGE · 点击挑战 ↗」外链按钮，由 `index.html` 顶部 `CHALLENGE_CONFIG` 控制（支持 `defaultUrl` 全局默认链接、单峠 `challengeUrl` 单独覆盖，以及 `openInNewTab` 开关以兼容 `acmanager://` 协议）。
- **无焦点残留框**：`.hitmark` 禁用了 `:focus` / `:focus-visible` 默认方框，鼠标点击后自动 `blur()`，键盘 Tab 聚焦时仅高亮准星本身与浮签。
- **语言规则**：无日文，中英双语（英文为主、中文为次）；车代号（AE86 / FD3S / FC3S / GT-R 等）不译。

## 6. 示例数据声明（重要）

每条峠的 `uphill` / `downhill` 最快纪录目前为**示例数据**，不是真实纪录。接真实数据时，只需替换 `index.html` 中 `<script>` 顶部的 `TRACKS`（保持 `uphill` / `downhill` 字段结构 `{ time, driverEn, driverCn, car }`，空纪录填 `null`）以及 `CHALLENGE_CONFIG.defaultUrl`（或各峠 `challengeUrl`）即可。

原版 v5 中从接口引用的 18 条 `Download AC Track` 链接仍存档在 `assets/projectd-ac/tracks.json` 与 `api/*.json` 中（未在 v6 弹窗中展示）。

## 7. 版权与来源

- 地图、字标、笔刷、背景、峠数据与路线轮廓来自 projectd.ac，页面内已标注来源。
- 《头文字D》为重野秀一 / 讲谈社作品，Project D 为其剧情设定。
- 本仓库为个人复刻与学习用途，**建议保持私有**；若要公开发布，先考虑原站资源的授权问题（本仓库 `assets/` 里是原站原文件）。

## 8. 待办 / 下一步

- 替换 `CHALLENGE_CONFIG.defaultUrl`（或各条峠的 `challengeUrl`）为真实的 AC 服务器直连（`acmanager://`）、Discord 或报名表单链接。
- 接入真实圈速成绩（替换 `TRACKS` 中的 `uphill` / `downhill` 示例数据）。
- **首都高服务器版**（未做）：把内容换成自有 AC 首都高服务器——地图换首都高、圈速换真实成绩，交互沿用 v6 悬停预览 + 点击弹窗。

## 9. 推送说明

本仓库由 Muse 通过 GitHub 连接器的 snapshot 方式推送（`github push-files`，UTF-8 文本、单次提交、无本地 Git 历史）。同步记录在仓库目录**之外**的相邻文件（`github-repo.muse-github-snapshot-sync.json`，不入仓）。后续更新：改完文件后重新跑同一条 push-files 路径，记录自动追加。
