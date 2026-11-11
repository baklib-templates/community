# Baklib Community（问答社区）模板

[English readme（主文档）](./README.md)

这是问答和讨论站。一篇帖子是一个页面，回复挂在这页上。适合社区、技术支持和需要发帖回复的场合。不适合产品文档，也不适合企业官网。

要知道结构、字段和怎么用，按顺序读 `docs/`。下面的更新日志和视觉说明不能代替内容模型。

| 文件 | 读它是为了 |
| --- | --- |
| [docs/README.md](docs/README.md) | 分册目录 |
| [docs/overview.md](docs/overview.md) | 是什么、什么场合用 |
| [docs/structure.md](docs/structure.md) | 两种布局和帖子放哪 |
| [docs/schema.md](docs/schema.md) | 字段 id，以及能不能改 |
| [docs/usage.md](docs/usage.md) | 建站后怎么配 |
| [docs/activation.yml](docs/activation.yml) | 快速开始的编排配方 |

颜色和组件见 [DESIGN.md](DESIGN.md)，那不是必读的内容说明。

**教程**： https://help.baklib.cn/themes/community/question  

**Demo**： https://demo-question.uibak.com/

**模板标识**：`theme_name` 为 `community`（见 `config/settings_schema.json`）。若从旧 id 升级，请在 Baklib 环境中确认站点绑定与迁移方式。

---

## 最近更新

**2026-07-23**

- **Pinterest 视觉改版：** 新增 Pinterest 色板（`fashion` / `pinterest`），奶油底 + 红色主 CTA；全局按钮/表单/导航/列表卡/侧栏按 [DESIGN.md](./DESIGN.md) 用色纪律统一。详见设计规范文档。
- **发帖分类：** 前台发帖/编辑表单可选合集、类型、标签（`user_permitted_attributes` 已放行）。
- **页脚：** 版权文案与备案号拆分；版权链接可单独配置。
- **评论留白：** 收紧回复区 ProseMirror 段落间距与操作区 margin。
- **侧栏统计：** 首页可显示文章 / 问答 / 成员计数（文章=帖子数，问答=评论数，成员=站点成员数，非组织全员）。
- **帖子置顶：** Desk 可勾选 `pinned`，列表优先展示并带「置顶」徽章；普通用户不可自置顶。
- **移动端：** 首页资源类型横滑两端裁切修复。

**2026-07-16**

- **我的社区（`/s/me`）：** 登录后可在顶栏进入「我的社区」，查看我的帖子（含审核中/已发布）、与我相关、收到的回复；账号资料仍可从次入口打开组织个人资料页。
- **组织用户免审：** 组织用户（`department_ids` 非空，与日发帖限额判定一致）发帖、回复均始终即时发布，不受站点「帖子/评论先发后审」开关限制；访客账号仍跟随站点设置。
- **待审可见：** 作者在详情页可见审核中横幅；「我的社区」列表对本人帖展示审核状态徽章；发帖表单提示可在我的社区查看审核状态。

**2026-06-26**

- **评论审核（与帖子独立）：** 站点设置中可单独配置评论的先发后审或先审后发，与帖子审核互不影响。默认开启：评论提交即展示；关闭后需后台审核通过才会在前台显示。

---

## 核心特性

### 双模板风格

- **Reddit 风格** (`page.liquid`)：传统垂直布局，适合简洁的问答展示
- **Discourse 风格** (`page.two.liquid`)：现代三栏布局，包含左侧导航、主内容区和右侧时间线

### 主要功能

- **帖子发布与管理**：用户可以发布问题，提供标题、正文、标签和集合分类
- **多层级回复系统**：支持无限层级的嵌套回复，两种风格可选
  - Reddit 风格：作者/日期在上方，内容在下方
  - Discourse 风格：头像在左侧，作者+时间同一行，时间右对齐
- **标签与集合**：支持多标签分类和集合管理，在列表页和详情页展示
- **时间线展示**：Discourse 风格中提供右侧时间线，显示主帖和回复的时间节点
- **相关主题推荐**：自动推荐相关话题，提升内容发现
- **点赞/反馈系统**：支持对帖子进行点赞反馈
- **搜索功能**：站内搜索入口（页头「更多」菜单）
- **用户个人资料**：显示用户活动等（依赖平台账号体系）
- **我的社区**：`/s/me` 聚合本人帖子、与我相关与收到的回复；顶栏主入口指向此处
- **审核机制**：帖子与评论可分别配置先发后审或先审后发；组织用户发帖与回复均始终即时发布
- **响应式设计**：适配桌面端和移动端

---

## 截图

![首页](./assets/images/theme/zh-CN/index.webp)
![论坛首页](./assets/images/theme/zh-CN/index-forum.webp)
![信息流](./assets/images/theme/zh-CN/feeds.webp)
![帖子](./assets/images/theme/zh-CN/question.webp)
![评论](./assets/images/theme/zh-CN/comment.webp)

---

## 项目结构（节选）

```text
├── README.md                 # 英文主文档
├── README.zh-CN.md           # 本文件
├── config/settings_schema.json
├── locales/
│   ├── zh-CN.json / zh-CN.schema.json
│   ├── en.json / en.schema.json
│   ├── de.json / de.schema.json（德语）
│   ├── fr.json / fr.schema.json（法语）
│   └── ja.json / ja.schema.json（日语）
├── statics/about.liquid      # /s/about 说明页
├── statics/me.liquid         # /s/me 我的社区
├── statics/tag.liquid / tags.liquid
├── templates/index.liquid / index.forum.liquid / page.liquid / page.two.liquid
└── snippets/ …（含 page_published_flag / reply_published_flag 组织用户免审）
```

完整树状结构见 [README.md](./README.md)。

---

## 使用说明

建站、选布局和导入落点见 [docs/usage.md](docs/usage.md)。示例数据在 `seeds/`，编排配方在 `docs/activation.yml`。

---

## 技术栈

- TailwindCSS + Stimulus + Turbo  
- Liquid  

---

## 特色功能

- 双风格模板切换  
- 无限层级嵌套回复  
- 标签和集合分类  
- 时间线展示  
- 相关主题推荐  
- 响应式设计  
- 暗色模式支持  
- Turbo Stream 实时更新  
