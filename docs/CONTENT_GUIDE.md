# RoboExplore 内容维护指南

**适用版本：** V1.5（专题合集与直接内容列表修订）\
**最后更新：** 2026-12-09\
**维护范围：** `src/content/` 下的 Markdown、`src/data/` 下的 JSON、页面文案、图片和外部链接。

本文档回答三个问题：

1. 一段内容应该放在专题、Blog、资源还是项目里。
2. 新增或修改内容时具体改哪些文件、填哪些字段。
3. 资源链接如何跳转、大量资源如何归纳，以及发布前如何检查。

修改完成后，至少运行 `npm run check` 和 `npm run build`，再提交推送。

------------------------------------------------------------------------

## 1. 先理解四类内容

RoboExplore 的内容分为四类，边界如下：

| 类型 | 定义 | 存放位置 | 页面 |
|---|---|---|---|
| 专题 Topics | 学习路径的编排层；普通专题由章节组成，合集可包含一层子专题 | `src/data/topics/<topic-id>.json` | `/topics/`、`/topics/[slug]/` |
| 专题文章 Articles | 归属于某个学习主题的知识点正文 | `src/content/articles/` | `/articles/[slug]/` |
| Blog | 暂时无法归入专题的独立文章、经验分享和零散记录 | `src/content/blog/` | `/blog/`、`/blog/[slug]/` |
| 资源 Resources | 外部学习资源条目，只记录链接、分类和元信息，不复制正文 | `src/data/resources.json` | `/resources/` |
| 项目 Projects | 自己开发并公开在 GitHub 的项目作品 | `src/data/projects.json` | `/projects/`、`/projects/[slug]/` |

### 1.1 关键规则

- 专题只是编排层，不承载正文；正文始终是专题文章或 Blog。
- 一篇文章可以被多个专题引用；同一专题内不能重复引用同一项内容。
- 没有被任何专题引用的专题文章仍会生成详情页，并进入标签、搜索和 Sitemap，但不会出现在专题阅读路径中。这类内容优先放 Blog。
- 资源是外部链接条目，不复制正文；专题可以引用资源，资源同时出现在资源导航中。
- 项目必须是自己开发的作品，优先提供公开 GitHub 仓库地址。
- 同一内容只放一处，不要在 Blog 和专题文章中重复发布。

### 1.2 内容放置决策

按顺序判断：

1. 内容是否为自己编写的正文？
   - 否，是外部网站、课程、论文或工具 → 放 Resources。
2. 内容是否为自己的代码项目或作品？
   - 是 → 放 Projects。
3. 正文是否属于一个可以排序、可以持续扩展的学习主题？
   - 是 → 放专题文章，并在对应的 `src/data/topics/<topic-id>.json` 中加入普通专题的目标章节，或合集目标子专题的 `items`。
4. 正文是否暂时无法归入专题？
   - 是 → 放 Blog。

不确定时，先放 Blog；等主题稳定后再迁移到专题文章。

------------------------------------------------------------------------

## 2. 项目与网站地址

仓库地址：

```text
1024RobotSH/RoboExplore
```

公开地址：

```text
https://1024robotsh.github.io/RoboExplore/
```

本地开发地址：

```text
http://localhost:4321/RoboExplore/
```

启动本地开发服务器：

```powershell
npm install
npm run dev
```

------------------------------------------------------------------------

## 3. 修改前的基本流程与安全边界

1. 确认修改内容在公开范围内。
2. 不公开单位内部结构、客户信息、工作机密、未核实履历或未授权成果。
3. 不填写虚构的项目状态、图片、文章、论文或外部地址。
4. 修改后运行检查与构建：

```powershell
npm run check
npm run build
```

5. 无误后提交并推送：

```powershell
git add .
git commit -m "docs: update website content"
git push
```

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。

------------------------------------------------------------------------

## 4. 修改普通网页文案

普通页面文案直接修改 Astro 页面文件。

| 页面 | 文件 |
|---|---|
| 首页 | `src/pages/index.astro` |
| 专题列表 | `src/pages/topics/index.astro` |
| 专题详情 | `src/pages/topics/[slug].astro` |
| 专题文章详情 | `src/pages/articles/[slug].astro` |
| 博客首页 | `src/pages/blog/index.astro` |
| 资源导航 | `src/pages/resources/index.astro` |
| 项目列表 | `src/pages/projects/index.astro` |
| 个人介绍 | `src/pages/about.astro` |
| 404 页面 | `src/pages/404.astro` |

公共布局：

```text
src/layouts/MainLayout.astro
```

全局颜色、字体、间距和组件样式：

```text
src/styles/global.css
```

不得自行增加未在设计规范中定义的主题、颜色或字体。文案和样式属于公共组件时，优先修改布局或公共样式，不要把相同代码复制到多个页面。

------------------------------------------------------------------------

## 5. 专题：把多篇文章组织成学习路径

### 5.1 数据结构

专题数据按“一顶层专题/合集一文件”维护：

```text
src/data/topics/
├── blogger-sharing.json
├── control-theory-learning.json
├── robot-motion-control.json
└── robot-simulation-platform.json
```

