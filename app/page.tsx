import Link from 'next/link';
import { posts } from '@/lib/posts';

export default function Home() {
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>
          Next.js 全栈博客站
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '48rem' }}>
          基于 Next.js 14 App Router 构建的全栈博客系统：列表与详情页采用
          SSG 构建期预渲染保证首屏速度，「新建文章」为客户端交互区块并调用
          RESTful API 路由，接口设计遵循标准名词 + 动词规范。
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>{posts.length}</div>
          <div style={{ color: 'var(--text-muted)' }}>内置文章（SSG 预渲染）</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-purple)' }}>{categories.length}</div>
          <div style={{ color: 'var(--text-muted)' }}>文章分类</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-emerald)' }}>2</div>
          <div style={{ color: 'var(--text-muted)' }}>API 路由（GET / POST）</div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>内置文章</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card"
            style={{ display: 'block' }}
          >
            <span className="badge badge-csr" style={{ marginBottom: '0.75rem' }}>
              {post.category}
            </span>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{post.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
              {post.summary}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span>{post.author} · {post.publishedAt}</span>
              <span>{post.readTime}</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>🚀 快速入口</h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link href="/blog" className="btn btn-primary">浏览全部文章</Link>
          <Link href="/new" className="btn btn-outline">新建文章（调用 API）</Link>
          <Link href="/about" className="btn btn-outline">技术说明与部署</Link>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
          接口调试：直接访问 <code style={{ color: 'var(--accent-cyan)' }}>/api/posts</code>{' '}
          查看 JSON 响应；携带 <code style={{ color: 'var(--accent-cyan)' }}>?category=分类名</code>{' '}
          可按分类过滤。
        </p>
      </div>
    </div>
  );
}
