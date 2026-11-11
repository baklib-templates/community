# 结构

范围是 community。快速开始放入网址或文件时，只建这个模板的站点，确认栏目后再写成站点页面，不建知识库。回复仍然挂在页面上。

`seeds/` 里有一套示例社区。选「先用示例体验」时用这套种子，种子自己已有结构，会跳过编排。

## 两套布局要成对

| 首页 | 帖子页 | 看起来像 |
| --- | --- | --- |
| `templates/index.liquid` | `templates/page.liquid` | 线性列表 |
| `templates/index.forum.liquid` | `templates/page.two.liquid` | 左侧导航加时间线的论坛 |

导入的帖子用 `page`。`page.two` 是论坛外观，字段和 `page` 相同，给已经选了论坛首页的站点用。

首页的子页面是 `page`。帖子页下面还可以有子页面，模板也是 `page`。

## 帖子上有什么

帖子正文在 `title` 和 `content`，都可以写。合集、类型、标签、推荐和置顶也在这一页。回复不是独立模板，提交后附在这页。

`templates/tag.liquid` 是标签页，`templates/search.liquid` 是搜索。`statics/` 里的 `/s/about`、`/s/me`、`/s/new` 等是固定功能页，不是导入内容的落点。

## 提问

快速开始里的「在站点里问」打开 `-/search`。