新增顶层专题时直接创建新的 JSON 文件；新增子专题时编辑父合集的 `children`。构建时会自动读取 `src/data/topics/*.json`。

每个顶层专题或合集包含：

- `id`：节点唯一标识，使用小写英文 slug，同时作为 `/topics/<id>/` 的路径；父子节点 ID 均全局唯一。
- `order`：顶层节点在列表中的排序，必须全局唯一；子专题不设置 `order`。
- `title`：专题、合集或子专题标题。
- `description`：节点简介。
- `draft`：草稿状态。
- `example`：是否为示例内容。
- 普通专题使用 `sections`：章节数组，至少一个章节。
- 合集使用 `children`：子专题数组，至少一个子专题；每个子专题直接通过 `items` 维护有序文章和资源，不再设置章节。
- 同一节点不能同时拥有 `sections` 和 `children`；子专题只能包含 `items`，不能包含 `sections` 或 `children`。
- 普通专题的每个章节包含 `id`、`title`、可选的 `description` 和有序的 `items`。
- `items` 中每一项的 `type` 只能是 `article` 或 `resource`，`id` 对应 Astro 生成的文章 ID（由文件名归一化，通常为小写）或资源 ID。

示例：

```json
{
  "id": "robot-motion-control",
  "order": 2,
  "title": "机器人运动控制",
  "description": "从基础知识到实践资料的专题路径",
  "draft": false,
  "example": false,
  "sections": [
    {
      "id": "basics",
      "title": "基础知识",
      "description": "入门概念与基础文章",
      "items": [
        { "type": "article", "id": "your-article-slug" },
        { "type": "article", "id": "another-article-slug" }
      ]
    },
    {
      "id": "reference-resources",
      "title": "参考资源",
      "description": "外部课程与文档",
      "items": [
        { "type": "resource", "id": "your-resource-id" }
      ]
    }
  ]
}
```

合集示例（文章和资源直接放在子专题的 `items` 中）：

```json
{
  "id": "robot-simulation-platform",
  "order": 3,
  "title": "机器人仿真平台",
  "description": "机器人仿真平台的学习路径",
  "children": [
    {
      "id": "mujoco-simulation",
      "title": "MuJoCo 仿真",
      "description": "MuJoCo 学习路径",
      "items": [
        { "type": "article", "id": "01-mujoco入门与环境搭建" }
      ]
    }
  ]
}
```

合集和子专题使用扁平 URL：`/topics/robot-simulation-platform/` 展示子专题入口，`/topics/mujoco-simulation/` 直接展示有序文章和资源列表，不提供章节目录。

### 5.2 新增专题步骤

1. 先准备好专题文章，文章放在 `src/content/articles/`，并确认能够单独生成 `/articles/<id>/` 页面。
2. 确认需要引用的资源已经存在于 `src/data/resources.json`。
3. 判断归属层级：新增顶层普通专题时新建 `<topic-id>.json`；新增子专题时编辑父合集文件，在 `children` 中追加子专题；已有子专题新增文章时只更新它的 `items`。
4. 顶层节点设置全局唯一的 `id` 和 `order`；子专题设置全局唯一的 `id`，不设置 `order`，直接在 `items` 中按顺序引用文章或资源；普通专题仍按章节填写 `id`、`title`、`description` 和 `items`。
5. 运行 `npm run check` 和 `npm run build`。
6. 打开 `/topics/`、父合集和目标子专题页面，检查子专题卡片、直接内容列表、文章链接、资源链接和文章页归属导航；普通专题还要检查章节卡片与锚点。

### 5.3 排序与公开规则

- 顶层专题列表顺序由 `order` 决定，`order` 必须全局唯一。
- `children` 的数组顺序就是父合集页面的子专题顺序。
- 子专题的 `items` 数组顺序就是页面文章和资源顺序。
- 普通专题的 `sections` 数组顺序就是页面章节顺序，每个章节内 `items` 的数组顺序就是条目顺序。
- 普通专题的章节 `id` 在专题内必须唯一，用于专题页锚点和文章侧边栏分组。
- 专题文章的 `order` 字段只是参考值，不参与专题排序；顶层专题顺序以专题文件的 `order` 为准。
- `draft: true` 的顶层节点不会出现在专题列表、文章回链和 Sitemap 中；草稿子专题不会生成页面，父合集仍只展示公开子专题。
- 公开合集必须至少包含一个公开子专题；公开叶子专题只能引用已发布（`draft: false`）的专题文章。
- 引用的文章或资源不存在、文章未发布、同一叶子专题内重复引用、节点 ID/顶层排序/普通专题章节 ID 重复，都会导致构建报错。
- `example: true` 的专题会显示示例标识。
- 普通专题保持“专题 → 章节 → 文章/资源”；合集统一为“合集 → 子专题 → 文章/资源”。子专题直接列出有序内容，不按基础、进阶等再次划分章节，也不能继续嵌套。

### 5.4 专题引用资源

- 资源通过 `{ "type": "resource", "id": "资源 ID" }` 引用。
- 只有资源 URL 已核实且 `example: false` 时，专题页才提供可点击的外部链接。
- URL 为空或仍为示例资源时，只显示资源名称、简介和“链接待核实”提示，不生成空链接。
- 资源不需要复制到文章中，继续在 `resources.json` 维护一份即可。

