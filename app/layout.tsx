import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { posts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'SE3306 实验三 - Next.js 全栈博客站',
  description:
    'Web前端框架技术实验作业：基于 Next.js App Router 的全栈博客站（SSG 列表 + SSG 详情 + API 路由 + 客户端新建文章演示）',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="nav-header">
          <div className="container nav-content">
            <Link href="/" className="nav-logo">
              <span>📝 SE3306 实验三</span>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 400 }}>
                | Next.js 全栈博客站
              </span>
            </Link>
            <nav className="nav-links">
              <Link href="/" className="nav-link">文章列表</Link>
              <Link href="/blog" className="nav-link">博客</Link>
              <Link href="/new" className="nav-link">新建文章</Link>
              <Link href="/about" className="nav-link">关于</Link>
            </nav>
          </div>
        </header>

        <main style={{ minHeight: 'calc(100vh - 12rem)', padding: '2.5rem 0' }}>
          {children}
        </main>

        <footer
          style={{
            borderTop: '1px solid var(--border-color)',
            padding: '2rem 0',
            textAlign: 'center',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
          }}
        >
          <div className="container">
            共 {posts.length} 篇内置文章 · Next.js App Router + SSG + API 路由 ·
            Cloudflare Pages 静态部署 · SE3306 实验三
          </div>
        </footer>
      </body>
    </html>
  );
}
