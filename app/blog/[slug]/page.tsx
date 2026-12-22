import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '@/lib/posts';

// SSG：构建期为每个 slug 生成静态详情页
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="container" style={{ maxWidth: '48rem' }}>
      <Link href="/blog" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        ← 返回文章列表
      </Link>
      <article className="card" style={{ marginTop: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <span className="badge badge-ssg">SSG 详情页</span>
          <span className="badge badge-ssr">{post.category}</span>
        </div>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{post.title}</h1>
        <div
          style={{
            display: 'flex',
            gap: '1.25rem',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          <span>✍️ {post.author}</span>
          <span>📅 {post.publishedAt}</span>
          <span>⏱ 预计阅读 {post.readTime}</span>
        </div>
        {post.content.split('\n\n').map((paragraph, index) => (
          <p
            key={index}
            style={{ marginBottom: '1rem', color: 'var(--text-main)', lineHeight: 1.8 }}
          >
            {paragraph}
          </p>
        ))}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            marginTop: '1.5rem',
            paddingTop: '1rem',
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          {post.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '0.8rem',
                color: 'var(--accent-cyan)',
                background: 'rgba(56, 189, 248, 0.1)',
                padding: '0.25rem 0.65rem',
                borderRadius: '9999px',
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}
