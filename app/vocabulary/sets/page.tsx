'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  ArrowRight,
  Code,
  Briefcase,
  ShieldCheck,
  Loader2,
  GraduationCap
} from 'lucide-react'

export default function SetsLibraryPage() {
  const [sets, setSets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/vocab/sets')
      .then(res => res.json())
      .then(data => {
        setSets(data.sets || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // Tone màu Pastel/Premium dịu mắt, sang trọng cho giáo dục
  const getTopicInfo = (topic: string) => {
    switch (topic.toLowerCase()) {
      case 'it':
        return {
          icon: <Code size={24} />,
          color: '#38BDF8', // Soft Sky Blue
          bg: 'rgba(56, 189, 248, 0.1)',
        }
      case 'business':
        return {
          icon: <Briefcase size={24} />,
          color: '#FBBF24', // Warm Amber
          bg: 'rgba(251, 191, 36, 0.1)',
        }
      case 'accounting & finance':
        return {
          icon: <ShieldCheck size={24} />,
          color: '#34D399', // Mint Green
          bg: 'rgba(52, 211, 153, 0.1)',
        }
      default:
        return {
          icon: <BookOpen size={24} />,
          color: '#A78BFA', // Soft Lavender
          bg: 'rgba(167, 139, 250, 0.1)',
        }
    }
  }

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          /* =========================
             PREMIUM E-LEARNING STYLES
          ========================== */
          
          @keyframes breathe {
            0% { transform: scale(1) translate(0, 0); opacity: 0.6; }
            50% { transform: scale(1.05) translate(2%, 2%); opacity: 0.8; }
            100% { transform: scale(1) translate(0, 0); opacity: 0.6; }
          }

          @keyframes floatUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .page-wrapper {
            min-height: 100vh;
            color: #F1F5F9;
            font-family: 'Inter', system-ui, sans-serif;
            position: relative;
            overflow-x: hidden;
            /* Nền Deep Navy sang trọng thay vì đen thui */
            background: #0B1120; 
          }

          /* Mesh Gradient Background (Cảm giác không gian tri thức) */
          .mesh-bg {
            position: fixed;
            inset: 0;
            z-index: 0;
            overflow: hidden;
            pointer-events: none;
            background: 
              radial-gradient(circle at 15% 50%, rgba(56, 189, 248, 0.05), transparent 40%),
              radial-gradient(circle at 85% 30%, rgba(167, 139, 250, 0.05), transparent 40%);
          }

          .mesh-blob {
            position: absolute;
            filter: blur(90px);
            border-radius: 50%;
            animation: breathe 15s ease-in-out infinite alternate;
          }
          .blob-1 { top: -10%; left: 20%; width: 50vw; height: 50vw; background: rgba(56, 189, 248, 0.04); }
          .blob-2 { bottom: -20%; right: 10%; width: 60vw; height: 60vw; background: rgba(139, 92, 246, 0.04); animation-delay: -5s; }

          /* =========================
             NAVBAR CLEAN
          ========================== */
          .nav-header {
            padding: 16px 40px;
            background: rgba(11, 17, 32, 0.8);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: sticky;
            top: 0;
            z-index: 50;
          }

          .back-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            color: #94A3B8;
            text-decoration: none;
            padding: 8px 16px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 500;
            transition: all 0.2s ease;
          }
          .back-btn:hover {
            color: #F8FAFC;
            background: rgba(255, 255, 255, 0.05);
          }

          /* =========================
             HERO SECTION
          ========================== */
          .content-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 80px 24px;
            position: relative;
            z-index: 10;
          }

          .badge-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 16px;
            border-radius: 100px;
            background: rgba(56, 189, 248, 0.1);
            color: #38BDF8;
            font-size: 13px;
            font-weight: 600;
            margin-bottom: 24px;
            border: 1px solid rgba(56, 189, 248, 0.2);
          }

          .hero-title {
            font-size: clamp(36px, 5vw, 56px);
            font-weight: 800;
            margin: 0 0 20px 0;
            letter-spacing: -1px;
            color: #F8FAFC;
            line-height: 1.2;
          }

          .hero-desc {
            font-size: 18px;
            color: #94A3B8;
            max-width: 650px;
            margin: 0 auto;
            line-height: 1.6;
            font-weight: 400;
          }

          /* =========================
             COURSE CARDS (EDTECH STYLE)
          ========================== */
          .course-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 32px;
            margin-top: 64px;
          }

          .edu-card {
            display: flex;
            flex-direction: column;
            background: #111827; /* Nền card xám xanh tĩnh */
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 24px;
            padding: 32px;
            text-decoration: none;
            position: relative;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            animation: floatUp 0.6s ease-out forwards;
            opacity: 0;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          }

          .edu-card:hover {
            transform: translateY(-8px);
            background: #1E293B;
            border-color: rgba(255, 255, 255, 0.12);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2);
          }

          .card-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 24px;
          }

          .icon-wrapper {
            width: 54px;
            height: 54px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s ease;
          }
          .edu-card:hover .icon-wrapper {
            transform: scale(1.08);
          }

          .level-badge {
            font-size: 11px;
            font-weight: 700;
            padding: 6px 12px;
            border-radius: 8px;
            background: rgba(255, 255, 255, 0.05);
            color: #CBD5E1;
            letter-spacing: 0.5px;
          }

          .card-title {
            font-size: 22px;
            font-weight: 700;
            color: #F1F5F9;
            margin: 0 0 12px 0;
            line-height: 1.3;
          }

          .card-desc {
            font-size: 15px;
            color: #94A3B8;
            line-height: 1.6;
            margin: 0 0 32px 0;
            flex-grow: 1;
          }

          .card-divider {
            height: 1px;
            background: rgba(255, 255, 255, 0.06);
            margin-bottom: 20px;
            width: 100%;
          }

          .card-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .meta-info {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            font-weight: 500;
            color: #94A3B8;
          }

          .action-btn {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 14px;
            font-weight: 600;
            padding: 8px 16px;
            border-radius: 12px;
            transition: all 0.3s;
          }
          
          .action-arrow {
            transition: transform 0.3s ease;
          }
          .edu-card:hover .action-arrow {
            transform: translateX(4px);
          }

          /* =========================
             LOADING STATE
          ========================== */
          .loader-wrap {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 80px 0;
            color: #64748B;
          }
          .spin-icon {
            animation: spin 1.5s linear infinite;
            margin-bottom: 16px;
            color: #38BDF8;
          }
          @keyframes spin { 100% { transform: rotate(360deg); } }
          `
        }}
      />

      <div className="page-wrapper">
        {/* NỀN MESH DỊU MẮT */}
        <div className="mesh-bg">
          <div className="mesh-blob blob-1"></div>
          <div className="mesh-blob blob-2"></div>
        </div>

        {/* NAVBAR */}
        <nav className="nav-header">
          <Link href="/vocabulary" className="back-btn">
            <ArrowLeft size={18} />
            Hệ sinh thái
          </Link>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#F1F5F9',
              fontSize: '14px',
              fontWeight: 600,
            }}
          >
            <GraduationCap size={18} color="#38BDF8" />
            Thư viện khóa học
          </div>
        </nav>

        {/* CONTENT */}
        <div className="content-container">
          {/* HERO */}
          <div style={{ textAlign: 'center' }}>
            <div className="badge-pill">
              <Sparkles size={14} /> Hệ thống học tập thông minh
            </div>
            <h1 className="hero-title">Khám Phá Từ Vựng Chuyên Ngành</h1>
            <p className="hero-desc">
              Xây dựng nền tảng ngôn ngữ vững chắc cho sự nghiệp của bạn với phương pháp học ngắt quãng (Spaced Repetition) và AI.
            </p>
          </div>

          {/* DỮ LIỆU */}
          {loading ? (
            <div className="loader-wrap">
              <Loader2 size={40} className="spin-icon" />
              <div style={{ fontSize: '16px', fontWeight: 500 }}>
                Đang chuẩn bị lộ trình học...
              </div>
            </div>
          ) : (
            <div className="course-grid">
              {sets.map((set, index) => {
                const info = getTopicInfo(set.topic)
                const animationDelay = `${index * 0.1}s`

                return (
                  <Link
                    href={`/vocabulary/sets/${set.slug}`}
                    key={set.id}
                    className="edu-card"
                    style={{ animationDelay }}
                    onMouseEnter={(e) => {
                      const btn = e.currentTarget.querySelector('.action-btn') as HTMLElement;
                      if (btn) {
                        btn.style.background = info.color;
                        btn.style.color = '#0B1120';
                      }
                    }}
                    onMouseLeave={(e) => {
                      const btn = e.currentTarget.querySelector('.action-btn') as HTMLElement;
                      if (btn) {
                        btn.style.background = info.bg;
                        btn.style.color = info.color;
                      }
                    }}
                  >
                    <div className="card-header">
                      <div
                        className="icon-wrapper"
                        style={{
                          background: info.bg,
                          color: info.color
                        }}
                      >
                        {info.icon}
                      </div>
                      <span className="level-badge">
                        {set.level}
                      </span>
                    </div>

                    <h2 className="card-title">{set.title}</h2>
                    <p className="card-desc">{set.description}</p>

                    <div className="card-divider"></div>

                    <div className="card-footer">
                      <div className="meta-info">
                        <BookOpen size={16} />
                        {set._count?.words || 0} thuật ngữ
                      </div>

                      <div
                        className="action-btn"
                        style={{
                          background: info.bg,
                          color: info.color
                        }}
                      >
                        Bắt đầu
                        <ArrowRight size={14} className="action-arrow" />
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </>
  )
}