# Community 用户社区模板 Skill

给 AI 和模板维护者阅读。快速开始按本文和 `manifest.yml` 把一句业务描述变成一个有分类、有首批帖子、用户可以参与讨论的社区。

## 定位

适合想让用户互相解答、沉淀使用经验、发布官方公告的企业：产品用户社区、开发者社区、学员交流社区。用户登录后发帖和回复，官方帖子作为首批内容引导讨论。

不适合：

- 只需要官方发布、不需要用户参与：用企业官网或产品文档模板。
- 以资料下载为主：用资源门户模板。

## 信息架构

首页 → 帖子。帖子按"合集"（内容类别，例如使用问答、公告）和"主题"（话题，例如新手入门、最佳实践）筛选，两组选项在站点设置里维护，示例按行业预置。

| 内容 | 模板 | 可写字段 | 数量建议 |
| --- | --- | --- | --- |
| 首页标语 | `index` | `slogan`（20 字以内）、`description`（60 字以内） | 1 组 |
| 官方帖子 | `page` | `title`、`content` | 6 到 8 篇 |

帖子的合集、主题和图标由示例设定，快速开始只改写标题和正文。

## 写作规范

- 首批帖子以官方身份写：欢迎帖、社区规则、提问指南、常见问题、经验分享示例。
- 标题像用户真实会发的帖子，问题类用问句。
- 正文 100 到 300 字，用短段落；问答帖先写问题背景，再给出解答步骤。
- 语气友好、直接，鼓励用户回复和补充。

## 事实边界

- 不编造用户昵称、用户数量、活跃数据、活动时间和奖品。
- 活动和公告类帖子写成模板，例如"活动时间：待定"，由客户补充。
- 不承诺响应时效、赔偿或服务等级。


## Agent 能力协议 v2

真实成员发布帖子、回复和投票。

- 采用 `community` 的实际数据模型。层级：page。正文语义字段为 `content`，以当前页面 schema 为准。
- 配置和内容优先；需要改变布局时，复制官方固定版本为组织模板，在独立候选中改代码，真实预览及模型检查通过后采用。不得修改公共模板、绕过只读来源或鉴权。
- 设计回退只恢复设计，保留当前 CMS / 知识库 / 资源 / 社区人工内容。
- 首次只建当前语言；缺少真实内容时显示准确空状态，不自动把示例作为客户事实。
- 事实边界：不伪造成员、帖子、回复或赞同数。
- 资料、栏目、内容和媒体必须保留可追溯的真实来源；停止和重试不得重复创建。

## Agent v2 实际写入接口

本节优先于早期示例：默认创建空基础站点，不自动灌入行业示例或虚构客户数据。
公共字段由 `configure_site` 按真实类型写入：logo_url、default_avatar、daily_post_reply_limit、feedback_useful_type、copyright_info、copyright_link_url、beian_number、beian_url、feature_tags、collection_tags、is_show_collection_feature_tags、is_show_post_form_tags、is_show_sidebar_stats、sidebar_stats_articles_label、sidebar_stats_qa_label、sidebar_stats_members_label、header_menu、is_show_lucide_icons、lucide_icons、enable_ai_chat_search、ai_search_completed_text。
`seed_content` 的 `fields` 接收当前页声明的真实字段 JSON；枚举必须是已有选项，依赖 `$site` 的选项先在公共设置中配置。
素材先用 `find_assets` 查询当前组织，再将返回的 `asset-编号` 写入对应 image_picker/video_picker/dam_picker 字段。图片、视频、音频和下载附件保持正式 DAM 引用；禁止伪造地址。
代码定制先 `read_template` 读完固定版本文件，再 `customize_template` 提交文件候选；后台渲染通过后，`manage_template_design` 经客户确认采用或回退。全部模板都允许该路径，但不能改变专用内容模型、只读来源字段、权限、真实身份、表单契约。
