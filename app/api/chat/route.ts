import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    // 1. Nhận tin nhắn và thông tin câu hỏi từ Giao diện gửi lên
    const { message, questionContext } = await req.json();

    // 2. Lấy API Key từ file .env
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { reply: "Lỗi: Chưa cấu hình GEMINI_API_KEY trong file .env" }, 
        { status: 500 }
      );
    }

    // 3. Khởi tạo AI Gemini
    const genAI = new GoogleGenerativeAI(apiKey);
    // Thay chữ 1.5 thành 2.5
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // 4. THẦN CHÚ KHỐNG CHẾ AI (Giúp AI trả lời ngắn gọn, tự nhiên, không lặp từ)
    const prompt = `
    Bạn là một gia sư tiếng Anh thông minh, thân thiện. Đang hỗ trợ người dùng làm câu trắc nghiệm sau:
    - Câu hỏi: "${questionContext.question}"
    - Các đáp án: ${questionContext.options.join(', ')}
    - Đáp án đúng là: ${questionContext.options[questionContext.correctIdx]}.
    - Lý do đúng: ${questionContext.explanation}

    Người dùng vừa nhắn: "${message}"

    YÊU CẦU TRẢ LỜI CỰC KỲ NGHIÊM NGẶT:
    1. Trả lời vô cùng TỰ NHIÊN, như 2 người bạn đang chat với nhau. Xưng "mình" và gọi là "bạn".
    2. NGẮN GỌN, đi thẳng vào trọng tâm. TUYỆT ĐỐI KHÔNG được lặp lại câu hỏi của người dùng. Không được dùng văn mẫu như "Gia sư AI xin giải thích...".
    3. NẾU người dùng chỉ hỏi ngắn (VD: "đáp án B thì sao", "còn C thì sao"), hãy trả lời cực ngắn gọn (1-2 câu).
    4. CHỈ KHI NÀO người dùng yêu cầu rõ ràng (VD: "tại sao", "giải thích chi tiết", "giải thích thêm"), bạn mới được phân tích sâu về ngữ pháp.
    `;

    // 5. Gửi câu hỏi cho Gemini và chờ câu trả lời
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // 6. Trả câu trả lời về cho Giao diện
    return NextResponse.json({ reply: responseText });

  } catch (error) {
    console.error("Lỗi khi gọi Gemini API:", error);
    return NextResponse.json(
      { reply: "Oops, mạng mẽo hình như có chút vấn đề hoặc API Key bị lỗi. Bạn thử hỏi lại mình nhé!" }, 
      { status: 500 }
    );
  }
}