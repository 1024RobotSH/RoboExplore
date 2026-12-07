# RoboExplore 内容维护指南

本文档说明如何在本地修改 RoboExplore 的网页文案、新增 Blog 和专题文章、维护项目与资源、添加图片以及更新外部链接。

相关页面和数据结构以 Astro 项目源码为准。修改完成后，应先本地预览，再执行检查、构建和 Git 推送。

## 1. 项目和网站地址

仓库地址：

```text
1024RobotSH/RoboExplore
```

项目仓库方式部署的公开地址：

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

## 2. 修改前的基本流程

1. 确信本地修改发生在公开内容范围内。
2. 不公开单位内部结构、客户信息、工作机密、未核实履历或未授权成果。
3. 不填写虚构的项目状态、图片、文章、论文或外部地址。
4. 修改后运行：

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

推送到 `main` 分支后，GitHub Actions 会自动部署。

## 3. 修改普通网页文案

普通页面文案直接修改 Astro 页面文件。

| 页面 | 文件 |
|---|---|
| 首页 | `src/pages/index.astro` |
| 专题列表 | `src/pages/topics/index.astro` |
| 专题文章详情 | `src/pages/articles/[slug].astro` |
| 博客首页 | `src/pages/blog/index.astro` |
| 资源导航 | `src/pages/resources/index.astro` |
| 项目列表 | `src/pages/projects/index.astro` |
| 个人介绍 | `src/pages/about.astro` |
| 404 页面 | `src/pages/404.astro` |

例如修改首页标题：

```astro
<h1 id="hero-title">RoboExplore</h1>
```

修改为：

```astro
<h1 id="hero-title">我的机器人技术空间</h1>
```

保存后刷新本地页面。若文案和样式属于公共组件，优先修改对应布局或公共样式，而不是复制相同代码到多个页面。

公共布局位于：

```text
src/layouts/MainLayout.astro
```

全局颜色、字体、间距和组件样式位于：

```text
src/styles/global.css
```

不得自行增加未在设计规范中定义的主题、颜色或字体。

## 4. 新增博客文章

博客文章使用 Markdown Content Collection，可使用 `.md` 或 `.mdx` 文件。

新建文件：

```text
src/content/blog/文章-slug.md
```

文件名将作为博客 URL 的一部分。例如：

```text
src/content/blog/mpc-introduction.md
```

对应公开地址：

```text
/RoboExplore/blog/mpc-introduction/
```

完整文章示例：

````markdown
---
title: "模型预测控制 MPC 入门"
description: "理解 MPC 的基本原理与应用场景"
pubDate: 2026-12-05
updatedDate: 2026-12-05
category: control-theory
tags:
  - MPC
  - Control
  - Robotics
draft: false
featured: true
example: false
readingTime: "8 分钟"
related:
  - article:model-predictive-control
  - blog:impedance-control
---

这里是文章正文。

## 为什么需要 MPC

正文段落可以直接使用 Markdown。

```python
for k in range(N):
    cost += state_cost(x[k]) + input_cost(u[k])
```
````

上例中的外层代码块仅用于文档展示；实际 Markdown 文件中，应使用标准三反引号包住正文代码块。

### 博客必填字段

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `title` | string | 是 | 文章标题 |
| `description` | string | 是 | 文章摘要 |
| `pubDate` | date | 是 | 发布日期 |
| `updatedDate` | date | 否 | 更新日期 |
| `category` | string | 是 | 分类 ID |
| `tags` | string array | 否 | 标签 |
| `draft` | boolean | 是 | 草稿状态 |
| `featured` | boolean | 否 | 是否精选 |
| `example` | boolean | 否 | 是否为演示占位内容；正式内容省略或设为 `false` |
| `readingTime` | string | 否 | 阅读时间 |
| `related` | string array | 否 | 关联条目，格式为 `blog:slug` 或 `article:slug` |

正文支持 Markdown、语法高亮代码块、行内 `$公式$` 和独立公式块 `$$公式$$`。MDX 文件可通过 `.mdx` 扩展名撰写；只有确实需要在正文中使用 Astro/JSX 组件时才使用 MDX。

