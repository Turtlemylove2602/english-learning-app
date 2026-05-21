'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const modules = [
    {
      icon: '📖',
      title: 'Ngữ Pháp',
      subtitle: 'Grammar',
      desc: 'Từ thì cơ bản đến cấu trúc phức tạp. 50+ bài học có bài tập thực hành.',
      level: 'A1 → C2',
      color: '#3B82F6',
      bg: '#EFF6FF',
      href: '/grammar',
      lessons: '50+ bài',
    },
    {
      icon: '💬',
      title: 'Từ Vựng',
      subtitle: 'Vocabulary',
      desc: 'Flashcard thông minh với spaced repetition. Học theo chủ đề thực tế.',
      level: 'A1 → C2',
      color: '#10B981',
      bg: '#ECFDF5',
      href: '/vocabulary',
      lessons: '3000+ từ',
    },
    {
      icon: '📰',
      title: 'Đọc Hiểu',
      subtitle: 'Reading',
      desc: 'Bài đọc từ đơn giản đến học thuật. Luyện đề IELTS & TOEIC.',
      level: 'A2 → C2',
      color: '#F59E0B',
      bg: '#FFFBEB',
      href: '/reading',
      lessons: '100+ bài',
    },
    {
      icon: '✍️',
      title: 'Viết',
      subtitle: 'Writing',
      desc: 'Luyện viết essay, email, báo cáo. AI chấm điểm và góp ý chi tiết.',
      level: 'B1 → C2',
      color: '#8B5CF6',
      bg: '#F5F3FF',
      href: '/writing',
      lessons: 'AI feedback',
    },
    {
      icon: '🎯',
      title: 'Kiểm Tra',
      subtitle: 'Quiz & Test',
      desc: 'Bài kiểm tra theo từng module. Theo dõi tiến độ chi tiết.',
      level: 'A1 → C2',
      color: '#EF4444',
      bg: '#FEF2F2',
      href: '/quiz',
      lessons: '200+ đề',
    },
    {
      icon: '📊',
      title: 'Tiến Độ',
      subtitle: 'Progress',
      desc: 'Thống kê học tập. Streak hàng ngày. Huy hiệu thành tích.',
      level: 'Dashboard',
      color: '#EC4899',
      bg: '#FDF2F8',
      href: '/dashboard',
      lessons: 'Real-time',
    },
  ]

  const levels = [
    { code: 'A1', name: 'Beginner', desc: 'Mới bắt đầu, chưa biết gì', color: '#10B981' },
    { code: 'A2', name: 'Elementary', desc: 'Biết cơ bản, giao tiếp đơn giản', color: '#3B82F6' },
    { code: 'B1', name: 'Intermediate', desc: 'Giao tiếp được, đọc hiểu tốt', color: '#F59E0B' },
    { code: 'B2', name: 'Upper-Inter', desc: 'Thành thạo, làm việc được', color: '#8B5CF6' },
    { code: 'C1', name: 'Advanced', desc: 'Gần như người bản ngữ', color: '#EF4444' },
    { code: 'C2', name: 'Mastery', desc: 'Thành thạo hoàn toàn', color: '#EC4899' },
  ]

  const stats = [
    { num: '10,000+', label: 'Học viên' },
    { num: '3,000+', label: 'Từ vựng' },
    { num: '50+', label: 'Bài ngữ pháp' },
    { num: '200+', label: 'Bài kiểm tra' },
  ]

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: '#F8FAFC', minHeight: '100vh' }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet" />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .nav-link { color: #475569; text-decoration: none; font-size: 15px; font-weight: 500; transition: color 0.2s; }
        .nav-link:hover { color: #2563EB; }
        .btn-primary { background: linear-gradient(135deg, #2563EB, #1D4ED8); color: white; border: none; border-radius: 12px; padding: 14px 28px; font-size: 16px; font-weight: 600; cursor: pointer; text-decoration: none; display: inline-block; transition: all 0.2s; box-shadow: 0 4px 14px rgba(37,99,235,0.35); font-family: 'Outfit', sans-serif; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(37,99,235,0.4); }
        .btn-secondary { background: white; color: #2563EB; border: 2px solid #2563EB; border-radius: 12px; padding: 12px 28px; font-size: 16px; font-weight: 600; cursor: pointer; text-decoration: none; display: inline-block; transition: all 0.2s; font-family: 'Outfit', sans-serif; }
        .btn-secondary:hover { background: #EFF6FF; transform: translateY(-2px); }
        .module-card { background: white; border-radius: 20px; padding: 28px; border: 1px solid #E2E8F0; transition: all 0.3s; cursor: pointer; text-decoration: none; display: block; }
        .module-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); border-color: transparent; }
        .level-card { background: white; border-radius: 16px; padding: 20px; border: 2px solid #E2E8F0; transition: all 0.3s; cursor: pointer; }
        .level-card:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-in { animation: fadeInUp 0.6s ease forwards; }
        @media (max-width: 768px) {
          .hero-title { font-size: 38px !important; }
          .modules-grid { grid-template-columns: 1fr !important; }
          .levels-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .nav-links { display: none; }
          .menu-btn { display: block !important; }
          .mobile-menu { display: ${menuOpen ? 'flex' : 'none'} !important; }
          .hero-buttons { flex-direction: column; align-items: stretch !important; }
          .hero-buttons a { text-align: center; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrollY > 50 ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none',
        borderBottom: scrollY > 50 ? '1px solid #E2E8F0' : 'none',
        transition: 'all 0.3s',
        padding: '0 24px',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🇬🇧</div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#1E293B' }}>EnglishMaster</span>
          </Link>

          <div className="nav-links" style={{ display: 'flex', gap: 32 }}>
            <a href="#modules" className="nav-link">Khóa học</a>
            <a href="#levels" className="nav-link">Cấp độ</a>
            <a href="#features" className="nav-link">Tính năng</a>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Link href="/login" className="nav-link" style={{ padding: '8px 16px' }}>Đăng nhập</Link>
            <Link href="/register" className="btn-primary" style={{ padding: '10px 20px', fontSize: 14 }}>Bắt đầu miễn phí</Link>
            <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}
              style={{ display: 'none', background: 'none', border: 'none', fontSize: 24, cursor: 'pointer' }}>☰</button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className="mobile-menu" style={{
          display: 'none', flexDirection: 'column', gap: 16,
          padding: '16px 24px 24px', background: 'white', borderTop: '1px solid #E2E8F0'
        }}>
          <a href="#modules" className="nav-link" onClick={() => setMenuOpen(false)}>Khóa học</a>
          <a href="#levels" className="nav-link" onClick={() => setMenuOpen(false)}>Cấp độ</a>
          <a href="#features" className="nav-link" onClick={() => setMenuOpen(false)}>Tính năng</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 50%, #FDF2F8 100%)',
        padding: '100px 24px 60px', position: 'relative', overflow: 'hidden'
      }}>
        {/* decorative circles */}
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.1), transparent)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1), transparent)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <div className="animate-in">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#DBEAFE', color: '#1D4ED8', borderRadius: 100, padding: '6px 16px', fontSize: 13, fontWeight: 600, marginBottom: 24 }}>
                🎓 Học tiếng Anh miễn phí
              </div>
              <h1 className="hero-title" style={{ fontFamily: "'Playfair Display', serif", fontSize: 58, fontWeight: 900, lineHeight: 1.1, color: '#0F172A', marginBottom: 20 }}>
                Thành thạo<br />
                <span style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Tiếng Anh</span><br />
                tại nhà
              </h1>
              <p style={{ fontSize: 18, color: '#475569', lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
                Từ A1 đến C2 — ngữ pháp, từ vựng, đọc, viết. Học theo lộ trình cá nhân hóa với AI hỗ trợ 24/7.
              </p>
              <div className="hero-buttons" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Link href="/register" className="btn-primary" style={{ fontSize: 17 }}>🚀 Bắt đầu miễn phí</Link>
                <Link href="/login" className="btn-secondary" style={{ fontSize: 17 }}>Đăng nhập</Link>
              </div>
              <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
                {stats.map(s => (
                  <div key={s.label}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#1E293B' }}>{s.num}</div>
                    <div style={{ fontSize: 13, color: '#64748B' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero illustration */}
            <div className="animate-float" style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'relative', width: 380, height: 380 }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #2563EB22, #7C3AED22)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: 120 }}>📚</div>
                {/* floating badges */}
                {[
                  { top: '5%', left: '10%', text: '🎯 Grammar', delay: '0s' },
                  { top: '5%', right: '10%', text: '💬 Speaking', delay: '0.5s' },
                  { bottom: '15%', left: '5%', text: '✍️ Writing', delay: '1s' },
                  { bottom: '15%', right: '5%', text: '📖 Reading', delay: '1.5s' },
                ].map((b, i) => (
                  <div key={i} style={{
                    position: 'absolute', ...b,
                    background: 'white', borderRadius: 12, padding: '8px 14px',
                    fontSize: 13, fontWeight: 600, color: '#1E293B',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    animation: `float 3s ease-in-out ${b.delay} infinite`
                  }}>{b.text}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section id="modules" style={{ padding: '100px 24px', background: 'white' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#F0FDF4', color: '#16A34A', borderRadius: 100, padding: '6px 16px', fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
              📚 Đầy đủ 4 kỹ năng
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 900, color: '#0F172A', marginBottom: 16 }}>Tất cả những gì bạn cần</h2>
            <p style={{ fontSize: 18, color: '#64748B', maxWidth: 500, margin: '0 auto' }}>Lộ trình học toàn diện từ cơ bản đến nâng cao cho mọi trình độ</p>
          </div>

          <div className="modules-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {modules.map((m) => (
              <Link key={m.title} href={m.href} className="module-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <div style={{ width: 52, height: 52, background: m.bg, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>{m.icon}</div>
                  <span style={{ background: m.bg, color: m.color, borderRadius: 8, padding: '4px 10px', fontSize: 12, fontWeight: 600 }}>{m.lessons}</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#0F172A', marginBottom: 4 }}>{m.title}</h3>
                <div style={{ fontSize: 12, color: m.color, fontWeight: 600, marginBottom: 10 }}>{m.subtitle} · {m.level}</div>
                <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.6 }}>{m.desc}</p>
                <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 6, color: m.color, fontSize: 14, fontWeight: 600 }}>
                  Bắt đầu học <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LEVELS */}
      <section id="levels" style={{ padding: '100px 24px', background: '#F8FAFC' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#FEF3C7', color: '#D97706', borderRadius: 100, padding: '6px 16px', fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
              📊 Khung tham chiếu CEFR
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 900, color: '#0F172A', marginBottom: 16 }}>Bạn đang ở cấp độ nào?</h2>
            <p style={{ fontSize: 18, color: '#64748B', maxWidth: 500, margin: '0 auto' }}>Từ người mới bắt đầu đến thành thạo hoàn toàn — có lộ trình cho mọi cấp độ</p>
          </div>

          <div className="levels-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {levels.map((l) => (
              <div key={l.code} className="level-card" style={{ borderColor: l.color + '33' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                  <div style={{ width: 48, height: 48, background: l.color + '15', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 900, color: l.color, fontFamily: "'Outfit', sans-serif" }}>{l.code}</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#0F172A' }}>{l.name}</div>
                    <div style={{ fontSize: 12, color: l.color, fontWeight: 600 }}>{l.code}</div>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.5 }}>{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: '100px 24px', background: 'white' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 900, color: '#0F172A', marginBottom: 16 }}>Tại sao chọn EnglishMaster?</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
            {[
              { icon: '🧠', title: 'AI Hỗ trợ', desc: 'Chấm bài viết, gợi ý cải thiện bằng AI thông minh' },
              { icon: '🔥', title: 'Streak hàng ngày', desc: 'Duy trì thói quen học với hệ thống streak và nhắc nhở' },
              { icon: '📈', title: 'Theo dõi tiến độ', desc: 'Dashboard chi tiết, biểu đồ tiến bộ theo thời gian' },
              { icon: '🃏', title: 'Spaced Repetition', desc: 'Flashcard thông minh, nhắc lại đúng lúc bạn sắp quên' },
            ].map((f) => (
              <div key={f.title} style={{ textAlign: 'center', padding: 24 }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0F172A', marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '100px 24px',
        background: 'linear-gradient(135deg, #1E40AF, #7C3AED)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ fontSize: 48, marginBottom: 24 }}>🚀</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 900, color: 'white', marginBottom: 16 }}>Sẵn sàng bắt đầu?</h2>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', marginBottom: 36, lineHeight: 1.6 }}>
            Đăng ký miễn phí ngay hôm nay và bắt đầu hành trình chinh phục tiếng Anh của bạn.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/register" style={{ background: 'white', color: '#1E40AF', borderRadius: 12, padding: '14px 32px', fontSize: 17, fontWeight: 700, textDecoration: 'none', transition: 'all 0.2s' }}>
              Đăng ký miễn phí
            </Link>
            <Link href="/login" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)', borderRadius: 12, padding: '14px 32px', fontSize: 17, fontWeight: 700, textDecoration: 'none' }}>
              Đăng nhập
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#0F172A', padding: '48px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #2563EB, #7C3AED)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🇬🇧</div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: 'white' }}>EnglishMaster</span>
        </div>
        <p style={{ color: '#64748B', fontSize: 14 }}>© 2026 EnglishMaster. Học tiếng Anh mọi lúc, mọi nơi.</p>
      </footer>
    </div>
  )
}