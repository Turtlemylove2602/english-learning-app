import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    // 1. Xóa dữ liệu cũ để thay bằng bộ dữ liệu xịn
    await prisma.grammarQuestion.deleteMany();
    await prisma.grammarLesson.deleteMany();

    // ==========================================
    // CẤP ĐỘ 1: BEGINNER (10 Câu - Hiện tại đơn & Tiếp diễn)
    // ==========================================
    await prisma.grammarLesson.create({
      data: {
        level: 'BEGINNER',
        title: 'Thì Hiện Tại Đơn & Tiếp Diễn',
        description: 'Phân biệt thói quen hiện tại và hành động đang xảy ra (10 câu).',
        questions: {
          create: [
            { question: "Listen! The baby ______ in the bedroom.", options: ["cries", "is crying", "cry", "cried"], correctIdx: 1, explanation: "Dấu hiệu 'Listen!' cho thấy hành động đang diễn ra tại thời điểm nói. Dùng thì Hiện tại tiếp diễn (is/am/are + V-ing)." },
            { question: "Water ______ at 100 degrees Celsius.", options: ["boils", "is boiling", "boil", "boiled"], correctIdx: 0, explanation: "Chỉ một sự thật hiển nhiên, chân lý khoa học không bao giờ thay đổi. Bắt buộc dùng thì Hiện tại đơn." },
            { question: "I usually ______ to school by bus, but today I am walking.", options: ["go", "am going", "goes", "went"], correctIdx: 0, explanation: "'Usually' là dấu hiệu của thói quen lặp đi lặp lại ở hiện tại. Dùng thì Hiện tại đơn với chủ ngữ 'I'." },
            { question: "Look! The bus ______ towards us.", options: ["comes", "is coming", "come", "came"], correctIdx: 1, explanation: "Dấu hiệu 'Look!' chỉ hành động đang xảy ra ngay trước mắt người nói." },
            { question: "My father never ______ coffee in the evening.", options: ["drink", "is drinking", "drinks", "drank"], correctIdx: 2, explanation: "'Never' diễn tả một thói quen. Chủ ngữ 'My father' (ngôi thứ 3 số ít) nên động từ thêm 's'." },
            { question: "Please be quiet. I ______ to concentrate on my homework.", options: ["try", "am trying", "tries", "tried"], correctIdx: 1, explanation: "Tình huống 'Please be quiet' cho thấy hành động 'cố gắng tập trung' đang diễn ra ngay lúc này." },
            { question: "The sun ______ in the East and sets in the West.", options: ["is rising", "rise", "rises", "rose"], correctIdx: 2, explanation: "Đây là một chân lý, sự thật hiển nhiên. Dùng hiện tại đơn, 'The sun' số ít nên thêm 's'." },
            { question: "Where are the kids? - They ______ soccer in the yard.", options: ["play", "plays", "are playing", "played"], correctIdx: 2, explanation: "Câu hỏi 'Where are...' hỏi về tình trạng ngay lúc này. Phản hồi phải dùng Hiện tại tiếp diễn." },
            { question: "She ______ her grandparents every Sunday.", options: ["visit", "is visiting", "visits", "visited"], correctIdx: 2, explanation: "'Every Sunday' là dấu hiệu của hành động lặp lại định kỳ. Dùng hiện tại đơn." },
            { question: "I ______ that you are right about this issue.", options: ["am believing", "believe", "believes", "believed"], correctIdx: 1, explanation: "Động từ chỉ nhận thức, cảm giác (believe, know, understand, like, love...) không bao giờ dùng ở thì tiếp diễn." }
          ]
        }
      }
    });

    // BÀI SỐ 2 CẤP CƠ BẢN
    await prisma.grammarLesson.create({
      data: {
        level: 'BEGINNER',
        title: 'Thì Quá Khứ Đơn & Quá Khứ Tiếp Diễn',
        description: 'Mức độ khó tăng lên một chút! Rèn luyện thì quá khứ.',
        questions: {
          create: [
            { question: "I ______ to the cinema with my friends yesterday.", options: ["go", "am going", "went", "have gone"], correctIdx: 2, explanation: "Dấu hiệu 'yesterday' (hôm qua) chỉ hành động đã chấm dứt trong quá khứ. Dùng Quá khứ đơn." },
            { question: "While I ______ TV, the phone rang.", options: ["watched", "was watching", "am watching", "watches"], correctIdx: 1, explanation: "'While' diễn tả một hành động ĐANG xảy ra trong quá khứ (Quá khứ tiếp diễn) thì bị một hành động khác cắt ngang (Quá khứ đơn)." },
            { question: "She ______ a new car last month.", options: ["buys", "bought", "was buying", "has bought"], correctIdx: 1, explanation: "Dấu hiệu 'last month' -> Quá khứ đơn của 'buy' là 'bought'." },
            { question: "What ______ at 8 PM last night?", options: ["did you do", "were you doing", "are you doing", "you did"], correctIdx: 1, explanation: "Hỏi về một hành động đang xảy ra tại một MỐC THỜI GIAN CỤ THỂ trong quá khứ (8 PM last night) -> Quá khứ tiếp diễn." },
            { question: "They ______ late for the meeting this morning.", options: ["are", "was", "were", "been"], correctIdx: 2, explanation: "Sự việc 'this morning' đã qua. Chủ ngữ 'They' số nhiều nên dùng 'were'." },
            { question: "I ______ a shower when the water suddenly stopped.", options: ["took", "am taking", "was taking", "take"], correctIdx: 2, explanation: "Đang tắm (hành động kéo dài -> QK tiếp diễn) thì mất nước (hành động cắt ngang -> QK đơn)." },
            { question: "He ______ his keys so he couldn't open the door.", options: ["lose", "was losing", "lost", "loses"], correctIdx: 2, explanation: "Mệnh đề sau 'couldn't open' ở quá khứ, nên hành động làm mất chìa khóa cũng chia ở Quá khứ đơn." },
            { question: "As we ______ down the street, we saw an accident.", options: ["walked", "were walking", "are walking", "walk"], correctIdx: 1, explanation: "'As' = 'While'. Đang đi bộ thì thấy tai nạn." },
            { question: "______ you finish your homework yesterday?", options: ["Do", "Are", "Were", "Did"], correctIdx: 3, explanation: "Câu hỏi dạng Yes/No ở quá khứ đơn với động từ thường (finish) dùng trợ động từ 'Did'." },
            { question: "The children ______ outside when it started to rain.", options: ["played", "are playing", "were playing", "play"], correctIdx: 2, explanation: "Bọn trẻ đang chơi (QK tiếp diễn) thì trời bắt đầu mưa (QK đơn)." }
          ]
        }
      }
    });

    // ==========================================
    // CẤP ĐỘ 2: INTERMEDIATE (4 Chặng Câu Điều Kiện - IF)
    // ==========================================
    
    // CHẶNG 1: IF LOẠI 1 (10 CÂU)
    await prisma.grammarLesson.create({
      data: {
        level: 'INTERMEDIATE',
        title: 'Chặng 1: Câu Điều Kiện Loại 1',
        description: 'Diễn tả sự việc có thể xảy ra ở hiện tại hoặc tương lai (10 câu).',
        questions: {
          create: [
            { question: "If it ______ tomorrow, we will stay at home.", options: ["rains", "rain", "will rain", "rained"], correctIdx: 0, explanation: "Mệnh đề If loại 1 dùng thì Hiện tại đơn. Chủ ngữ 'it' nên động từ thêm 's'." },
            { question: "She ______ the exam if she studies hard.", options: ["pass", "will pass", "would pass", "passes"], correctIdx: 1, explanation: "Mệnh đề chính của câu điều kiện loại 1 dùng thì Tương lai đơn (will + V)." },
            { question: "If you ______ hurry, you will miss the last train.", options: ["not", "aren't", "don't", "won't"], correctIdx: 2, explanation: "Câu phủ định ở thì hiện tại đơn với chủ ngữ 'you' ta mượn trợ động từ 'do not' (don't)." },
            { question: "I will call you as soon as I ______ at the hotel.", options: ["will arrive", "arrived", "am arriving", "arrive"], correctIdx: 3, explanation: "Sau các liên từ chỉ thời gian (as soon as, when, if), ta dùng thì Hiện tại đơn thay cho Tương lai đơn." },
            { question: "Unless he ______ up early, he will be late for work.", options: ["wakes", "wake", "will wake", "woke"], correctIdx: 0, explanation: "'Unless' = 'If... not' (Trừ khi). Mệnh đề đi ngay sau Unless chia ở Hiện tại đơn khẳng định." },
            { question: "If they ______ a good discount, I will buy this laptop.", options: ["offered", "offer", "will offer", "offers"], correctIdx: 1, explanation: "Chủ ngữ 'they' số nhiều nên động từ 'offer' ở hiện tại đơn giữ nguyên mẫu." },
            { question: "What ______ if you don't find a job soon?", options: ["you will do", "do you do", "will you do", "would you do"], correctIdx: 2, explanation: "Dạng câu hỏi của mệnh đề chính loại 1: Từ để hỏi + will + S + V nguyên mẫu?" },
            { question: "If you eat too much fast food, you ______ weight.", options: ["gain", "gained", "will gain", "would gain"], correctIdx: 2, explanation: "Hậu quả có thể xảy ra trong tương lai -> Mệnh đề chính dùng Tương lai đơn." },
            { question: "Provided that you ______ the rules, you can join our club.", options: ["follow", "will follow", "followed", "following"], correctIdx: 0, explanation: "'Provided that' (Miễn là) dùng y hệt như 'If' trong câu điều kiện loại 1." },
            { question: "If the weather is fine this weekend, we ______ a barbecue outside.", options: ["have", "will have", "had", "would have"], correctIdx: 1, explanation: "Điều kiện có thể xảy ra ở tương lai (this weekend) -> Mệnh đề chính dùng 'will have'." }
          ]
        }
      }
    });

    // CHẶNG 2: IF LOẠI 2 (10 CÂU)
    await prisma.grammarLesson.create({
      data: {
        level: 'INTERMEDIATE',
        title: 'Chặng 2: Câu Điều Kiện Loại 2',
        description: 'Giả định một điều trái ngược với thực tế ở hiện tại (10 câu).',
        questions: {
          create: [
            { question: "If I ______ a bird, I would fly around the world.", options: ["am", "was", "were", "had been"], correctIdx: 2, explanation: "Động từ 'to be' trong mệnh đề If loại 2 chia là 'were' cho TẤT CẢ các ngôi." },
            { question: "What would you do if you ______ a million dollars?", options: ["win", "won", "had won", "will win"], correctIdx: 1, explanation: "Mệnh đề If loại 2 dùng thì Quá khứ đơn. Quá khứ của 'win' là 'won'." },
            { question: "If she ______ more free time, she would travel more often.", options: ["has", "had", "had had", "have"], correctIdx: 1, explanation: "Giả định trái thực tại: Thực tế cô ấy KHÔNG có thời gian. Mệnh đề If lùi về quá khứ (had)." },
            { question: "I would buy that luxury house if it ______ so expensive.", options: ["isn't", "wasn't", "weren't", "hasn't been"], correctIdx: 2, explanation: "Tương tự câu 1, 'to be' chia là 'were' (thêm not thành weren't) cho mọi chủ ngữ trong If loại 2." },
            { question: "If people ______ using plastic bags, the environment would be much cleaner.", options: ["stop", "stopped", "had stopped", "will stop"], correctIdx: 1, explanation: "Mệnh đề If dùng quá khứ đơn (thêm -ed vào động từ có quy tắc)." },
            { question: "He would be much healthier if he ______ smoking.", options: ["quits", "quit", "quitted", "had quit"], correctIdx: 1, explanation: "Động từ bất quy tắc 'quit' ở 3 cột đều là quit - quit - quit." },
            { question: "If I ______ you, I wouldn't accept that terrible job offer.", options: ["am", "was", "were", "had been"], correctIdx: 2, explanation: "Cấu trúc đưa ra lời khuyên kinh điển: 'If I were you' (Nếu tôi là bạn)." },
            { question: "Suppose you ______ a ghost in the dark, what would you do?", options: ["see", "saw", "had seen", "will see"], correctIdx: 1, explanation: "'Suppose' (Giả sử) dùng thay cho If. Giả định điều khó xảy ra -> lùi về quá khứ đơn (saw)." },
            { question: "If we had a map, we ______ ask for directions right now.", options: ["don't need to", "won't need to", "wouldn't need to", "didn't need to"], correctIdx: 2, explanation: "Mệnh đề chính của câu loại 2: S + would/could/might (not) + V nguyên mẫu." },
            { question: "She could get the promotion if she ______ English fluently.", options: ["speaks", "spoke", "spoken", "had spoken"], correctIdx: 1, explanation: "Trái với thực tế hiện tại (cô ấy không nói trôi chảy). Lùi 'speak' về quá khứ đơn là 'spoke'." }
          ]
        }
      }
    });

    // CHẶNG 3: IF LOẠI 3 (10 CÂU)
    await prisma.grammarLesson.create({
      data: {
        level: 'INTERMEDIATE',
        title: 'Chặng 3: Câu Điều Kiện Loại 3',
        description: 'Sự tiếc nuối về một điều đã KHÔNG xảy ra trong quá khứ (10 câu).',
        questions: {
          create: [
            { question: "If she ______ earlier, she wouldn't have missed the bus.", options: ["woke up", "had woken up", "wakes up", "has woken up"], correctIdx: 1, explanation: "Mệnh đề If loại 3 dùng thì Quá khứ hoàn thành (had + V3/ed)." },
            { question: "We ______ the match if we had trained harder last month.", options: ["would win", "will win", "would have won", "won"], correctIdx: 2, explanation: "Mệnh đề chính của câu điều kiện loại 3 dùng cấu trúc (would have + V3/ed)." },
            { question: "If I had known you were in the hospital, I ______ you.", options: ["would visit", "will visit", "visited", "would have visited"], correctIdx: 3, explanation: "Một sự tiếc nuối trong quá khứ. Mệnh đề chính phải có 'would have' + V3." },
            { question: "They wouldn't have been late if their taxi ______ down on the way.", options: ["didn't break", "hadn't broken", "hasn't broken", "doesn't break"], correctIdx: 1, explanation: "Sự việc taxi hỏng đã xảy ra trong quá khứ, giả định trái ngược lại phải dùng 'hadn't + V3'." },
            { question: "If he had listened to my advice, he ______ all his money.", options: ["wouldn't lose", "didn't lose", "wouldn't have lost", "won't lose"], correctIdx: 2, explanation: "Loại 3 hoàn chỉnh: If + had V3, S + would have V3." },
            { question: "What ______ if you had failed the final exam yesterday?", options: ["would you do", "will you do", "did you do", "would you have done"], correctIdx: 3, explanation: "Câu hỏi dạng loại 3: Từ để hỏi + would + S + have + V3?" },
            { question: "Had I ______ about the meeting, I would have prepared the report.", options: ["know", "knew", "known", "knowing"], correctIdx: 2, explanation: "Đảo ngữ loại 3: Đưa 'Had' lên đầu thay cho 'If'. Động từ chính vẫn giữ dạng V3 (known)." },
            { question: "She would have passed the driving test if she ______ more carefully.", options: ["drives", "drove", "had driven", "was driving"], correctIdx: 2, explanation: "Mệnh đề If loại 3 lùi về quá khứ hoàn thành: had + driven." },
            { question: "If we had taken a taxi, we ______ the flight.", options: ["would catch", "caught", "will catch", "would have caught"], correctIdx: 3, explanation: "Kết quả trái với quá khứ -> would have + caught (V3 của catch)." },
            { question: "I would have bought that shirt if I ______ enough cash with me yesterday.", options: ["have", "had", "had had", "have had"], correctIdx: 2, explanation: "Quá khứ hoàn thành của động từ 'have' (sở hữu) là 'had had' (Trợ động từ had + V3 had)." }
          ]
        }
      }
    });

    // CHẶNG 4: IF HỖN HỢP (10 CÂU)
    await prisma.grammarLesson.create({
      data: {
        level: 'INTERMEDIATE',
        title: 'Chặng 4: Câu Điều Kiện Trộn (Mixed If)',
        description: 'Kết hợp nhân quả chéo giữa Quá khứ và Hiện tại (10 câu).',
        questions: {
          create: [
            { question: "If I had eaten breakfast this morning, I ______ hungry right now.", options: ["wouldn't be", "won't be", "wouldn't have been", "am not"], correctIdx: 0, explanation: "Mix 3-2: Hành động không ăn sáng (Quá khứ - L3) dẫn đến kết quả đang bị đói (Hiện tại - L2 dùng would + V)." },
            { question: "If she ______ a good student, she wouldn't have failed the test yesterday.", options: ["was", "were", "had been", "is"], correctIdx: 1, explanation: "Mix 2-3: Bản chất cô ấy học dở (Hiện tại - L2 dùng were) dẫn đến rớt bài thi hôm qua (Quá khứ - L3)." },
            { question: "If he had caught that flight, he ______ dead now.", options: ["would be", "would have been", "will be", "is"], correctIdx: 0, explanation: "Mix 3-2: Không bắt chuyến bay đó (Quá khứ - L3) -> Hiện tại vẫn còn sống (Hiện tại - L2)." },
            { question: "I would be a millionaire now if I ______ in Bitcoin 10 years ago.", options: ["invested", "invest", "had invested", "have invested"], correctIdx: 2, explanation: "Mix 3-2: Kết quả 'millionaire now' (L2). Nguyên nhân nằm ở '10 years ago' nên mệnh đề If phải chia L3 (had invested)." },
            { question: "If I ______ afraid of heights, I would have joined you on the roller coaster yesterday.", options: ["am not", "wasn't", "weren't", "hadn't been"], correctIdx: 2, explanation: "Mix 2-3: Bản chất sợ độ cao (Sự thật hiện tại - L2 dùng weren't) -> Bỏ lỡ trò chơi hôm qua (L3)." },
            { question: "If we had looked at the map, we ______ lost right now.", options: ["aren't", "won't be", "wouldn't have been", "wouldn't be"], correctIdx: 3, explanation: "Mix 3-2: Hôm qua không xem bản đồ (L3) -> Bây giờ đang bị lạc (L2 dùng wouldn't be)." },
            { question: "If you ______ harder last night, you wouldn't be so tired today.", options: ["slept", "sleep", "had slept", "were sleeping"], correctIdx: 2, explanation: "Mix 3-2: Tối qua ngủ ít (L3 -> had slept) -> Hôm nay mệt (L2)." },
            { question: "She would have finished the project by now if she ______ a faster computer.", options: ["has", "had", "had had", "has had"], correctIdx: 1, explanation: "Mix 2-3: Bản chất máy tính của cô ấy chậm (Sự thật hiện tại -> L2 dùng 'had') -> Đã không hoàn thành dự án trong quá khứ." },
            { question: "If I ______ speak French, I would have translated the document for you yesterday.", options: ["can", "could", "could have", "had been able"], correctIdx: 1, explanation: "Mix 2-3: Bản chất không biết tiếng Pháp (Sự thật hiện tại -> L2 dùng 'could') -> Hôm qua không dịch được (L3)." },
            { question: "If they hadn't spent all their savings, they ______ to buy a house this year.", options: ["will be able", "are able", "would have been able", "would be able"], correctIdx: 3, explanation: "Mix 3-2: Quá khứ đã tiêu hết tiền (L3) -> Năm nay không thể mua nhà (L2 dùng would be able)." }
          ]
        }
      }
    });

    // ==========================================
    // CẤP ĐỘ 3: ADVANCED (10 Câu - Đảo Ngữ Cấu Trúc Khó)
    // ==========================================
    await prisma.grammarLesson.create({
      data: {
        level: 'ADVANCED',
        title: 'Cấu Trúc Đảo Ngữ (Inversions)',
        description: 'Các cấu trúc ngữ pháp phức tạp ăn điểm IELTS/TOEFL Writing.',
        questions: {
          create: [
            { question: "Seldom ______ such a breathtaking performance in my entire life.", options: ["I have seen", "have I seen", "I saw", "did I saw"], correctIdx: 1, explanation: "Đảo ngữ với trạng từ phủ định (Seldom, Rarely, Never, Little). Đưa trợ động từ (have/do/does/did) lên trước Chủ ngữ." },
            { question: "Not until she took off her dark glasses ______ how beautiful she was.", options: ["I realized", "did I realize", "I did realize", "realized I"], correctIdx: 1, explanation: "Cấu trúc: Not until + Thời gian/Mệnh đề + Trợ Động Từ + S + V (Mãi cho đến khi... thì mới...)." },
            { question: "No sooner ______ the door than the telephone started ringing.", options: ["had he opened", "he had opened", "did he open", "he opened"], correctIdx: 0, explanation: "Cấu trúc: No sooner + had + S + V3/ed + THAN + S + V2/ed (Vừa mới... thì đã...)." },
            { question: "Barely ______ her meal when her boss called her back to the office.", options: ["she had finished", "did she finish", "had she finished", "she finished"], correctIdx: 2, explanation: "Cấu trúc: Barely/Hardly/Scarcely + had + S + V3/ed + WHEN + S + V2/ed. Mang nghĩa tương tự No sooner... than." },
            { question: "Only after the film started ______ that I had left my phone at home.", options: ["I realized", "I did realize", "did I realize", "realized I"], correctIdx: 2, explanation: "Đảo ngữ với 'Only after + Noun/Clause'. Mệnh đề theo sau phải đảo trợ động từ lên trước chủ ngữ." },
            { question: "Under no circumstances ______ the door unlocked at night.", options: ["you should leave", "should you leave", "you left", "left you"], correctIdx: 1, explanation: "Cấu trúc 'Under no circumstances' (Trong bất kỳ hoàn cảnh nào cũng không). Đảo ngữ trợ động từ 'should' lên trước." },
            { question: "Little ______ that their plan was completely doomed from the start.", options: ["they knew", "they did know", "did they know", "knew they"], correctIdx: 2, explanation: "'Little' mang nghĩa bán phủ định (Gần như không). Buộc phải đảo ngữ: Little + did/does/do + S + V nguyên mẫu." },
            { question: "Not only ______ the singing competition, but she also won a scholarship.", options: ["did she win", "she won", "she did win", "won she"], correctIdx: 0, explanation: "Đảo ngữ với Not only... but also. Mệnh đề đi ngay sau 'Not only' phải đảo trợ động từ lên trước." },
            { question: "On no account ______ this switch be touched, it's highly dangerous.", options: ["must", "you must", "must you", "you"], correctIdx: 0, explanation: "Câu này đã có chủ ngữ 'this switch'. Cấu trúc 'On no account' (Tuyệt đối không). Đảo 'must' lên trước chủ ngữ." },
            { question: "So loudly ______ that everyone in the hall could hear his voice.", options: ["he spoke", "did he speak", "he did speak", "spoke he"], correctIdx: 1, explanation: "Đảo ngữ với SO: So + Tính từ/Trạng từ + Trợ động từ + S + V + THAT + Mệnh đề." }
          ]
        }
      }
    });


    // ==========================================
    // CẤP ĐỘ ĐẶC BIỆT: THI TỔNG HỢP (MIX QUIZ) - 6 CHẶNG x 10 CÂU THẬT
    // ==========================================

    // CHẶNG 1: DỄ (EASY) - Hiện tại đơn, Quá khứ đơn, Đại từ
    await prisma.grammarLesson.create({
      data: {
        level: 'MIX', title: "Chặng 1: Dễ (Easy)", description: "Khởi động với các cấu trúc nền tảng nhất.",
        questions: {
          create: [
            { question: "She ______ to the gym every morning.", options: ["go", "goes", "is going", "went"], correctIdx: 1, explanation: "Thói quen ở hiện tại (every morning) dùng Hiện tại đơn. Ngôi thứ 3 số ít thêm 'es'." },
            { question: "I ______ a movie with my family last night.", options: ["watch", "watches", "watched", "am watching"], correctIdx: 2, explanation: "Dấu hiệu 'last night' dùng Quá khứ đơn." },
            { question: "They ______ students at this university.", options: ["is", "am", "are", "be"], correctIdx: 2, explanation: "Động từ to be đi với chủ ngữ số nhiều 'They' là 'are'." },
            { question: "Look! The birds ______ in the sky.", options: ["fly", "are flying", "flown", "flew"], correctIdx: 1, explanation: "Dấu hiệu 'Look!' chỉ hành động đang diễn ra -> Hiện tại tiếp diễn." },
            { question: "This is my book, and that is ______.", options: ["you", "your", "yours", "yourself"], correctIdx: 2, explanation: "Dùng đại từ sở hữu 'yours' để thay thế cho 'your book'." },
            { question: "We ______ have a car ten years ago.", options: ["don't", "didn't", "doesn't", "haven't"], correctIdx: 1, explanation: "Phủ định ở quá khứ đơn dùng 'didn't + V'." },
            { question: "______ you like drinking orange juice?", options: ["Do", "Does", "Are", "Is"], correctIdx: 0, explanation: "Câu hỏi Hiện tại đơn với chủ ngữ 'you' dùng trợ động từ 'Do'." },
            { question: "He ______ born in 1995.", options: ["is", "was", "were", "be"], correctIdx: 1, explanation: "Sự kiện sinh ra trong quá khứ, chủ ngữ số ít dùng 'was'." },
            { question: "There ______ some apples on the table.", options: ["is", "are", "be", "am"], correctIdx: 1, explanation: "Danh từ số nhiều 'apples' dùng 'There are'." },
            { question: "I ______ my homework yet.", options: ["didn't finish", "haven't finished", "don't finish", "finish"], correctIdx: 1, explanation: "Dấu hiệu 'yet' dùng thì Hiện tại hoàn thành." }
          ]
        }
      }
    });

    // CHẶNG 2: CƠ BẢN (BASIC) - Tiếp diễn, Tương lai, So sánh bằng
    await prisma.grammarLesson.create({
      data: {
        level: 'MIX', title: "Chặng 2: Cơ bản (Basic)", description: "Nâng cao kỹ năng với các thì tiếp diễn và tương lai.",
        questions: {
          create: [
            { question: "Listen! Someone ______ the piano.", options: ["play", "plays", "is playing", "played"], correctIdx: 2, explanation: "Dấu hiệu 'Listen!' dùng Hiện tại tiếp diễn." },
            { question: "I think it ______ rain this afternoon.", options: ["will", "is", "going to", "would"], correctIdx: 0, explanation: "Dự đoán không có căn cứ chắc chắn dùng 'will'." },
            { question: "She is ______ intelligent as her sister.", options: ["more", "so", "as", "than"], correctIdx: 2, explanation: "Cấu trúc so sánh bằng: as + adj + as." },
            { question: "While we ______ dinner, the lights went out.", options: ["have", "are having", "were having", "had"], correctIdx: 2, explanation: "Hành động đang diễn ra trong quá khứ bị cắt ngang -> Quá khứ tiếp diễn." },
            { question: "He ______ to London three times this year.", options: ["went", "has been", "is going", "goes"], correctIdx: 1, explanation: "Trải nghiệm tính đến thời điểm hiện tại dùng Hiện tại hoàn thành." },
            { question: "If it ______ sunny, we will go for a picnic.", options: ["is", "be", "will be", "was"], correctIdx: 0, explanation: "Câu điều kiện loại 1: Mệnh đề If dùng Hiện tại đơn." },
            { question: "This cake ______ by my mother yesterday.", options: ["makes", "is made", "was made", "made"], correctIdx: 2, explanation: "Câu bị động ở thì quá khứ đơn." },
            { question: "You ______ smoke here. It's forbidden.", options: ["don't have to", "mustn't", "needn't", "shouldn't"], correctIdx: 1, explanation: "'Mustn't' chỉ sự cấm đoán." },
            { question: "I am looking forward to ______ you soon.", options: ["see", "seeing", "seen", "saw"], correctIdx: 1, explanation: "Cấu trúc: look forward to + V-ing." },
            { question: "How ______ sugar do you want in your coffee?", options: ["many", "much", "few", "little"], correctIdx: 1, explanation: "Sugar là danh từ không đếm được dùng 'much'." }
          ]
        }
      }
    });

    // CHẶNG 3: KHÓ (HARD) - Hiện tại hoàn thành tiếp diễn, So sánh hơn nhất, If loại 2
    await prisma.grammarLesson.create({
      data: {
        level: 'MIX', title: "Chặng 3: Khó (Hard)", description: "Bắt đầu xuất hiện các cấu trúc ghép và bẫy ngữ pháp.",
        questions: {
          create: [
            { question: "I ______ for you for two hours! Where have you been?", options: ["wait", "am waiting", "have been waiting", "waited"], correctIdx: 2, explanation: "Hành động kéo dài từ quá khứ đến hiện tại và nhấn mạnh tính liên tục -> HT hoàn thành tiếp diễn." },
            { question: "If I ______ a millionaire, I would travel around the world.", options: ["am", "was", "were", "had been"], correctIdx: 2, explanation: "If loại 2 (trái thực tế hiện tại), to be luôn là 'were'." },
            { question: "This is ______ film I have ever seen.", options: ["the goodest", "the best", "the most good", "better"], correctIdx: 1, explanation: "So sánh hơn nhất của 'good' là 'the best'." },
            { question: "He asked me where ______ from.", options: ["did I come", "do I come", "I came", "I come"], correctIdx: 2, explanation: "Câu tường thuật: Lùi thì và đưa về dạng câu khẳng định." },
            { question: "The man ______ is standing over there is my uncle.", options: ["which", "who", "whom", "whose"], correctIdx: 1, explanation: "Mệnh đề quan hệ thay thế cho người làm chủ ngữ dùng 'who'." },
            { question: "By the time we got to the station, the train ______.", options: ["left", "has left", "had left", "was leaving"], correctIdx: 2, explanation: "Hành động xảy ra trước một hành động khác trong quá khứ -> Quá khứ hoàn thành." },
            { question: "I ______ used to getting up early.", options: ["am", "do", "did", "have"], correctIdx: 0, explanation: "Be used to + V-ing: Quen với việc gì đó." },
            { question: "He suggested ______ to the beach for a change.", options: ["go", "to go", "going", "goes"], correctIdx: 2, explanation: "Suggest + V-ing." },
            { question: "Neither Lan nor her friends ______ going to the party.", options: ["is", "are", "am", "be"], correctIdx: 1, explanation: "Cấu trúc 'Neither... nor...' động từ chia theo chủ ngữ gần nhất 'her friends'." },
            { question: "Despite ______ sick, she went to work.", options: ["she was", "being", "of being", "was"], correctIdx: 1, explanation: "Despite + V-ing/Noun." }
          ]
        }
      }
    });

    // CHẶNG 4: SIÊU KHÓ (SUPER HARD) - If loại 3, Câu bị động nâng cao, Mệnh đề quan hệ rút gọn
    await prisma.grammarLesson.create({
      data: {
        level: 'MIX', title: "Chặng 4: Siêu khó (Super Hard)", description: "Yêu cầu khả năng phối hợp nhiều điểm ngữ pháp phức tạp.",
        questions: {
          create: [
            { question: "If you ______ me earlier, I would have helped you.", options: ["told", "had told", "tell", "would tell"], correctIdx: 1, explanation: "If loại 3 (tiếc nuối quá khứ): If + had V3." },
            { question: "The laptop ______ last week is already broken.", options: ["buying", "bought", "which bought", "was bought"], correctIdx: 1, explanation: "Rút gọn mệnh đề quan hệ dạng bị động (V3)." },
            { question: "I'd rather you ______ anyone what I told you.", options: ["don't tell", "not tell", "didn't tell", "hadn't told"], correctIdx: 2, explanation: "Would rather + S + V-quá khứ (giả định ở hiện tại)." },
            { question: "It's high time we ______ home.", options: ["go", "to go", "went", "going"], correctIdx: 2, explanation: "It's high time + S + V-quá khứ." },
            { question: "No one told me about the meeting, ______?", options: ["didn't they", "did they", "did he", "didn't he"], correctIdx: 1, explanation: "Câu hỏi đuôi với 'No one' dùng 'they' và vế đuôi khẳng định." },
            { question: "I wish I ______ more time to finish the task yesterday.", options: ["have", "had", "had had", "would have"], correctIdx: 2, explanation: "Wish ở quá khứ dùng Quá khứ hoàn thành (had had)." },
            { question: "Scarcely ______ the house when it started to rain.", options: ["he had left", "had he left", "did he leave", "he left"], correctIdx: 1, explanation: "Cấu trúc đảo ngữ: Scarcely + had + S + V3... when..." },
            { question: "The building is said ______ in the 19th century.", options: ["to build", "to be built", "to have been built", "being built"], correctIdx: 2, explanation: "Bị động khách quan: Dự đoán về một sự việc đã hoàn thành trong quá khứ." },
            { question: "Not only ______ beautiful but she is also very kind.", options: ["is she", "she is", "does she", "she does"], correctIdx: 0, explanation: "Đảo ngữ với 'Not only' đứng đầu câu." },
            { question: "Suppose you ______ a ghost, what would you do?", options: ["see", "saw", "had seen", "seen"], correctIdx: 1, explanation: "Giả định trái thực tế hiện tại (tương đương If loại 2) dùng Quá khứ đơn." }
          ]
        }
      }
    });

    // CHẶNG 5: THỬ THÁCH (CHALLENGE) - If trộn, Đảo ngữ loại 3, Danh động từ hoàn thành
    await prisma.grammarLesson.create({
      data: {
        level: 'MIX', title: "Chặng 5: Thử thách (Challenge)", description: "Các cấu trúc 'xoắn não' thường gặp trong đề thi chuyên.",
        questions: {
          create: [
            { question: "If I ______ breakfast this morning, I wouldn't be hungry now.", options: ["had", "have had", "had had", "hadn't had"], correctIdx: 2, explanation: "Câu điều kiện trộn (Mix 3-2): Quá khứ ảnh hưởng đến hiện tại." },
            { question: "______ for his help, I would have failed.", options: ["If it weren't", "Had it not been", "But for", "Both B and C"], correctIdx: 3, explanation: "Đảo ngữ If loại 3 (Had it not been for) hoặc dùng 'But for' đều đúng." },
            { question: "He denied ______ the window.", options: ["break", "to break", "having broken", "had broken"], correctIdx: 2, explanation: "Deny + V-ing (hoặc having V3 để nhấn mạnh hành động đã xảy ra)." },
            { question: "Only when I checked my pocket ______ I had lost my keys.", options: ["did I realize", "I realized", "had I realized", "I had realized"], correctIdx: 0, explanation: "Đảo ngữ với 'Only when' đứng đầu câu." },
            { question: "It is essential that he ______ the truth.", options: ["knows", "know", "is knowing", "knew"], correctIdx: 1, explanation: "Thức giả định (Subjunctive) sau 'essential that', động từ giữ nguyên mẫu." },
            { question: "I ______ the report by now if you had sent me the data.", options: ["will finish", "would finish", "would have finished", "finished"], correctIdx: 2, explanation: "Câu điều kiện loại 3." },
            { question: "Under no circumstances ______ the door to strangers.", options: ["you should open", "should you open", "you open", "do you open"], correctIdx: 1, explanation: "Đảo ngữ với cụm từ phủ định đứng đầu câu." },
            { question: "Were I ______ you, I would take that offer.", options: ["am", "to be", "be", "was"], correctIdx: 1, explanation: "Đảo ngữ If loại 2: Were + S + to V." },
            { question: "The man ______ to the hospital is my neighbor.", options: ["taking", "taken", "who taken", "was taken"], correctIdx: 1, explanation: "Rút gọn mệnh đề quan hệ dạng bị động." },
            { question: "She ______ have left her phone at home. She isn't answering.", options: ["must", "can", "should", "may"], correctIdx: 0, explanation: "Must have V3: Dự đoán chắc chắn về một sự việc trong quá khứ." }
          ]
        }
      }
    });

    // CHẶNG 6: CHUYÊN GIA (EXPERT) - Cấu trúc hiếm gặp, Đảo ngữ phức tạp, Phrasal verbs khó
    await prisma.grammarLesson.create({
      data: {
        level: 'MIX', title: "Chặng 6: Chuyên gia (Expert)", description: "Trùm cuối! Dành cho những người muốn chinh phục điểm số tuyệt đối.",
        questions: {
          create: [
            { question: "Rarely ______ such a brilliant performance.", options: ["have I seen", "I have seen", "did I see", "I saw"], correctIdx: 0, explanation: "Đảo ngữ với trạng từ phủ định 'Rarely'." },
            { question: "I suggest that the room ______ before we move in.", options: ["is cleaned", "be cleaned", "was cleaned", "cleaned"], correctIdx: 1, explanation: "Thức giả định dạng bị động: be + V3." },
            { question: "So fast ______ that no one could catch him.", options: ["did he run", "he ran", "was he running", "he did run"], correctIdx: 0, explanation: "Đảo ngữ với cấu trúc So... that." },
            { question: "Little ______ that they were being watched.", options: ["they knew", "did they know", "had they known", "they did know"], correctIdx: 1, explanation: "Đảo ngữ với 'Little' mang nghĩa phủ định." },
            { question: "Should you ______ any help, please let me know.", options: ["needed", "need", "to need", "will need"], correctIdx: 1, explanation: "Đảo ngữ If loại 1: Should + S + V-nguyên mẫu." },
            { question: "It is recommended that she ______ a doctor immediately.", options: ["sees", "saw", "see", "to see"], correctIdx: 2, explanation: "Thức giả định sau 'recommended'." },
            { question: "Had it not been for the rain, the match ______ canceled.", options: ["wouldn't be", "won't have been", "wouldn't have been", "hadn't been"], correctIdx: 2, explanation: "Đảo ngữ If loại 3." },
            { question: "On no account ______ the rules of the company.", options: ["you must break", "must you break", "you break", "do you break"], correctIdx: 1, explanation: "Đảo ngữ với 'On no account' (Tuyệt đối không)." },
            { question: "Not until I arrived home ______ I had left my umbrella at school.", options: ["did I realize", "I realized", "had I realized", "I had realized"], correctIdx: 0, explanation: "Đảo ngữ với 'Not until'." },
            { question: "The project, ______ by a team of experts, was a great success.", options: ["carrying out", "carried out", "which carried out", "to carry out"], correctIdx: 1, explanation: "Mệnh đề quan hệ rút gọn dạng bị động." }
          ]
        }
      }
    });

    return NextResponse.json({ message: "✅ Bơm thành công BỘ CÂU HỎI xịn xò (Kèm 6 chặng MIX hoàn chỉnh) vào Database!" });
  } catch (error: any) {
    console.error("Lỗi khi bơm dữ liệu:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}