### 草稿与精选

草稿文章：

```yaml
draft: true
```

草稿不会出现在博客列表、首页、分类页或标签页，也不会生成详情页。

演示占位文章可设置：

```yaml
example: true
```

网站会显示示例标识。当前仓库中的演示文章和专题文章均已标为示例；新增真实公开内容时应省略此字段或设置为 `false`。

正式文章：

```yaml
draft: false
```

精选文章：

```yaml
featured: true
```

## 5. 新增专题文章

专题文章使用 Markdown Content Collection，放在：

```text
src/content/articles/文章-slug.md
```

文件名是文章 ID，并组成详情地址 `/RoboExplore/articles/<slug>/`。专题文章用于讲解可归入某个主题的关键知识；Blog 则用于暂时无法归入专题的独立内容。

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

### 专题文章字段

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `title` | string | 是 | 文章标题 |
| `description` | string | 是 | 摘要 |
| `category` | string | 是 | 分类 ID |
| `tags` | string array | 否 | 标签 |
| `pubDate` | date | 是 | 创建或发布日期 |
| `updatedDate` | date | 否 | 更新日期 |
| `order` | number | 否 | 专题内排序参考 |
| `draft` | boolean | 是 | 草稿状态 |
| `featured` | boolean | 否 | 是否精选 |
| `example` | boolean | 否 | 是否为演示占位内容 |
| `readingTime` | string | 否 | 阅读时间 |
| `related` | string array | 否 | 关联条目，格式为 `blog:slug` 或 `article:slug` |

专题文章需在 `src/data/topics.json` 中被一个专题章节引用后，才会出现在阅读路径中。目录根据 Markdown 标题自动生成；关联内容必须指向已发布文章，无效引用会导致构建报错。原 `/knowledge/` 地址和迁入专题文章的旧 Blog 地址保留迁移页并自动跳转。

## 6. 分类管理

分类注册表位于：

```text
src/data/taxonomy.json
```

Blog 和专题文章的 `category` 字段只能填写分类注册表中的 `id`：

```yaml
category: control-theory
```

禁止在正文或页面中自行使用如下形式：

```yaml
category: "Control Theory"
```

当前共享分类：

| ID | 英文名称 | 中文名称 |
|---|---|---|
| `robotics` | Robotics | 机器人学 |
| `control-theory` | Control Theory | 控制理论 |
| `reinforcement-learning` | Reinforcement Learning | 强化学习 |
| `embodied-ai` | Embodied AI | 具身智能 |
| `simulation` | Simulation | 仿真平台 |

新增分类时，应先修改 `taxonomy.json`：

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

`scope` 可用值：

- `articles`：仅专题文章使用
- `resources`：仅资源导航使用
- `both`：专题文章和资源导航共用

新增分类后，还需要确认分类列表页、筛选逻辑和导航是否需要同步更新。

## 7. 新增项目

项目列表和项目状态统一维护在：

```text
src/data/projects.json
```

新增项目：

```json
{
  "id": "my-new-project",
  "name": "My New Project",
  "slug": "my-new-project",
  "summary": "项目一句话简介",
  "description": "项目详细说明",
  "status": "In Progress",
  "tags": ["Python", "Robotics"],
  "githubUrl": "https://github.com/你的账号/项目仓库",
  "demoUrl": "https://你的项目演示地址",
  "featured": true,
  "example": false
}
```

项目 JSON 中 `example: true` 表示这是界面占位项目，而非真实项目。当前项目候选经确认均不是真实项目；完成核实前请保留示例标记，不要作为实际履历或成果宣传。

`githubUrl` 和 `demoUrl` 都是可选字段。地址尚未确认时应省略，不要填写空字符串或虚构地址；项目详情页只会为已填写的有效 URL 显示外链按钮。项目数据会在构建时校验，项目 `slug` 必须唯一。

对应公开地址：

```text
/RoboExplore/projects/my-new-project/
```

项目状态只能使用：

