# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在此仓库中工作时提供指导。

## 项目概述

上海悦工有限责任公司（智能弱电系统行业）的企业官网。技术栈：**Nuxt 3 + Vue 3 + TypeScript + Tailwind CSS**，配置为**静态站点生成（SSG）**模式。

## 常用命令

```bash
npm run dev        # 启动开发服务器
npm run generate   # 构建静态站点（输出至 .output/public/）
npm run build      # Nitro 构建（SSR 模式，较少使用）
npm run preview    # 预览已生成的静态输出
```

项目无测试或 lint 脚本。

## 架构说明

**入口流程：** `app.vue` → `NuxtLayout`（解析为 `layouts/default.vue`）→ `NuxtPage`（基于 `pages/` 目录的文件系统路由）

**布局：** `layouts/default.vue` 为所有页面包裹 `AppHeader`（固定导航栏、移动端菜单）和 `AppFooter`（快捷链接、联系信息）。

**页面（共 6 个）：**
- `/` — Hero 区、数据统计、服务概览、精选案例、行动号召
- `/about` — 公司简介、核心价值观、发展历程时间轴
- `/services` — 设计 / 施工 / 运维三大业务板块 + 行业领域
- `/cases` — 客户端可筛选的项目案例展示
- `/team` — 团队成员卡片 + 招募 CTA
- `/contact` — 联系信息、询价表单（纯客户端，无后端）、地图占位

**自动导入：** Nuxt 自动导入所有 Vue composable（`ref`、`computed`、`useHead`、`useRoute` 等）及组件，无需显式 `import`。

**样式体系：**
- 全站使用 Tailwind 工具类；品牌色板定义于 `tailwind.config.js`（`brand-dark`、`brand-mid`、`brand-navy`、`brand-blue`、`brand-cyan`、`brand-light`、`brand-muted`）
- 可复用组件类（`.btn-primary`、`.btn-outline`、`.card-glass`、`.section-title` 等）通过 `@layer components` 定义于 `assets/css/main.css`
- 设计风格：深海蓝底色（`#081628`）、电气蓝主色（`#2575F0`）、科技天蓝辅色（`#2EC4E8`）、毛玻璃卡片、蓝色网格点阵背景

**关键配置文件：**
- `nuxt.config.ts` — Nitro `preset: 'static'`、全局 head（标题模板、Google Fonts）、`@nuxtjs/tailwindcss` 模块
- `tailwind.config.js` — 品牌色、字体（Inter + Noto Sans SC）、自定义背景图、动画（`fade-up`、`glow-pulse`）
- `assets/css/main.css` — 全局样式、CSS 变量、`@layer components` 组件类定义

**静态输出：** `npm run generate` 写入 `.output/public/`，`dist/` 目录为其软链接。

## 内容语言

所有可见内容均为简体中文。页面 `<title>` 使用模板 `%s | 上海悦工有限责任公司`。
