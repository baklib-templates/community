# Baklib Community (Question) Theme

This is a discussion site. A post is a page, and replies stay on that page. Use it for communities and support forums. Do not use it for product documentation or a company website.

The content model is documented in Chinese under `docs/`. Read that before the changelog below. Visual rules stay in [DESIGN.md](DESIGN.md) and are not required to understand where content goes.

| File | Read it to learn |
| --- | --- |
| [docs/README.md](docs/README.md) | Index of the docs |
| [docs/overview.md](docs/overview.md) | What it is, and when to use it |
| [docs/structure.md](docs/structure.md) | The two layouts, and where posts go |
| [docs/schema.md](docs/schema.md) | Field ids, and which ones are writable |
| [docs/usage.md](docs/usage.md) | How to set the site up |
| [docs/activation.yml](docs/activation.yml) | Get-started arrangement recipe |

**Docs (ZH):** See [README.zh-CN.md](README.zh-CN.md) for the Chinese readme.

**Tutorial:** [https://github.com/baklib-templates/community](https://github.com/baklib-templates/community)  

**Demo:** [https://demo-question.uibak.com/](https://demo-question.uibak.com/)

**Theme id:** `community` (`theme_name` in `config/settings_schema.json`). Renaming from a previous id may affect existing site bindings—confirm migration with your Baklib environment before deploying.

---

## Recent updates

**2026-07-23**

- **Pinterest visual system:** cream chrome + single red CTA color schemas (`fashion` / `pinterest`); quiet cards, pill search, chip filters. See [DESIGN.md](./DESIGN.md).
- Front-end post form: collection / feature / tags (whitelisted in `user_permitted_attributes`).
- Footer: copyright text vs ICP filing split; custom copyright link URL.
- Tighter reply ProseMirror spacing; homepage sidebar stats card; Desk-only post pinning; mobile resource-type scroll padding fix.

**2026-07-16**

- **My community (`/s/me`):** After sign-in, the header opens My community (your posts with review badges, related threads, replies received). Account profile remains a secondary link to the org profile page.
- **Organization user auto-publish:** Organization users (`department_ids` present—same heuristic as the daily post limit) always publish **posts and replies** immediately, regardless of post/reply review settings.
- **Review visibility:** Authors see an under-review banner on their own unpublished posts; My community lists review badges; the new-post form points users to My community for status.

**2026-06-26**

- **Comment moderation (independent from posts):** In theme settings you can choose publish-first or review-first for **replies**, separately from **posts**. Enabled by default: replies appear immediately after submission; when disabled, staff must approve replies before they show on the site.

---

## Features

### Layout presets

- **Reddit-style** (`index.liquid` + `page.liquid`): Classic vertical list and thread layout.
- **Discourse-style** (`index.forum.liquid` + `page.two.liquid`): Three-column feel with left nav, main column, and optional timeline.

### Capabilities

- Publishing with title, body, tags, and collections
- Unlimited nested replies (both layout presets)
- Tags and collections on list and detail views
- Timeline widget on Discourse-style topic pages
- Related topics
- Feedback / reactions on posts
- Site search (header menu entry)
- **My community** (`/s/me`): your posts (with review status), related threads, and replies received
- Optional moderation: publish-first vs review-first, separately for posts and replies; organization users always publish posts and replies immediately
- Responsive UI and dark mode
- Turbo / Turbo Stream for partial updates

---

## Screenshots

Index
Forum index
Feeds
Topic
Comments

---

## Repository layout

```text
├── README.md
├── README.zh-CN.md
├── config/settings_schema.json
├── layout/
├── locales/
│   ├── zh-CN.json
│   ├── zh-CN.schema.json
│   ├── en.json
│   ├── en.schema.json
│   ├── de.json
│   ├── de.schema.json
│   ├── fr.json
│   ├── fr.schema.json
│   ├── ja.json
│   └── ja.schema.json
├── snippets/
├── statics/
│   ├── about.liquid
│   ├── edit.liquid
│   ├── feed.liquid
│   ├── new.liquid
│   ├── replies.liquid
│   ├── tag.liquid
│   ├── tags.liquid
│   └── terms.liquid
├── templates/
├── assets/
├── seeds/
├── package.json
├── tailwind.config.js
└── yarn.lock
```

---

## Templates

Page templates, the two layouts, and fields are in [docs/structure.md](docs/structure.md) and [docs/schema.md](docs/schema.md).

---

## Stack

- Liquid templates  
- Tailwind CSS + Stimulus + Turbo

---

## Getting started

Setup, layout pairing, and where imported posts go are in [docs/usage.md](docs/usage.md). Sample data stays in `seeds/`. The get-started recipe is [docs/activation.yml](docs/activation.yml).

---

## Highlights checklist

- Dual home/topic layouts  
- Nested replies  
- Tags & collections  
- Timeline (Discourse-style topics)  
- Related topics  
- Responsive + dark mode  
- Turbo Stream updates