| 状态 | 含义 |
|---|---|
| `Planned` | 规划中 |
| `In Progress` | 开发中 |
| `Prototype` | 原型阶段 |
| `Completed` | 已完成 |
| `Archived` | 已归档 |

不得为了填充页面而把规划项目标记为已完成。

缺少 GitHub 地址时，不会生成空按钮。补充真实地址后，在项目数据中设置 `githubUrl`；有独立演示页面时再设置 `demoUrl`。

涉及主业、康复机器人、客户或单位内部内容时，只发布公开审查通过的通用信息，禁止公开内部结构、算法参数、代码、客户资料或未公开成果。

## 8. 新增资源

资源统一维护在：

```text
src/data/resources.json
```

新增资源示例：

```json
{
  "id": "control-theory-course",
  "name": "Control Theory Course",
  "description": "公开的控制理论课程资源",
  "url": "https://example.com/control-theory",
  "category": "control-theory",
  "tags": ["Control", "Course"],
  "type": "Course",
  "language": "English",
  "isFree": true,
  "official": false,
  "featured": true,
  "example": false
}
```

当前仓库中的资源是示例数据。真实资源需在核实名称、简介、免费/官方状态和可访问 URL 后，设置 `example: false` 或删除该字段。

必填字段应包括：

- `id`
- `name`
- `description`
- `url`
- `category`
- `type`

`url` 是实际外部地址时，发布前必须确认：

- 地址格式正确。
- 页面可公开访问。
- 链接所属资源真实存在。
- 官方状态和免费状态准确。

若没有核实地址，保留空字符串：

```json
"url": ""
```

资源页面会从有资源的 taxonomy 分类动态生成筛选器。没有有效 URL 的条目只显示说明，不生成空按钮；`example: true` 的资源也不会生成可点击外链。

不要使用虚构链接代替待确认地址。`src/data/site-data.ts` 会在构建时校验 JSON 字段、分类、URL 格式以及 ID/slug 唯一性；不符合规则时构建会报错。

## 9. 创建专题合集

专题合集独立于分类和标签，作为重要知识内容的编排层。分类用于领域归属，标签用于关键词聚合；专题由多个章节构成，每个章节可包含多篇专题文章和相关资源。Blog 用于尚未归入专题的零散内容，不作为专题文章的替代。

专题数据维护在：

```text
src/data/topics.json
```

配置示例：

```json
{
  "id": "robot-motion-control",
  "title": "机器人运动控制",
  "description": "从基础知识到实践资料的专题路径",
  "draft": false,
  "example": false,
  "sections": [
    {
      "title": "基础知识",
      "items": [
        { "type": "article", "id": "your-article-slug" },
        { "type": "article", "id": "another-article-slug" }
      ]
    },
    {
      "title": "参考资源",
      "items": [
        { "type": "resource", "id": "your-resource-id" }
      ]
    }
  ]
}
```

- 专题 `id` 使用唯一的小写英文 slug；每个章节按 `items` 数组顺序显示。
- 内容引用的 `id` 必须与对应 Markdown 文件名（不含扩展名）或资源 JSON 中的 `id` 一致。
- 仅已发布专题文章可加入公开专题；失效引用或重复条目会使构建报错。
- 草稿专题设置 `draft: true`，不会出现在专题列表、文章回链或 Sitemap 中。
- 只有资源 URL 已核实且 `example: false` 时，专题才会提供可点击的外部链接；否则仅显示资源信息和待核实提示。
- 专题页面地址为 `/RoboExplore/topics/<id>/`。专题文章详情页会显示所属专题。

当前专题示例标记为 `example: true`，正式使用前应按实际内容修改或移除，不要将演示条目误认为真实学习路径。

## 10. 修改个人资料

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

外部链接数据应集中维护在唯一资料或资源数据源中，禁止在页面中重复硬编码相同链接。
主页 URL 未确认时使用 `null`；页面只展示平台名称，不显示可点击的假链接。填写真实 URL 并确认公开后，该平台才会生成外链。
个人资料、项目和资源数据都会在构建时校验；社交链接应为有效的 HTTP/HTTPS 地址或 `null`。

## 11. 添加图片

