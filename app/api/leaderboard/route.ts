import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    // Lấy top 10 user có điểm cao nhất
    const topUsers = await prisma.user.findMany({
      orderBy: { score: 'desc' },
      take: 10,
      select: {
        id: true,
        name: true,
        score: true,
        streak: true
      }
    });

    return NextResponse.json({ leaderboard: topUsers });
  } catch (error) {
    return NextResponse.json({ error: "Lỗi tải bảng xếp hạng" }, { status: 500 });
  }
}