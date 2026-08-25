# 博客（Astro）

这是仓库里独立的博客子项目，和上层的期权量化研究代码（`backtests/`、`data/`、`notebooks/`、`scripts/`）没有依赖关系。

## 本地开发

```bash
cd site
npm install
npm run dev
```

默认地址是 `http://localhost:4321/project-volume/`（`/project-volume/` 是配置的 `base` 路径）。

## 新增/修改文章

在 `src/content/blog/` 下新建或编辑 `.md` 文件，frontmatter 格式：

```md
---
title: "文章标题"
description: "一句话简介（可选）"
pubDate: 2026-08-26
tags: ["随笔"]
draft: false
---

正文……
```

## 构建

```bash
npm run build   # 产物在 site/dist/
npm run preview # 本地预览构建产物
```

## 部署

推送到 `main` 分支、且改动落在 `site/**` 时，`.github/workflows/deploy-blog.yml` 会自动构建并发布到 GitHub Pages。

首次启用需要手动做一次：仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。之后每次 push 都会自动重新部署。

## 目录结构

```
site/
├── astro.config.mjs      # 站点 URL、base 路径、集成
├── src/
│   ├── content.config.ts # 文章的 frontmatter schema
│   ├── content/blog/     # 所有文章（Markdown）
│   ├── layouts/          # 页面骨架、文章详情布局
│   ├── components/       # 页头、页脚
│   ├── pages/            # 路由：首页、关于、文章详情、RSS
│   └── styles/           # 全局样式
└── public/               # 静态资源（favicon 等）
```