推荐将公开图片放在：

```text
public/images/
```

目录结构建议：

```text
public/
└── images/
    ├── blog/
    ├── articles/
    ├── projects/
    └── common/
```

例如保存图片：

```text
public/images/blog/mpc-diagram.png
```

在 Markdown 中引用：

```markdown
![MPC 控制流程图](/RoboExplore/images/blog/mpc-diagram.png)
```

在 Astro 页面中引用：

```astro
<img
  src="/RoboExplore/images/projects/robot-demo.png"
  alt="机器人项目演示界面"
/>
```

由于网站部署在项目仓库子路径，图片地址应包含 `/RoboExplore/` 前缀。

图片要求：

- 使用可公开、已授权的图片。
- 提供有意义的 `alt` 文本。
- 对内容有补充作用时，提供图片说明。
- 优先压缩尺寸，避免大图影响加载速度。
- 优先使用 WebP 或压缩后的 PNG/JPEG。
- 不上传私人照片、内部截图、客户界面或未授权论文图。

开发时还可使用 Astro 的 `src/assets/` 管理需要构建优化的图片，但公开静态图片建议放在 `public/images/`。

## 12. 添加外部链接

外部链接包括：

- GitHub
- 知乎
- 微信公众号
- 技术资源
- 项目演示地址
- 论文或课程地址

资源链接维护在：

```text
src/data/resources.json
```

个人平台链接维护在：

```text
src/data/profile.json
```

真实外部链接应使用完整地址，例如：

```text
https://github.com/用户名
```

不要使用占位符：

```text
example.com
github.com/username
待提供
```

打开外部链接时应使用安全属性：

```html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
  Example
</a>
```

如果地址尚未核实，不在正式页面中生成可点击链接。当前项目会显示站外链接示例弹窗，明确提示地址待用户提供。

## 13. 内容审核清单

新增或修改内容前，请逐项确认：

- [ ] 标题和摘要完整。
- [ ] 没有拼写或格式错误。
- [ ] 分类是 taxonomy 中注册的有效 ID。
- [ ] 草稿状态正确。
- [ ] 没有虚构项目状态。
- [ ] 没有虚构外部链接。
- [ ] 图片存在且拥有公开使用权限。
- [ ] 图片具有 `alt` 文本。
- [ ] 不包含私人笔记或工作机密。
- [ ] 不包含未经授权的文章、论文或截图。
- [ ] 桌面端和移动端阅读正常。
- [ ] 内部链接使用 `/RoboExplore/` 项目基础路径。

## 14. 本地预览和检查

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

生产构建会自动生成 Pagefind 搜索索引，无需手动维护索引文件。搜索索引包含已发布的 Blog 和专题文章详情页；开发服务器中索引可能不可用，请用生产构建预览验证搜索。

博客 RSS 订阅地址为 `https://1024robotsh.github.io/RoboExplore/rss.xml`。Feed 会按发布时间倒序列出已发布博客，并自动排除 `draft: true` 的内容；不需要手动编辑 RSS 文件。

预览生产构建：

```powershell
npm run preview
```

预览成功后再提交。

## 15. 提交和发布

提交到 GitHub：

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

## 16. 常见问题

### Markdown 新增后页面没有出现

检查：

- 文件是否位于 `src/content/blog/` 或 `src/content/articles/`。
- Frontmatter 是否完整。
- `draft` 是否为 `false`。
- `category` 是否是有效分类 ID。
- 是否运行了 `npm run check` 和 `npm run build`。

### 分类没有出现在页面中

检查 `src/data/taxonomy.json`：

- `id` 是否唯一。
- `slug` 是否使用小写英文或统一规则。
- `scope` 是否匹配页面用途。

### 图片无法显示

检查：

- 图片是否实际存在于 `public/images/`。
- URL 是否包含 `/RoboExplore/` 前缀。
- 文件名大小写是否与源码一致。
- 图片是否被浏览器缓存。

### 外部链接没有打开

当前设计会优先展示“站外链接 · 示例”弹窗。只有确认真实地址并更新数据后，才能打开站外页面。
