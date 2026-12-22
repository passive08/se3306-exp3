export function onRequest(context) {
  const reqStart = Date.now();
  const request = context.request;
  const url = new URL(request.url);
  const method = request.method;

  if (!['GET', 'POST'].includes(method)) {
    return new Response(JSON.stringify({ code: 40500, message: 'method not allowed', data: null }), {
      status: 405,
      headers: { 'content-type': 'application/json;charset=UTF-8' },
    });
  }

  const now = new Date();
  const beijingTime = new Date(now.getTime() + 8 * 3600 * 1000).toISOString().replace('T', ' ').substring(0, 19);

  if (method === 'GET') {
    const delay = parseInt(url.searchParams.get('delay') || '0', 10);
    const sleep = delay > 0 ? Math.min(delay, 2000) : 0;

    // Pages Edge Function 支持返回 Promise<Response>
    const result = (async () => {
      if (sleep > 0) await new Promise((resolve) => setTimeout(resolve, sleep));

      let items = posts.map((post) => ({ ...post }));

      const category = url.searchParams.get('category');
      if (category) {
        items = items.filter((post) => post.category === category);
      }

      const page = Math.max(parseInt(url.searchParams.get('page') || '1', 10), 1);
      const size = Math.min(Math.max(parseInt(url.searchParams.get('size') || '10', 10), 1), 50);

      const total = items.length;
      const paged = items.slice((page - 1) * size, page * size);

      return new Response(
        JSON.stringify({
          code: 0,
          message: 'ok',
          data: {
            items: paged,
            total,
            page,
            size,
          },
        }),
        {
          status: 200,
          headers: {
            'content-type': 'application/json;charset=UTF-8',
            'cache-control': 'no-store',
            'cf-edge-compute-ms': String(Math.max(Date.now() - reqStart, 1)),
          },
        }
      );
    })();

    return result;
  }

  // POST：创建文章（参数校验 + 契约演示，无持久层）
  return request.json()
    .then((body) => {
      if (!body.title?.trim() || !body.content?.trim()) {
        return new Response(
          JSON.stringify({ code: 40001, message: 'title 与 content 为必填字段', data: null }),
          {
            status: 400,
            headers: { 'content-type': 'application/json;charset=UTF-8' },
          }
        );
      }

      const created = {
        slug: `draft-${Date.now()}`,
        title: body.title.trim(),
        category: body.category?.trim() || '随笔',
        author: body.author?.trim() || 'Anonymous',
        publishedAt: now.toISOString().slice(0, 10),
        readTime: '1 min',
        summary: body.content.trim().slice(0, 60),
        content: body.content.trim(),
        tags: [body.category?.trim() || '随笔'],
        accepted: true,
        serverInfo: {
          platform: 'Cloudflare Pages Edge Function',
          persisted: false,
          note: '静态边缘部署无持久层，新文章仅保存于调用方浏览器 localStorage',
          receivedAt: beijingTime,
        },
      };

      return new Response(
        JSON.stringify({ code: 0, message: 'created', data: created }),
        {
          status: 201,
          headers: { 'content-type': 'application/json;charset=UTF-8' },
        }
      );
    })
    .catch(() => {
      return new Response(
        JSON.stringify({ code: 40000, message: '请求体必须是合法 JSON', data: null }),
        {
          status: 400,
          headers: { 'content-type': 'application/json;charset=UTF-8' },
        }
      );
    });
}

// 内置文章数据（与 lib/posts.ts 保持同源）
const posts = [
  {
    slug: 'nextjs-app-router-in-action',
    title: 'Next.js App Router 全栈开发实战',
    category: 'Next.js',
    author: '周依洋',
    publishedAt: '2026-12-20',
    readTime: '8 min',
    summary: '从路由布局、服务端组件、数据获取方式到 API 路由，系统梳理 Next.js App Router 的全栈开发模式。',
    tags: ['Next.js', 'RSC', 'SSG'],
  },
  {
    slug: 'restful-api-design-guide',
    title: 'RESTful API 设计指南（面向前端工程师）',
    category: 'API 设计',
    author: '周依洋',
    publishedAt: '2026-12-18',
    readTime: '6 min',
    summary: '动词与名词怎么搭、状态码怎么选、分页与过滤怎么写：写给前端的全栈接口设计规范。',
    tags: ['REST', 'HTTP', '接口规范'],
  },
  {
    slug: 'frontend-state-management-evolution',
    title: '前端状态管理演进：从 Context 到 Pinia / Redux Toolkit',
    category: '状态管理',
    author: '周依洋',
    publishedAt: '2026-12-15',
    readTime: '7 min',
    summary: '为什么 React 需要外部状态库、Vue 生态为什么选了 Pinia：一次跨框架的状态管理选型复盘。',
    tags: ['Redux', 'Pinia', '状态管理'],
  },
  {
    slug: 'microfrontends-and-module-federation',
    title: '微前端与模块联邦：前端架构的「服务化」',
    category: '架构',
    author: '周依洋',
    publishedAt: '2026-12-12',
    readTime: '9 min',
    summary: '从 iframe 到 Module Federation：大型团队如何拆分前端，独立构建、独立部署、运行时加载。',
    tags: ['微前端', 'Module Federation', 'Vite'],
  },
];
