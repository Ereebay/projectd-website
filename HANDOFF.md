# HANDOFF — Project D 网站复刻

最后更新：2026-12-02
当前版本：Muse artifact `project-d-wang-zhan-fu-ke` v5（本仓库 `index.html` 为其自包含导出快照）

## 1. 项目是什么

复刻《头文字D》Fourth Stage 里高桥凉介做的 Project D 网站（动画中网址 `www.project.d`）。
最终形态不是纯手绘仿版，而是**以真实粉丝站 [projectd.ac](https://www.projectd.ac/) 的原站资源为底**重做，再增补菜单、车手卡、战绩表和圈速榜。

单文件静态站：直接用浏览器打开 `index.html`，或丢到任意静态托管（GitHub Pages 等）即可，无后端、无构建步骤。页面运行时不依赖任何接口。

## 2. 版本演进

- **v1（2026-11-16）1:1 怀旧版**：老浏览器/CRT 框、地址栏敲 `http://www.project.d` 的加载动画、深蓝灰底、6 行日文菜单（按功能补，非原画原文——原画菜单文字是糊的假字，无法复原）、21戦0敗战绩表、手绘关东地图。
- **v2（2026-11-16）**：按 projectd.ac 版式重绘：去 CRT 框、近黑单屏、英文菜单、7 县标注 + 16 个标记、峠详情弹窗、车手卡。
- **v3（2026-11-16）**：换用 projectd.ac 原站资源：原版 PROJECT. D 字标 SVG、原版关东地图 SVG（18 个 pinpoint）、`stroke.svg`、`bg-vector.svg`、原站字体；18 条峠数据从原站公开接口取回写死进页面。首轮质检发现准星压县名、IBARAKI 被裁，已修正。
- **v4（2026-11-16）**：箱根一带密集标记的手机端点击遮挡修正（原准星只作显示，中心叠透明点击圆，悬停变黄）。
- **v5（2026-11-20，当前）**：点击地图标记改为弹**圈速榜**（不再弹赛道信息）；全站日文清除，改为**中英双语**（英文为主、中文为次）。

Muse 内的修改方式：后续改版在 Muse 里对同一 artifact 做 edit，再重新 export 覆盖本仓库 `index.html` 并重新 snapshot push（本仓库不保留 Muse 内部的版本历史）。

## 3. 文件结构

```
index.html                  # 自包含单文件（内嵌字标/地图 SVG、18 条峠数据、圈速榜示例数据、笔刷与背景图）
HANDOFF.md                  # 本文件
README.md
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

## 5. 交互说明（v5）

- **地图 18 个 pinpoint**：点击 → 圈速榜弹窗（RANK / DRIVER / CAR / TIME / GAP / DATE，每峠 8 条；第 1 名整行黄色，前三名金/银/铜，藤原拓海与高桥启介的行带 PROJECT D 标）。弹窗头部只有峠名（英+中）、路线小图、一行长度 + STANDARD 标准时间参照；底部保留小号 Download AC Track 原链接。
- **TRACKS 列表**：点任意一条与点地图标记打开同一个圈速榜弹窗。
- **菜单**：TRACKS / CARS / TEAM / DRIVERS / RESULTS / CHALLENGE。RESULTS 为 21战0败战绩表（合计行黄色高亮）；CHALLENGE 为凉介式挑衅文案；页脚以 D = DREAM 点题。原站菜单其实只有 TRACKS / CARS 两项，CARS 在原站无实际内容，其余四项与车手卡为本复刻增补。
- **语言规则**：无日文。峠名、车手名、地图县名（用「县」不用「県」）、TRACKS 列表、车手卡、RESULTS、CHALLENGE 均为中英双语，英文为主、中文为次；车代号（AE86 / FD3S / FC3S / GT-R 等）不译。

## 6. 示例数据声明（重要）

圈速榜目前是 **SAMPLE 示例数据**，不是真实纪录：车手与车辆按各峠主场车队从剧情 roster 取（车辆为该车手剧情座驾），圈速以原站 `std_time` 为锚生成（榜首快 2%–5%，后续每名拉开 1–6 秒），日期为 2004 年夏季远征季。弹窗底部已明确标注。

接真实数据时：替换 `index.html` 内圈速榜的数据生成部分（ROSTERS / buildBoard）为真实成绩源（如自有 AC 服务器的圈速导出）即可，榜单结构不用动。

Download AC Track 链接为原站接口原址（ShareMods / RaceDepartment / Patreon / AssettoWorld / OneDrive 等），**未逐一验证有效性**，使用前请自查。

## 7. 版权与来源

- 地图、字标、笔刷、背景、峠数据与路线轮廓来自 projectd.ac，页面内已标注来源。
- 《头文字D》为重野秀一 / 讲谈社作品，Project D 为其剧情设定。
- 本仓库为个人复刻与学习用途，**建议保持私有**；若要公开发布，先考虑原站资源的授权问题（本仓库 `assets/` 里是原站原文件）。

## 8. 待办 / 下一步

- **首都高服务器版**（未做）：把内容换成自有 AC 首都高服务器——地图换首都高、战绩换服务器战绩、圈速榜接真实成绩。交互沿用 v5：点地图出圈速榜。
- 圈速榜接真实服务器成绩后去掉 SAMPLE 标注。
- 逐一验证 18 条 Download AC Track 链接是否仍有效。

## 9. 推送说明

本仓库由 Muse 通过 GitHub 连接器的 snapshot 方式推送（`github push-files`，UTF-8 文本、单次提交、无本地 Git 历史）。同步记录在仓库目录**之外**的相邻文件（`github-repo.muse-github-snapshot-sync.json`，不入仓）。后续更新：改完文件后重新跑同一条 push-files 路径，记录自动追加。
