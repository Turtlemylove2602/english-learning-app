import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// 🚀 KHO CÂU HỎI DỰ PHÒNG (30+ CÂU)
const FALLBACK_POOL = [
  { level: 1, sentence: "The sky is ____.", answer: "blue", vietnamese: "Bầu trời màu xanh." },
  { level: 2, sentence: "I need to ____ some water.", answer: "drink", vietnamese: "Tôi cần uống nước." },
  { level: 3, sentence: "She is a beautiful ____.", answer: "girl", vietnamese: "Cô ấy là một cô gái xinh đẹp." },
  { level: 4, sentence: "He goes to school ____ bus.", answer: "by", vietnamese: "Anh ấy đi học bằng xe buýt." },
  { level: 5, sentence: "They are playing football in the ____.", answer: "park", vietnamese: "Họ đang chơi bóng đá trong công viên." },
  { level: 6, sentence: "My favorite ____ is math.", answer: "subject", vietnamese: "Môn học yêu thích của tôi là toán." },
  { level: 7, sentence: "Please turn off the ____ before leaving.", answer: "lights", vietnamese: "Vui lòng tắt đèn trước khi rời đi." },
  { level: 8, sentence: "The book is ____ the table.", answer: "on", vietnamese: "Quyển sách ở trên bàn." },
  { level: 9, sentence: "I am looking ____ to seeing you.", answer: "forward", vietnamese: "Tôi mong chờ được gặp bạn." },
  { level: 10, sentence: "It's raining cats and ____.", answer: "dogs", vietnamese: "Trời đang mưa tầm tã." },
  { level: 1, sentence: "I have a pet ____.", answer: "dog", vietnamese: "Tôi có một chú chó cưng." },
  { level: 2, sentence: "The opposite of hot is ____.", answer: "cold", vietnamese: "Trái nghĩa với nóng là lạnh." },
  { level: 3, sentence: "Can you ____ me the salt?", answer: "pass", vietnamese: "Bạn có thể đưa tôi lọ muối không?" },
  { level: 4, sentence: "I ____ to the gym every morning.", answer: "go", vietnamese: "Tôi đi tập gym mỗi sáng." },
  { level: 5, sentence: "She ____ a letter to her friend yesterday.", answer: "wrote", vietnamese: "Cô ấy đã viết một lá thư cho bạn hôm qua." },
  { level: 6, sentence: "The capital of France is ____.", answer: "paris", vietnamese: "Thủ đô của Pháp là Paris." },
  { level: 7, sentence: "A triangle has three ____.", answer: "sides", vietnamese: "Một hình tam giác có ba cạnh." },
  { level: 8, sentence: "I can't ____ my keys anywhere.", answer: "find", vietnamese: "Tôi không thể tìm thấy chìa khóa của mình ở đâu." },
  { level: 9, sentence: "He works as an ____ in a tech company.", answer: "engineer", vietnamese: "Anh ấy làm kỹ sư trong một công ty công nghệ." },
  { level: 10, sentence: "They decided to ____ the meeting.", answer: "cancel", vietnamese: "Họ quyết định hủy buổi họp." },
  { level: 1, sentence: "Birds can ____ in the sky.", answer: "fly", vietnamese: "Chim có thể bay trên bầu trời." },
  { level: 2, sentence: "I usually eat ____ for breakfast.", answer: "bread", vietnamese: "Tôi thường ăn bánh mì vào bữa sáng." },
  { level: 3, sentence: "He is listening to his favorite ____.", answer: "song", vietnamese: "Anh ấy đang nghe bài hát yêu thích của mình." },
  { level: 4, sentence: "My sister is a ____.", answer: "teacher", vietnamese: "Chị gái tôi là một giáo viên." },
  { level: 5, sentence: "We should protect the ____.", answer: "environment", vietnamese: "Chúng ta nên bảo vệ môi trường." },
  { level: 6, sentence: "The movie was very ____.", answer: "exciting", vietnamese: "Bộ phim rất thú vị." },
  { level: 7, sentence: "Please close the ____ when you leave.", answer: "door", vietnamese: "Vui lòng đóng cửa khi bạn rời đi." },
  { level: 8, sentence: "I need to buy some ____ at the supermarket.", answer: "food", vietnamese: "Tôi cần mua một ít thức ăn ở siêu thị." },
  { level: 9, sentence: "The concert will ____ at 8 PM.", answer: "start", vietnamese: "Buổi hòa nhạc sẽ bắt đầu lúc 8 giờ tối." },
  { level: 10, sentence: "He gave me a beautiful ____ of flowers.", answer: "bunch", vietnamese: "Anh ấy tặng tôi một bó hoa tuyệt đẹp." }
];

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const word = body?.word || "";

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Chưa cấu hình GEMINI_API_KEY");
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // 🎯 TUYỆT CHIÊU 1: Thử nhiều model để vượt qua lỗi 404 do SDK cũ
    const modelsToTry = ["gemini-1.5-flash", "gemini-1.5-pro-latest", "gemini-pro", "gemini-1.0-pro"];
    let result = null;

    // 🎯 TUYỆT CHIÊU 2: Đổi mới câu hỏi bằng Seed
    const topics = ["Du lịch", "Khoa học vũ trụ", "Công nghệ", "Cuộc sống", "Lịch sử", "Ẩm thực", "Nghệ thuật", "Thể thao", "Kinh doanh", "Điện ảnh"];
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    const randomSeed = Math.floor(Math.random() * 1000000);

    const prompt = word 
      ? `Bạn là API tạo game. CHỈ TRẢ VỀ ĐÚNG MỘT MẢNG JSON, KHÔNG CÓ TEXT NÀO KHÁC.
         Từ vựng trọng tâm: "${word}". Chủ đề: "${randomTopic}". Mã Seed: ${randomSeed}.
         Tạo đúng 10 câu tiếng Anh khác nhau. Khó dần từ 1-10. Đục lỗ từ "${word}" bằng "____".
         Format: [{"level": 1, "sentence": "...", "answer": "...", "vietnamese": "..."}]`
      : `Bạn là API tạo game. CHỈ TRẢ VỀ ĐÚNG MỘT MẢNG JSON, KHÔNG CÓ TEXT NÀO KHÁC.
         Chủ đề: "${randomTopic}". Mã Seed: ${randomSeed}.
         Tạo đúng 10 câu tiếng Anh khác nhau. Khó dần từ 1-10. Đục lỗ 1 từ quan trọng bằng "____".
         Format: [{"level": 1, "sentence": "...", "answer": "...", "vietnamese": "..."}]`;

    // Lặp qua các model, cái nào không bị 404 thì lấy cái đó
    for (const modelName of modelsToTry) {
      try {
        console.log(`[Minigame API] Đang thử model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        result = await model.generateContent(prompt);
        if (result) {
          console.log(`[Minigame API] 🟢 Thành công với: ${modelName}`);
          break;
        }
      } catch (err) {
        console.log(`[Minigame API] 🔴 Thất bại với: ${modelName}`);
        continue;
      }
    }

    if (result) {
      const text = result.response.text();
      
      // 🎯 TUYỆT CHIÊU 3: BỘ LỌC REGEX "BẤT TỬ"
      // Trích xuất chính xác mọi thứ nằm giữa dấu ngoặc vuông [...]
      const match = text.match(/\[[\s\S]*\]/);
      
      if (match) {
        let jsonStr = match[0];
        // Sửa lỗi dư dấu phẩy
        jsonStr = jsonStr.replace(/,\s*]/g, ']').replace(/,\s*}/g, '}');
        const questions = JSON.parse(jsonStr);
        
        if (Array.isArray(questions) && questions.length > 0) {
          return NextResponse.json({ questions });
        }
      }
    }
    
    throw new Error("Không thể trích xuất JSON từ phản hồi của AI.");

  } catch (error: any) {
    console.error("[Minigame API] Kích hoạt dự phòng do lỗi:", error.message);
    
    // Nếu AI sập, bốc ngẫu nhiên 10 câu từ kho 30 câu
    const shuffledPool = [...FALLBACK_POOL].sort(() => 0.5 - Math.random());
    const random10Questions = shuffledPool.slice(0, 10);
    
    return NextResponse.json({ questions: random10Questions });
  }
}