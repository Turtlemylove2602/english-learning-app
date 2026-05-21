import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import LogoutButton from '@/components/LogoutButton'

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect('/login')

  // Đã tinh chỉnh lại màu nền (bg) của các module để phù hợp với giao diện Dark Mode Kính
  const modules = [
    { icon: '📖', title: 'Ngữ Pháp', desc: '50+ bài học từ cơ bản đến nâng cao', color: '#60A5FA', bg: 'rgba(59, 130, 246, 0.1)', href: '/grammar', tag: 'Grammar' },
    { icon: '💬', title: 'Từ Vựng', desc: 'Flashcard thông minh 3000+ từ', color: '#34D399', bg: 'rgba(16, 185, 129, 0.1)', href: '/vocabulary', tag: 'Vocabulary' },
    { icon: '📰', title: 'Đọc Hiểu', desc: '100+ bài đọc IELTS & TOEIC', color: '#FBBF24', bg: 'rgba(245, 158, 11, 0.1)', href: '/reading', tag: 'Reading' },
    { icon: '✍️', title: 'Viết', desc: 'AI chấm điểm chi tiết', color: '#A78BFA', bg: 'rgba(139, 92, 246, 0.1)', href: '/writing', tag: 'Writing' },
    { icon: '🎯', title: 'Kiểm Tra', desc: '200+ đề thi theo cấp độ', color: '#F87171', bg: 'rgba(239, 68, 68, 0.1)', href: '/quiz', tag: 'Quiz' },
  ]

  const firstName = session.user?.name?.split(' ').pop() || 'bạn'

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[hsl(var(--background))] text-[hsl(var(--foreground))] font-sans">
      
      {/* BACKGROUND ELEMENTS - Tạo chiều sâu cho giao diện */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none z-0"></div>

      {/* NAVBAR */}
      <nav className="relative z-50 liquid-glass border-b border-white/5 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="text-2xl transition-transform group-hover:scale-110">🇬🇧</div>
            <span className="text-xl font-bold tracking-tight text-white" style={{ fontFamily: "var(--font-display)" }}>
              EnglishMaster<sup className="text-xs font-normal text-blue-400">®</sup>
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="hidden sm:block text-sm text-[hsl(var(--muted-foreground))]">
              Xin chào, <strong className="text-white font-medium">{firstName}</strong>
            </div>
            <LogoutButton />
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-24">
        
        {/* HERO BANNER */}
        <div className="mb-16 animate-fade-rise">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6">
            Sẵn sàng học tập 🚀
          </div>
          <h1 className="text-4xl md:text-5xl font-normal text-white mb-4 tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Chào mừng trở lại, <em className="not-italic text-blue-400">{session.user?.name}</em> 🎉
          </h1>
          <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-2xl leading-relaxed">
            Hôm nay là một ngày tuyệt vời để nâng cấp kỹ năng. Hãy tiếp tục chuỗi ngày học tập đầy năng lượng của bạn nhé!
          </p>
        </div>

        {/* LỘ TRÌNH HỌC (GRID MODULES) */}
        <div className="mb-16 animate-fade-rise-delay">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white tracking-wide">Lộ trình của bạn</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((m) => (
              <Link 
                href={m.href} 
                key={m.title}
                className="liquid-glass rounded-3xl p-6 group transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] border border-white/5 flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-6">
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-transform group-hover:scale-110"
                    style={{ backgroundColor: m.bg, border: `1px solid ${m.color}30` }}
                  >
                    {m.icon}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 text-[hsl(var(--muted-foreground))]">
                    {m.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{m.title}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))] flex-grow leading-relaxed">
                  {m.desc}
                </p>
                <div className="mt-6 flex items-center text-sm font-medium" style={{ color: m.color }}>
                  Bắt đầu học <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* THÔNG TIN TÀI KHOẢN (ACCOUNT INFO) */}
        <div className="animate-fade-rise-delay-2">
          <h3 className="text-2xl font-bold text-white tracking-wide mb-6">Thông tin tài khoản</h3>
          <div className="liquid-glass rounded-3xl p-8 border border-white/5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="flex flex-col gap-2">
                <div className="text-sm font-medium text-[hsl(var(--muted-foreground))] flex items-center gap-2">
                  <span className="opacity-70">👤</span> Họ và tên
                </div>
                <div className="text-lg font-semibold text-white">{session.user?.name}</div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="text-sm font-medium text-[hsl(var(--muted-foreground))] flex items-center gap-2">
                  <span className="opacity-70">📧</span> Email liên hệ
                </div>
                <div className="text-lg font-semibold text-white">{session.user?.email}</div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="text-sm font-medium text-[hsl(var(--muted-foreground))] flex items-center gap-2">
                  <span className="opacity-70">🎓</span> Cấp độ tài khoản
                </div>
                <div className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 w-fit">
                  Học viên (Beginner)
                </div>
              </div>

            </div>
          </div>
        </div>

      </main>
    </div>
  )
}