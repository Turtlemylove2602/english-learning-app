import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { originalQuestion } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Missing API Key" }, { status: 500 });

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // ÉP AI TRẢ VỀ CHUẨN ĐỊNH DẠNG JSON
    const prompt = `
    Bạn là chuyên gia ra đề thi tiếng Anh.
    Người dùng vừa làm sai câu hỏi sau: "${originalQuestion.question}"
    Giải thích ngữ pháp của câu đó là: "${originalQuestion.explanation}"

    NHIỆM VỤ: Hãy tạo ra MỘT câu hỏi trắc nghiệm MỚI TINH, kiểm tra đúng điểm ngữ pháp đó, nhưng dùng từ vựng và ngữ cảnh hoàn toàn khác.
    
    BẮT BUỘC trả về ĐÚNG định dạng JSON dưới đây, KHÔNG kèm theo bất kỳ văn bản nào khác, không dùng dấu markdown (\`\`\`json):
    {
      "question": "Câu hỏi mới chứa chỗ trống ______",
      "options": ["đáp án A", "đáp án B", "đáp án C", "đáp án D"],
      "correctIdx": (Nhập số 0, 1, 2 hoặc 3 tương ứng với đáp án đúng),
      "explanation": "Giải thích ngắn gọn tại sao đáp án này đúng"
    }
    `;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    
    // Dọn dẹp phòng trường hợp AI "táy máy" thêm dấu markdown
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();

    const newQuestion = JSON.parse(text);

    return NextResponse.json(newQuestion);
  } catch (error) {
    console.error("Lỗi khi tạo câu hỏi mới:", error);
    return NextResponse.json({ error: "Không thể tạo câu hỏi lúc này" }, { status: 500 });
  }
}