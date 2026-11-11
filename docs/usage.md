# 怎么用

1. 用这个模板建社区站点。不要为帖子再建知识库。
2. 还没有自己的内容时，可以用种子里的示例社区。示例会跳过编排。
3. 成对选布局：线性列表用 `index` 加 `page`；论坛用 `index.forum` 加 `page.two`。不要只换其中一个。
4. 从网址或文件导入时，帖子写成 `page`。回复仍在页面上，导入不会单独生成回复表。
5. 先在全站写好 `collection_tags` 和 `feature_tags`，帖子上的合集和类型才能选。
6. 审核用 `is_allow_published` 和 `is_allow_reply_published`。组织成员发帖和回复会直接公开。
7. 提问入口是 `-/search`。站点开通 AI 搜索后，搜索页会在结果上方按关键词作答。

编排方案见 [activation.yml](activation.yml)：按原目录、每个顶层目录一个版块，或先平铺成帖子。

颜色和组件见仓库根目录的 `DESIGN.md`，那是视觉规范，不决定内容放哪。
