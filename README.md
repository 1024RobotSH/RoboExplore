# RoboExplore

RoboExplore 是一个面向机器人、控制理论、强化学习和具身智能的个人技术门户。项目使用 Astro、TypeScript、Tailwind CSS 和 JSON/Markdown 静态内容构建。

## 项目入口

- **在线地址：** [RoboExplore 个人技术门户](https://1024robotsh.github.io/RoboExplore/)
- **产品需求文档（PRD）：** [RoboExplore-PRD-v1.0.md](./docs/specs/RoboExplore-PRD-v1.0.md)
- **UI 设计文档：** [RoboExplore-DESIGN.md](./docs/specs/RoboExplore-DESIGN.md)
- **UI 设计稿与可点击原型：** [RoboExplore-UI设计稿.html](./docs/specs/RoboExplore-UI设计稿.html)
- **内容维护指南：** [CONTENT_GUIDE.md](./docs/CONTENT_GUIDE.md)

PRD 定义产品范围、功能和验收要求；UI 设计文档规定唯一视觉 Token；UI 设计稿用于查看页面示例与交互原型；内容维护指南说明如何编辑和发布网站内容。

## 内容导入 Skill

项目内置项目级 Skill：[robot-content-import](./.trae/skills/robot-content-import/SKILL.md)。它把“导入 Markdown / Word → 判断归属 → 修正格式 → 验证构建”固化成可重复执行的流程。

### 功能

- **判断归属**：连续学习路径放入 `src/content/articles/` 并加入专题；独立资料汇总放入 `src/content/blog/`；外部资源和个人项目分别维护在 `resources.json`、`projects.json`。
- **修正文件与 ID**：统一小写、短横线和中文命名，保证专题引用与 Astro 归一化后的文章 ID 一致。
- **补全 Frontmatter**：按 Blog 或专题文章模板补齐标题、摘要、分类、日期、标签、草稿和关联内容。
- **内容保真**：只调整格式，不改写、润色、扩写、缩写或增删正文；原文的错别字、语病和过期信息保留原样，仅在完成报告中指出。
- **整理正文排版**：修正标题层级和重复编号、表格分隔行、无序/有序列表、图片相对路径与尺寸、代码块语言、公式、美元价格和链接写法。
- **删除文末签名块**：删除源文件末尾由 `---` 分隔、用 `<center>` 包裹的签名图片块，并连带删除其前的分隔线。
- **加入专题**：检查专题 ID、文章 ID、资源 ID 的唯一性和引用有效性。
- **构建验证**：执行 `npm run check` 和 `npm run build`，确认文章、专题和侧边栏目录正常生成。

### 使用方式

把源文件放入工作区后，在对话中直接说明导入要求：

```text
按 robot-content-import 导入 docs/inbox/我的文章.md，
判断放 blog 还是专题，并完成格式整理和构建验证。
```

批量导入：

```text
用 robot-content-import 批量导入 docs/inbox 下的 Markdown，
按主题分到对应专题，无法归类的放 blog。
```

如果已经明确归属，可以直接指定：

```text
这篇加入 robot-simulation-platform 合集的 mujoco-simulation 子专题。
```

### 工作流程

1. 读取源文件、现有文章、专题、分类和资源数据。
2. 判断放入 Blog 还是专题文章。
3. 复制到目标目录（不修改源文件），按规范命名并补全 Frontmatter，正文内容保持原样。
4. 只修复格式：标题、表格、列表、图片路径、代码、公式和链接；删除文末签名块。
5. 必要时更新 `src/data/topics/` 下对应的专题文件。
6. 运行 `npm run check` 和 `npm run build`。
7. 报告文件位置、专题归属、格式修复项、保留的原文问题和新页面访问路径。

### 边界

- 专题归属涉及语义判断；无法确定时默认放 Blog，并向你说明。
- 只做格式调整，不润色、改写或增删正文；原文错误只报告，不自行修改。
- `example` 标记、图片授权和外部链接真实性需要人工确认。
- Skill 不会自动提交或推送 Git，除非明确要求。
- Skill 是项目级的，随仓库生效；其他项目需要单独复制或安装。

## 功能范围

- 固定的深色框架与浅色内容区混合主题。
- 首页、专题、博客、资源导航、项目作品集、个人介绍和 404 页面。
- 专题合集支持普通专题和一层子专题；子专题直接展示有序内容列表，文章侧边栏保留父合集导航。
- 博客分类、跨内容标签聚合和项目详情动态路由。
- 响应式桌面、平板和移动端布局。
- 移动端导航、资源领域分类筛选和站外链接示例弹窗。
- 项目作品集用于展示个人开发并公开在 GitHub 的项目。
- Pagefind 全文搜索，支持博客与专题文章的中文检索及 Ctrl/⌘+K 快捷键。
- 自动生成博客 RSS、Sitemap 和 Pagefind 搜索索引。
- 通过 Markdown 和静态 JSON 维护专题、文章、资源与项目。
- 内置 `robot-content-import` Skill，统一处理 Markdown、DOC/DOCX 导入、归属判断、内容保真和排版修复。
- 通过 GitHub Actions 自动构建并部署到 GitHub Pages。

> 控制理论专题的 5 篇文章、4 个项目和 6 个资源仍包含演示数据，页面会以「示例」徽标标注。MuJoCo 机器人仿真系列 11 篇、国外博主 2 篇专题文章和 3 篇 Blog 资料汇总为已发布内容；所引用的站外链接指向知乎或公开文档，资源和项目外链在正式发布前仍需核实。

## 内容模型

| 类型 | 用途 | 存放位置 | 页面 |
| --- | --- | --- | --- |
| 专题 Topics | 学习路径编排层；普通专题按章节组织内容，合集可包含一层子专题 | `src/data/topics/<topic-id>.json` | `/topics/` |
| 专题文章 Articles | 归属某个学习主题的知识点正文 | `src/content/articles/` | `/articles/[slug]/` |
| Blog | 暂时无法归入专题的独立文章 | `src/content/blog/` | `/blog/` |
| 资源 Resources | 外部学习资源入口，记录链接与元信息 | `src/data/resources.json` | `/resources/` |
| 项目 Projects | 自己开发并公开在 GitHub 的作品 | `src/data/projects.json` | `/projects/` |

放置规则：

1. 自己编写、属于可排序学习主题的正文 → 专题文章，并在对应的 `src/data/topics/<topic-id>.json` 中引用。
2. 自己编写、暂时无法归入专题的独立正文 → Blog。
3. 外部学习网站、课程、论文、工具等 → Resources，不复制正文。
4. 自己开发并公开在 GitHub 的项目 → Projects。
5. 同一内容只放一处，不在 Blog 和专题文章中重复发布。

### 专题文件结构

每个顶层专题或合集维护为一个独立 JSON 文件。普通专题使用 `sections` 组织章节；合集使用 `children` 包含一层子专题，子专题直接通过 `items` 组织有序文章和资源，不再划分章节：

```text
src/data/topics/
├── blogger-sharing.json
├── control-theory-learning.json
├── robot-motion-control.json
└── robot-simulation-platform.json
```

新增顶层专题时直接创建新的 JSON 文件；新增子专题时编辑父合集文件，不需要复制文章数据：

```json
{
  "id": "robot-motion-control",
  "order": 2,
  "title": "机器人运动控制",
  "description": "专题简介",
  "draft": false,
  "example": false,
  "sections": [
    {
      "id": "impedance-control",
      "title": "阻抗控制",
      "description": "章节说明",
      "items": [
        { "type": "article", "id": "impedance-control" }
      ]
    }
  ]
}
```

合集使用 `children`，例如“机器人仿真平台 → MuJoCo 仿真 → 系列文章”：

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

规则：

- 顶层 `order` 全局唯一并决定专题列表顺序；父子节点的 `id` 均不得与其他专题或子专题重复。
- 普通专题的每个章节必须有唯一的 `id`，用于专题页锚点和文章侧边栏分组。
- `children` 数组决定子专题顺序，子专题的 `items` 数组决定文章和资源顺序。
- 普通专题为“专题 → 章节 → 文章/资源”；合集统一为“合集 → 子专题 → 文章/资源”，子专题不划分章节，也不能继续嵌套。
- 合集和普通专题使用扁平 URL，例如 `/topics/robot-simulation-platform/` 和 `/topics/mujoco-simulation/`。
- 引用不存在的文章或资源、同一叶子专题内重复引用、普通专题的章节 ID 重复都会在构建时报错。

## 文章之间的引用

正文内引用其他文章时，使用标准 Markdown 链接，并写完整的 `/RoboExplore/` 基础路径：

```markdown
关于 MJCF 的整体结构，参见
[02 MJCF 模型构建](/RoboExplore/articles/02-mjcf模型构建/)。
```

引用 Blog：

```markdown
延伸阅读：[卡尔曼滤波学习资料汇总](/RoboExplore/blog/卡尔曼滤波资料汇总/)。
```

引用专题：

```markdown
相关内容整理在 [机器人仿真平台](/RoboExplore/topics/robot-simulation-platform/)。
```

引用文章中的具体小节时，在链接后加标题锚点：

```markdown
安装步骤见 [MuJoCo 安装](/RoboExplore/articles/01-mujoco入门与环境搭建/#mujoco-安装)。
```

文末集中推荐相关文章时，使用 Frontmatter 的 `related` 字段：

```yaml
related:
  - article:02-mjcf模型构建
  - article:03-加载机械臂
  - blog:卡尔曼滤波资料汇总
```

规则：

- 行内链接必须包含 `/RoboExplore/` 前缀，不能直接写 `/articles/...`。
- 链接文字使用文章标题，不要写“点击这里”。
- `related` 只接受 `article:<文章ID>` 和 `blog:<文章ID>`，不支持旧的 `knowledge:` 语法。
- 被引用的文章必须已发布且 `draft: false`，否则构建会报错。
- 文章 ID 必须与文件名一致，并经过小写归一化。
- 不要在正文中引用草稿、未发布文章或不存在的小节锚点。

| 场景 | 推荐方式 |
| --- | --- |
| 正文中说明“详见另一篇” | 行内 Markdown 链接 |
| 文章末尾集中推荐 2–4 篇 | Frontmatter `related` |
| 引用某个具体步骤或章节 | 行内链接 + 标题锚点 |
| 引用专题整体 | 链接到 `/topics/<id>/` |

行内引用宜少而精，集中推荐放在文末的 `related` 中，避免打断正文阅读。

### 常见错误

错误写法：

```markdown
[强化学习环境构建]（/RoboExplore/articles/10-强化学习环境构建.md）
```

存在的问题：

- 使用了中文全角括号 `（）`，Markdown 只识别英文半角 `[]()`。
- 链接带了 `.md` 后缀，网站路由不包含 Markdown 文件扩展名。
- 文章 ID 写错，实际文件名是 `10-强化学习环境配置.md`，不是 `10-强化学习环境构建.md`。

正确写法：

```markdown
[强化学习环境配置](/RoboExplore/articles/10-强化学习环境配置/)
```

检查顺序：

1. 先在 `src/content/articles/` 或 `src/content/blog/` 中确认实际文件名。
2. 去掉 `.md` 后缀，使用文章 ID 组成路由。
3. 路由以 `/` 结尾，并保留 `/RoboExplore/` 前缀。
4. 显示文字使用文章标题，避免“点击这里”。

## 资源整理与跳转规则

资源按“领域 + 形态 + 标签”归纳：

- 领域：`robotics`、`control-theory`、`reinforcement-learning`、`embodied-ai`、`simulation`。
- 形态：`Website`、`Course`、`Paper`、`Tool`、`Docs`、`Video`、`Dataset`、`Community`、`Book`。
- 标签：2–5 个细分主题，例如 MPC、MuJoCo、VLA。

跳转规则：

- 资源 `url` 已核实且 `example: false` → 显示“访问资源”，新窗口打开。
- `url` 为空或 `example: true` → 不生成链接，显示“链接待核实”。
- 专题中引用的资源同样只在已核实时生成外链。
- 项目 GitHub/Demo 按钮只在填写有效地址时显示。

完整的资源字段、去重、巡检和大量资源归纳策略见 [内容维护指南 §9](./docs/CONTENT_GUIDE.md#9-资源外部学习资源的整理与跳转)。

## 当前内容

| 类型 | 数量 | 说明 |
| --- | --- | --- |
| Blog | 3 篇 | 机器人学习资料、控制理论学习资料、卡尔曼滤波资料汇总 |
| 专题文章 | 18 篇 | MuJoCo 机器人仿真系列 11 篇 + 国外博主 2 篇 + 控制理论方向 5 篇（示例） |
| 专题 | 4 个 | 控制理论学习、机器人运动控制、机器人仿真平台、博主分享 |
| 项目 | 4 个 | 均为演示项目，已标注状态与示例徽标 |
| 资源 | 6 个 | 均为演示数据，站外链接待核实 |

已发布的非演示文章：

- MuJoCo 机器人仿真系列 11 篇：`01-mujoco入门与环境搭建` 至 `11-ppo强化学习实战`
- [如何在 6 个月内成为机器人工程师](./src/content/articles/如何在-6-个月内成为机器人工程师.md)
- [How to Become a Robotics Engineer in 6 Months：原文资源汇总](./src/content/articles/how-to-become-a-robotics-engineer-in-6-months-原文资源汇总final.md)
- [机器人学习资料汇总](./src/content/blog/机器人资料总结.md)
- [控制理论学习资料汇总](./src/content/blog/控制理论学习资料汇总.md)
- [卡尔曼滤波资料汇总](./src/content/blog/卡尔曼滤波资料汇总.md)

## 页面路由

| 路由 | 说明 |
| --- | --- |
| `/` | 首页：技术方向、精选项目、最新文章与内容入口 |
| `/articles/[slug]/` | 专题文章详情，含所属专题、目录与相关内容 |
| `/topics/` | 专题合集列表 |
| `/topics/[slug]/` | 专题或合集详情；普通专题按章节展示，合集子专题直接展示有序内容 |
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
- **项目与内容：** 当前候选项目均为演示样例；MuJoCo 机器人仿真系列 11 篇、国外博主 2 篇专题文章和 3 篇 Blog 资料汇总为已发布内容，控制理论专题的 5 篇文章和资源仍含演示数据。
- **图片：** 控制理论资料汇总文章使用本地配图，MuJoCo 系列使用公开图床配图，发布前请确认使用授权。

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
├── .trae/skills/robot-content-import/  # Markdown 内容导入 Skill
├── docs/                         # PRD、设计文档和内容维护指南
├── public/                       # robots.txt、图标等公开静态资源
├── src/
│   ├── content/
│   │   ├── articles/             # 专题文章 Markdown，配图放在 articles/Images/
│   │   └── blog/                 # Blog Markdown，配图放在 blog/Images/
│   ├── data/                     # 分类、专题、项目、资源和个人资料 JSON
│   │   └── topics/               # 一专题一文件，按 order 排序
│   ├── layouts/                  # 页面公共布局
│   ├── pages/                    # 首页和各路由页面
│   ├── styles/global.css         # 全局 Design Tokens 和页面样式
│   └── utils/                    # base 路径、slug 和相关内容解析工具
├── astro.config.mjs
└── package.json
```

主要数据文件：

- `src/data/taxonomy.json`：专题文章与资源共用的分类注册表。
- `src/data/topics/*.json`：每个专题一个文件，维护专题元数据、章节和文章/资源引用。
- `src/data/projects.json`：个人项目作品集数据。
- `src/data/resources.json`：外部学习资源导航数据。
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
- [ ] 已确认内容放置正确：专题文章、Blog、资源、项目没有混用或重复发布。
- [ ] 已确认专题引用的文章和资源有效，且同一专题内无重复引用。
- [ ] 已确认资源使用领域分类和固定 `type` 词表。
- [ ] 已确认资源链接已核实；未核实资源不生成外链。
- [ ] 已确认真实项目提供可公开访问的 GitHub 地址。
- [ ] 已确认示例项目和示例状态已替换或移除。
- [ ] 已确认外部链接均由本人提供或核实。
- [ ] 已确认不公开单位内部信息、客户资料或工作机密。
- [ ] 已确认图片、文章和论文的使用权限。
- [ ] 已确认网站标题、简介和个人资料准确。
- [ ] 已确认桌面端和移动端页面无横向溢出。
- [ ] 已按 PRD 验证中文搜索回归词集。
- [ ] 已实测 Lighthouse 移动端 Performance，或记录尚未测量的原因。

## 新增内容

推荐优先使用 `robot-content-import` Skill 导入 Markdown。它会自动判断放入 Blog 还是专题文章，修正 Frontmatter 和正文格式，并在最后执行检查与构建。

手动新增时，按下表操作：

| 要新增的内容 | 修改位置 | 关键步骤 |
| --- | --- | --- |
| 专题文章 | `src/content/articles/<slug>.md`、`src/data/topics/<topic-id>.json` | 写文章 → 加入专题章节 → `npm run check` / `build` |
| Blog | `src/content/blog/<slug>.md` | 写文章 → 填写 Frontmatter → 检查 / 构建 |
| 专题 | `src/data/topics/<topic-id>.json` | 新建专题文件 → 设置唯一 `order` → 检查章节顺序 |
| 资源 | `src/data/resources.json` | 查重 → 核实 URL → 填领域、形态和标签 |
| 项目 | `src/data/projects.json` | 确认 GitHub 公开 → 填项目数据 → 检查 / 构建 |
| 分类 | `src/data/taxonomy.json` | 追加分类 → 更新引用内容 → 检查 / 构建 |

专题文章 Frontmatter 示例：

```markdown
---
title: "专题文章标题"
description: "专题文章摘要"
category: control-theory
tags:
  - MPC
pubDate: 2026-12-08
draft: false
featured: false
example: false
readingTime: "7 分钟"
related:
  - article:model-predictive-control
---
```

Blog Frontmatter 示例：

```markdown
---
title: "独立文章标题"
description: "文章摘要"
pubDate: 2026-12-08
category: control-theory
tags:
  - 调试
draft: false
featured: false
example: false
readingTime: "6 分钟"
---
```

资源示例：

```json
{
  "id": "mujoco",
  "name": "MuJoCo",
  "description": "物理仿真与机器人研究平台。",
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

分类只能使用：

```text
robotics
control-theory
reinforcement-learning
embodied-ai
simulation
```

专题文章对应 `/articles/<slug>/`。旧 `/knowledge/` 地址以及迁入专题的旧 Blog 地址保留静态迁移页并自动跳转。新增文件后运行 `npm run check` 和 `npm run build`；`draft: true` 的内容不会生成公开详情页或进入专题。

完整的字段说明、资源整理、链接巡检、图片放置和迁移流程见 [内容维护指南](./docs/CONTENT_GUIDE.md)。

## 后续规划（待开发）

阶段一“专题文件化与章节导航”已实现：一专题一 JSON、章节 `id`/`description`、专题页章节卡片、文章侧边栏按章节折叠。

以下阶段二、阶段三为待开发规划，不阻塞当前版本发布。

### 阶段二：文章归属与规模化维护（待开发）

**启动条件**

- 专题文章超过 30 篇，或单个专题超过 15 篇。
- 出现两名以上维护者，或专题文件频繁冲突。
- 文章 ID、章节引用错误成为高频问题。

**目标**

- 新增文章不再修改中心专题文件。
- 降低文章 ID、章节 ID 和排序的维护成本。
- 保持现有 `/articles/<id>/` URL 与 Sitemap 稳定。
- 支持一篇文章归属多个专题，不复制正文。

**开发措施**

1. 在文章 Frontmatter 中声明归属：

   ```yaml
   topics:
     - id: robot-simulation-platform
       section: mujoco-basics
       order: 1
   ```

2. 专题文件保留专题元数据、章节定义和资源引用；文章类 `items` 改为可选并逐步废弃。
3. 构建先进入“双读兼容”过渡期：同时读取专题文件 `items` 和文章 `topics`，重复声明直接报错；迁移完成后移除文章类 `items`。
4. 增加校验：专题存在、章节存在、专题内文章不重复、章节内 `order` 不重复；未归属专题的文章输出报告但不阻断构建。
5. 保持现有文章 URL；如调整文章目录，必须提供旧地址跳转映射。
6. 提供一次性迁移清单或脚本，把现有专题文件中的文章引用迁移到文章 Frontmatter。

**验收标准**

- 新增文章只需创建 Markdown 并填写 Frontmatter。
- 专题页、侧边栏、Sitemap 和 RSS 行为与当前一致。
- 文章 ID、章节和排序错误在构建阶段报错。
- 现有文章 URL 不变，旧链接可访问。

### 阶段三：内容发现与治理（待开发）

**启动条件**

- 专题文章超过 100 篇，或专题超过 10 个。
- 读者反馈难以找到历史文章。
- 需要按标签、分类、专题组合筛选。
- 需要定期检查外链、图片和孤立内容。

**目标**

- 提升大量内容下的发现效率。
- 把内容质量检查从人工抽查转为 CI 检查。
- 降低失效链接、孤立文章和重复内容的维护成本。

**开发措施**

1. 新增文章索引页 `/articles/`，支持按专题、分类、标签和内容类型筛选，并提供分页或“加载更多”。
2. 专题页章节内容过多时增加分页、折叠或“查看全部”，避免单页过长。
3. Pagefind 增加专题和内容类型过滤器；搜索结果展示所属专题与章节，并支持跳转到章节锚点。
4. 增加内容健康检查 CI：站内/站外链接、图片尺寸与 `alt`、孤立文章、重复引用和失效章节。
5. 增加基于共享专题、章节和标签的自动相关推荐，保留 `related` 人工覆盖。
6. 为文章增加可选生命周期字段，例如 `status` 和 `lastReviewed`，用于内容巡检和过期提醒。
7. 构建后输出内容统计报告，包括专题/章节文章数、更新时间和孤立内容。

**验收标准**

- 读者可通过筛选和搜索在三次点击内找到目标文章。
- 文章索引页和专题页在移动端无横向溢出。
- CI 能发现失效链接、孤立文章、重复引用和缺失图片说明。
- 自动推荐结果可被 `related` 覆盖。

**不做什么**

- 不引入无限层级子专题。
- 不引入需要逐条维护的复杂 CMS。
- 不自动生成未经审核的摘要或推荐文案。
- 不为筛选复制文章正文。
