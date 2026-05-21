import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Ép Next.js luôn lấy dữ liệu mới nhất, không dùng cache đệm
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Lấy toàn bộ bài học và câu hỏi từ Database
    const allLessons = await prisma.grammarLesson.findMany({
      include: {
        questions: true // Lấy kèm luôn danh sách câu hỏi
      },
      orderBy: {
        createdAt: 'asc' // Sắp xếp theo thứ tự tạo
      }
    });

    // Phân loại bài học vào 4 ngăn kéo cho giao diện đọc được
    const grammarData = {
      basic: allLessons.filter(lesson => lesson.level === 'BEGINNER'),
      intermediate: allLessons.filter(lesson => lesson.level === 'INTERMEDIATE'),
      advanced: allLessons.filter(lesson => lesson.level === 'ADVANCED'),
      mix: allLessons.filter(lesson => lesson.level === 'MIX') // ✨ MẮT XÍCH BỊ THIẾU ĐÂY RỒI!
    };

    return NextResponse.json(grammarData);
  } catch (error) {
    console.error("Lỗi khi tải danh sách bài học:", error);
    return NextResponse.json({ error: "Không thể tải dữ liệu" }, { status: 500 });
  }
}