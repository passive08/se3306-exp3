export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  summary: string;
  content: string;
  tags: string[];
}

export const posts: BlogPost[] = [
  {
    slug: 'nextjs-app-router-in-action',
    title: 'Next.js App Router 全栈开发实战',
    category: 'Next.js',
    author: '周依洋',
    publishedAt: '2026-12-20',
    readTime: '8 min',
    summary:
      '从路由布局、服务端组件、数据获取方式到 API 路由，系统梳理 Next.js App Router 的全栈开发模式。',
    content: `Next.js 从 13 版开始引入了 App Router，它与传统 Pages Router 最大的区别在于：默认采用服务端渲染（SSR / SSG），并把组件划分为「服务端组件（RSC）」与「客户端组件（CSR）」两类。

在服务端组件中，你可以直接 await 数据库查询、读取文件系统、调用内部 API，而无需把这些逻辑搬到客户端。客户端组件则通过 'use client' 指令声明，可以挂载事件监听、使用 useState / useEffect 等浏览器 API。

本实验中，博客列表页与详情页都是纯静态页面（构建期预渲染），而「新建文章」表单在客户端提交，并调用 /api/posts 演示 RESTful 风格的接口设计。由于部署平台为 Cloudflare Pages 的静态模式，POST 请求不会在服务端持久化，而是由前端内存态接管并做演示说明——这一点在部署文档中有完整解释。

总结：App Router 的价值在于「按需混合渲染」——页面主体走 SSG 保证首屏速度，交互区块走 CSR 保证体验，接口设计走标准 REST 保证前后端解耦。`,
    tags: ['Next.js', 'RSC', 'SSG'],
  },
  {
    slug: 'restful-api-design-guide',
    title: 'RESTful API 设计指南（面向前端工程师）',
    category: 'API 设计',
    author: '周依洋',
    publishedAt: '2026-12-18',
    readTime: '6 min',
    summary:
      '动词与名词怎么搭、状态码怎么选、分页与过滤怎么写：写给前端的全栈接口设计规范。',
    content: `REST（Representational State Transfer）是一种架构风格，它通过「资源 + 动词」的方式组织 API。对前端工程师而言，掌握 RESTful 设计能让你在拿到接口文档时迅速判断设计是否合理。

核心原则：
1. 资源用名词（/posts、/posts/1），不用动词（避免 /createPost）；
2. HTTP 方法表达动作：GET 查询、POST 创建、PUT/PATCH 更新、DELETE 删除；
3. 状态码语义化：200 成功、201 已创建、400 参数错误、404 不存在、500 服务异常；
4. 使用查询参数完成过滤与分页：/api/posts?category=Next.js&page=2&size=10。

在本实验的博客站中，GET /api/posts 返回全部文章，POST /api/posts 接受 JSON 创建文章（本地开发时走 Next.js API 路由，静态部署时由客户端接管）。

良好的接口设计还能显著降低前端联调成本：一致的字段命名、可预测的错误结构（统一 { code, message, data }）、以及可缓存的 Cache-Control 头。`,
    tags: ['REST', 'HTTP', '接口规范'],
  },
  {
    slug: 'frontend-state-management-evolution',
    title: '前端状态管理演进：从 Context 到 Pinia / Redux Toolkit',
    category: '状态管理',
    author: '周依洋',
    publishedAt: '2026-12-15',
    readTime: '7 min',
    summary:
      '为什么 React 需要外部状态库、Vue 生态为什么选了 Pinia：一次跨框架的状态管理选型复盘。',
    content: `状态管理的本质问题：多个组件共享同一份数据时，如何保证「单一数据源（Single Source of Truth）」？

React 早期靠 Redux：单向数据流 + Action 类型 + Reducer 纯函数。它非常严谨但样板代码多；Redux Toolkit 通过 createSlice 大幅精简了 API。Vue 生态则走向了另一条路：Vuex 是类 Redux 的集中式管理，而 Pinia（Vue 3 官方推荐）用 TypeScript 原生 + 去除了 mutations 概念，支持模块化 devtools，被 Vue 团队视为对 Vuex 的正式替代。

本实验四将使用 Vue 3 + Pinia 实现一个带路由守卫的完整应用，正好与此文呼应：store 负责「全局数据」，props 负责「父子传递」，局部 state 留给组件自身——三者边界清晰，项目才不会混乱。

结论：没有银弹，选框架官方推荐的方案（React → Zustand / RTK，Vue → Pinia）几乎总是最优解。`,
    tags: ['Redux', 'Pinia', '状态管理'],
  },
  {
    slug: 'microfrontends-and-module-federation',
    title: '微前端与模块联邦：前端架构的「服务化」',
    category: '架构',
    author: '周依洋',
    publishedAt: '2026-12-12',
    readTime: '9 min',
    summary:
      '从 iframe 到 Module Federation：大型团队如何拆分前端，独立构建、独立部署、运行时加载。',
    content: `微前端（Micro Frontends）把大型前端应用拆成多个可独立开发、独立部署的子应用，由「宿主（host）」在浏览器中聚合渲染。

早期的做法是 iframe 隔离（简单但体验割裂）、Web Components（标准化但生态弱），而 Webpack 5 引入的 Module Federation 成为主流方案：子应用（remote）构建时暴露组件清单，宿主在运行时通过 URL 拉取 remoteEntry.js 完成动态加载。

在 Vue 3 + Vite 体系中，@module-federation/runtime 把同样的能力以「零配置」方式实现：
  const remoteModule = await loadRemote('remote-a/Cards');
  然后直接用 <remoteModule.default /> 渲染即可。

实验六将完整演示该流程：一个 host + 两个 remote（文章卡片、统计面板），三者分别 3000/3001/3002 端口本地运行，host 跨端口拉取远程组件同页渲染，并部署到 Cloudflare Pages 验证线上 URL 加载。`,
    tags: ['微前端', 'Module Federation', 'Vite'],
  },
];
