import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { auth } from '@/lib/auth';

// DÒNG QUAN TRỌNG NHẤT: Ép Next.js không được dùng bộ nhớ tạm, luôn lấy Real-time
export const dynamic = 'force-dynamic';

// 1. LẤY TIẾN ĐỘ CỦA USER ĐANG ĐĂNG NHẬP
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.email) return NextResponse.json({ progress: [] });

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ progress: [] });

    const progress = await prisma.grammarProgress.findMany({ where: { userId: user.id } });
    return NextResponse.json({ progress });
  } catch (error) {
    return NextResponse.json({ progress: [] });
  }
}

// 2. LƯU ĐIỂM SỐ VÀO DATABASE KHI LÀM XONG
export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) return NextResponse.json({ error: "Vui lòng đăng nhập!" }, { status: 401 });

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "Không tìm thấy User" }, { status: 404 });

    const { lessonId, score, total } = await req.json();
    const completed = score === total;

    const existing = await prisma.grammarProgress.findUnique({
      where: { userId_lessonId: { userId: user.id, lessonId } }
    });
    const bestScore = existing ? Math.max(existing.score, score) : score;

    const progress = await prisma.grammarProgress.upsert({
      where: { userId_lessonId: { userId: user.id, lessonId } },
      update: { score: bestScore, completed: (bestScore === total) },
      create: { userId: user.id, lessonId, score: bestScore, completed }
    });

    return NextResponse.json({ success: true, progress });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}