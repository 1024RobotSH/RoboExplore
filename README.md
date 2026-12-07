# RoboExplore

RoboExplore 是一个面向机器人、控制理论、强化学习和具身智能的个人技术门户。项目使用 Astro、TypeScript、Tailwind CSS 和 JSON/Markdown 静态内容构建。

## 项目入口

- **在线地址：** [RoboExplore 个人技术门户](https://1024robotsh.github.io/RoboExplore/)
- **产品需求文档（PRD）：** [RoboExplore-PRD-v1.0.md](./docs/specs/RoboExplore-PRD-v1.0.md)
- **UI 设计文档：** [RoboExplore-DESIGN.md](./docs/specs/RoboExplore-DESIGN.md)
- **UI 设计稿与可点击原型：** [RoboExplore-UI设计稿.html](./docs/specs/RoboExplore-UI设计稿.html)
- **内容维护指南：** [CONTENT_GUIDE.md](./docs/CONTENT_GUIDE.md)

PRD 定义产品范围、功能和验收要求；UI 设计文档规定唯一视觉 Token；UI 设计稿用于查看页面示例与交互原型；内容维护指南说明如何编辑和发布网站内容。

## 功能范围

- 固定的深色框架与浅色内容区混合主题。
- 首页、专题、博客、资源导航、项目作品集、个人介绍和 404 页面。
- 专题合集可按章节组织多篇专题文章与资源。
- 博客分类、跨内容标签聚合和项目详情动态路由。
- 响应式桌面、平板和移动端布局。
- 移动端导航、资源筛选和站外链接示例弹窗。
- Pagefind 全文搜索，支持博客与专题文章的中文检索及 Ctrl/⌘+K 快捷键。
- 自动生成博客 RSS、Sitemap 和 Pagefind 搜索索引。
- 通过静态 JSON 和页面路由维护内容。
- 通过 GitHub Actions 自动构建并部署到 GitHub Pages。

> 专题文章、项目和资源仍包含演示数据，页面会以「示例」徽标标注。Blog 与专题文章中有三篇资料汇总文章为已发布内容，所引用的站外链接指向知乎；其余资源外链仍待核实，正式发布前请确认真实资料与版权。

## 当前内容

| 类型 | 数量 | 说明 |
| --- | --- | --- |
| Blog | 2 篇 | 1 篇演示文章 + 1 篇机器人学习资料汇总 |
| 专题文章 | 7 篇 | 控制理论方向文章（MPC、阻抗控制、状态估计及扩展阅读） |
| 专题 | 1 个 | 控制理论专题示例，4 个章节、7 篇文章和 1 个资源 |
| 项目 | 4 个 | 均为演示项目，已标注状态与示例徽标 |
| 资源 | 6 个 | 均为演示数据，站外链接待核实 |

已发布的非演示文章：

- [机器人学习资料汇总](./src/content/blog/机器人资料总结.md)
- [知乎控制理论学习资料汇总](./src/content/articles/控制理论学习资料汇总.md)
- [卡尔曼滤波学习资料汇总](./src/content/articles/知乎卡尔曼滤波.md)

## 页面路由

| 路由 | 说明 |
| --- | --- |
| `/` | 首页：技术方向、精选项目、最新文章与内容入口 |
| `/articles/[slug]/` | 专题文章详情，含所属专题、目录与相关内容 |
| `/topics/` | 专题合集列表 |
| `/topics/[slug]/` | 专题详情，按章节编排专题文章和资源 |
| `/blog/` | 博客列表与分类过滤 |
| `/blog/[slug]/` | 博客详情，含桌面/移动双 TOC 和相关阅读 |
| `/blog/category/[slug]/` | 博客分类聚合 |
| `/tags/[slug]/` | Blog 与专题文章跨集合标签聚合 |
| `/resources/` | 资源导航，前端分类筛选 |
| `/projects/` | 项目作品集 |
| `/projects/[slug]/` | 项目详情 |
| `/about/` | 个人介绍与外部平台链接 |
| `/rss.xml` | 博客 RSS（仅非草稿文章） |
| `/sitemap.xml` | 站点 Sitemap |

## Phase 4 验收记录

- 中文搜索回归词集 10/10 首位结果相关；搜索索引仅收录已发布的 Blog 和专题文章详情页。
- RSS 与 Sitemap 已在生产构建中生成并验证，草稿不会进入 RSS。
- 搜索弹窗、键盘操作、404 和 390px 移动视口已验证；移动端无横向溢出。
- Lighthouse 移动端 Performance 尚未实测：当前环境未提供 Lighthouse CLI，85+ 目标仍待测。

## 已确认的公开资料

- **显示名称：** 1024Robot
- **个人简介：** 人生如旅，步履不停，在机器人世界里探索前行！
- **技术关键词：** 机器人技术、控制理论、嵌入式开发
- **GitHub：** [1024RobotSH/RoboExplore](https://github.com/1024RobotSH/RoboExplore)
- **知乎：** 萧然（主页 URL 尚未提供，目前不生成外链）
- **微信公众号：** 1024Robot（主页 URL 尚未提供，目前不生成外链）
- **项目与内容：** 当前候选项目均为演示样例；Blog 与专题文章中有 3 篇知乎资料汇总文章，其他专题文章和资源仍含演示数据。
- **图片：** 控制理论资料汇总文章使用 `src/content/articles/Images/` 下的本地配图，发布前请确认使用授权。

产品范围和前置输入确认记录请参阅 [PRD Phase 0](./docs/specs/RoboExplore-PRD-v1.0.md#phase-0前置输入与决策确认)。

## 环境要求

- Node.js 22.23.4 或更高版本（GitHub Actions 工作流使用 Node.js 24）
- npm
- Git

## 本地开发

安装依赖并启动开发服务器：

```powershell
npm install
npm run dev
```

本地站点默认运行在：

```text
http://localhost:4321/RoboExplore/
```

项目地址和部署地址以 [astro.config.mjs](./astro.config.mjs) 中的配置为准。

## 常用命令

```powershell
npm run dev
npm run check
npm run build
npm run preview
```

- `npm run dev`：启动本地开发服务器。
- `npm run check`：检查 Astro 和 TypeScript 问题。
- `npm run build`：生成生产静态文件、RSS、Sitemap 和 Pagefind 搜索索引到 `dist/`。
- `npm run preview`：在本地预览生产构建。

## 目录结构

```text
.
├── .github/workflows/deploy.yml  # GitHub Actions Pages 部署工作流
├── docs/                         # PRD、设计文档和内容维护指南
├── public/                       # robots.txt、图标等公开静态资源
├── src/
│   ├── content/
│   │   ├── articles/             # 专题文章 Markdown
│   │   └── blog/                 # Blog Markdown
│   ├── data/                     # 分类、项目、资源和个人资料 JSON
│   ├── layouts/                  # 页面公共布局
│   ├── pages/                    # 首页和各路由页面
│   ├── styles/global.css         # 全局 Design Tokens 和页面样式
│   └── utils/                    # base 路径、slug 和相关内容解析工具
├── astro.config.mjs
└── package.json
```

主要数据文件：

- `src/data/taxonomy.json`：专题文章与资源分类注册表。
- `src/data/topics.json`：专题章节顺序及专题文章、资源引用。
- `src/data/projects.json`：项目作品集数据。
- `src/data/resources.json`：资源导航数据。
- `src/data/profile.json`：个人公开资料。

详细的页面文案、Markdown、图片、外部链接和发布维护说明，请参阅 [docs/CONTENT_GUIDE.md](./docs/CONTENT_GUIDE.md)。

## 部署到 GitHub Pages

当前配置使用 GitHub 项目仓库方式部署：

```text
https://1024RobotSH.github.io/RoboExplore/
```

部署前请确认仓库的 GitHub Pages 来源设置为 **GitHub Actions**：

1. 打开 GitHub 仓库。
2. 进入 **Settings → Pages**。
3. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。

然后推送到 `main` 分支：

```powershell
git add .
git commit -m "feat: initial RoboExplore website"
git push -u origin main
```

推送后，访问 GitHub 仓库的 **Actions** 页面查看部署状态。部署成功后，打开：

```text
https://1024RobotSH.github.io/RoboExplore/
```

自动部署工作流位于 [.github/workflows/deploy.yml](./.github/workflows/deploy.yml)。工作流会在以下情况运行：

- 有提交推送到 `main` 分支。
- 在 Actions 页面手动选择 **Deploy Astro site to GitHub Pages** 后运行。

## 发布前检查清单

- [ ] 已运行 `npm run check`。
- [ ] 已运行 `npm run build`。
- [ ] 已确认示例项目和示例状态已替换或移除。
- [ ] 已确认外部链接均由本人提供或核实。
- [ ] 已确认不公开单位内部信息、客户资料或工作机密。
- [ ] 已确认图片、文章和论文的使用权限。
- [ ] 已确认网站标题、简介和个人资料准确。
- [ ] 已确认桌面端和移动端页面无横向溢出。
- [ ] 已按 PRD 验证中文搜索回归词集。
- [ ] 已实测 Lighthouse 移动端 Performance，或记录尚未测量的原因。

## 添加 Blog 或专题文章

Blog Markdown 文件放置在 `src/content/blog/`，用于尚未归入专题的独立内容。

专题文章 Markdown 文件放置在 `src/content/articles/`，再通过 `src/data/topics.json` 加入对应专题章节。

博客文件示例：

```markdown
---
title: "文章标题"
description: "文章摘要"
pubDate: 2026-12-05
category: control-theory
tags:
  - MPC
draft: false
featured: true
readingTime: "8 分钟"
---

正文从这里开始。
```

专题文章文件示例：

```markdown
---
title: "专题文章标题"
description: "专题文章摘要"
category: control-theory
tags:
  - MPC
pubDate: 2026-12-05
draft: false
featured: false
readingTime: "7 分钟"
---

专题文章正文从这里开始。
```

分类只能使用：

```text
robotics
control-theory
reinforcement-learning
embodied-ai
simulation
```

专题文章对应 `/articles/<slug>/`。旧 `/knowledge/` 地址以及迁入专题的旧 Blog 文章地址保留静态迁移页并自动跳转。新增文件后运行 `npm run check` 和 `npm run build`；`draft: true` 的内容不会生成公开详情页或进入专题。
