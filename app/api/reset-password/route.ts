import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
// Lưu ý: Đường dẫn import prisma này có thể khác tùy vào cấu trúc thư mục của bạn
// Thông thường nó nằm ở thư mục lib/prisma.ts hoặc prisma/client
import prisma from '@/lib/prisma'; 

const globalAny: any = global;

export async function POST(req: Request) {
  try {
    const { email, otp, newPassword } = await req.json();

    // 1. Kiểm tra OTP có khớp không
    const storedOtp = globalAny.otpCache?.get(email);

    if (!storedOtp || storedOtp !== otp) {
      return NextResponse.json({ error: 'Mã OTP không chính xác hoặc đã hết hạn!' }, { status: 400 });
    }

    // 2. Mã hóa (Hash) mật khẩu mới bằng bcrypt
    // Số 10 là saltRounds, độ phức tạp tiêu chuẩn và an toàn hiện nay
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // 3. CẬP NHẬT MẬT KHẨU VÀO DATABASE (POSTGRESQL) THÔNG QUA PRISMA
    // Đảm bảo model User của bạn trong schema.prisma có trường 'email' là @unique
    await prisma.user.update({
      where: { 
        email: email 
      },
      data: { 
        password: hashedNewPassword 
      }
    });

    // 4. Xóa OTP sau khi dùng thành công để tránh bị dùng lại
    globalAny.otpCache.delete(email);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lỗi cập nhật mật khẩu:", error);
    return NextResponse.json({ error: 'Lỗi server khi đổi mật khẩu hoặc email không tồn tại trong hệ thống' }, { status: 500 });
  }
}