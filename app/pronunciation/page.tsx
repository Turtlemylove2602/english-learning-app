'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

export default function PronunciationPage() {
  const [activeLevel, setActiveLevel] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [wordList, setWordList] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // States cho Micro
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [pronounceResult, setPronounceResult] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [showHint, setShowHint] = useState(false);
  const recognitionRef = useRef<any>(null);

  // GỌI API LẤY DỮ LIỆU MỖI KHI ĐỔI CẤP ĐỘ (ĐÃ SỬA ĐƯỜNG DẪN KHỚP VỚI THƯ MỤC CỦA BẠN)
  useEffect(() => {
    setIsLoading(true);
    // Sửa ở đây: Thêm /vocab vào đường dẫn
    fetch(`/api/vocab/pronunciation?level=${activeLevel}`)
      .then(res => {
        if (!res.ok) throw new Error("Không tìm thấy API");
        return res.json();
      })
      .then(data => {
        setWordList(data.words);
        setCurrentIndex(0);
        resetPronounce();
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Lỗi gọi API:", err);
        setIsLoading(false);
      });
  }, [activeLevel]);

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript(''); setPronounceResult('idle');
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (!SpeechRecognition) {
        alert("Trình duyệt không hỗ trợ thu âm (Hãy dùng Chrome hoặc Edge)."); return;
      }
      
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.continuous = false;
      
      recognition.onresult = (e: any) => {
        const spoken = e.results[0][0].transcript;
        setTranscript(spoken);
        checkPronunciation(spoken, wordList[currentIndex].en);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      
      recognition.start();
      setIsListening(true);
      recognitionRef.current = recognition;
    }
  };

  const checkPronunciation = (spoken: string, target: string) => {
    const cleanSpoken = spoken.toLowerCase().replace(/[^a-z\s]/g, '').trim();
    const cleanTarget = target.toLowerCase().trim();
    if (cleanSpoken.includes(cleanTarget) || cleanSpoken === cleanTarget) {
      setPronounceResult('correct'); 
      handleSpeak(target);
    } else {
      setPronounceResult('incorrect');
    }
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US'; utterance.rate = 0.85;     
      window.speechSynthesis.speak(utterance);
    }
  }

  const resetPronounce = () => { setTranscript(''); setPronounceResult('idle'); setShowHint(false); };
  const nextWord = () => { if (currentIndex < wordList.length - 1) { setCurrentIndex(prev => prev + 1); resetPronounce(); } };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .cine-container { position: relative; min-height: 100vh; width: 100%; overflow-x: hidden; font-family: var(--font-body, 'Inter', sans-serif); color: white; background: #050A15; padding-bottom: 80px;}
        .cine-video { position: fixed; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; }
        .cine-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(5, 10, 21, 0.5); z-index: 0; pointer-events: none; }
        
        .header-bar { padding: 20px 40px; border-bottom: 1px solid rgba(255,255,255,0.05); background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(24px); position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 20px; }
        .back-btn { width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s; color: white; text-decoration: none; font-size: 20px; }
        .back-btn:hover { background: white; color: black; transform: translateX(-4px); }
        .page-title { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 32px; font-weight: normal; margin: 0; letter-spacing: -0.5px;}

        .glass-tabs { display: flex; flex-wrap: wrap; gap: 8px; background: rgba(255,255,255,0.02); padding: 8px; border-radius: 100px; border: 1px solid rgba(255,255,255,0.08); width: fit-content; margin: 60px auto 40px; position: relative; z-index: 10; backdrop-filter: blur(24px);}
        .tab-btn { padding: 12px 32px; border-radius: 100px; font-weight: 500; font-size: 15px; cursor: pointer; transition: all 0.4s; border: none; background: transparent; color: #94A3B8;}
        .tab-btn.active { background: rgba(255,255,255,0.15); color: white; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 1px solid rgba(255,255,255,0.1);}

        .pronounce-card { position: relative; z-index: 10; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%); border-radius: 40px; border: 1px solid rgba(255,255,255,0.08); border-top: 1px solid rgba(255,255,255,0.2); border-left: 1px solid rgba(255,255,255,0.1); padding: 60px 40px; text-align: center; box-shadow: 0 30px 60px rgba(0,0,0,0.4); backdrop-filter: blur(32px); animation: fade-rise 0.6s ease-out;}
        .progress-text { font-size: 14px; color: #10B981; letter-spacing: 2px; text-transform: uppercase; font-weight: 700; margin-bottom: 24px; }
        .vietnamese-word { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 64px; margin: 0 0 16px; font-weight: normal; color: white;}
        
        .english-box { margin-bottom: 40px; min-height: 50px; }
        .english-hidden { font-size: 28px; color: rgba(255,255,255,0.3); letter-spacing: 6px; font-weight: 300;}
        .english-revealed { font-size: 40px; color: #34D399; font-weight: 600; letter-spacing: 1px; animation: pop-in 0.4s ease;}
        
        .btn-hint { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: rgba(255,255,255,0.6); padding: 8px 20px; border-radius: 100px; font-size: 13px; cursor: pointer; transition: all 0.3s;}
        .btn-hint:hover { background: rgba(255,255,255,0.1); color: white;}

        .mic-container { display: flex; justify-content: center; align-items: center; margin: 40px 0; position: relative;}
        .mic-btn { width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02)); border: 1px solid rgba(255,255,255,0.2); display: flex; justify-content: center; align-items: center; font-size: 40px; cursor: pointer; transition: all 0.3s; z-index: 2; box-shadow: 0 10px 30px rgba(0,0,0,0.2);}
        .mic-btn:hover { transform: scale(1.05); background: rgba(255,255,255,0.15); border-color: rgba(255,255,255,0.4);}
        .mic-btn.listening { background: rgba(239, 68, 68, 0.2); border-color: #EF4444; color: #EF4444; box-shadow: 0 0 40px rgba(239, 68, 68, 0.4); animation: pulse-mic 1.5s infinite;}
        .ripple { position: absolute; width: 100px; height: 100px; border-radius: 50%; background: rgba(239, 68, 68, 0.4); z-index: 1; animation: ripple-effect 1.5s infinite; opacity: 0; pointer-events: none;}

        .result-box { min-height: 80px; display: flex; flex-direction: column; justify-content: center;}
        .transcript { font-size: 18px; color: rgba(255,255,255,0.7); font-style: italic; margin-bottom: 8px;}
        .feedback.correct { color: #10B981; font-weight: 700; font-size: 24px; animation: pop-in 0.4s;}
        .feedback.incorrect { color: #EF4444; font-weight: 700; font-size: 20px; animation: shake 0.4s;}

        .btn-next { background: white; color: black; border: none; padding: 16px 40px; border-radius: 100px; font-weight: 600; font-size: 16px; cursor: pointer; transition: all 0.3s; margin-top: 24px;}
        .btn-next:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(255,255,255,0.2); }

        @keyframes fade-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pop-in { 0% { opacity: 0; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
        @keyframes pulse-mic { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }
        @keyframes ripple-effect { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(1.8); opacity: 0; } }
      `}} />

      <div className="cine-container">
        <video autoPlay loop muted playsInline className="cine-video">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
        </video>
        <div className="cine-overlay"></div>

        <div className="header-bar">
          <Link href="/vocabulary" className="back-btn">←</Link>
          <h1 className="page-title">Phòng Tập Phát Âm</h1>
        </div>

        <div className="glass-tabs">
          <button className={`tab-btn ${activeLevel === 'easy' ? 'active' : ''}`} onClick={() => setActiveLevel('easy')}>Mức Dễ</button>
          <button className={`tab-btn ${activeLevel === 'medium' ? 'active' : ''}`} onClick={() => setActiveLevel('medium')}>Mức Trung Bình</button>
          <button className={`tab-btn ${activeLevel === 'hard' ? 'active' : ''}`} onClick={() => setActiveLevel('hard')}>Mức Khó</button>
        </div>

        {isLoading || wordList.length === 0 ? (
          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', marginTop: 100, fontSize: 18 }}>Đang chuẩn bị phòng tập...</div>
        ) : (
          <div className="pronounce-card">
            <div className="progress-text">Từ vựng {currentIndex + 1} / {wordList.length}</div>
            
            <h2 className="vietnamese-word">{wordList[currentIndex].vi}</h2>
            
            <div className="english-box">
              {(showHint || pronounceResult === 'correct') ? (
                <div className="english-revealed">{wordList[currentIndex].en}</div>
              ) : (
                <div>
                  <div className="english-hidden">{wordList[currentIndex].en.replace(/[a-zA-Z]/g, '_ ')}</div>
                  <button className="btn-hint" onClick={() => setShowHint(true)}>💡 Xem gợi ý tiếng Anh</button>
                </div>
              )}
            </div>

            <div className="mic-container">
              {isListening && <div className="ripple"></div>}
              <button className={`mic-btn ${isListening ? 'listening' : ''}`} onClick={toggleListen}>
                {isListening ? '🎙️' : '🎤'}
              </button>
            </div>

            <div className="result-box">
              {transcript && <div className="transcript">Bạn nói: "{transcript}"</div>}
              {pronounceResult === 'correct' && <div className="feedback correct">Tuyệt vời! Phát âm chuẩn xác ✨</div>}
              {pronounceResult === 'incorrect' && <div className="feedback incorrect">Chưa đúng lắm, hãy thử lại! 💡</div>}
              {isListening && <div style={{ color: '#10B981', fontStyle: 'italic' }}>AI đang lắng nghe...</div>}
            </div>

            {(pronounceResult === 'correct' || showHint) && currentIndex < wordList.length - 1 && (
              <button className="btn-next" onClick={nextWord}>Từ tiếp theo →</button>
            )}

            {(pronounceResult === 'correct' || showHint) && currentIndex === wordList.length - 1 && (
              <div style={{ marginTop: 24, fontSize: 20, color: '#10B981', fontWeight: 600 }}>🎉 Hoàn thành cấp độ này!</div>
            )}
          </div>
        )}
      </div>
    </>
  )
}