------------------------------------------------------------------------

## 6. 专题文章

### 6.1 文件位置与 URL

专题文章放在：

```text
src/content/articles/<slug>.md
```

文件名会由 Astro 的 glob loader 归一化为文章 ID：英文会转成小写，空格等字符会被处理，中文保留。例如：

```text
src/content/articles/Day01-Mujoco安装.md
→ 文章 ID：day01-mujoco安装
→ 地址：/RoboExplore/articles/day01-mujoco安装/
```

因此专题文件中引用的文章 `id` 必须填写归一化后的 ID，而不是磁盘文件名本身。建议文件名直接使用小写英文和中文组合，例如 `day01-mujoco安装.md`，减少大小写不一致。已经发布的内容不要随意改文件名，否则旧链接会失效；确需修改时按 §6.5 处理。

### 6.2 Frontmatter 字段

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `title` | string | 是 | 文章标题 |
| `description` | string | 是 | 文章摘要 |
| `category` | string | 是 | 分类 ID，见 §8 |
| `tags` | string array | 否 | 标签 |
| `pubDate` | date | 是 | 创建或发布日期 |
| `updatedDate` | date | 否 | 更新日期 |
| `order` | number | 否 | 参考排序值，不决定专题顺序 |
| `draft` | boolean | 是 | 草稿状态 |
| `featured` | boolean | 否 | 是否精选 |
| `example` | boolean | 否 | 是否为演示占位内容 |
| `readingTime` | string | 否 | 阅读时间，例如 `"8 分钟"` |
| `related` | string array | 否 | 关联条目，格式为 `blog:slug` 或 `article:slug` |

示例：

```markdown
---
title: "状态估计与卡尔曼滤波"
description: "从噪声观测中估计系统状态"
category: control-theory
tags:
  - 状态估计
  - 卡尔曼滤波
pubDate: 2026-12-05
updatedDate: 2026-12-05
order: 2
draft: false
featured: false
example: false
readingTime: "7 分钟"
related:
  - article:model-predictive-control
  - blog:mpc-introduction
---

专题文章正文从这里开始。
```

### 6.3 正文能力

- 支持 Markdown 和 MDX（`.md` / `.mdx`）。
- 支持代码高亮、行内公式 `$...$` 和独立公式块 `$$...$$`；普通美元价格写成 `\$42.99`，避免被误解析为公式。
- 标题会自动生成桌面目录和移动端折叠目录，并按 `h2`–`h6` 层级自动编号；不要在标题文字前再写 `1.1`、`Step1:` 等手工编号。
- 正文图片建议放在 `src/content/articles/Images/`，使用相对路径引用，见 §12。
- `related` 只能引用已发布的 Blog 或专题文章，无效引用会导致构建报错。

### 6.4 新增专题文章步骤

1. 在 `src/content/articles/` 新建 `<slug>.md`。
2. 填写 Frontmatter，确认 `category` 是有效分类 ID，`draft` 为 `false`。
3. 编写正文，检查标题层级、公式、代码和图片。
4. 普通专题在目标章节的 `items` 中加入 `{ "type": "article", "id": "<slug>" }`；合集则在目标子专题的 `items` 中加入，不再划分子章节。
5. 运行 `npm run check` 和 `npm run build`。
6. 检查 `/articles/<slug>/`、所属专题页和标签页。

> 新建文章后若没有加入任何专题，详情页仍会生成，但不会出现在专题阅读路径中。正式内容应尽量归入专题；确实无法归入时改放 Blog。

### 6.5 重命名或迁移已发布文章

发布后的文章 URL 应保持稳定。确需重命名、迁移或把 Blog 提升为专题文章时：

1. 移动或重命名 Markdown 文件。
2. 同步修改 `src/data/topics/*.json`、其他文章的 `related` 引用和相关链接。
3. 为旧地址添加静态迁移页：
   - 旧 Blog 地址：在 `src/pages/blog/[slug].astro` 的 `migratedBlogPosts` 数组中追加旧 slug、标题和新的 `redirectTo`。
   - 旧 Knowledge 地址：在 `src/pages/knowledge/[slug].astro` 的 `legacyKnowledgeSlugs` 数组中追加旧 slug。
4. 迁移页会输出 `meta refresh`、指向新地址的 canonical 和 `noindex`，帮助旧链接跳转且不污染搜索索引。
5. 运行构建后，分别访问旧地址和新地址，确认跳转正常。

不要直接删除旧地址；只要外部平台或历史文章仍可能引用旧链接，就应保留迁移页。

------------------------------------------------------------------------

## 7. Blog：零散独立文章

### 7.1 何时使用 Blog

Blog 用于：

- 暂时无法归入任何专题的独立文章。
- 经验分享、问题记录、阶段性总结和技术观点。
- 还不确定是否能形成系列的内容。

如果文章已经属于一个可排序、可扩展的学习主题，应优先放专题文章，而不是 Blog。

Blog 与专题文章的差异：

