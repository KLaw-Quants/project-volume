---
title: "欢迎来到我的博客"
description: "这是第一篇示例文章，介绍这个博客是怎么搭建的。"
pubDate: 2026-08-25
tags: ["公告"]
---

欢迎！这是用 [Astro](https://astro.build/) 搭建的一个极简博客，作为脚手架先跑起来，方便你后续按自己的想法修改。

## 怎么写新文章

在 `site/src/content/blog/` 目录下新建一个 `.md` 文件，顶部加上 frontmatter，例如：

```md
---
title: "文章标题"
description: "一句话简介（可选）"
pubDate: 2026-08-26
tags: ["随笔"]
---

正文内容，支持标准 Markdown 语法。
```

保存后，首页和 RSS 会自动包含这篇文章。

## 怎么本地预览

```bash
cd site
npm install
npm run dev
```

打开终端提示的地址（默认 `http://localhost:4321/project-volume/`）即可看到效果。

## 怎么上线

推送到 `main` 分支后，`.github/workflows/deploy-blog.yml` 会自动构建并发布到 GitHub Pages（首次使用前，需要在仓库 Settings → Pages 里把 Source 设置为 "GitHub Actions"）。
