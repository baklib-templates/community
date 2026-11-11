# 字段

以设置项的 `id` 为准。界面文案来自语言包。

## 全站

| id | 类型 | 作用 |
| --- | --- | --- |
| `logo_url` | 图片 | Logo |
| `default_avatar` | 图片 | 缺省头像 |
| `is_allow_published` | 开关 | 帖子是否先发后审。关闭则要审核后才公开 |
| `is_allow_reply_published` | 开关 | 回复是否先发后审 |
| `daily_post_reply_limit` | 数字 | 每日发帖和回复上限 |
| `feedback_useful_type` | 选择 | 反馈表情 |
| `copyright_info` / `copyright_link_url` | 文本 | 版权文字和链接 |
| `beian_number` / `beian_url` | 文本 | 备案号和链接 |
| `feature_tags` | 多行文本 | 类型标签，一行一个 |
| `collection_tags` | 多行文本 | 合集，一行一个 |
| `is_show_collection_feature_tags` | 开关 | 列表是否显示合集和类型 |
| `is_show_post_form_tags` | 开关 | 发帖表单是否显示这些分类 |
| `is_show_sidebar_stats` | 开关 | 是否显示侧栏统计 |
| `sidebar_stats_articles_label` / `sidebar_stats_qa_label` / `sidebar_stats_members_label` | 文本 | 统计项名称 |
| `header_menu` | 文本 | 顶栏导航 |
| `header_menu_html` / `footer_menu_html` / `head_html` | HTML | 顶栏、页脚、页头注入 |
| `is_show_lucide_icons` / `lucide_icons` | 开关 / 文本 | 图标 |
| `enable_ai_chat_search` | 开关 | 搜索页是否显示 AI 回答。站点未开通 AI 搜索时不出现 |
| `ai_search_completed_text` | 文本 | AI 回答结束语 |
| `weixin_app_id` / `weixin_app_secret` / `weixin_enabled` / `weixin_debug` | 文本或开关 | 微信分享 |

## 首页

`index` 和 `index.forum` 字段相同：

| id | 类型 | 作用 |
| --- | --- | --- |
| `slogan` | 文本 | 首页一句话 |
| `description` | 文本 | 首页说明 |
| `tags` | 标签 | 首页标签 |
| `hero_image_url` / `hero_cta_image_url` | 图片 | 头图和按钮图 |
| `text_color` / `bg_color` | 颜色 | 头图文字和背景 |

## 帖子页 `page` 与 `page.two`

两套字段相同，都可写。导入用 `page`。

| id | 类型 | 作用 |
| --- | --- | --- |
| `title` | 文本 | 帖子标题 |
| `content` | 富文本 | 正文 |
| `icon` | 选择 | 图标 |
| `collection` | 选择 | 合集，选项来自全站 `collection_tags` |
| `feature` | 选择 | 类型，选项来自全站 `feature_tags` |
| `tags` | 标签 | 自由标签 |
| `is_recommend` | 开关 | 推荐 |
| `pinned` | 开关 | 置顶。给管理人员用，普通发帖者不能自己置顶 |