| 对比项 | Blog | 专题文章 |
|---|---|---|
| 是否进入专题阅读路径 | 否 | 是，需在专题文件引用 |
| 页面地址 | `/blog/<slug>/` | `/articles/<slug>/` |
| RSS | 进入 RSS | 不进入 RSS |
| 标签聚合 | 参与 | 参与 |
| 全文搜索 | 参与 | 参与 |

### 7.2 文件位置与 Frontmatter

Blog 文件放在：

```text
src/content/blog/<slug>.md
```

示例：

```markdown
---
title: "一次机器人调试记录"
description: "记录一次控制参数调试过程"
pubDate: 2026-12-08
updatedDate: 2026-12-08
category: control-theory
tags:
  - 调试
  - 控制
draft: false
featured: false
example: false
readingTime: "6 分钟"
related:
  - article:impedance-control
---

正文从这里开始。
```

字段与专题文章基本一致，但不使用 `order` 作为专题排序依据。

### 7.3 新增 Blog 步骤

1. 在 `src/content/blog/` 新建 `<slug>.md`。
2. 填写 Frontmatter。
3. 编写正文并检查图片、公式和链接。
4. 运行 `npm run check` 和 `npm run build`。
5. 检查 `/blog/`、`/blog/<slug>/` 和 RSS。

### 7.4 从 Blog 迁移到专题文章

1. 把 Markdown 文件从 `src/content/blog/` 移到 `src/content/articles/`。
2. 在 `src/data/topics/<topic-id>.json` 中加入文章引用。
3. 修改其他内容的 `related` 引用（如 `blog:old-slug` 改为 `article:new-slug`）。
4. 在 `src/pages/blog/[slug].astro` 的 `migratedBlogPosts` 中加入旧地址跳转。
5. 运行构建，检查旧 Blog 地址和新专题文章地址。

### 7.5 RSS 与标签

- 博客 RSS 地址：`https://1024robotsh.github.io/RoboExplore/rss.xml`。
- RSS 只包含已发布的 Blog，不包含专题文章。
- 标签页聚合 Blog 和专题文章，标签由文章 Frontmatter 中的 `tags` 自动生成。
- `draft: true` 的 Blog 不进入列表、RSS、标签、搜索和 Sitemap。

------------------------------------------------------------------------

## 8. 分类、标签与 slug

### 8.1 分类注册表

分类唯一数据源：

```text
src/data/taxonomy.json
```

当前分类：

| ID | 英文名 | 中文名 | scope |
|---|---|---|---|
| `robotics` | Robotics | 机器人学 | both |
| `control-theory` | Control Theory | 控制理论 | both |
| `reinforcement-learning` | Reinforcement Learning | 强化学习 | both |
| `embodied-ai` | Embodied AI | 具身智能 | both |
| `simulation` | Simulation | 仿真平台 | both |
| `courses` | Courses | 课程 | resources |
| `papers` | Papers | 论文 | resources |
| `tools` | Tools | Tools | resources |

`scope` 含义：

- `articles`：仅专题文章使用。
- `resources`：仅资源使用。
- `both`：专题文章和资源共用。

### 8.2 分类选择规则

- Blog 和专题文章的 `category` 使用 5 个共享领域分类：`robotics`、`control-theory`、`reinforcement-learning`、`embodied-ai`、`simulation`。
- 新增资源统一使用上述 5 个领域分类，保证与专题文章使用同一套领域语言。
- `courses`、`papers`、`tools` 是资源专用分类，当前保留但未用于资源数据；新增资源不要用它们替代 `type`，避免“分类”和“资源形态”重复表达。
- `category` 只能填写注册表中的 `id`，不能填写英文显示名或中文名。
- 新增分类前先修改 `taxonomy.json`，再更新使用该分类的内容。

新增分类示例：

```json
{
  "id": "new-category",
  "enLabel": "New Category",
  "zhLabel": "新分类",
  "slug": "new-category",
  "scope": "both",
  "description": "分类说明"
}
```

### 8.3 标签

- 标签由文章 Frontmatter 的 `tags` 自动生成聚合页。
- 标签是自由文本，建议复用已有标签，避免同义词分裂。
- 每篇文章建议 2–5 个标签，标签应描述具体主题，不要重复分类或资源形态。
- 英文标签会转为小写短横线形式；中文标签保留原文并进行 URL 编码。
- 标签页同时聚合 Blog 和专题文章。

### 8.4 slug 规则

- Blog 和专题文章的文件名就是 URL slug，发布后应保持稳定。
- 专题 `id`、资源 `id`、项目 `id`/`slug` 使用小写英文和连字符，例如 `control-theory-notes`。
- 分类 `slug` 由 `taxonomy.json` 维护，不要在各页面单独实现转换逻辑。
- Astro 页面中的站内链接使用 `withBase()`，不要硬编码 `/RoboExplore/` 前缀；Markdown 中的站内绝对链接需要包含 `/RoboExplore/` 前缀。

------------------------------------------------------------------------

## 9. 资源：外部学习资源的整理与跳转

### 9.1 一条资源是什么

一条资源代表一个可供外部访问的学习资源入口，例如：

