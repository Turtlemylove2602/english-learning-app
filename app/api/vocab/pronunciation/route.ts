import { NextResponse } from 'next/server';

// 🚀 KHO TỪ VỰNG LÕI TÁCH BIỆT TRÊN SERVER
const PRONUNCIATION_DATA = {
  easy: [
    { en: "hello", vi: "Xin chào" },
    { en: "water", vi: "Nước uống" },
    { en: "apple", vi: "Quả táo" },
    { en: "house", vi: "Ngôi nhà" },
    { en: "money", vi: "Tiền bạc" },
    { en: "happy", vi: "Hạnh phúc" },
    { en: "music", vi: "Âm nhạc" },
    { en: "night", vi: "Ban đêm" },
    { en: "world", vi: "Thế giới" },
    { en: "heart", vi: "Trái tim" }
  ],
  medium: [
    { en: "beautiful", vi: "Xinh đẹp" },
    { en: "important", vi: "Quan trọng" },
    { en: "knowledge", vi: "Kiến thức" },
    { en: "language", vi: "Ngôn ngữ" },
    { en: "successful", vi: "Thành công" },
    { en: "understand", vi: "Hiểu biết" },
    { en: "difficult", vi: "Khó khăn" },
    { en: "tomorrow", vi: "Ngày mai" },
    { en: "remember", vi: "Ghi nhớ" },
    { en: "mountain", vi: "Ngọn núi" }
  ],
  hard: [
    { en: "pronunciation", vi: "Sự phát âm" },
    { en: "entrepreneur", vi: "Doanh nhân" },
    { en: "unfortunately", vi: "Thật không may" },
    { en: "communication", vi: "Sự giao tiếp" },
    { en: "extraordinary", vi: "Phi thường" },
    { en: "responsibility", vi: "Trách nhiệm" },
    { en: "uncomfortable", vi: "Không thoải mái" },
    { en: "congratulations", vi: "Chúc mừng" },
    { en: "philosophical", vi: "Thuộc về triết học" },
    { en: "vocabulary", vi: "Từ vựng" }
  ]
};

export async function GET(req: Request) {
  // Lấy cấp độ (level) từ URL, ví dụ: /api/pronunciation?level=easy
  const { searchParams } = new URL(req.url);
  const level = searchParams.get('level') || 'easy';

  const data = PRONUNCIATION_DATA[level as keyof typeof PRONUNCIATION_DATA];

  if (!data) {
    return NextResponse.json({ error: "Cấp độ không tồn tại" }, { status: 400 });
  }

  return NextResponse.json({ words: data });
}