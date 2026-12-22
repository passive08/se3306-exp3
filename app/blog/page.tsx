import Link from 'next/link';
import { posts } from '@/lib/posts';

export default function BlogList() {
  return (
    <div className="container">
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>全部文章</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        列表页在构建期由 Next.js 预渲染为静态 HTML（SSG），文章数据来自
        <code style={{ color: 'var(--accent-cyan)' }}> lib/posts.ts</code>，
        与 <code style={{ color: 'var(--accent-cyan)' }}> /api/posts</code>{' '}
        共享同一数据源，保证前后端一致性。
      </p>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {posts.map((post, index) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="card">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="badge badge-ssr">{post.category}</span>
              <h2 style={{ fontSize: '1.2rem' }}>{post.title}</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.75rem 0' }}>
              {post.summary}
            </p>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span>✍️ {post.author}</span>
              <span>📅 {post.publishedAt}</span>
              <span>⏱ {post.readTime}</span>
              <span>
                {post.tags.map((t) => (
                  <span
                    key={t}
                    style={{ marginRight: '0.4rem', color: 'var(--accent-cyan)' }}
                  >
                    #{t}
                  </span>
                ))}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