- 一个资源网站或文档站。
- 一门课程或课程主页。
- 一篇论文或论文集合。
- 一个工具、框架或开源仓库。
- 一个数据集、社区或书籍主页。

资源只记录“它是什么、在哪里、适合什么主题”，不复制外部正文。一个独立站点或仓库通常只建一条资源；不要把同一站点的多个页面拆成多条，除非它们是相互独立、可单独推荐的内容。

### 9.2 整理维度

资源采用“领域 + 形态 + 标签”的三层归纳，元信息作为辅助：

| 维度 | 字段 | 作用 |
|---|---|---|
| 领域 | `category` | 一级归类，与专题文章共用 5 个领域分类 |
| 形态 | `type` | 二级归类，表示资源是网站、课程、论文、工具等 |
| 细分主题 | `tags` | 三级归类，例如 MPC、MuJoCo、VLA |
| 语言 | `language` | 中文、English 或双语 |
| 获取方式 | `isFree` | 免费、付费或未确认 |
| 来源 | `official` | 官方资源或第三方整理 |
| 推荐 | `featured` | 是否进入精选推荐 |

### 9.3 资源形态 type 词表

`type` 当前在 Schema 中是字符串，维护时请统一使用以下词表，便于后续增加类型筛选：

| type | 含义 | 示例 |
|---|---|---|
| `Website` | 综合网站、资源导航站、资料集合站 | 一个机器人学习资源导航站 |
| `Course` | 课程、教程、系列视频 | 公开课、视频课程 |
| `Paper` | 论文、综述、研究资料 | VLA 综述 |
| `Tool` | 工具、框架、仿真平台、开发库 | MuJoCo、Isaac Gym |
| `Docs` | 官方文档、手册、API 参考 | 框架官方文档 |
| `Video` | 单个视频或视频合集 | 会议报告、讲座 |
| `Dataset` | 数据集、基准测试 | 机器人操作数据集 |
| `Community` | 论坛、社区、问答 | 技术社区 |
| `Book` | 书籍或书籍配套资源 | 机器人学教材 |

大小写保持与表中一致。后续如果改用枚举校验，现有数据应符合该词表。

### 9.4 资源字段规范

资源统一维护在：

```text
src/data/resources.json
```

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `id` | string | 是 | 唯一 ID，小写英文和连字符 |
| `name` | string | 是 | 资源官方名称，不翻译品牌名 |
| `description` | string | 是 | 1–2 句话说明资源是什么、覆盖什么 |
| `url` | string | 是 | 外部地址；未核实时填空字符串 `""` |
| `category` | string | 是 | 领域分类 ID，见 §8.2 |
| `tags` | string array | 否 | 2–5 个细分主题标签 |
| `type` | string | 是 | 资源形态，见 §9.3 词表 |
| `language` | string | 否 | `中文`、`English` 或 `双语` |
| `isFree` | boolean | 否 | 免费 `true`，付费 `false`，未确认可省略 |
| `official` | boolean | 否 | 官方资源 `true`，第三方整理 `false` |
| `featured` | boolean | 否 | 是否精选，建议全站不超过 6 个 |
| `example` | boolean | 否 | 是否为占位示例；为 `true` 时不生成外链 |

示例：

```json
{
  "id": "mujoco",
  "name": "MuJoCo",
  "description": "物理仿真与机器人研究平台，适合机器人控制与强化学习实验。",
  "url": "https://mujoco.org/",
  "category": "simulation",
  "tags": ["Physics", "Robotics", "Simulation"],
  "type": "Tool",
  "language": "English",
  "isFree": true,
  "official": true,
  "featured": true,
  "example": false
}
```

### 9.5 跳转规则

资源链接在不同位置的行为如下：

| 位置 | 条件 | 页面表现 |
|---|---|---|
| 资源导航 `/resources/` | `url` 非空且 `example: false` | 显示“访问资源 ↗”，新窗口打开 |
| 资源导航 `/resources/` | `url` 为空或 `example: true` | 不生成链接，显示“链接待核实，不提供访问入口” |
| 专题详情 `/topics/[slug]/` | 资源已核实（`url` 非空且 `example: false`） | 资源标题可点击，新窗口打开 |
| 专题详情 `/topics/[slug]/` | 资源未核实 | 只显示标题和简介，并提示链接未核实 |
| 项目详情 `/projects/[slug]/` | 填写了 `githubUrl` 或 `demoUrl` | 显示对应按钮，新窗口打开 |
| 项目详情 `/projects/[slug]/` | 未填写链接 | 不显示空按钮 |

跳转与安全要求：

- 所有外部链接使用 `target="_blank"` 和 `rel="noopener noreferrer"`。
- 只使用资源的正式地址，不使用短链接、跳转中间页、带跟踪参数的地址或虚构地址。
- 未确认的地址保留空字符串，不生成可点击入口。
- 示例资源（`example: true`）即使填写了 URL 也不生成外链。
- 站内跳转使用 `withBase()` 或带 `/RoboExplore/` 前缀的地址，不要与外部链接混用。

### 9.6 新增资源步骤

