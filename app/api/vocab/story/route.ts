import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  let targetWord = "";
  
  try {
    const body = await req.json().catch(() => ({}));
    const words = body?.words || [];
    targetWord = words[0];

    if (!targetWord) {
      return NextResponse.json({ error: "Thiếu từ vựng để kể chuyện" }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Chưa cấu hình GEMINI_API_KEY");
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Bật cờ Ép JSON chuẩn 100% của Gemini
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    // 🎯 PROMPT MỚI: Truyền động lực và sử dụng linh hoạt ngữ pháp
    const prompt = `
    Bạn là một người thầy truyền cảm hứng học tiếng Anh.
    Hãy viết một đoạn văn ngắn hoặc một câu nói truyền động lực (khoảng 2-3 câu) bằng tiếng Anh, CÓ SỬ DỤNG từ vựng: "${targetWord}".
    
    Yêu cầu BẮT BUỘC:
    1. Nội dung phải mang ý nghĩa TRUYỀN ĐỘNG LỰC, khích lệ sự cố gắng, vượt qua khó khăn.
    2. Sử dụng từ "${targetWord}" ĐÚNG NGỮ PHÁP (nếu là danh từ thì dùng như danh từ, động từ dùng như động từ).
    3. Bôi đậm từ đó bằng thẻ HTML <strong>${targetWord}</strong> trong câu tiếng Anh.
    4. BẮT BUỘC phải dịch toàn bộ nội dung đó sang tiếng Việt thật hay và ý nghĩa, ngăn cách với bản tiếng Anh bằng thẻ <br/><br/>.
    
    CHỈ TRẢ VỀ ĐÚNG 1 JSON OBJECT THEO ĐỊNH DẠNG SAU:
    {
      "story": "[Tiếng Anh có chứa <strong>${targetWord}</strong>]<br/><br/>[Tiếng Việt]"
    }
    `;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    
    // Bộ lọc an toàn chống vỡ JSON
    text = text.replace(/```(json)?/gi, '').trim();
    const startIndex = text.indexOf('{');
    const endIndex = text.lastIndexOf('}');
    
    if (startIndex !== -1 && endIndex !== -1) {
      text = text.substring(startIndex, endIndex + 1);
    }
    
    const jsonResponse = JSON.parse(text);

    if (jsonResponse.story) {
      return NextResponse.json({ story: jsonResponse.story });
    } else {
      throw new Error("JSON không chứa dữ liệu story");
    }

  } catch (error: any) {
    console.error("[Story API] Lỗi AI:", error.message);
    
    // 🛡️ DỰ PHÒNG THÔNG MINH MỚI: Ghép từ nào vào cũng hợp lý về mặt ngữ pháp!
    const fallbackStory = `
      Every single word you learn is a stepping stone to your success. Today, taking the time to understand the word <strong>${targetWord || 'vocabulary'}</strong> proves that you are constantly striving for a better version of yourself. Keep shining!<br/><br/>
      Mỗi một từ vựng bạn học được đều là một bước đệm dẫn đến thành công. Hôm nay, việc dành thời gian để thấu hiểu từ <strong>${targetWord || 'vocabulary'}</strong> chứng tỏ bạn đang không ngừng nỗ lực cho một phiên bản tốt đẹp hơn của chính mình. Hãy tiếp tục tỏa sáng nhé!
    `;
    
    return NextResponse.json({ story: fallbackStory });
  }
}