---
name: robot-content-import
description: 导入 Markdown、DOC 或 DOCX 文章到 RoboExplore，判断归入 blog 或专题文章，修复 frontmatter、表格、列表、图片和标题格式并验证构建。当用户要求导入文章、转换 Word 文档、新增专题文章或整理排版时使用。
---

# RoboExplore 内容导入

把外部 Markdown、DOC 或 DOCX 源文件整理成可构建、可发布的 RoboExplore 内容。目标是完成归属判断、文件落位、元数据修复、正文排版和构建验证，而不是只做格式转换。

## 何时使用

- 用户提供 Markdown、DOC 或 DOCX 文件或粘贴文章，要求导入网站。
- 用户要求把 Word 文档转换成项目所需的 Markdown 格式。
- 用户要求新增专题文章、博客文章或专题合集。
- 用户要求修复文章里的表格、列表、图片、标题、公式或链接排版。

不适用于纯代码功能开发、与内容导入无关的页面改版。

## 内容保真原则

- **只改格式，不改内容**：新生成文件中的正文文字、标点、语序、段落含义、列表项、代码和公式必须与源文件一致。
- 不得润色、改写、扩写、缩写、合并、拆分、补写或删减正文，也不得调整章节顺序或把段落改写成要点。
- 图片如需本地化，只调整路径和 Markdown 写法，不得更换图片、调整图片顺序或改写图片说明。
- DOC/DOCX 转换只改变文件格式和排版表达，不得借转换之名改写正文；转换后必须核对文字、表格、列表、链接、公式和图片是否完整。
- 如果源文件存在明显错误（错别字、语病、过期信息），保留原文，在完成报告中指出，不自行修改。
- 唯一例外：按下方「删除文末签名块」规则删除指定内容。

## DOC / DOCX 转换

Word 文档必须先转换成临时 Markdown，再执行下方导入流程。转换成功不等于导入完成。