1. 先搜索 `resources.json`，确认没有重复的 `id`、名称或 URL。
2. 确认资源属于哪个领域分类，并选择 `type` 词表中的形态。
3. 填写 1–2 句 `description`，补充 2–5 个标签。
4. 填写真实 URL；如果尚未核实，`url` 填空字符串并设置 `example: true`。
5. 核对 `language`、`isFree`、`official` 是否准确。
6. 只有高价值且稳定的资源才设置 `featured: true`。
7. 运行 `npm run check` 和 `npm run build`。
8. 打开 `/resources/` 检查卡片、筛选和跳转；如需在专题中引用，再更新对应的专题文件。

### 9.7 大量资源如何归纳整理

资源数量增加后，按以下顺序组织：

1. **先分领域**：把资源放入 5 个领域分类，与专题文章保持同一套领域语言。
2. **再分形态**：用 `type` 区分网站、课程、论文、工具、文档等。
3. **再用标签**：用 2–5 个具体标签表达细分主题，例如 `MPC`、`MuJoCo`、`VLA`。
4. **最后用元信息**：语言、免费状态、官方状态用于辅助判断，不替代分类和标签。
5. **控制精选数量**：`featured` 只给长期稳定、入口级的资源，便于后续推荐区或首页使用。
6. **一站点一条目**：同一站点或仓库通常只保留一条资源；聚合型网站应在 `description` 中说明收录范围。
7. **命名一致**：`name` 使用官方名称；`id` 使用稳定英文短横线标识；不要用中文或空格作为资源 ID。
8. **描述可扫读**：推荐写法是“是什么 + 覆盖什么 + 适合谁”，避免营销文案。
9. **定期去重**：新增前先按 `id`、`name` 和 `url` 搜索；同一资源的镜像站或旧域名应合并为一条。

当前资源页提供按领域分类的筛选按钮；类型、标签和关键词筛选属于后续增强。即使页面暂未提供这些筛选，新增资源仍应按固定词表和标签规范填写，避免后续迁移成本。

### 9.8 链接巡检与失效处理

建议每季度至少巡检一次资源链接：

- 检查 URL 是否返回正常状态，是否跳转到无关页面。
- 检查域名是否仍为官方地址，是否被停放或出售。
- 检查 `isFree`、`official` 和资源名称是否仍然准确。
- 失效链接应更新为新地址；无法替代时删除该资源，不要保留 404 链接。
- 更新后在提交说明中记录巡检范围。

资源链接的可靠性属于内容质量的一部分。宁可暂时不提供入口，也不要发布未核实或已失效的地址。

### 9.9 资源与专题的配合

- 资源在 `resources.json` 维护一份，专题通过 `{ "type": "resource", "id": "..." }` 引用。
- 专题中的资源条目不会复制资源数据；修改资源名称、描述或 URL 会自动反映到专题页。
- 只有已核实的资源才在专题中生成外部链接。
- 资源可以同时出现在多个专题中，不需要重复录入。

------------------------------------------------------------------------

## 10. 项目：个人开源项目

### 10.1 项目范围

项目用于展示自己开发、学习或实践的作品，优先展示已经开源到 GitHub 的项目。项目应体现真实的技术工作和可公开成果，不用于展示单位内部项目、客户项目或未公开成果。

涉及主业、康复机器人、客户或单位内部内容时，只发布经过公开审查的通用信息，禁止公开内部结构、算法参数、代码、客户资料或未公开成果。

### 10.2 项目字段

项目统一维护在：

```text
src/data/projects.json
```

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `id` | string | 是 | 唯一 ID |
| `name` | string | 是 | 项目名称 |
| `slug` | string | 是 | 项目详情路径，小写英文和连字符 |
| `summary` | string | 是 | 一句话简介 |
| `description` | string | 是 | 项目详细说明 |
| `status` | enum | 是 | 项目状态 |
| `tags` | string array | 否 | 技术标签 |
| `featured` | boolean | 否 | 是否在首页精选 |
| `example` | boolean | 否 | 是否为示例项目 |
| `githubUrl` | string | 否 | 公开 GitHub 仓库地址 |
| `demoUrl` | string | 否 | 在线演示地址 |

项目状态只能使用：

| 状态 | 含义 |
|---|---|
| `Planned` | 规划中 |
| `In Progress` | 开发中 |
| `Prototype` | 原型阶段 |
| `Completed` | 已完成 |
| `Archived` | 已归档 |

状态必须如实维护，不得为了填充页面把规划中的项目标记为已完成。

### 10.3 新增项目步骤

1. 确认项目代码已公开到 GitHub，且仓库可以匿名访问。
2. 在 `src/data/projects.json` 中新增项目对象。
3. 填写唯一的 `id` 和 `slug`，补充 `summary`、`description`、`status` 和 `tags`。
4. 真实项目设置 `example: false`，并填写 `githubUrl`；有独立演示页面时再填写 `demoUrl`。
5. 需要进入首页精选时设置 `featured: true`，建议控制在 3–4 个。
6. 运行 `npm run check` 和 `npm run build`。
7. 检查 `/projects/` 和 `/projects/<slug>/` 的卡片、状态和按钮。

