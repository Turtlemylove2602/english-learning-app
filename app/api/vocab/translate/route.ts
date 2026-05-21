import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { word, userId } = await req.json(); 
    if (!word) return NextResponse.json({ error: "Chưa nhập từ cần tra" }, { status: 400 });

    const searchWord = word.trim().toLowerCase(); 

    // 1. TÌM TRONG DATABASE TRƯỚC
    let dictWord = await prisma.dictionaryWord.findFirst({
      where: { 
        OR: [
          { word: searchWord },
          { translation: { contains: searchWord } }
        ]
      }
    });

    // 2. NẾU CHƯA CÓ TRONG DB -> TIẾN HÀNH DỊCH
    if (!dictWord) {
      let aiSuccess = false;
      let aiData = {
        word: searchWord,
        phonetic: "",
        translation: "",
        partOfSpeech: "Vocabulary",
        synonyms: [] as any, 
        exampleEn: "Hệ thống AI đang bảo trì. Đây là bản dịch dự phòng.",
        exampleVi: "Đây là kết quả từ bộ dịch thuật gốc của Google."
      };

      // THỬ GỌI AI GEMINI TRƯỚC
      if (process.env.GEMINI_API_KEY) {
        try {
          const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
          
          // ĐÃ SỬA: Bật tính năng ép buộc AI trả về chuẩn JSON 100%
          const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash",
            generationConfig: { responseMimeType: "application/json" }
          });
          
          // ĐÃ SỬA: Lệnh Prompt "Kỷ luật thép" ép buộc "word" phải luôn là tiếng Anh
          const prompt = `
          Người dùng vừa nhập từ khóa: "${searchWord}".
          Nhiệm vụ của bạn là phân tích và trả về ĐÚNG định dạng JSON theo quy tắc BẤT DI BẤT DỊCH sau:
          1. "word": LUÔN LUÔN là từ bằng TIẾNG ANH (Nếu người dùng nhập tiếng Việt, bắt buộc dịch sang tiếng Anh).
          2. "translation": LUÔN LUÔN là nghĩa bằng TIẾNG VIỆT.
          3. "phonetic": Phiên âm IPA chuẩn (VD: /'æpl/).
          4. "partOfSpeech": Từ loại tiếng Anh (Noun/Verb/Adjective...).
          5. "synonyms": Mảng chứa 2-3 từ đồng nghĩa tiếng Anh.
          6. "exampleEn": Một câu ví dụ bằng tiếng Anh chứa từ đó.
          7. "exampleVi": Nghĩa tiếng Việt của câu ví dụ.

          Format JSON BẮT BUỘC (Chỉ trả về JSON, không Markdown):
          {
            "word": "từ tiếng anh viết thường",
            "phonetic": "/phiên âm/",
            "translation": "nghĩa tiếng việt",
            "partOfSpeech": "Từ loại",
            "synonyms": ["đồng nghĩa 1", "đồng nghĩa 2"],
            "exampleEn": "Ví dụ tiếng Anh",
            "exampleVi": "Ví dụ tiếng Việt"
          }
          `;
          
          const result = await model.generateContent(prompt);
          const text = result.response.text().replace(/```json/gi, '').replace(/```/g, '').trim();
          const parsedData = JSON.parse(text);
          
          // Đảm bảo lấy đúng từ tiếng Anh AI vừa dịch
          aiData.word = (parsedData.word || searchWord).toLowerCase();
          aiData.phonetic = parsedData.phonetic || "";
          aiData.translation = parsedData.translation || "";
          aiData.partOfSpeech = parsedData.partOfSpeech || "";
          
          if (Array.isArray(parsedData.synonyms) && parsedData.synonyms.length > 0) {
              aiData.synonyms = parsedData.synonyms;
          } else if (typeof parsedData.synonyms === 'string' && parsedData.synonyms.trim() !== '') {
              aiData.synonyms = [parsedData.synonyms]; 
          } else {
              aiData.synonyms = []; 
          }

          aiData.exampleEn = parsedData.exampleEn || "";
          aiData.exampleVi = parsedData.exampleVi || "";
          aiSuccess = true;
        } catch (aiError) {
          console.warn("⚠️ AI Gemini quá tải. Kích hoạt Hệ thống Dự phòng Kép...");
        }
      }

      // 3. THUẬT TOÁN DỰ PHÒNG KÉP (GOOGLE TRANSLATE + FREE DICTIONARY API)
      if (!aiSuccess) {
         try {
            const isVietnamese = /[àáãạảăẵẳâầấậâẫẩẩẻẽẹéèêềếễểệìíĩỉịòóõọỏôồốỗổộơờớỡởợùúũụủưừứữửựỳýỹỷỵđ]/i.test(searchWord);
            const targetLang = isVietnamese ? 'en' : 'vi';
            
            // 3.1 Dùng Google Translate lấy nghĩa
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(searchWord)}`;
            const res = await fetch(url);
            const data = await res.json();
            const translatedText = data[0][0][0].toLowerCase();

            let englishWordForPhonetic = "";

            if (isVietnamese) {
                aiData.word = translatedText;
                aiData.translation = searchWord;
                englishWordForPhonetic = translatedText; // Từ tiếng anh là kết quả dịch
            } else {
                aiData.word = searchWord;
                aiData.translation = translatedText;
                englishWordForPhonetic = searchWord; // Từ tiếng anh là từ gốc
            }
            aiData.synonyms = []; 

            // 3.2 Dùng Free Dictionary API để "móc" phiên âm (Phonetic)
            try {
                // Tách lấy từ đầu tiên nếu kết quả dịch ra 1 cụm dài (API chỉ tra được từ đơn lẻ)
                const singleWord = englishWordForPhonetic.split(' ')[0]; 
                const dictRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(singleWord)}`);
                if (dictRes.ok) {
                    const dictData = await dictRes.json();
                    
                    // Tìm phiên âm trong đống dữ liệu trả về
                    let foundPhonetic = dictData[0]?.phonetic;
                    if (!foundPhonetic && dictData[0]?.phonetics) {
                        const pObj = dictData[0].phonetics.find((p: any) => p.text);
                        if (pObj) foundPhonetic = pObj.text;
                    }
                    if (foundPhonetic) {
                        aiData.phonetic = foundPhonetic;
                    } else {
                        aiData.phonetic = "/Phiên âm đang cập nhật/";
                    }
                }
            } catch (err) {
                console.log("Không lấy được phiên âm từ API phụ");
            }

         } catch (fallbackError) {
            throw new Error("Mất kết nối mạng hoàn toàn.");
         }
      }

      const returnedWord = aiData.word;

      const finalSynonyms = (Array.isArray(aiData.synonyms) && aiData.synonyms.length > 0) 
                            ? aiData.synonyms 
                            : undefined;

      // 4. LƯU VÀO DATABASE
      dictWord = await prisma.dictionaryWord.upsert({
        where: { word: returnedWord },
        update: { searchedCount: { increment: 1 } },
        create: {
          word: returnedWord,
          phonetic: aiData.phonetic || "",
          translation: aiData.translation || "",
          partOfSpeech: aiData.partOfSpeech || "",
          synonyms: finalSynonyms, 
          exampleEn: aiData.exampleEn || "",
          exampleVi: aiData.exampleVi || "",
          searchedCount: 1
        }
      });
    } else {
      // 5. CÓ SẴN TRONG DB
      await prisma.dictionaryWord.update({
        where: { id: dictWord.id },
        data: { searchedCount: { increment: 1 } }
      });
    }

    if (userId) {
      await prisma.userSearchHistory.upsert({
        where: { userId_dictionaryWordId: { userId: userId, dictionaryWordId: dictWord.id } },
        update: { lastReviewedAt: new Date() },
        create: { userId: userId, dictionaryWordId: dictWord.id }
      });
    }

    return NextResponse.json(dictWord);

  } catch (error) {
    console.error("Lỗi Dịch Thuật Tổng:", error);
    return NextResponse.json({ error: "Lỗi kết nối nghiêm trọng. Vui lòng kiểm tra mạng!" }, { status: 500 });
  }
}