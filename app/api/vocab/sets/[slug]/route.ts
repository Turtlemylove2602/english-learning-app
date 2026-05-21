import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  // CÁCH VIẾT MỚI: params là một Promise
  { params }: { params: Promise<{ slug: string }> } 
) {
  try {
    // BƯỚC 1: Await params trước khi truy cập slug
    const resolvedParams = await params;
    
    // BƯỚC 2: Gọi Prisma với slug đã được giải quyết
    const vocabSet = await prisma.vocabularySet.findUnique({
      where: { slug: resolvedParams.slug },
      include: {
        words: true // Lấy kèm danh sách từ vựng
      }
    });

    if (!vocabSet) {
      return NextResponse.json({ error: 'Không tìm thấy bộ từ vựng' }, { status: 404 });
    }

    return NextResponse.json(vocabSet);
  } catch (error) {
    console.error('Error fetching vocab set:', error);
    return NextResponse.json({ error: 'Lỗi server' }, { status: 500 });
  }
}