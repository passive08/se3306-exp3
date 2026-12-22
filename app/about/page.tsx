import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="container" style={{ maxWidth: '56rem' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>关于本站 · 实验说明</h1>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>🏗 技术架构</h2>
        <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)', lineHeight: 2 }}>
          <li>
            框架：<strong>Next.js 14（App Router）+ React 18 + TypeScript</strong>，与实验一技术栈保持一致。
          </li>
          <li>
            渲染策略：文章列表与详情页均为 <strong>SSG（构建期预渲染）</strong>，数据源是
            <code style={{ color: 'var(--accent-cyan)' }}> lib/posts.ts</code>{' '}
            的静态 JSON，保证首屏直出。
          </li>
          <li>
            交互区块：<strong>「新建文章」页为客户端组件</strong>（use client），通过 Fetch 调用
            <code style={{ color: 'var(--accent-cyan)' }}> POST /api/posts</code>
            ，体现全栈应用中「服务端资源 + 客户端交互」的混合模式。
          </li>
          <li>
            接口设计：REST 风格——<code style={{ color: 'var(--accent-cyan)' }}>GET /api/posts</code>{' '}
            返回文章列表（支持 ?category= 过滤与 ?page=&amp;size= 分页），
            <code style={{ color: 'var(--accent-cyan)' }}>POST /api/posts</code>{' '}
            创建文章。本地开发走 Next.js API Route，静态部署时由 Cloudflare Edge Function 接管。
          </li>
        </ul>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>🌐 部署架构与取舍</h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
          本站部署于 <strong>Cloudflare Pages（静态模式）</strong>，与实验一相同：
          <code style={{ color: 'var(--accent-cyan)' }}> next build</code>{' '}
          产出 out/ 静态文件，API 路由与 SSG 数据接口由 functions/ 目录下的
          <strong> Edge Function</strong> 运行（零冷启动，就近边缘节点响应）。
        </p>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginTop: '0.75rem' }}>
          ⚠️ <strong>关于数据持久化的说明</strong>：静态边缘部署是无状态环境，无法直接挂载
          传统关系型数据库。因此 POST /api/posts 在边缘侧只做「接口契约演示」
          （校验参数、返回 201 与统一响应结构
          <code style={{ color: 'var(--accent-cyan)' }}> {'{ code, message, data }'} </code>
          ），
          新建的文章由前端写入浏览器 localStorage（"我的草稿箱"）。
          若接入持久层，可平滑替换为 Cloudflare KV / D1 或外部数据库——
          接口契约不变，仅实现层变化，这正是分层架构（Controller / Service / Repository）
          的价值：部署形态变化不影响上层代码。
        </p>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>📚 学习要点回顾</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
          {[
            ['SSG 预渲染', 'generateStaticParams 为每个 slug 在构建期生成静态页面'],
            ['RSC 服务端组件', '列表页无需 use client 即可读取本地数据源'],
            ['RESTful API', '名词资源 + 动词方法 + 语义化状态码'],
            ['边缘计算', 'Edge Runtime 的 onRequest 模型与 CF 全球 Anycast 分发'],
          ].map(([title, desc]) => (
            <div
              key={title}
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: '0.5rem',
                padding: '1rem',
              }}
            >
              <strong style={{ color: 'var(--accent-emerald)' }}>{title}</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '1.5rem' }}>
          <Link href="/" className="btn btn-outline">← 返回首页</Link>
        </div>
      </div>
    </div>
  );
}
