import { PrismaClient, Level } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as dotenv from 'dotenv';

// 1. Nạp biến môi trường
dotenv.config({ path: '.env.local' });

// Kiểm tra an toàn
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL chưa được thiết lập trong file .env.local");
}

// 2. KHỞI TẠO PRISMA VỚI ADAPTER (Cách chuẩn của Prisma v7.8.0)
const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Đang chạy Seeding...");

  // 3. Xóa dữ liệu cũ để tránh trùng lặp
  console.log('🧹 Đang dọn dẹp dữ liệu cũ...');
  await prisma.word.deleteMany({});
  await prisma.vocabularySet.deleteMany({});

  // ==================================================
  // CHỨC NĂNG 1: Vocabulary Sets (Bộ từ vựng chuyên ngành)
  // ==================================================
  console.log('📚 Đang tạo các thư viện khóa học...');

  // Tạo Set Tiếng Anh IT
  const itSet = await prisma.vocabularySet.create({
    data: {
      title: 'Tiếng Anh IT',
      slug: 'tieng-anh-it',
      description: 'Từ vựng chuyên ngành công nghệ thông tin',
      level: Level.INTERMEDIATE,
      topic: 'IT',
    },
  });

  // Tạo Set Kế toán
  const accountingSet = await prisma.vocabularySet.create({
    data: {
      title: 'Tiếng Anh Kế Toán',
      slug: 'tieng-anh-ke-toan',
      description: 'Từ vựng chuyên ngành kế toán, tài chính',
      level: Level.ADVANCED,
      topic: 'Business',
    },
  });

  // Tạo Set Giao tiếp
  const businessSet = await prisma.vocabularySet.create({
    data: {
      title: 'Tiếng Anh Công Sở',
      slug: 'tieng-anh-giao-tiep-cong-so',
      description: 'Giao tiếp thành thạo trong môi trường doanh nghiệp',
      level: Level.INTERMEDIATE,
      topic: 'Business',
    },
  });

  // Seed từ vựng IT
  const itWords = [
    { word: 'deploy', phonetic: '/dɪˈplɔɪ/', definition: 'To put software into use', example: 'We will deploy the new version tomorrow.', translation: 'Triển khai', partOfSpeech: 'Verb' },
    { word: 'repository', phonetic: '/rɪˈpɑːzɪtɔːri/', definition: 'A storage location for code', example: 'Push your code to the repository.', translation: 'Kho lưu trữ', partOfSpeech: 'Noun' },
    { word: 'debugging', phonetic: '/diːˈbʌɡɪŋ/', definition: 'Finding and fixing errors in code', example: 'Debugging took 3 hours.', translation: 'Gỡ lỗi', partOfSpeech: 'Noun' },
  ];

  for (const w of itWords) {
    await prisma.word.create({ data: { ...w, setId: itSet.id } });
  }

  // Seed từ vựng Kế toán
  const accountingWords = [
    { word: 'revenue', phonetic: '/ˈrevənjuː/', definition: 'Income generated from business', example: 'Our revenue increased 20%.', translation: 'Doanh thu', partOfSpeech: 'Noun' },
    { word: 'assets', phonetic: '/ˈæsets/', definition: 'Resources owned by a company', example: 'Total assets are $1M.', translation: 'Tài sản', partOfSpeech: 'Noun' },
    { word: 'depreciation', phonetic: '/dɪˌpriːʃiˈeɪʃn/', definition: 'Reduction in asset value over time', example: 'Calculate depreciation annually.', translation: 'Khấu hao', partOfSpeech: 'Noun' },
  ];

  for (const w of accountingWords) {
    await prisma.word.create({ data: { ...w, setId: accountingSet.id } });
  }

  // Seed từ vựng Business
  const businessWords = [
    { word: 'synergy', phonetic: '/ˈsɪnərdʒi/', definition: 'Combined effort greater than individual parts', example: 'Our teams achieved great synergy.', translation: 'Hiệu ứng cộng hưởng', partOfSpeech: 'Noun' },
    { word: 'stakeholder', phonetic: '/ˈsteɪkhoʊldər/', definition: 'Person with interest in a business', example: 'We must inform all stakeholders.', translation: 'Bên liên quan', partOfSpeech: 'Noun' },
    { word: 'deadline', phonetic: '/ˈdedlaɪn/', definition: 'Time by which task must be completed', example: 'The deadline is Friday.', translation: 'Thời hạn', partOfSpeech: 'Noun' },
  ];

  for (const w of businessWords) {
    await prisma.word.create({ data: { ...w, setId: businessSet.id } });
  }

  console.log('✅ Chức năng 1: Vocabulary Sets đã tạo xong!');
  console.log('🎉 Toàn bộ Seed data hoàn tất!');
}

main()
  .catch((e) => {
    console.error('❌ Lỗi seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });