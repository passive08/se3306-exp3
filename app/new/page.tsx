'use client';

import { useState } from 'react';
import Link from 'next/link';

interface NewPost {
  title: string;
  category: string;
  content: string;
}

export default function NewPostPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('随笔');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<NewPost[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(window.localStorage.getItem('se3306-drafts') || '[]');
    } catch {
      return [];
    }
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !content.trim()) {
      setResult('标题与正文不能为空。');
      return;
    }

    setSubmitting(true);
    setResult(null);

    // 调用 RESTful API：POST /api/posts（本地走 Next API 路由，静态部署走 Edge Function）
    const response = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, category, content }),
    });
    const data = await response.json();

    // 静态部署模式下没有持久化存储层：新文章仅写入 localStorage 做演示
    const draft: NewPost = { title, category, content };
    const next = [draft, ...drafts];
    setDrafts(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('se3306-drafts', JSON.stringify(next));
    }

    setResult(
      data.accepted
        ? `✅ 已提交给服务端（HTTP ${response.status}）。由于部署目标为无状态静态环境，本文同时保存在本浏览器 localStorage（"我的草稿箱"）。`
        : '⚠️ 服务端未接受该请求，请检查接口文档。'
    );
    setTitle('');
    setCategory('随笔');
    setContent('');
    setSubmitting(false);
  };

  return (
    <div className="container" style={{ maxWidth: '56rem' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>新建文章</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        本页为客户端组件（use client 指令）：表单交互由浏览器接管，提交时通过
        Fetch 调用 REST 接口
        <code style={{ color: 'var(--accent-cyan)' }}> POST /api/posts</code>
        ，演示前后端解耦的 API 调用链路。
      </p>

      <form className="card" onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem' }}>
        <div>
          <label
            style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}
          >
            标题 *
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例如：Vite 7 与 Vue 3.5 组合拳"
            style={{
              width: '100%',
              padding: '0.65rem 0.9rem',
              borderRadius: '0.5rem',
              border: '1px solid var(--border-color)',
              background: 'rgba(15, 23, 42, 0.6)',
              color: 'var(--text-main)',
              fontSize: '0.95rem',
            }}
          />
        </div>

        <div>
          <label
            style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}
          >
            分类
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: '100%',
              padding: '0.65rem 0.9rem',
              borderRadius: '0.5rem',
              border: '1px solid var(--border-color)',
              background: '#0f172a',
              color: 'var(--text-main)',
              fontSize: '0.95rem',
            }}
          >
            {['随笔', '前端', 'Next.js', 'Vue', 'API 设计', '架构'].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}
          >
            正文 *
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            placeholder="正文内容……"
            style={{
              width: '100%',
              padding: '0.65rem 0.9rem',
              borderRadius: '0.5rem',
              border: '1px solid var(--border-color)',
              background: 'rgba(15, 23, 42, 0.6)',
              color: 'var(--text-main)',
              fontSize: '0.95rem',
              resize: 'vertical',
            }}
          />
        </div>

        {result && (
          <p style={{ fontSize: '0.9rem', color: 'var(--accent-emerald)' }}>{result}</p>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
          style={{ opacity: submitting ? 0.6 : 1 }}
        >
          {submitting ? '提交中…' : '提交文章（POST /api/posts）'}
        </button>
      </form>

      {drafts.length > 0 && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            💾 我的草稿箱（localStorage 持久化演示，共 {drafts.length} 篇）
          </h2>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {drafts.map((draft, index) => (
              <div
                key={index}
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: '0.5rem',
                  padding: '0.9rem',
                  fontSize: '0.9rem',
                }}
              >
                <strong>{draft.title}</strong>
                <span className="badge badge-csr" style={{ marginLeft: '0.5rem' }}>
                  {draft.category}
                </span>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.4rem', whiteSpace: 'pre-wrap' }}>
                  {draft.content.length > 80
                    ? draft.content.slice(0, 80) + '…'
                    : draft.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '1.5rem' }}>
        <Link href="/" style={{ color: 'var(--accent-cyan)' }}>
          返回首页 →
        </Link>
      </p>
    </div>
  );
}
