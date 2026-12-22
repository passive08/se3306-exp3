# Web前端框架技术 实验三：Next.js 全栈博客站

> **课程编码**：SE3306
> **实验名称**：Next.js 全栈博客站
> **代码仓库**：se3306-exp3
> **技术选型**：React 18 + Next.js 14 (App Router) + TypeScript + SSG + Edge Functions
> **提交人**：周依洋（24软件1班 · 2024034743020）

---

## 一、实验目的与任务要求
1. 掌握 Next.js App Router 的目录路由、服务端组件（RSC）与客户端组件（CSR）的混合渲染模式。
2. 使用 `generateStaticParams` 实现文章的 SSG 预渲染，保证首屏直出。
3. 按 REST 规范设计并实现 `GET /api/posts`（列表 + 过滤 + 分页）与 `POST /api/posts`（创建）两个接口。
4. 将博客站部署到 Cloudflare Pages（静态模式 + Edge Functions），与实验一保持同一部署形态。

## 二、功能实现解析

| 页面 / 接口 | 路径 | 渲染模式 | 说明 |
| :--- | :--- | :--- | :--- |
| 首页看板 | `/` | SSG | 文章统计卡片 + 内置文章网格，构建期直出 |
| 文章列表 | `/blog` | SSG | 遍历 `lib/posts.ts` 数据源渲染 |
| 文章详情 | `/blog/[slug]` | SSG | `generateStaticParams` 为每个 slug 生成物理页面 |
| 新建文章 | `/new` | **CSR**（use client） | 表单校验 + Fetch 调用 `POST /api/posts`，成功后写入 localStorage 草稿箱 |
| 关于 / 实验说明 | `/about` | SSG | 技术架构与部署取舍说明 |
| 文章接口 | `/api/posts` | Edge Function | GET（?category=&page=&size=）/ POST（参数校验 + 201 契约响应） |

### 全栈数据流

```mermaid
flowchart LR
  A[lib/posts.ts 静态数据源] --> B[SSG 列表页 / 详情页]
  A --> C[API Route GET /api/posts]
  D[客户端表单 POST] --> E[POST /api/posts]
  E --> F{部署形态}
  F -->|本地开发| G[Next.js API Route]
  F -->|CF Pages| H[Edge Function + localStorage 草稿箱]
```

### 关于数据持久化的取舍（重要说明）
部署目标 Cloudflare Pages 为**无状态静态边缘环境**，无法直接挂载关系型数据库。
因此 `POST /api/posts` 在边缘侧实现「接口契约演示」：校验参数、返回 HTTP 201
与统一响应结构 `{ code, message, data }`；新文章由前端写入浏览器 localStorage
（"我的草稿箱"）。若接入持久层（Cloudflare KV / D1 / 外部数据库），接口契约不变，
仅实现层替换——这正体现了分层架构（Controller / Service / Repository）的价值。

## 三、本地运行指南

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务（API 路由由 Next.js 提供）
npm run dev          # http://localhost:3000

# 3. 生产构建（静态导出到 out/）
npm run build
npm run start

# 接口自测
curl http://localhost:3000/api/posts
curl "http://localhost:3000/api/posts?category=Next.js"
curl -X POST http://localhost:3000/api/posts -H "Content-Type: application/json" \
     -d '{"title":"测试","category":"随笔","content":"正文内容"}'
```

## 四、部署（Cloudflare Pages）
- 构建命令：`npm run build`
- 输出目录：`out`
- Edge Functions 目录：`functions/`（`/api/posts` 由 `functions/api/posts.js` 接管）
- 仓库与部署地址：

| 项目 | 地址 |
| :--- | :--- |
| 代码仓库 | https://github.com/passive08/se3306-exp3 |
| 部署地址 | https://se3306-exp3.pages.dev （部署完成后填入） |

## 五、验收清单
- [ ] `npm run build` 通过，`out/` 生成全部静态页面
- [ ] `/blog/nextjs-app-router-in-action` 等 4 个详情页直出 HTML（查看源码可见正文）
- [ ] `/api/posts` 返回 JSON；`?category=Next.js` 可过滤
- [ ] `/new` 提交表单后 localStorage 草稿箱出现新条目
- [ ] 部署地址可直接打开并交互
