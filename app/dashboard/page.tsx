import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import LogoutButton from '@/components/LogoutButton'

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect('/login')

  const modules = [
    { icon: '📖', title: 'Ngữ Pháp', desc: '50+ bài học từ cơ bản đến nâng cao', color: '#60A5FA', bg: 'rgba(96, 165, 250, 0.1)', href: '/grammar', tag: 'GRAMMAR' },
    { icon: '💬', title: 'Từ Vựng', desc: 'Flashcard thông minh 3000+ từ', color: '#34D399', bg: 'rgba(52, 211, 153, 0.1)', href: '/vocabulary', tag: 'VOCABULARY' },
    { icon: '📰', title: 'Đọc Hiểu', desc: '100+ bài đọc IELTS & TOEIC', color: '#FBBF24', bg: 'rgba(251, 191, 36, 0.1)', href: '/reading', tag: 'READING' },
    { icon: '✍️', title: 'Viết', desc: 'AI chấm điểm chi tiết', color: '#A78BFA', bg: 'rgba(167, 139, 250, 0.1)', href: '/writing', tag: 'WRITING' },
    { icon: '🎯', title: 'Kiểm Tra', desc: '200+ đề thi theo cấp độ', color: '#F87171', bg: 'rgba(248, 113, 113, 0.1)', href: '/quiz', tag: 'QUIZ' },
  ]

  const firstName = session.user?.name?.split(' ').pop() || 'bạn'

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        /* RESET & BỐ CỤC CHUẨN */
        .cine-container { position: relative; min-height: 100vh; width: 100%; overflow-x: hidden; font-family: var(--font-body, 'Inter', sans-serif); color: white; background: #050A15; }
        
        /* VIDEO BACKGROUND */
        .cine-video { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; }
        .cine-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(5, 10, 21, 0.2); z-index: 0; pointer-events: none; }
        
        /* NAVBAR KÍNH TRONG SUỐT */
        .cine-nav-wrapper { position: sticky; top: 0; z-index: 50; background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border-bottom: 1px solid rgba(255,255,255,0.05); }
        .cine-nav { display: flex; align-items: center; justify-content: space-between; padding: 16px 40px; max-width: 1400px; margin: 0 auto; }
        .cine-logo { display: flex; align-items: center; gap: 12px; text-decoration: none; color: white; font-family: var(--font-display, 'Instrument Serif', serif); font-size: 28px; font-weight: normal; letter-spacing: -0.5px; }
        
        /* MAIN CONTENT - Căn lề cực đỉnh */
        .cine-main { position: relative; z-index: 10; max-width: 1200px; margin: 0 auto; padding: 60px 24px 120px; }
        
        /* HERO BANNER - Đẩy sang trái để nhường chỗ cho Grid */
        .cine-hero { margin-bottom: 64px; max-width: 600px; animation: fade-rise 0.8s ease-out both; }
        .cine-badge { display: inline-block; padding: 8px 24px; border-radius: 100px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #E2E8F0; font-size: 11px; font-weight: 600; margin-bottom: 24px; letter-spacing: 2px; text-transform: uppercase; backdrop-filter: blur(8px); }
        .cine-title { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 72px; font-weight: normal; line-height: 0.95; margin: 0 0 20px 0; letter-spacing: -2px; }
        .cine-desc { font-size: 16px; color: #94A3B8; line-height: 1.6; margin: 0; font-weight: 400; }
        
        /* =========================================
           THIẾT KẾ BENTO GRID (APPLE STYLE)
        ========================================= */
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: repeat(2, 260px);
          gap: 20px;
          width: 100%;
          animation: fade-rise 0.8s ease-out 0.2s both;
        }

        /* Định vị từng thẻ bài bất đối xứng */
        .bento-0 { grid-area: 1 / 1 / 2 / 3; } /* Ngữ pháp: Rộng 2 cột */
        .bento-1 { grid-area: 1 / 3 / 3 / 4; } /* Từ vựng: Cao 2 dòng (Cột dọc cực đẹp) */
        .bento-2 { grid-area: 1 / 4 / 2 / 5; } /* Đọc hiểu: Vuông nhỏ */
        .bento-3 { grid-area: 2 / 4 / 3 / 5; } /* Viết: Vuông nhỏ */
        .bento-4 { grid-area: 2 / 1 / 3 / 3; } /* Quiz: Rộng 2 cột */

        /* Giao diện khối kính (Glass Block) */
        .bento-item {
          background: linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%);
          backdrop-filter: blur(32px);
          -webkit-backdrop-filter: blur(32px);
          border: 1px solid rgba(255,255,255,0.08);
          border-top: 1px solid rgba(255,255,255,0.2);
          border-left: 1px solid rgba(255,255,255,0.15);
          border-radius: 32px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-decoration: none;
          color: white;
          position: relative;
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1);
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
        }

        /* Ánh sáng Glow hắt từ góc khi Hover */
        .bento-item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, var(--hover-color), transparent 60%);
          opacity: 0;
          transition: opacity 0.6s ease;
          z-index: 0;
        }

        .bento-item:hover {
          transform: translateY(-6px) scale(1.01);
          border-color: rgba(255,255,255,0.3);
          box-shadow: 0 30px 60px rgba(0,0,0,0.4);
        }
        .bento-item:hover::before { opacity: 0.15; }

        /* Nội dung bên trong thẻ */
        .bento-top, .bento-bottom { position: relative; z-index: 2; }
        .bento-top { display: flex; justify-content: space-between; align-items: flex-start; }
        
        .bento-icon { width: 52px; height: 52px; border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 24px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1); transition: transform 0.4s; }
        .bento-item:hover .bento-icon { transform: scale(1.1) rotate(5deg); background: var(--hover-bg); border-color: var(--hover-color); box-shadow: 0 0 20px var(--hover-bg); }
        
        .bento-tag { font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: var(--hover-color); text-transform: uppercase; background: rgba(0,0,0,0.3); padding: 6px 14px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.05); }

        .bento-title { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 44px; margin: 0 0 8px 0; font-weight: normal; letter-spacing: -1px; text-shadow: 0 2px 10px rgba(0,0,0,0.2); transition: color 0.3s;}
        .bento-desc { font-size: 14px; color: #94A3B8; margin: 0; line-height: 1.5; font-weight: 400; transition: color 0.3s; }
        
        .bento-item:hover .bento-title { color: #fff; }
        .bento-item:hover .bento-desc { color: #CBD5E1; }

        @keyframes fade-rise {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* RESPONSIVE IPAD & MOBILE */
        @media (max-width: 1024px) {
          .bento-grid { grid-template-columns: repeat(2, 1fr); grid-template-rows: auto; }
          .bento-0, .bento-1, .bento-2, .bento-3, .bento-4 { grid-column: span 1; grid-row: span 1; height: 260px; }
          .bento-0 { grid-column: span 2; }
          .bento-4 { grid-column: span 2; }
        }
        @media (max-width: 640px) {
          .cine-title { font-size: 56px; }
          .bento-grid { grid-template-columns: 1fr; }
          .bento-0, .bento-1, .bento-2, .bento-3, .bento-4 { grid-column: span 1; height: 240px; }
        }
      `}} />

      <div className="cine-container">
        {/* BACKGROUND VIDEO TRONG VẮT */}
        <video autoPlay loop muted playsInline className="cine-video">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
        </video>
        <div className="cine-overlay"></div>

        {/* NAVBAR */}
        <div className="cine-nav-wrapper">
          <nav className="cine-nav">
            <Link href="/dashboard" className="cine-logo">
              <span style={{ fontSize: '28px' }}>🇬🇧</span>
              <span>EnglishMaster<sup style={{ fontSize: '10px', color: '#94A3B8' }}>®</sup></span>
            </Link>
            <div className="flex items-center gap-6">
              <div style={{ fontSize: '14px', color: '#E2E8F0' }} className="hidden sm:block">
                Xin chào, <strong style={{ color: 'white', fontWeight: '600' }}>{firstName}</strong>
              </div>
              <LogoutButton />
            </div>
          </nav>
        </div>

        {/* NỘI DUNG CHÍNH */}
        <main className="cine-main">
          
          {/* HERO BANNER - Căn trái sang trọng */}
          <div className="cine-hero">
            <div className="cine-badge">Không gian học tập</div>
            <h1 className="cine-title">
              Chào mừng, <br/>
              <em style={{ fontStyle: 'normal', color: '#FFFFFF' }}>{session.user?.name}</em>.
            </h1>
            <p className="cine-desc">
              Một không gian được thiết kế để bạn chìm sâu vào kiến thức. Khám phá các chuyên mục dưới đây để tiếp tục hành trình.
            </p>
          </div>

          {/* BENTO GRID LAYOUT */}
          <div className="bento-grid">
            {modules.map((m, idx) => (
              <Link 
                href={m.href} 
                key={m.title} 
                className={`bento-item bento-${idx}`}
                style={{ '--hover-color': m.color, '--hover-bg': m.bg } as React.CSSProperties}
              >
                <div className="bento-top">
                  <div className="bento-icon">{m.icon}</div>
                  <div className="bento-tag">{m.tag}</div>
                </div>

                <div className="bento-bottom">
                  <h3 className="bento-title">{m.title}</h3>
                  <p className="bento-desc">{m.desc}</p>
                </div>
              </Link>
            ))}
          </div>

        </main>
      </div>
    </>
  )
}