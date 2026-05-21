'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { ArrowLeft, BookOpen, Sparkles, CheckCircle2, Clock, PlayCircle, Layers, Target, Volume2, Eye, ChevronDown } from 'lucide-react'

// CÁCH VIẾT MỚI: params là một Promise
export default function SetDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  // Bóc tách Promise
  const resolvedParams = use(params);
  
  const [vocabSet, setVocabSet] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Trạng thái điều khiển việc hiển thị danh sách từ vựng
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    // Gọi API để lấy thông tin Set thay vì gọi trực tiếp DB
    fetch(`/api/vocab/sets/${resolvedParams.slug}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => {
        setVocabSet(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0B1120', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38BDF8' }}>
        Đang tải lộ trình học...
      </div>
    );
  }

  if (!vocabSet) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0B1120', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#F8FAFC' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '16px' }}>404 - Không tìm thấy</h1>
        <Link href="/vocabulary/sets" style={{ color: '#38BDF8', textDecoration: 'none' }}>Quay lại thư viện</Link>
      </div>
    );
  }

  const getTheme = (topic: string) => {
    switch (topic?.toLowerCase()) {
      case 'it': return { primary: '#38BDF8', bg: 'rgba(56, 189, 248, 0.1)' };
      case 'business': return { primary: '#FBBF24', bg: 'rgba(251, 191, 36, 0.1)' };
      case 'accounting & finance': return { primary: '#34D399', bg: 'rgba(52, 211, 153, 0.1)' };
      default: return { primary: '#A78BFA', bg: 'rgba(167, 139, 250, 0.1)' };
    }
  }

  const theme = getTheme(vocabSet.topic);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        /* =========================
           PREMIUM DETAIL PAGE STYLES
        ========================== */
        .detail-wrapper {
          min-height: 100vh;
          background-color: #0B1120;
          color: #F8FAFC;
          font-family: 'Inter', sans-serif;
          padding-bottom: 100px;
        }

        .top-nav {
          padding: 20px 40px;
          background: rgba(11, 17, 32, 0.9);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          position: sticky;
          top: 0;
          z-index: 50;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #94A3B8;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: color 0.2s;
        }
        .back-link:hover { color: #F8FAFC; }

        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 40px 24px;
        }

        /* HERO BANNER */
        .hero-banner {
          background: #111827;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 32px;
          padding: 48px;
          margin-bottom: 40px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 20px 40px -15px rgba(0,0,0,0.5);
        }
        
        .hero-glow {
          position: absolute;
          top: -50%; right: -20%;
          width: 60%; height: 200%;
          background: radial-gradient(circle, ${theme.bg} 0%, transparent 70%);
          filter: blur(60px);
          pointer-events: none;
        }

        .hero-tags {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          position: relative;
          z-index: 10;
        }
        .tag {
          font-size: 11px;
          font-weight: 700;
          padding: 6px 16px;
          border-radius: 100px;
          text-transform: uppercase;
          letter-spacing: 1px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
        }

        .course-title {
          font-size: 48px;
          font-weight: 800;
          margin: 0 0 16px 0;
          letter-spacing: -1px;
          position: relative;
          z-index: 10;
        }
        .course-desc {
          font-size: 16px;
          color: #94A3B8;
          max-width: 600px;
          line-height: 1.6;
          margin-bottom: 40px;
          position: relative;
          z-index: 10;
        }

        .main-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: ${theme.primary};
          color: #0B1120;
          padding: 16px 32px;
          border-radius: 100px;
          font-size: 16px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s;
          position: relative;
          z-index: 10;
          box-shadow: 0 10px 25px -5px ${theme.primary}80;
          border: none;
          cursor: pointer;
        }
        .main-action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 35px -5px ${theme.primary}99;
        }

        /* LEARNING PATH */
        .section-title {
          font-size: 24px;
          font-weight: 700;
          margin: 0 0 24px 0;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .path-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }

        .path-card {
          background: #111827;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 20px;
          padding: 24px;
          position: relative;
          transition: all 0.3s;
          display: flex;
          flex-direction: column;
        }
        .path-card.active {
          border-color: ${theme.primary}50;
          background: linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 100%);
        }

        .path-icon {
          width: 48px; height: 48px;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 16px;
          background: rgba(255,255,255,0.03);
        }

        .preview-btn {
          margin-top: auto;
          background: rgba(255,255,255,0.05);
          color: #E2E8F0;
          border: 1px solid rgba(255,255,255,0.1);
          padding: 10px 16px;
          border-radius: 12px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }
        .preview-btn:hover {
          background: rgba(255,255,255,0.1);
          color: #fff;
        }

        /* VOCABULARY GRID (Hiệu ứng mở rộng) */
        .preview-section {
          background: #111827;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 24px;
          padding: 32px;
          animation: slideDown 0.4s ease-out forwards;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .vocab-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .word-card {
          background: #0B1120;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 20px;
          padding: 24px;
          transition: all 0.3s;
        }
        .word-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.15);
        }

        .word-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .the-word {
          font-family: var(--font-display, 'Instrument Serif', serif);
          font-size: 28px;
          font-weight: 600;
          margin: 0 0 4px 0;
          color: ${theme.primary};
        }
        .phonetic {
          font-family: monospace;
          color: #94A3B8;
          font-size: 12px;
          background: rgba(0,0,0,0.3);
          padding: 4px 8px;
          border-radius: 6px;
        }
        
        .pos-badge {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #64748B;
          border: 1px solid #334155;
          padding: 4px 8px;
          border-radius: 6px;
        }

        .translation-box {
          margin-bottom: 16px;
        }
        .vi-meaning { font-size: 16px; font-weight: 600; margin: 0 0 4px 0; color: #F8FAFC;}
        .en-def { font-size: 13px; color: #64748B; line-height: 1.5; margin: 0;}

        .example-box {
          font-size: 13px;
          color: #CBD5E1;
          font-style: italic;
          line-height: 1.6;
          border-left: 2px solid ${theme.primary}50;
          padding-left: 12px;
        }
      `}} />

      <div className="detail-wrapper">
        <nav className="top-nav">
          <Link href="/vocabulary/sets" className="back-link">
            <ArrowLeft size={18} /> Quay lại thư viện
          </Link>
        </nav>

        <div className="container">
          
          {/* HERO BANNER */}
          <div className="hero-banner">
            <div className="hero-glow"></div>
            
            <div className="hero-tags">
              <span className="tag" style={{ color: theme.primary }}>{vocabSet.topic}</span>
              <span className="tag" style={{ color: '#CBD5E1' }}>Cấp độ: {vocabSet.level}</span>
            </div>

            <h1 className="course-title">{vocabSet.title}</h1>
            <p className="course-desc">{vocabSet.description}</p>

            <button className="main-action-btn">
              <PlayCircle size={20} /> Bắt đầu lộ trình học
            </button>
          </div>

          {/* LỘ TRÌNH HỌC */}
          <h2 className="section-title">
            <Target size={24} color={theme.primary} /> Tiến trình môn học
          </h2>
          <div className="path-grid">
            <div className="path-card active">
              <div className="path-icon" style={{ color: theme.primary, background: theme.bg }}>
                <BookOpen size={24} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>Chặng 1: Từ Vựng Lõi</h3>
              <p style={{ fontSize: '13px', color: '#94A3B8', marginBottom: '24px', lineHeight: '1.5' }}>
                Làm quen với {vocabSet.words?.length || 0} thuật ngữ nền tảng của ngành.
              </p>
              
              {/* Nút Xem Trước */}
              <button 
                className="preview-btn" 
                onClick={() => setShowPreview(!showPreview)}
                style={{ borderColor: showPreview ? theme.primary : 'rgba(255,255,255,0.1)' }}
              >
                {showPreview ? <ChevronDown size={16} /> : <Eye size={16} />}
                {showPreview ? 'Đóng xem trước' : 'Xem trước nội dung'}
              </button>
            </div>

            <div className="path-card">
              <div className="path-icon" style={{ color: '#64748B' }}>
                <Layers size={24} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', color: '#94A3B8' }}>Chặng 2: Ngữ Pháp Ứng Dụng</h3>
              <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '24px', lineHeight: '1.5' }}>
                Học cách ráp nối từ vựng vào các câu giao tiếp chuẩn chuyên ngành.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748B', marginTop: 'auto' }}>
                <Clock size={14} /> Mở khóa sau Chặng 1
              </div>
            </div>

            <div className="path-card">
              <div className="path-icon" style={{ color: '#64748B' }}>
                <Sparkles size={24} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', color: '#94A3B8' }}>Chặng 3: Thực Chiến</h3>
              <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '24px', lineHeight: '1.5' }}>
                Luyện tập phản xạ qua các tình huống giả lập công sở thực tế.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748B', marginTop: 'auto' }}>
                <Clock size={14} /> Mở khóa sau Chặng 2
              </div>
            </div>
          </div>

          {/* KHU VỰC PREVIEW TỪ VỰNG */}
          {showPreview && vocabSet.words && (
            <div className="preview-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={20} color={theme.primary} /> Nội dung Chặng 1
                </h3>
              </div>

              <div className="vocab-grid">
                {vocabSet.words.map((word: any) => (
                  <div key={word.id} className="word-card">
                    <div className="word-header">
                      <div>
                        <h3 className="the-word">{word.word}</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span className="phonetic">{word.phonetic}</span>
                          <button style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer' }} title="Nghe phát âm">
                            <Volume2 size={16} />
                          </button>
                        </div>
                      </div>
                      <span className="pos-badge">{word.partOfSpeech}</span>
                    </div>

                    <div className="translation-box">
                      <p className="vi-meaning">{word.translation}</p>
                      <p className="en-def">{word.definition}</p>
                    </div>

                    <div className="example-box">
                      "{word.example}"
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  )
}