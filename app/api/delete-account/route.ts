import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function DELETE(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 })
    }

    const { password } = await req.json()
    if (!password) {
      return NextResponse.json(
        { error: 'Cần nhập mật khẩu để xác nhận' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { password: true },
    })

    if (!user?.password) {
      return NextResponse.json(
        { error: 'Không tìm thấy tài khoản' },
        { status: 404 }
      )
    }

    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
      return NextResponse.json(
        { error: 'Mật khẩu không đúng' },
        { status: 403 }
      )
    }

    await prisma.$transaction([
      prisma.savedWord.deleteMany({ where: { userId: session.user.id } }),
      prisma.progress.deleteMany({ where: { userId: session.user.id } }),
      prisma.quizResult.deleteMany({ where: { userId: session.user.id } }),
      prisma.writingPost.deleteMany({ where: { userId: session.user.id } }),
      prisma.session.deleteMany({ where: { userId: session.user.id } }),
      prisma.account.deleteMany({ where: { userId: session.user.id } }),
      prisma.user.delete({ where: { id: session.user.id } }),
    ])

    return NextResponse.json({ message: 'Tài khoản đã được xóa thành công' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Lỗi server, thử lại sau' },
      { status: 500 }
    )
  }
}