地址未确认时省略 `githubUrl` 或 `demoUrl`，不要填写空字符串或虚构地址。项目详情页只会为已填写的有效 URL 显示按钮。

### 10.4 项目 description 写法

当前项目详情页主要展示 `summary`、`description`、状态、标签和链接，没有独立的分节字段。因此建议在 `description` 中按以下顺序组织内容：

1. 项目背景和目标。
2. 主要功能和适用场景。
3. 技术栈和实现方式。
4. 当前进度与已知限制。
5. 可公开的后续计划。

不要把大段内部设计、客户信息或未公开算法参数写入 `description`。

### 10.5 示例项目

当前仓库中的项目均为演示数据，`example: true`。正式项目替换时应：

- 使用真实项目名称和公开仓库地址。
- 将 `example` 改为 `false` 或删除该字段。
- 更新状态、标签和描述，确保与实际代码一致。
- 如果项目尚未公开，先不要加入项目列表。

------------------------------------------------------------------------

## 11. 个人资料

个人公开资料位于：

```text
src/data/profile.json
```

示例：

```json
{
  "name": "你的公开显示名称",
  "bio": "你的公开个人简介",
  "keywords": ["机器人技术", "控制理论"],
  "links": [
    {
      "platform": "GitHub",
      "label": "GitHub",
      "url": "https://github.com/你的账号"
    },
    {
      "platform": "知乎",
      "label": "知乎账号名称",
      "url": null
    }
  ]
}
```

资料填写原则：

- 不公开真实姓名，除非本人明确同意。
- 不公开单位、客户、内部项目或敏感履历。
- 不虚构学历、职称、奖项和工作经历。
- 所有社交链接必须由本人提供或确认。
- 不公开未授权的联系方式。
- 主页 URL 未确认时使用 `null`，页面只展示平台名称，不生成假链接。

个人资料、项目和资源数据都会在构建时校验；社交链接应为有效的 HTTP/HTTPS 地址或 `null`。

------------------------------------------------------------------------

## 12. 图片与附件

### 12.1 内容配图（推荐）

文章配图建议与内容放在一起：

```text
src/content/articles/Images/
src/content/blog/Images/
```

在 Markdown 中使用相对路径：

```markdown
![控制理论核心概念](./Images/控制理论核心概念.png)
```

构建时 Astro 会处理并优化这些图片，生成适合网页的尺寸和格式。当前《知乎控制理论学习资料汇总》使用的就是这种方式。

### 12.2 公共静态图片

不需要随文章构建优化的图片可以放在：

```text
public/images/
```

建议目录：

```text
public/
└── images/
    ├── blog/
    ├── articles/
    ├── projects/
    └── common/
```

引用时需要包含项目基础路径：

```markdown
![MPC 控制流程图](/RoboExplore/images/articles/mpc-diagram.png)
```

Astro 页面中引用：

```astro
<img
  src="/RoboExplore/images/projects/robot-demo.png"
  alt="机器人项目演示界面"
/>
```

### 12.3 图片要求

- 使用可公开、已授权的图片。
- 提供有意义的 `alt` 文本。
- 优先压缩尺寸，避免大图影响加载速度。
- 优先使用 WebP 或压缩后的 PNG/JPEG。
- 不上传私人照片、内部截图、客户界面或未授权论文图。
- 大图在提交前应压缩；当前示例配图约 1.8 MB，后续应优先优化。

------------------------------------------------------------------------

## 13. 外部链接

外部链接来源：

- 资源链接：`src/data/resources.json`
- 个人平台链接：`src/data/profile.json`
- 项目仓库和演示：`src/data/projects.json`
- 文章正文中的参考资料：直接写在 Markdown 中

统一要求：

- 使用完整地址，例如 `https://github.com/用户名`。
- 不使用 `example.com`、`github.com/username`、`待提供` 等占位符。
- 外部链接使用 `target="_blank"` 和 `rel="noopener noreferrer"`。
- 未核实的地址不生成可点击链接。
- 资源未核实时使用空字符串 URL，并设置 `example: true`。
- 站内链接使用 `withBase()`；Markdown 中的站内绝对链接需要包含 `/RoboExplore/` 前缀。

------------------------------------------------------------------------

## 14. 发布前检查清单

新增或修改内容前，请逐项确认：

- [ ] 内容类型放置正确：专题文章、Blog、资源或项目没有混用。
- [ ] 标题和摘要完整。
- [ ] 没有拼写或格式错误。
- [ ] `category` 是 taxonomy 中注册的有效 ID。
- [ ] 专题文章已加入对应的专题文件，且引用 ID 与文件名一致。
- [ ] 同一专题内没有重复引用。
- [ ] 草稿状态正确；`draft: true` 的内容不会进入公开页面。
- [ ] 示例内容已标注 `example: true`；真实内容已移除示例标记。
- [ ] 资源 `type` 使用 §9.3 词表，标签为 2–5 个。
- [ ] 资源 URL 已核实，或明确保留为空并标注待核实。
- [ ] 项目 `githubUrl` 指向可公开访问的仓库。
- [ ] 没有虚构项目状态、外部链接或免费/官方状态。
- [ ] 图片存在且拥有公开使用权限。
- [ ] 图片具有 `alt` 文本。
- [ ] 不包含私人笔记、工作机密或客户资料。
- [ ] 不包含未经授权的文章、论文或截图。
- [ ] 桌面端和移动端阅读正常。
- [ ] 内部链接使用 `/RoboExplore/` 项目基础路径。
- [ ] 已运行 `npm run check` 和 `npm run build`。

