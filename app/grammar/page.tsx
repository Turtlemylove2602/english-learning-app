'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function GrammarPage() {
  const [grammarData, setGrammarData] = useState<any>(null)
  const [userProgress, setUserProgress] = useState<{[key: string]: any}>({})
  const [isLoadingData, setIsLoadingData] = useState(true)

  const [activeLevel, setActiveLevel] = useState<'basic' | 'intermediate' | 'advanced' | 'mix'>('basic')
  const [activeLesson, setActiveLesson] = useState<any>(null)
  
  const [answers, setAnswers] = useState<{[key: number]: number}>({})
  const [isGrading, setIsGrading] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [toastMsg, setToastMsg] = useState('')

  const [activeChat, setActiveChat] = useState<number | null>(null)
  const [chatInput, setChatInput] = useState('')
  const [chatHistory, setChatHistory] = useState<{[key: number]: {role: 'user' | 'ai', text: string}[]}>({})
  const [isChatting, setIsChatting] = useState(false)

  const [similarQuestions, setSimilarQuestions] = useState<{[key: number]: any}>({})
  const [isGeneratingSimilar, setIsGeneratingSimilar] = useState<{[key: number]: boolean}>({})
  const [similarAnswers, setSimilarAnswers] = useState<{[key: number]: number}>({})
  const [similarGraded, setSimilarGraded] = useState<{[key: number]: boolean}>({})

  useEffect(() => {
    fetch('/api/grammar', { cache: 'no-store' }).then(res => res.json()).then(data => {
      setGrammarData(data); setIsLoadingData(false);
    }).catch(err => console.error(err))

    fetch('/api/grammar/progress', { cache: 'no-store' }).then(res => res.json()).then(data => {
      if (data.progress) {
        const progressMap: any = {};
        data.progress.forEach((p: any) => { progressMap[p.lessonId] = p; });
        setUserProgress(progressMap);
      }
    })
  }, [])

  const handleSelectAnswer = (qIndex: number, optIndex: number) => {
    if (showResult) return; 
    setAnswers({ ...answers, [qIndex]: optIndex })
  }

  const handleAIGrading = () => {
    setIsGrading(true)
    setTimeout(async () => {
      let currentScore = 0;
      activeLesson.questions.forEach((q: any, index: number) => {
        if (answers[index] === q.correctIdx) currentScore++;
      });
      setScore(currentScore);
      setIsGrading(false);
      setShowResult(true);

      try {
        const res = await fetch('/api/grammar/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lessonId: activeLesson.id, score: currentScore, total: activeLesson.questions.length })
        });
        const resData = await res.json();
        if (resData.progress) {
           setUserProgress(prev => ({ ...prev, [activeLesson.id]: resData.progress }));
        }
      } catch (e) { console.error(e) }

      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 2000)
  }

  const resetStates = () => {
    setAnswers({}); setShowResult(false); setScore(0);
    setActiveChat(null); setChatHistory({});
    setSimilarQuestions({}); setSimilarAnswers({}); setSimilarGraded({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const handleBackToList = () => { setActiveLesson(null); resetStates(); }
  const handleRetry = () => { resetStates(); }

  const handleNextChallenge = () => {
    const currentList = grammarData[activeLevel];
    const currentIndex = currentList.findIndex((l: any) => l.id === activeLesson.id);
    if (currentIndex >= 0 && currentIndex < currentList.length - 1) {
      setActiveLesson(currentList[currentIndex + 1]);
      resetStates();
      setToastMsg('🎉 Chặng tiếp theo đã mở!');
      setTimeout(() => setToastMsg(''), 5000); 
    } else {
      alert("🏆 Tuyệt vời! Bạn đã hoàn thành cấp độ này.");
      handleBackToList();
    }
  }

  const handleAskAI = async (qIndex: number, questionData: any) => {
    if (!chatInput.trim() || isChatting) return;

    const userQuery = chatInput;
    setChatInput('');
    setIsChatting(true);

    setChatHistory(prev => ({ ...prev, [qIndex]: [...(prev[qIndex] || []), { role: 'user', text: userQuery }] }));

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery, questionContext: questionData })
      });
      const data = await res.json();

      setChatHistory(prev => ({ ...prev, [qIndex]: [...(prev[qIndex] || []), { role: 'ai', text: data.reply }] }));
    } catch (error) {
      setChatHistory(prev => ({ ...prev, [qIndex]: [...(prev[qIndex] || []), { role: 'ai', text: "Hệ thống đang bận chút xíu!" }] }));
    } finally {
      setIsChatting(false);
    }
  }

  const handleGenerateSimilar = async (qIndex: number, originalQ: any) => {
    setIsGeneratingSimilar(prev => ({...prev, [qIndex]: true}));
    try {
      const res = await fetch('/api/grammar/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalQuestion: originalQ })
      });
      const newQ = await res.json();
      
      if (newQ.error) throw new Error(newQ.error);

      setSimilarQuestions(prev => ({...prev, [qIndex]: newQ}));
      setSimilarAnswers(prev => { const next = {...prev}; delete next[qIndex]; return next; });
      setSimilarGraded(prev => { const next = {...prev}; delete next[qIndex]; return next; });
    } catch (error) {
      alert("Oops, AI đang bận không thể tạo câu hỏi.");
    } finally {
      setIsGeneratingSimilar(prev => ({...prev, [qIndex]: false}));
    }
  }

  const isMixCompleted = () => {
    if (!grammarData || !grammarData['mix']) return false;
    const mixLessons = grammarData['mix'];
    let completedCount = 0;
    mixLessons.forEach((lesson: any) => {
      if (userProgress[lesson.id] && userProgress[lesson.id].score === lesson.questions.length) {
        completedCount++;
      }
    });
    return completedCount === mixLessons.length && mixLessons.length > 0;
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        /* RESET & VIDEO BACKGROUND ĐỒNG BỘ */
        .cine-container { position: relative; min-height: 100vh; width: 100%; overflow-x: hidden; font-family: var(--font-body, 'Inter', sans-serif); color: white; background: #050A15; }
        .cine-video { position: fixed; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; }
        .cine-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(5, 10, 21, 0.5); z-index: 0; pointer-events: none; }
        
        /* NAVBAR KÍNH */
        .header-bar { padding: 20px 40px; border-bottom: 1px solid rgba(255,255,255,0.05); background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 20px; }
        .back-btn { width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s; color: white; text-decoration: none; font-size: 20px; }
        .back-btn:hover { background: white; color: black; transform: translateX(-4px); }
        .page-title { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 32px; font-weight: normal; margin: 0; letter-spacing: -0.5px;}

        /* MAIN WRAPPER */
        .main-content { position: relative; z-index: 10; max-width: 1000px; margin: 0 auto; padding: 40px 24px 120px; }

        /* TABS KÍNH (PILL TABS) - Nâng cấp hiện đại */
        .glass-tabs { display: flex; flex-wrap: wrap; gap: 8px; background: rgba(255,255,255,0.02); padding: 8px; border-radius: 100px; backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid rgba(255,255,255,0.08); width: fit-content; margin: 0 auto 64px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .tab-btn { padding: 12px 28px; border-radius: 100px; font-weight: 500; font-size: 15px; cursor: pointer; transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1); border: none; background: transparent; color: #94A3B8; letter-spacing: 0.5px;}
        .tab-btn:hover { color: white; }
        .tab-btn.active { background: rgba(255,255,255,0.1); color: white; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 1px solid rgba(255,255,255,0.1);}
        .tab-btn.mix-active { background: linear-gradient(135deg, rgba(245,158,11,0.2), rgba(234,88,12,0.2)); color: #FBBF24; border: 1px solid rgba(245,158,11,0.3); }

        /* DANH SÁCH BÀI HỌC KIỂU TẠP CHÍ (EDITORIAL LIST) */
        .lesson-list { display: flex; flex-direction: column; width: 100%; }
        .cine-lesson-item { display: flex; align-items: center; justify-content: space-between; padding: 40px 24px; border-bottom: 1px solid rgba(255,255,255,0.06); transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1); cursor: pointer; position: relative; overflow: hidden;}
        .cine-lesson-item:first-child { border-top: 1px solid rgba(255,255,255,0.06); }
        
        .cine-lesson-item:hover { background: rgba(255,255,255,0.02); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); padding-left: 40px; }
        
        /* Cột trái: Số + Tên */
        .lesson-left { display: flex; align-items: center; gap: 40px; }
        .lesson-num { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 56px; color: rgba(255,255,255,0.1); transition: color 0.4s; font-weight: normal; width: 60px;}
        .cine-lesson-item:hover .lesson-num { color: #60A5FA; }
        .mix-mode:hover .lesson-num { color: #FBBF24; }
        
        .lesson-text h3 { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 36px; margin: 0 0 8px 0; font-weight: normal; letter-spacing: -0.5px; color: #E2E8F0; transition: color 0.3s;}
        .cine-lesson-item:hover .lesson-text h3 { color: white; }
        .lesson-text p { color: #94A3B8; font-size: 15px; margin: 0; max-width: 400px; line-height: 1.6;}

        /* Cột phải: Trạng thái */
        .lesson-status { font-size: 13px; font-weight: 600; padding: 10px 24px; border-radius: 100px; transition: all 0.3s; letter-spacing: 1px; text-transform: uppercase; border: 1px solid transparent; backdrop-filter: blur(4px); }
        .status-todo { background: rgba(255,255,255,0.05); color: white; border-color: rgba(255,255,255,0.1); }
        .cine-lesson-item:hover .status-todo { background: white; color: black; border-color: white;}
        .status-done { background: rgba(16,185,129,0.1); color: #10B981; border-color: rgba(16,185,129,0.2); }
        .status-doing { background: rgba(59,130,246,0.1); color: #60A5FA; border-color: rgba(59,130,246,0.2); }

        /* GIAO DIỆN LÀM BÀI (QUIZ) KÍNH TRONG SUỐT */
        .quiz-box { background: rgba(5, 10, 21, 0.4); backdrop-filter: blur(32px); -webkit-backdrop-filter: blur(32px); border-radius: 32px; padding: 48px; border: 1px solid rgba(255,255,255,0.06); border-top: 1px solid rgba(255,255,255,0.15); box-shadow: 0 30px 60px rgba(0,0,0,0.5); animation: fade-rise 0.6s ease-out both; }
        .question-card { background: rgba(255,255,255,0.02); border-radius: 24px; padding: 32px; border: 1px solid rgba(255,255,255,0.05); margin-bottom: 32px; }
        .q-text { font-size: 20px; font-weight: 500; margin-bottom: 24px; line-height: 1.6; color: white;}
        .q-num { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 32px; color: #60A5FA; margin-right: 8px; }
        
        /* Nút đáp án Glassmorphism */
        .option-btn { width: 100%; text-align: left; padding: 18px 24px; border-radius: 16px; margin-bottom: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); color: #E2E8F0; font-size: 16px; cursor: pointer; transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1); }
        .option-btn:hover:not(:disabled) { border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.08); padding-left: 32px; }
        .option-btn.selected { border-color: #60A5FA; background: rgba(59,130,246,0.15); font-weight: 600; color: white; }
        .option-btn.correct { border-color: #10B981; background: rgba(16,185,129,0.15); color: #10B981; box-shadow: 0 0 20px rgba(16,185,129,0.1); }
        .option-btn.wrong { border-color: #EF4444; background: rgba(239,68,68,0.15); color: #EF4444; }
        
        /* Nút Chấm điểm AI */
        .ai-btn { width: 100%; padding: 20px; border-radius: 100px; background: linear-gradient(135deg, #2563EB, #4F46E5); color: white; font-size: 16px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; border: none; cursor: pointer; transition: all 0.3s; box-shadow: 0 10px 30px rgba(37,99,235,0.3); }
        .ai-btn:hover:not(:disabled) { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(37,99,235,0.4); }
        .ai-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .mix-btn { background: linear-gradient(135deg, #F59E0B, #EA580C); box-shadow: 0 10px 30px rgba(245,158,11,0.3); }
        
        /* AI Giải thích */
        .ai-explanation { margin-top: 24px; padding: 24px; border-radius: 20px; background: rgba(139,92,246,0.08); border: 1px solid rgba(139,92,246,0.2); backdrop-filter: blur(10px); }
        .chat-container { margin-top: 16px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 16px; }
        .chat-bubble-user { align-self: flex-end; background: #60A5FA; color: white; padding: 10px 16px; border-radius: 16px 16px 0 16px; font-size: 14px; max-width: 85%; }
        .chat-bubble-ai { align-self: flex-start; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; padding: 10px 16px; border-radius: 16px 16px 16px 0; font-size: 14px; max-width: 85%; line-height: 1.6; white-space: pre-wrap; }
        
        /* Bảng điểm (Score Board) */
        .score-board { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.1); border-radius: 32px; padding: 48px; text-align: center; margin-top: 40px; animation: fade-rise 0.6s ease-out; }
        .score-num { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 80px; color: white; line-height: 1; margin: 16px 0 32px; text-shadow: 0 10px 30px rgba(0,0,0,0.5);}

        @keyframes fade-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .toast-msg { position: fixed; top: 30px; right: 30px; background: rgba(255,255,255,0.1); backdrop-filter: blur(24px); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 16px 32px; border-radius: 100px; font-weight: 500; z-index: 100; box-shadow: 0 20px 40px rgba(0,0,0,0.3); animation: slideIn 0.5s cubic-bezier(0.25, 1, 0.5, 1); }
        @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

        @media (max-width: 768px) {
          .glass-tabs { flex-direction: column; width: 100%; border-radius: 24px;}
          .tab-btn { width: 100%; text-align: center; }
          .cine-lesson-item { flex-direction: column; align-items: flex-start; gap: 24px; padding: 32px 16px; }
          .cine-lesson-item:hover { padding-left: 16px; }
          .quiz-box { padding: 32px 20px; }
          .lesson-num { font-size: 40px; width: 40px; }
        }
      `}} />

      {toastMsg && <div className="toast-msg">{toastMsg}</div>}

      <div className="cine-container">
        {/* BACKGROUND ĐỒNG BỘ TỪ DASHBOARD */}
        <video autoPlay loop muted playsInline className="cine-video">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
        </video>
        <div className="cine-overlay"></div>

        {/* HEADER KÍNH */}
        <div className="header-bar">
          <Link href="/dashboard" className="back-btn">←</Link>
          <h1 className="page-title">{activeLesson ? activeLesson.title : 'Ngữ Pháp Cốt Lõi'}</h1>
        </div>

        <div className="main-content">
          {isLoadingData ? (
            <div style={{ marginTop: '80px', textAlign: 'center', fontSize: 18, color: '#94A3B8' }}>Đang đồng bộ dữ liệu...</div>
          ) : (
            <>
              {!activeLesson && (
                <>
                  {/* TABS KÍNH BONG BÓNG */}
                  <div className="glass-tabs">
                    <button className={`tab-btn ${activeLevel === 'basic' ? 'active' : ''}`} onClick={() => setActiveLevel('basic')}>Cơ bản</button>
                    <button className={`tab-btn ${activeLevel === 'intermediate' ? 'active' : ''}`} onClick={() => setActiveLevel('intermediate')}>Trung bình</button>
                    <button className={`tab-btn ${activeLevel === 'advanced' ? 'active' : ''}`} onClick={() => setActiveLevel('advanced')}>Nâng cao</button>
                    <button className={`tab-btn ${activeLevel === 'mix' ? 'mix-active' : ''}`} onClick={() => setActiveLevel('mix')}>Thi Tổng Hợp</button>
                  </div>

                  {/* BẢNG VÀNG */}
                  {activeLevel === 'mix' && isMixCompleted() && (
                    <div style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(234,88,12,0.2))', border: '1px solid rgba(245,158,11,0.3)', backdropFilter: 'blur(12px)', padding: 32, borderRadius: 32, marginBottom: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h2 className="page-title" style={{ color: '#FBBF24', marginBottom: 8 }}>Tuyệt đỉnh Cú Cú!</h2>
                        <p style={{ color: '#E2E8F0', margin: 0 }}>Bạn đã càn quét sạch 6 chặng thử thách. Điểm xếp hạng đã được cập nhật.</p>
                      </div>
                      <Link href="/leaderboard" style={{ background: 'white', color: 'black', padding: '12px 24px', borderRadius: '100px', fontWeight: 600, textDecoration: 'none' }}>
                        Bảng Xếp Hạng →
                      </Link>
                    </div>
                  )}

                  {/* DANH SÁCH BÀI HỌC (EDITORIAL LIST) */}
                  <div className={`lesson-list ${activeLevel === 'mix' ? 'mix-mode' : ''}`}>
                    {grammarData && grammarData[activeLevel] && grammarData[activeLevel].map((lesson: any, index: number) => {
                      const progressObj = userProgress[lesson.id];
                      const maxScore = progressObj?.score;
                      const isCompleted = maxScore === lesson.questions.length;
                      const isDoing = maxScore !== undefined && !isCompleted;

                      return (
                        <div key={lesson.id} className="cine-lesson-item" onClick={() => setActiveLesson(lesson)}>
                          <div className="lesson-left">
                            <div className="lesson-num">{String(index + 1).padStart(2, '0')}</div>
                            <div className="lesson-text">
                              <h3>{lesson.title}</h3>
                              <p>{lesson.description}</p>
                            </div>
                          </div>
                          
                          <div className={`lesson-status ${isCompleted ? 'status-done' : isDoing ? 'status-doing' : 'status-todo'}`}>
                            {maxScore !== undefined ? (isCompleted ? `Hoàn thành (${maxScore}/${lesson.questions.length})` : `Đang học (${maxScore}/${lesson.questions.length})`) : "Bắt đầu →"}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </>
              )}

              {/* GIAO DIỆN LÀM BÀI QUIZ KÍNH */}
              {activeLesson && (
                <div className="quiz-box">
                  
                  {userProgress[activeLesson.id] && !showResult && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '20px 24px', marginBottom: 40 }}>
                      <div style={{ fontSize: 24 }}>⏱</div>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', letterSpacing: 1, textTransform: 'uppercase' }}>Lịch sử kỷ lục</div>
                        <div style={{ fontSize: 15, color: 'white', marginTop: 4 }}>
                          Điểm cao nhất: <strong style={{ color: userProgress[activeLesson.id].score === activeLesson.questions.length ? '#10B981' : '#FBBF24' }}>{userProgress[activeLesson.id].score} / {activeLesson.questions.length}</strong>
                          <span style={{ margin: '0 12px', opacity: 0.2 }}>|</span>
                          <span style={{ color: '#94A3B8' }}>{new Date(userProgress[activeLesson.id].updatedAt).toLocaleDateString('vi-VN')}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeLesson.questions.map((q: any, qIndex: number) => (
                    <div key={qIndex} className="question-card">
                      <div className="q-text">
                        <span className="q-num" style={{ color: activeLevel === 'mix' ? '#FBBF24' : '#60A5FA' }}>{(qIndex + 1).toString().padStart(2, '0')}.</span> 
                        {q.question}
                      </div>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        {q.options.map((opt: string, optIndex: number) => {
                          let btnClass = "option-btn";
                          if (answers[qIndex] === optIndex) btnClass += " selected";
                          if (showResult) {
                            if (optIndex === q.correctIdx) btnClass += " correct";
                            else if (answers[qIndex] === optIndex && optIndex !== q.correctIdx) btnClass += " wrong";
                          }
                          return (
                            <button key={optIndex} className={btnClass} onClick={() => handleSelectAnswer(qIndex, optIndex)} disabled={showResult}>
                              <span style={{ opacity: 0.5, marginRight: 8 }}>{String.fromCharCode(65 + optIndex)}.</span> {opt}
                            </button>
                          )
                        })}
                      </div>

                      {showResult && (
                        <div className="ai-explanation">
                          <div style={{ display: 'flex', gap: '16px' }}>
                            <div style={{ fontSize: 24 }}>✨</div>
                            <div>
                              <strong style={{ display: 'block', color: '#A78BFA', marginBottom: 8, letterSpacing: 1, fontSize: 12, textTransform: 'uppercase' }}>AI Phân Tích</strong>
                              {answers[qIndex] === q.correctIdx ? <span style={{ color: '#10B981', fontWeight: 600 }}>Chính xác! </span> : <span style={{ color: '#EF4444', fontWeight: 600 }}>Chưa đúng! </span>}
                              <span style={{ color: '#E2E8F0' }}>{q.explanation}</span>
                            </div>
                          </div>

                          <div style={{ marginTop: 20, marginLeft: 40, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            <button 
                              onClick={() => setActiveChat(activeChat === qIndex ? null : qIndex)}
                              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '8px 20px', borderRadius: 100, fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.3s' }}
                            >
                              {activeChat === qIndex ? 'Đóng Chat ✖' : 'Hỏi AI thêm'}
                            </button>

                            {answers[qIndex] !== q.correctIdx && (
                              <button 
                                onClick={() => handleGenerateSimilar(qIndex, q)}
                                disabled={isGeneratingSimilar[qIndex]}
                                style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', color: '#FBBF24', padding: '8px 20px', borderRadius: 100, fontSize: 13, fontWeight: 500, cursor: isGeneratingSimilar[qIndex] ? 'not-allowed' : 'pointer' }}
                              >
                                {isGeneratingSimilar[qIndex] ? 'Đang tạo câu hỏi...' : 'Đố câu tương tự'}
                              </button>
                            )}
                          </div>

                          {/* Chat AI Box */}
                          {activeChat === qIndex && (
                            <div className="chat-container">
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16, maxHeight: 250, overflowY: 'auto', paddingRight: 8 }}>
                                {(chatHistory[qIndex] || []).map((msg, idx) => (
                                  <div key={idx} className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>{msg.text}</div>
                                ))}
                                {isChatting && <div style={{ fontSize: 13, color: '#A78BFA', fontStyle: 'italic' }}>Gia sư AI đang phân tích...</div>}
                              </div>
                              <div style={{ display: 'flex', gap: 8 }}>
                                <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Nhập câu hỏi của bạn..." style={{ flex: 1, padding: '12px 16px', borderRadius: 100, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} onKeyDown={(e) => e.key === 'Enter' && handleAskAI(qIndex, q)} />
                                <button onClick={() => handleAskAI(qIndex, q)} disabled={isChatting || !chatInput.trim()} style={{ background: '#A78BFA', color: 'white', border: 'none', padding: '0 24px', borderRadius: 100, fontWeight: 600, cursor: 'pointer' }}>Gửi</button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  {!showResult ? (
                    <button className={`ai-btn ${activeLevel === 'mix' ? 'mix-btn' : ''}`} onClick={handleAIGrading} disabled={isGrading || Object.keys(answers).length < activeLesson.questions.length}>
                      {isGrading ? 'Đang nộp bài...' : 'Hoàn thành & Chấm điểm'}
                    </button>
                  ) : (
                    <div className="score-board">
                      <div style={{ fontSize: 14, color: '#94A3B8', letterSpacing: 2, textTransform: 'uppercase', fontWeight: 600 }}>Kết quả của bạn</div>
                      <div className="score-num" style={{ color: score === activeLesson.questions.length ? '#10B981' : '#FBBF24' }}>
                        {score} <span style={{ fontSize: 32, color: 'rgba(255,255,255,0.2)' }}>/ {activeLesson.questions.length}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
                        {score < activeLesson.questions.length ? (
                          <button className="ai-btn" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', width: 'auto', padding: '16px 32px' }} onClick={handleRetry}>Làm lại để đạt điểm tối đa</button>
                        ) : (
                          <button className={`ai-btn ${activeLevel === 'mix' ? 'mix-btn' : ''}`} style={{ width: 'auto', padding: '16px 40px' }} onClick={handleNextChallenge}>Bước sang chặng kế tiếp →</button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}