import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Khởi tạo bộ nhớ tạm để lưu OTP
const globalAny: any = global;
globalAny.otpCache = globalAny.otpCache || new Map();

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    // 1. Tạo ngẫu nhiên mã OTP 6 số
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    globalAny.otpCache.set(email, otp);

    // 2. Cấu hình hòm thư Gmail gửi đi
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER, // Email của bạn (VD: thanh07122602@gmail.com)
        pass: process.env.GMAIL_APP_PASSWORD, // Mật khẩu ứng dụng Gmail (không phải mật khẩu đăng nhập)
      },
    });

    // 3. Tiến hành gửi mail
    await transporter.sendMail({
      from: '"EnglishMaster Support" <noreply@englishmaster.com>',
      to: email,
      subject: 'Mã xác thực khôi phục mật khẩu - EnglishMaster',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 30px; background: #f8fafc; border-radius: 10px;">
          <h2 style="color: #0f172a;">Khôi phục mật khẩu</h2>
          <p>Bạn vừa yêu cầu khôi phục mật khẩu. Dưới đây là mã xác thực (OTP) của bạn:</p>
          <h1 style="color: #3b82f6; letter-spacing: 5px; font-size: 32px;">${otp}</h1>
          <p>Mã này có hiệu lực trong vòng 5 phút. Vui lòng không chia sẻ mã này cho bất kỳ ai.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Không thể gửi email. Vui lòng thử lại!' }, { status: 500 });
  }
}