------------------------------------------------------------------------

## 15. 本地预览、检查与构建

启动开发服务器：

```powershell
npm run dev
```

检查网页和 TypeScript：

```powershell
npm run check
```

生成生产构建：

```powershell
npm run build
```

预览生产构建：

```powershell
npm run preview
```

生产构建会自动生成 Pagefind 搜索索引，无需手动维护索引文件。搜索索引包含已发布的 Blog 和专题文章详情页；开发服务器中索引可能不可用，请用生产构建预览验证搜索。

RSS 地址：

```text
https://1024robotsh.github.io/RoboExplore/rss.xml
```

Feed 按发布时间倒序列出已发布 Blog，并自动排除 `draft: true` 的内容；专题文章不进入 RSS。

------------------------------------------------------------------------

## 16. 提交与发布

```powershell
git add .
git commit -m "docs: update website content"
git push
```

推送到 `main` 分支后，GitHub Actions 会自动：

1. 安装依赖。
2. 运行生产构建。
3. 上传静态产物。
4. 部署到 GitHub Pages。

可在仓库的 Actions 页面查看部署结果。

部署地址：

```text
https://1024robotsh.github.io/RoboExplore/
```

------------------------------------------------------------------------

## 17. 常见问题

### 新增文章后没有出现在专题中

检查：

- 文章是否放在 `src/content/articles/`。
- `src/data/topics/<topic-id>.json` 是否添加了 `{ "type": "article", "id": "<slug>" }`。
- 文章 `draft` 是否为 `false`。
- 引用 ID 是否与 Markdown 文件名完全一致。
- 是否运行了 `npm run check` 和 `npm run build`。

### 构建报错：Topic references missing or unpublished article

说明专题引用了不存在或仍为草稿的文章。检查文章是否存在于 `src/content/articles/`、`draft` 是否为 `false`，以及专题文件中的 `id` 是否与 Astro 归一化后的文章 ID 一致（英文小写）。

### 构建报错：Duplicate item in topic

同一专题内重复引用了同一篇文章或资源。删除重复项；不同专题之间可以重复引用同一篇文章。

### 资源卡片显示“链接待核实”

说明 `url` 为空或 `example: true`。核实地址后填入 `url`，并将 `example` 改为 `false`。

### 资源在专题里不能点击

专题只对已核实资源生成外链。确认资源的 `url` 非空且 `example: false`。

### 修改文章文件名后旧链接 404

旧 URL 不会自动跳转。按 §6.5 在对应迁移页数组中添加旧 slug 和新的 `redirectTo`，再重新构建。

### 图片无法显示

检查：

- 图片是否实际存在于 `src/content/articles/Images/` 或 `public/images/`。
- Markdown 相对路径是否正确。
- 公共图片 URL 是否包含 `/RoboExplore/` 前缀。
- 文件名大小写是否与源码一致。
- 浏览器是否缓存了旧图片。

### 搜索不到新文章

- 确认文章已发布且 `draft: false`。
- 使用 `npm run build` 和 `npm run preview` 验证；开发服务器中的搜索索引可能不可用。
- 搜索只索引 Blog 和专题文章详情页，不索引资源、项目和专题列表。

### Blog 文章没有进入 RSS

RSS 只包含 Blog。专题文章不会进入 RSS；如果内容适合 RSS，请放 Blog。

### 分类无效导致构建失败

`category` 必须是 `taxonomy.json` 中的 `id`，不能写英文显示名或中文名。

### 项目按钮没有显示

项目详情页只为已填写的有效 `githubUrl` 或 `demoUrl` 显示按钮。检查字段是否填写、URL 是否为有效 HTTP/HTTPS 地址。

------------------------------------------------------------------------

## 18. 快速参考

| 要新增的内容 | 需要修改的文件 | 关键步骤 |
|---|---|---|
| 专题文章 | `src/content/articles/<slug>.md`、`src/data/topics/<topic-id>.json` | 写文章 → 加入目标章节或子专题的 items → check/build |
| Blog | `src/content/blog/<slug>.md` | 写文章 → 填写 Frontmatter → check/build |
| 专题 | `src/data/topics/<topic-id>.json` | 新建专题文件 → 设置唯一 order → 检查 sections/children/items 层级与顺序 |
| 资源 | `src/data/resources.json` | 查重 → 核实 URL → 填分类/type/标签 → check/build |
| 项目 | `src/data/projects.json` | 确认 GitHub 公开 → 填项目数据 → check/build |
| 分类 | `src/data/taxonomy.json` | 追加分类 → 更新引用内容 → check/build |
| 文章配图 | `src/content/articles/Images/` | 放图 → Markdown 相对路径引用 → 检查 alt |
| 个人资料 | `src/data/profile.json` | 修改资料 → 确认公开范围 → check/build |