1. 不修改原始 Word 文件。临时 Markdown、DOCX 和提取的媒体放在系统临时目录，例如 `$env:TEMP\roboexplore-import\`，不要直接写入 `src/content/`，也不要提交这些中间文件。
2. DOCX 优先使用 Pandoc 转换，并提取其中的图片：

```powershell
New-Item -ItemType Directory -Force "$env:TEMP\roboexplore-import"
pandoc "源文件.docx" --from=docx --to=gfm --wrap=none --extract-media="$env:TEMP\roboexplore-import\media" --output="$env:TEMP\roboexplore-import\article.md"
```

3. DOC 不能按上述 DOCX 命令直接转换。先用本机 Microsoft Word 或 LibreOffice 将副本转成临时 DOCX，再执行同一命令；不要仅修改扩展名。
4. 转换前检查所需工具是否可用。缺少 Pandoc，或 DOC 缺少 Word/LibreOffice 时，明确报告依赖并请求安装工具或提供 DOCX/Markdown；不得假装转换成功。
5. 转换后逐项核对标题、段落、表格、列表、链接、公式和图片数量及顺序。出现乱码、缺段、表格错位、公式丢失或图片缺失时停止导入并报告，不得根据上下文猜测补写。
6. 核对通过后，把临时 Markdown 作为本 Skill 后续流程的源文件。提取的图片在正式导入时复制到对应内容目录的 `Images/`，只改为相对路径，不更换、删减或调整顺序。
7. 公式定界符统一为项目支持的 `$...$` 和 `$$...$$`，但不得修改公式本身。扫描件、图片型文字或无法提取的嵌入对象应报告给用户，不擅自 OCR 或补写。

## 工作流

### 1. 先读取现状

至少检查：

- 源文件全文和它的图片、附件位置。
- `src/content/blog/` 与 `src/content/articles/` 现有文件名。
- `src/data/topics/*.json` 现有专题、章节和引用。
- `src/data/taxonomy.json` 可用分类。
- `src/data/resources.json` 可用资源。
- `docs/CONTENT_GUIDE.md` 中与本次内容类型相关的章节。

不要凭记忆假设文件名、专题 ID 或分类 ID。

### 2. 判断放入 Blog 还是专题文章

| 内容特征 | 归属 |
|---|---|
| 多篇文章构成连续学习路径，需要章节编排 | `src/content/articles/`，并加入一个专题 |
| 单篇独立总结、资料汇总、经验记录，无法自然归入现有专题 | `src/content/blog/` |
| 外部资源清单、课程、工具入口 | 优先维护 `src/data/resources.json`，不要硬写成文章 |
| 自己的开源项目 | 维护 `src/data/projects.json`，不要写成文章 |

专题文章必须能回答“它属于哪条学习路径”。普通专题需要确定章节；平台合集只确定“父合集 → 子专题”，例如“机器人仿真平台 → MuJoCo 仿真”，子专题直接维护有序文章列表，不再划分章节。如果只是资料堆叠，放 Blog 更合适。无法判断归属时，默认放 Blog，并向用户说明理由；不要擅自把独立文章塞进不相关专题。

Blog 不能被专题文件引用。若文章需要进入专题，必须放在 `src/content/articles/`。

### 3. 文件名与文章 ID

- 不要直接修改用户上传的源文件；先复制到目标内容目录，再在副本上整理。副本只做格式调整，正文内容不得改动（删除文末签名块除外）。
- 文件名就是文章 ID，也是 URL 的一部分。
- 只使用小写英文、数字、短横线和中文，不要空格、大写英文、下划线。
- 推荐格式：`01-mujoco入门与环境搭建.md`、`05-机器人逆运动学.md`。
- Astro 会把 ID 中的英文转成小写、空格转成短横线；专题文件必须引用归一化后的 ID。
- 重命名已发布文章时，同步更新所有专题引用、相关文章引用和旧地址跳转。

### 4. 修复 Frontmatter

Blog 模板：

```markdown
---
title: "文章标题"
description: "一句话摘要"
pubDate: 2026-12-08
updatedDate: 2026-12-08
category: control-theory
tags:
  - 控制理论
draft: false
featured: false
example: false
readingTime: "8 分钟"
related:
  - article:model-predictive-control
  - blog:mpc-introduction
---
```

专题文章模板：

```markdown
---
title: "文章标题"
description: "一句话摘要"
category: simulation
tags:
  - MuJoCo
  - 仿真
pubDate: 2026-12-08
updatedDate: 2026-12-08
order: 1
draft: false
featured: false
example: false
readingTime: "8 分钟"
related:
  - article:state-estimation
---
```

硬性规则：

- `category` 只能是 `robotics`、`control-theory`、`reinforcement-learning`、`embodied-ai`、`simulation`，不能写中文名称。
- `draft` 必须是 `false`，否则文章不会生成详情页，专题引用也会报错。
- `example` 只在内容确为演示占位时为 `true`；真实内容省略或设为 `false`。
- `related` 只接受 `blog:slug` 或 `article:slug`，不接受 `knowledge:`。
- 日期使用 `YYYY-MM-DD`。
- 标题不要重复写在正文里；详情页已经渲染 `title`。

### 5. 整理正文格式

#### 标题

- 正文从 `##` 开始，不要再用 `#` 写文章标题。
- 不要写 `Step1:`、`Step2:` 或 `1.1`、`2.3` 这类手工编号，页面会按 `h2`–`h6` 层级自动编号；导入带编号的标题时，只删除编号，保留标题文字。
- 标题不要用反引号包裹 XML 标签，例如不要写 ``## `<worldbody>` — 说明``，改为 `## worldbody：说明`。
- 标题层级保持连续，避免跳级使用 `####`。

#### 表格

表格必须是标准管道表，前后留空行，并且有分隔行：

```markdown
| 属性 | 说明 | 示例 |
|---|---|---|
| `name` | 刚体名称 | `name="table"` |
| `pos` | 相对位置 | `pos="0 0 0.5"` |
```

- 分隔行不能省略，否则会渲染成普通文本。
- 列数不要过多；移动端表格支持横向滚动，但列越少越易读。
- 单元格内的代码用行内反引号，不要塞入大段代码块。

#### 列表

- 无序列表使用 `-`，有序列表使用 `1.`。
- 列表前保留空行，避免被当成上一段的一部分。
- 嵌套列表缩进两个空格。
- 不要手工输入圆点或数字字符，CSS 会恢复列表标记。

#### 图片

- 专题文章图片放在 `src/content/articles/Images/`，Blog 图片放在对应内容目录的 `Images/`。
- 使用相对路径：`![说明](./Images/example.png)`。
- `alt` 必须描述图片内容，不能为空。
- 优先使用 WebP 或压缩后的 PNG/JPEG；超过 1 MB 的图片先压缩。
- 不要引用本地临时路径、桌面路径或未授权截图。
- 页面样式已统一处理居中、最大宽度和最大高度，无需在 Markdown 里写 HTML 宽度。

#### 删除文末签名块

源文件末尾由 `---` 分隔、用 `<center>` 包裹的签名图片块一律删除，例如：

```html
---
<center>
<img src="https://fastly.jsdelivr.net/gh/bucketio/img18@main/2026/06/26/1782458083575-d319c25a-b0b2-4a0f-a2e6-28f263cd0ee8.jpg" width="100">  
</center>
```

规则：

- 删除 `<center>` 包裹的签名图片块，并连带删除紧邻其前的 `---` 分隔线。
- 签名块之前的正文保持原样，不得顺带删改。
- 这是唯一允许的内容删减；其他正文内容一律保留。

#### 代码、公式与链接

- 代码块必须带语言标记，例如 ```python、```bash、```xml。
- 行内代码使用反引号，适合命令、字段名、文件名。
- 行内公式使用 `$...$`，独立公式使用 `$$...$$`。
- 普通文本中的美元价格写成 `\$42.99`，避免 `$` 被解析为公式定界符；不要改动价格数字。
- 外部链接使用 `[文字](https://...)` 或 `<https://...>`，不要写成 `**https://...**`。
- 强调重点用 `**加粗**`，不要整段加粗。
- 引用说明使用 `>`，不要用普通段落模拟引用。

### 6. 加入专题

在 `src/data/topics/` 下按“一顶层专题/合集一文件”维护，文件名为 `<topic-id>.json`。普通专题使用 `sections`：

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
      "id": "basics",
      "title": "基础知识",
      "description": "入门概念与基础文章",
      "items": [
        { "type": "article", "id": "01-robotics-basics" },
        { "type": "article", "id": "02-forward-kinematics" }
      ]
    },
    {
      "id": "reference-resources",
      "title": "参考资源",
      "description": "外部课程与文档",
      "items": [
        { "type": "resource", "id": "robotics-kinematics" }
      ]
    }
  ]
}
```

合集使用 `children` 包含一层子专题，文章和资源引用直接放在子专题的 `items` 中，不设置 `sections`：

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

- 顶层 `order` 全局唯一并决定专题列表顺序；父子节点的 `id` 均全局唯一，使用小写英文和短横线。
- 普通专题使用 `sections`，合集使用 `children`，两者不能同时出现在同一节点；合集子专题只能使用 `items`，不能包含 `sections` 或 `children`。
- `children` 数组决定子专题顺序，子专题的 `items` 数组决定文章和资源顺序；不要再为基础、进阶、运动学等主题划分子章节。
- 普通专题的章节 `id` 在专题内唯一，用于专题页锚点和侧边栏分组。
- `items` 中的文章 ID 必须与 `src/content/articles/` 中的文件名完全一致，并经过小写归一化。
- 资源 ID 必须存在于 `src/data/resources.json`。
- 同一叶子专题内不能重复引用同一文章或资源；同一文章仍可被不同专题引用。
- 草稿节点设置 `draft: true`，不会生成公开页面或文章回链，也不会解析其中引用；公开合集至少要有一个公开子专题。
- 合集与子专题都使用 `/topics/<topic-id>/` 扁平路由，不创建嵌套 URL。
- 构建会校验缺失文章、未发布文章、缺失资源、重复引用、节点 ID/order 重复和普通专题的章节 ID 重复。
- JSON 不能有注释、尾随逗号或 `};`。

### 7. 验证

依次执行：

```powershell
npm run check
npm run build
```

构建通过后确认：

- 新文章路由 `/articles/<id>/` 或 `/blog/<id>/` 已生成。
- 专题页 `/topics/<topic-id>/` 中包含新文章；合集内容还要检查父合集卡片和目标子专题的直接文章列表，确认没有章节目录。
- 文章详情页左侧“所属专题”下出现正确的父合集（如有）和子专题；无章节子专题显示完整文章列表，普通专题仍显示章节文章列表。
- 表格有边框和居中文字，列表有圆点，图片居中且不超宽。

## 常见报错对照

| 报错 | 原因 | 修复 |
|---|---|---|
| `Topic references missing or unpublished article "X"` | 专题引用的 ID 不存在、大小写不一致、文章 `draft: true` 或缺少 frontmatter | 用归一化后的文件名 ID，补全 frontmatter，设 `draft: false` |
| `Topic references missing resource "X"` | 资源 ID 不在 `resources.json` | 补资源或改用正确 ID |
| `Invalid enum value` 或分类校验失败 | `category` 写了中文名称 | 改为 taxonomy 中的英文 ID |
| `Duplicate item ... in topic` | 同一专题重复引用 | 删除重复项 |
| 表格显示成普通文本 | 缺少表头分隔行或表格前后没有空行 | 补 `|---|---|` 和空行 |
| 列表没有圆点 | CSS 被重置或列表前缺少空行 | 保持标准 Markdown 列表，项目样式已统一恢复 |
| 标题出现两个 `1.1` | Markdown 手工编号与 CSS 自动编号叠加 | 删除标题文字前的手工编号，保留自动编号 |
| 价格被当成公式或出现 `unicodeTextInMathMode` | 普通文本中的 `$` 被识别为公式定界符 | 将美元价格写成 `\$...`，不改变数字 |
| 图片不显示 | 路径错误、大小写不一致、图片未放进内容目录 | 使用 `./Images/...` 并核对文件名 |
| 路由冲突 | 同一 slug 同时存在真实 Blog 和旧地址跳转 | 删除或调整 `src/pages/blog/[slug].astro` 中的旧映射 |

## 完成后输出

向用户简要报告：

- 文件放在 `blog` 还是 `articles`，为什么。
- 是否加入专题，父合集（如有）、子专题 ID；普通专题还需说明所属章节。
- 修复了哪些格式问题。
- `npm run check` 和 `npm run build` 的结果。
- 新页面的访问路径。

不要提交或推送 Git，除非用户明确要求。
