import { NextResponse } from 'next/server';
import { posts } from '@/lib/posts';

export const runtime = 'edge';

// GET /api/posts?category=Next.js&page=1&size=2
// 返回统一响应结构 { code, message, data }，data 为 { items, total, page, size }
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  let items = [...posts];

  const category = searchParams.get('category');
  if (category) {
    items = items.filter((post) => post.category === category);
  }

  const page = Math.max(parseInt(searchParams.get('page') || '1', 10), 1);
  const size = Math.min(Math.max(parseInt(searchParams.get('size') || '10', 10), 1), 50);

  const total = items.length;
  const paged = items.slice((page - 1) * size, page * size);

  return NextResponse.json({
    code: 0,
    message: 'ok',
    data: {
      items: paged,
      total,
      page,
      size,
    },
  });
}

// POST /api/posts  创建文章（JSON: { title, category, content }）
// 静态部署下边缘环境无持久层：做参数校验 + 契约演示，返回 201
export async function POST(request: Request) {
  let body: { title?: string; category?: string; content?: string; author?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { code: 40000, message: '请求体必须是合法 JSON', data: null },
      { status: 400 }
    );
  }

  if (!body.title?.trim() || !body.content?.trim()) {
    return NextResponse.json(
      { code: 40001, message: 'title 与 content 为必填字段', data: null },
      { status: 400 }
    );
  }

  const now = new Date();
  const beijingTime = new Date(now.getTime() + 8 * 3600 * 1000)
    .toISOString()
    .replace('T', ' ')
    .substring(0, 19);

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

  return NextResponse.json(
    { code: 0, message: 'created', data: created },
    { status: 201 }
  );
}
