import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const sets = await prisma.vocabularySet.findMany({
      include: {
        _count: {
          select: { words: true } // Đếm số từ có trong mỗi bộ
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ sets });
  } catch (error) {
    return NextResponse.json({ error: "Lỗi tải thư viện khóa học" }, { status: 500 });
  }
}