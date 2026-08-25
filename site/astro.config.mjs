import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// 部署到 GitHub Pages 的项目页（https://<user>.github.io/project-volume/）。
// 如果改用自定义域名或用户/组织页（<user>.github.io），把 base 改回 "/"。
const SITE = "https://klaw-quants.github.io";
const BASE = "/project-volume/";

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [sitemap()],
});
