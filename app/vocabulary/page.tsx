'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft, BrainCircuit, Mic, Trophy, Speaker, Sparkles, Target, Zap } from 'lucide-react'

// Dữ liệu giả lập cho Bảng Xếp Hạng
const MOCK_LEADERBOARD = [
  { id: '1', name: 'Đoàn Bá Thành', score: 12500, streak: 14 },
  { id: '2', name: 'Nhật Quân', score: 9800, streak: 7 },
  { id: '3', name: 'Hoàng Mẫn', score: 8500, streak: 5 },
  { id: '4', name: 'Thanh Bình', score: 7200, streak: 2 },
  { id: '5', name: 'User 998', score: 4500, streak: 1 },
];

export default function VocabularyPage() {
  const [searchWord, setSearchWord] = useState('')
  const [vocabData, setVocabData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false) 
  const [story, setStory] = useState('')
  const [isStoryLoading, setIsStoryLoading] = useState(false)

  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false)
  const [userStats, setUserStats] = useState({ score: 0, streak: 0 })

  const [gameState, setGameState] = useState<'idle' | 'loading' | 'playing' | 'gameover' | 'victory'>('idle')
  const [questions, setQuestions] = useState<any[]>([])
  const [currentQIndex, setCurrentQIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(10)
  const [userInput, setUserInput] = useState('')
  const [gameScore, setGameScore] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left; const y = e.clientY - top;
    const dx = x - width / 2; const dy = y - height / 2;
    const rotateX = -dy / 25; const rotateY = dx / 35;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };
  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  useEffect(() => {
    let timer: any;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (gameState === 'playing' && timeLeft === 0) {
      setGameState('gameover');
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  useEffect(() => {
    if (gameState === 'playing' && inputRef.current) inputRef.current.focus();
  }, [gameState, currentQIndex]);

  const startMinigame = async (wordToPlay?: string) => {
    setGameState('loading');
    try {
      const res = await fetch('/api/vocab/minigame', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: wordToPlay || "" })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setQuestions(data.questions); setCurrentQIndex(0); setGameScore(0);
      setTimeLeft(10); setUserInput(''); setGameState('playing');
    } catch (error) {
      alert("Lỗi kết nối. Vui lòng thử lại!"); setGameState('idle');
    }
  }

  const handleGameInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value; setUserInput(val);
    const currentAnswer = questions[currentQIndex].answer.toLowerCase();
    
    if (val.trim().toLowerCase() === currentAnswer) {
      setGameScore(prev => prev + 10);
      if (currentQIndex < 9) {
        setCurrentQIndex(prev => prev + 1); setUserInput(''); setTimeLeft(10); 
      } else {
        setGameState('victory');
        setUserStats(prev => ({ ...prev, score: prev.score + gameScore + 10 }));
      }
    }
  }

  const quitGame = () => setGameState('idle');

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchWord.trim()) return;
    setIsLoading(true); setVocabData(null); setIsFlipped(false); setStory('');
    try {
      const res = await fetch('/api/vocab/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: searchWord, userId: null })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setVocabData(data);
    } catch (error) { alert("Hệ thống đang bận, bạn thử lại nhé!"); } 
    finally { setIsLoading(false); }
  }

  const handleSpeak = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); 
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US'; utterance.rate = 0.85;     
      window.speechSynthesis.speak(utterance);
    }
  }

  const handleGenerateStory = async () => {
    if (!vocabData) return;
    setIsStoryLoading(true);
    try {
      const res = await fetch('/api/vocab/story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ words: [vocabData.word] }) 
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setStory(data.story);
    } catch (error) { alert("Lỗi khi nhờ AI kể chuyện."); } 
    finally { setIsStoryLoading(false); }
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        /* CORE SETUP */
        .cine-container { position: relative; min-height: 100vh; width: 100%; overflow-x: hidden; font-family: var(--font-body, 'Inter', sans-serif); color: white; background: #050A15; padding-bottom: 80px;}
        .cine-video { position: fixed; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; }
        .cine-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: radial-gradient(circle at 50% 50%, rgba(5, 10, 21, 0.4) 0%, rgba(5, 10, 21, 0.8) 100%); z-index: 0; pointer-events: none; }
        
        /* HEADER */
        .header-bar { padding: 20px 40px; border-bottom: 1px solid rgba(255,255,255,0.05); background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(24px); position: sticky; top: 0; z-index: 50; display: flex; align-items: center; justify-content: space-between; }
        .header-left { display: flex; align-items: center; gap: 20px;}
        .back-btn { width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s; color: white; text-decoration: none; font-size: 20px; }
        .back-btn:hover { background: white; color: black; transform: translateX(-4px) scale(1.1); box-shadow: 0 0 15px rgba(255,255,255,0.5);}
        .page-title { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 32px; font-weight: normal; margin: 0; letter-spacing: -0.5px; background: linear-gradient(to right, #60A5FA, #A78BFA, #F472B6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-shadow: 0 0 30px rgba(167, 139, 250, 0.3);}
        
        /* USER STATS */
        .user-stats { display: flex; gap: 16px; align-items: center; }
        .stat-badge { display: flex; align-items: center; gap: 8px; padding: 6px 16px; border-radius: 100px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); font-size: 14px; font-weight: 700;}
        .streak-fire { color: #F97316; box-shadow: 0 0 15px rgba(249, 115, 22, 0.2); animation: pulse 1.5s ease-in-out infinite alternate;}
        .score-cup { color: #FBBF24; box-shadow: 0 0 15px rgba(251, 191, 36, 0.2);}

        /* HERO ACTION AREA */
        .hero-action-area { display: flex; flex-direction: column; align-items: center; justify-content: center; margin: 60px auto; max-width: 800px; position: relative; z-index: 10; padding: 0 20px; animation: fade-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);}
        .cine-badge { display: inline-block; padding: 8px 24px; border-radius: 100px; background: linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(167, 139, 250, 0.1)); border: 1px solid rgba(167, 139, 250, 0.3); color: #E2E8F0; font-size: 12px; font-weight: 700; margin-bottom: 32px; letter-spacing: 3px; text-transform: uppercase; box-shadow: 0 0 20px rgba(167, 139, 250, 0.2);}
        
        .search-box { display: flex; width: 100%; gap: 8px; background: rgba(0,0,0,0.4); backdrop-filter: blur(24px); padding: 12px; border-radius: 100px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 40px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.05); transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1); position: relative;}
        .search-box::before { content: ''; position: absolute; inset: 0; border-radius: 100px; padding: 2px; background: linear-gradient(135deg, #38BDF8, #A78BFA, #F472B6); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: 0; transition: opacity 0.4s; pointer-events: none;}
        .search-box:focus-within::before { opacity: 1; }
        .search-box:focus-within { transform: translateY(-4px); box-shadow: 0 30px 60px rgba(167, 139, 250, 0.2); background: rgba(0,0,0,0.6);}
        .search-input { position: relative; z-index: 2; flex: 1; background: transparent; border: none; color: white; font-size: 18px; padding: 0 20px; outline: none; font-family: inherit;}
        .search-btn { position: relative; z-index: 2; background: linear-gradient(135deg, #E0E7FF, #FFFFFF); color: #0F172A; border: none; padding: 14px 36px; border-radius: 100px; font-weight: 700; font-size: 16px; cursor: pointer; transition: all 0.3s; box-shadow: 0 10px 20px rgba(255,255,255,0.2);}
        .search-btn:hover:not(:disabled) { transform: scale(1.05); box-shadow: 0 15px 30px rgba(255,255,255,0.4); }

        .divider { display: flex; align-items: center; width: 100%; margin: 40px 0; color: rgba(255,255,255,0.4); font-size: 12px; text-transform: uppercase; letter-spacing: 4px; font-weight: 600;}
        .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, transparent, rgba(255,255,255,0.2), transparent); }
        .divider span { padding: 0 20px; text-shadow: 0 0 10px rgba(255,255,255,0.2);}

        /* BENTO GRID 3 CỘT NÂNG CẤP ICON SÁNG RỰC */
        .bento-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px; width: 100%; perspective: 1000px;}
        .bento-card { position: relative; overflow: hidden; padding: 32px 20px; border-radius: 32px; background: linear-gradient(145deg, rgba(30, 41, 59, 0.5) 0%, rgba(15, 23, 42, 0.6) 100%); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; align-items: center; text-align: center; text-decoration: none; cursor: pointer; transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1); border-top: 1px solid rgba(255,255,255,0.2);}
        .bento-card:hover:not(:disabled) { transform: translateY(-8px) rotateX(5deg) scale3d(1.03, 1.03, 1.03); background: linear-gradient(145deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.8) 100%); box-shadow: 0 30px 60px rgba(0,0,0,0.5); }
        
        .bento-card::before { content: ''; position: absolute; inset: 0; border-radius: 32px; padding: 2px; background: linear-gradient(135deg, rgba(255,255,255,0), rgba(255,255,255,0)); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: 0; transition: all 0.5s;}
        
        /* Hiệu ứng lõi năng lượng cho Icon */
        .icon-wrapper { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; animation: float 3s ease-in-out infinite; position: relative; z-index: 2;}
        
        .wrap-game { background: radial-gradient(circle, rgba(239,68,68,0.2) 0%, transparent 70%); border: 1px solid rgba(239,68,68,0.3); box-shadow: 0 0 20px rgba(239,68,68,0.3); }
        .bento-game:hover { border-color: rgba(239, 68, 68, 0.4); box-shadow: 0 30px 60px rgba(239, 68, 68, 0.2); }
        .bento-game:hover::before { opacity: 1; background: linear-gradient(135deg, #EF4444, #F87171); filter: blur(1px);}
        .bento-game:hover .wrap-game { background: radial-gradient(circle, rgba(239,68,68,0.4) 0%, transparent 80%); box-shadow: 0 0 40px rgba(239,68,68,0.6); transform: scale(1.1); transition: all 0.3s;}
        
        .wrap-mic { background: radial-gradient(circle, rgba(16,185,129,0.2) 0%, transparent 70%); border: 1px solid rgba(16,185,129,0.3); box-shadow: 0 0 20px rgba(16,185,129,0.3); }
        .bento-mic:hover { border-color: rgba(16, 185, 129, 0.4); box-shadow: 0 30px 60px rgba(16, 185, 129, 0.2); }
        .bento-mic:hover::before { opacity: 1; background: linear-gradient(135deg, #10B981, #34D399); filter: blur(1px);}
        .bento-mic:hover .wrap-mic { background: radial-gradient(circle, rgba(16,185,129,0.4) 0%, transparent 80%); box-shadow: 0 0 40px rgba(16,185,129,0.6); transform: scale(1.1); transition: all 0.3s;}
        
        .wrap-rank { background: radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%); border: 1px solid rgba(245,158,11,0.3); box-shadow: 0 0 20px rgba(245,158,11,0.3); }
        .bento-rank:hover { border-color: rgba(245, 158, 11, 0.4); box-shadow: 0 30px 60px rgba(245, 158, 11, 0.2); }
        .bento-rank:hover::before { opacity: 1; background: linear-gradient(135deg, #F59E0B, #FBBF24); filter: blur(1px);}
        .bento-rank:hover .wrap-rank { background: radial-gradient(circle, rgba(245,158,11,0.4) 0%, transparent 80%); box-shadow: 0 0 40px rgba(245,158,11,0.6); transform: scale(1.1); transition: all 0.3s;}

        .bento-title { font-size: 20px; font-weight: 700; color: white; margin-bottom: 10px; letter-spacing: 0.5px; position: relative; z-index: 2;}
        .bento-desc { font-size: 13px; color: #94A3B8; line-height: 1.6; position: relative; z-index: 2;}

        /* HIỆU ỨNG ÁNH SÁNG LƯỚT (SHINY EFFECT) */
        .bento-card::after, .btn-glass::after, .flashcard-front::after, .flashcard-back::after {
          content: ''; position: absolute; top: -50%; left: -60%; width: 20%; height: 200%;
          background: rgba(255,255,255,0.1); transform: rotate(30deg); transition: all 0.5s; opacity: 0; pointer-events: none;
        }
        .bento-card:hover::after, .btn-glass:hover::after, .flashcard-scene:hover .flashcard-front::after, .flashcard-scene:hover .flashcard-back::after {
          left: 140%; opacity: 1; transition: all 1.2s cubic-bezier(0.19, 1, 0.22, 1);
        }

        /* FLASHCARD NÂNG CẤP */
        .flashcard-scene { perspective: 1200px; width: 100%; max-width: 500px; height: 340px; margin: 0 auto; cursor: pointer; position: relative; z-index: 10; animation: fade-rise 0.6s ease-out; }
        .flashcard-inner { width: 100%; height: 100%; position: relative; transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); transform-style: preserve-3d; }
        .flashcard-scene.flipped .flashcard-inner { transform: rotateY(180deg) scale3d(1.02, 1.02, 1.02); }
        .flashcard-front, .flashcard-back { width: 100%; height: 100%; position: absolute; backface-visibility: hidden; border-radius: 32px; padding: 40px 32px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(40px); border: 1px solid rgba(255,255,255,0.1); border-top: 1px solid rgba(255,255,255,0.25); border-left: 1px solid rgba(255,255,255,0.15); box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7); overflow: hidden;}
        .flashcard-back { transform: rotateY(180deg); }
        
        .word-title { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 64px; font-weight: normal; margin-bottom: 12px; text-transform: capitalize; letter-spacing: -1px; background: linear-gradient(180deg, #FFFFFF 30%, #94A3B8 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;}
        .phonetic-pill { background: rgba(0,0,0,0.4); padding: 6px 20px; border-radius: 100px; font-size: 15px; font-weight: 400; letter-spacing: 2px; border: 1px solid rgba(255,255,255,0.08); color: #60A5FA; font-style: italic;}
        .speaker-btn { margin-top: 28px; width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, rgba(255,255,255,0.08), transparent); border: 1px solid rgba(255,255,255,0.15); font-size: 24px; cursor: pointer; transition: all 0.4s; color: white;}
        .speaker-btn:hover { background: white; color: black; transform: scale(1.1) rotate(-5deg);}
        
        .back-translation { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 48px; font-weight: normal; color: white; margin-bottom: 12px; text-transform: capitalize;}
        .back-type { display: inline-block; padding: 4px 14px; background: rgba(96, 165, 250, 0.1); border: 1px solid rgba(96, 165, 250, 0.2); color: #60A5FA; border-radius: 100px; font-size: 12px; font-weight: 700; margin-bottom: 20px; text-transform: uppercase;}
        .back-example { font-size: 15px; color: #E2E8F0; line-height: 1.6; background: rgba(0,0,0,0.2); padding: 16px 24px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.05); text-align: left; width: 100%; font-style: italic; border-left: 3px solid #8B5CF6;}

        .action-grid { display: flex; gap: 16px; justify-content: center; margin-top: 40px; position: relative; z-index: 10; flex-wrap: wrap;}
        .btn-glass { position: relative; overflow: hidden; padding: 14px 32px; border-radius: 100px; background: rgba(255,255,255,0.03); color: white; font-weight: 600; font-size: 14px; border: 1px solid rgba(255,255,255,0.1); cursor: pointer; transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1); backdrop-filter: blur(12px); display: flex; align-items: center; gap: 8px;}
        .btn-glass:hover:not(:disabled) { transform: translateY(-4px) scale(1.05); background: white; color: black; box-shadow: 0 15px 30px rgba(255,255,255,0.2);}

        .story-box { max-width: 800px; margin: 40px auto; padding: 48px; background: rgba(0,0,0,0.6); backdrop-filter: blur(32px); border-radius: 32px; border: 1px solid rgba(167, 139, 250, 0.3); font-size: 18px; line-height: 1.8; color: #E2E8F0; animation: fade-rise 0.6s ease-out; position: relative; z-index: 10; box-shadow: inset 0 0 50px rgba(167, 139, 250, 0.1); }
        .story-box strong { color: #A78BFA; font-family: var(--font-display, 'Instrument Serif', serif); font-size: 32px; font-weight: normal; padding: 0 4px; text-shadow: 0 0 10px rgba(167, 139, 250, 0.3); }

        /* MODAL BẢNG VINH DANH (LEADERBOARD) - LỘNG LẪY HƠN DUOLINGO */
        .leaderboard-modal { position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(40px); z-index: 100; display: flex; align-items: center; justify-content: center; animation: fade-in 0.3s ease-out;}
        .lb-container { width: 100%; max-width: 700px; background: linear-gradient(180deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%); border-radius: 40px; border: 1px solid rgba(255,255,255,0.1); border-top: 1px solid rgba(255,255,255,0.2); padding: 40px; box-shadow: 0 40px 100px rgba(0,0,0,0.8); animation: fade-rise 0.5s cubic-bezier(0.19, 1, 0.22, 1); position: relative;}
        .lb-close { position: absolute; top: 24px; right: 24px; width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.1); border: none; color: white; font-size: 20px; cursor: pointer; transition: all 0.3s;}
        .lb-close:hover { background: #EF4444; transform: rotate(90deg);}
        
        .lb-title { text-align: center; font-family: var(--font-display, 'Instrument Serif', serif); font-size: 56px; margin: 0 0 40px; background: linear-gradient(to right, #FDE68A, #F59E0B); -webkit-background-clip: text; -webkit-text-fill-color: transparent;}
        
        /* Bục vinh quang Top 3 3D */
        .podium-area { display: flex; justify-content: center; align-items: flex-end; gap: 16px; margin-bottom: 40px; height: 200px; perspective: 1000px;}
        .podium-box { display: flex; flex-direction: column; align-items: center; width: 120px; animation: podium-rise 1s ease-out backwards; transform-style: preserve-3d;}
        .podium-box:nth-child(1) { animation-delay: 0.1s; }
        .podium-box:nth-child(2) { animation-delay: 0.3s; }
        .podium-box:nth-child(3) { animation-delay: 0.2s; }
        
        .podium-avatar { width: 64px; height: 64px; border-radius: 50%; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-size: 24px; margin-bottom: 12px; border: 2px solid white; box-shadow: 0 10px 20px rgba(0,0,0,0.3); }
        .podium-step { width: 100%; border-radius: 16px 16px 8px 8px; display: flex; justify-content: center; align-items: center; font-family: var(--font-display, 'Instrument Serif', serif); font-size: 32px; color: rgba(0,0,0,0.5); box-shadow: inset 0 4px 10px rgba(255,255,255,0.3); position: relative;}
        .step-1 { height: 120px; background: linear-gradient(180deg, #FBBF24, #B45309); border-top: 2px solid #FEF3C7;}
        .step-2 { height: 90px; background: linear-gradient(180deg, #94A3B8, #475569); border-top: 2px solid #E2E8F0;}
        .step-3 { height: 70px; background: linear-gradient(180deg, #B45309, #78350F); border-top: 2px solid #FDE68A;}

        .lb-list { display: flex; flex-direction: column; gap: 8px; max-height: 300px; overflow-y: auto; padding-right: 8px;}
        .lb-list::-webkit-scrollbar { width: 6px; }
        .lb-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 10px; }
        .lb-row { display: flex; align-items: center; padding: 16px 24px; background: rgba(0,0,0,0.3); border-radius: 16px; border: 1px solid rgba(255,255,255,0.05); transition: transform 0.2s;}
        .lb-row:hover { transform: translateX(4px); background: rgba(255,255,255,0.05);}
        .row-rank { width: 40px; font-weight: 700; color: #94A3B8;}
        .row-name { flex: 1; font-weight: 600; font-size: 16px;}
        .row-score { font-family: var(--font-display, 'Instrument Serif', serif); font-size: 24px; color: #FCD34D;}

        /* GIAO DIỆN GAME SINH TỒN MỚI - BÁO CÁO KỸ THUẬT AI */
        .game-overlay { border-radius: 40px; background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(8, 14, 28, 0.98)); border: 2px solid rgba(56, 189, 248, 0.2); box-shadow: 0 0 50px rgba(56, 189, 248, 0.1); color: #38BDF8; font-family: 'Courier New', Courier, monospace;}
        .game-header { border-bottom: 1px solid rgba(56, 189, 248, 0.2); padding-bottom: 20px; }
        .timer-container { border: 1px solid rgba(56, 189, 248, 0.3); height: 10px; }
        .timer-bar { background: linear-gradient(90deg, #38BDF8, #00CFFF); box-shadow: 0 0 15px #38BDF8; transition: width 1s linear;}
        .timer-bar.warning { background: linear-gradient(90deg, #EF4444, #F87171); box-shadow: 0 0 15px #EF4444;}
        
        .game-sentence { font-family: 'Courier New', Courier, monospace; font-size: 32px; letter-spacing: 1px;}
        .game-input-wrapper { display: inline-block; position: relative; margin: 0 10px; }
        .game-input { background: transparent; border: none; border-bottom: 3px solid rgba(56, 189, 248, 0.5); color: #A78BFA; font-size: 36px; text-align: center; width: 200px; font-weight: bold; outline: none; transition: all 0.3s;}
        .game-input:focus { border-bottom-color: #A78BFA; transform: translateY(-3px);}
        .game-hint { text-align: center; color: rgba(255,255,255,0.5); font-size: 16px; margin-top: 40px; font-style: italic;}
        
        .gameover-title { color: #EF4444; text-shadow: 0 0 20px rgba(239, 68, 68, 0.5); font-size: 80px;}
        .victory-title { background: linear-gradient(to right, #38BDF8, #A78BFA); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-shadow: 0 0 20px rgba(56, 189, 248, 0.3); font-size: 80px;}

        /* KEYFRAMES */
        @keyframes fade-rise { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes podium-rise { from { opacity: 0; transform: translateY(100px) rotateX(-20deg); } to { opacity: 1; transform: translateY(0) rotateX(0deg); } }
        @keyframes pulse { from { transform: scale(1); opacity: 0.8; } to { transform: scale(1.05); opacity: 1; } }

        @media (max-width: 768px) {
          .bento-grid { grid-template-columns: 1fr; }
          .word-title { font-size: 48px; }
          .back-translation { font-size: 36px; }
          .game-sentence { font-size: 24px; }
          .game-input { font-size: 28px; width: 140px;}
        }
      `}} />

      <div className="cine-container">
        <video autoPlay loop muted playsInline className="cine-video">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
        </video>
        <div className="cine-overlay"></div>

        <div className="header-bar">
          <div className="header-left">
            <Link href="/dashboard" className="back-btn"><ArrowLeft size={20}/></Link>
            <h1 className="page-title">Hệ Sinh Thái Ngôn Ngữ</h1>
          </div>
          <div className="user-stats">
            <div className="stat-badge streak-fire" title="Chuỗi ngày học liên tiếp">
              <i>🔥</i> {userStats.streak} Ngày
            </div>
            <div className="stat-badge score-cup" title="Tổng điểm Gamification">
              <Trophy size={16}/> {userStats.score} pts
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 10, width: '100%' }}>
          
          <div className="hero-action-area">
            <span className="cine-badge">Công Cụ Tra Cứu Thông Minh</span>
            
            <form className="search-box" onSubmit={handleSearch}>
              <input type="text" className="search-input" placeholder="Khám phá từ vựng (Anh/Việt)..." value={searchWord} onChange={(e) => setSearchWord(e.target.value)} />
              <button type="submit" className="search-btn" disabled={isLoading}>{isLoading ? 'Đang phân tích...' : 'Khám Phá'}</button>
            </form>

            <div className="divider"><span>Trải Nghiệm Chuyên Sâu</span></div>

            {/* BENTO GRID 3 CỘT VỚI ICON SÁNG RỰC RỠ */}
            <div className="bento-grid">
              <button className="bento-card bento-game" onClick={() => startMinigame()} disabled={gameState === 'loading'}>
                <div className="icon-wrapper wrap-game">
                  <Zap size={36} color="#FCA5A5" strokeWidth={2.5} style={{ filter: 'drop-shadow(0 0 8px #EF4444)' }} />
                </div>
                <div className="bento-title">Sinh Tồn Ngẫu Nhiên</div>
                <div className="bento-desc">Kiểm tra phản xạ với 10 câu hỏi đục lỗ AI sinh ra liên tục.</div>
              </button>
              
              <Link href="/pronunciation" className="bento-card bento-mic">
                <div className="icon-wrapper wrap-mic">
                  <Mic size={36} color="#6EE7B7" strokeWidth={2.5} style={{ filter: 'drop-shadow(0 0 8px #10B981)' }} />
                </div>
                <div className="bento-title">Phòng Tập Phát Âm</div>
                <div className="bento-desc">AI nhận diện giọng nói, rèn luyện phát âm chuẩn bản xứ.</div>
              </Link>

              <button className="bento-card bento-rank" onClick={() => setIsLeaderboardOpen(true)}>
                <div className="icon-wrapper wrap-rank">
                  <Trophy size={36} color="#FCD34D" strokeWidth={2.5} style={{ filter: 'drop-shadow(0 0 8px #F59E0B)' }} />
                </div>
                <div className="bento-title">Bảng Vinh Danh</div>
                <div className="bento-desc">Cạnh tranh vị trí Top Server với người học khác.</div>
              </button>
            </div>
          </div>

          {vocabData && !isLoading && (
            <div style={{ padding: '0 20px', paddingBottom: 60 }}>
              <div style={{ textAlign: 'center', marginBottom: 24, color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: 700, letterSpacing: 4 }}>CHẠM VÀO THẺ ĐỂ LẬT MẶT SAU</div>
              
              {/* THẺ FLASHCARD 3D */}
              <div 
                ref={cardRef}
                className={`flashcard-scene ${isFlipped ? 'flipped' : ''}`} 
                onClick={() => setIsFlipped(!isFlipped)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flashcard-inner">
                  <div className="flashcard-front">
                    <div className="word-title">{vocabData.word}</div>
                    {vocabData.phonetic ? <div className="phonetic-pill">{vocabData.phonetic}</div> : <div className="phonetic-empty">Từ điển cơ bản</div>}
                    <button className="speaker-btn" onClick={(e) => handleSpeak(vocabData.word, e)}><Speaker size={28}/></button>
                  </div>
                  <div className="flashcard-back">
                    <div className="back-type">{vocabData.partOfSpeech || 'Vocabulary'}</div>
                    <div className="back-translation">{vocabData.translation}</div>
                    <div className="back-example">
                      <strong style={{color: '#A78BFA', fontWeight: 600}}>Ví dụ:</strong> "{vocabData.exampleEn}"<br/>
                      <span style={{ fontSize: 14, opacity: 0.8, display: 'inline-block', marginTop: '8px' }}>Dịch: {vocabData.exampleVi}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="action-grid">
                {!story && (
                  <button className="btn-glass" onClick={handleGenerateStory} disabled={isStoryLoading}>
                    <Sparkles size={20}/> {isStoryLoading ? 'AI đang soạn thảo...' : 'Đọc truyện AI'}
                  </button>
                )}
                <button className="btn-glass btn-game-mini" onClick={() => startMinigame(vocabData.word)}>
                  <Target size={20}/> Chơi game từ này
                </button>
              </div>

              {story && <div className="story-box" dangerouslySetInnerHTML={{ __html: story }}></div>}
            </div>
          )}
        </div>
      </div>

      {/* MODAL BẢNG VINH DANH (LEADERBOARD) 3D */}
      {isLeaderboardOpen && (
        <div className="leaderboard-modal">
          <div className="lb-container">
            <button className="lb-close" onClick={() => setIsLeaderboardOpen(false)}>✖</button>
            <h2 className="lb-title">Đại Sảnh Danh Vọng</h2>
            
            <div className="podium-area">
              {/* TOP 2 */}
              <div className="podium-box">
                <div className="podium-avatar" style={{borderColor: '#94A3B8'}}>🥈</div>
                <div className="podium-step step-2">2</div>
              </div>
              {/* TOP 1 */}
              <div className="podium-box">
                <div className="podium-avatar" style={{borderColor: '#FBBF24', width: 80, height: 80, fontSize: 32}}>🥇</div>
                <div className="podium-step step-1">1</div>
              </div>
              {/* TOP 3 */}
              <div className="podium-box">
                <div className="podium-avatar" style={{borderColor: '#B45309'}}>🥉</div>
                <div className="podium-step step-3">3</div>
              </div>
            </div>

            <div className="lb-list">
              {MOCK_LEADERBOARD.map((user, idx) => (
                <div key={user.id} className="lb-row">
                  <div className="row-rank">#{idx + 1}</div>
                  <div className="row-name">{user.name}</div>
                  <div className="row-score">{user.score} pts</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* GIAO DIỆN GAME SINH TỒN MỚI */}
      {(gameState === 'playing' || gameState === 'gameover' || gameState === 'victory' || gameState === 'loading') && (
        <div className="minigame-overlay" style={{zIndex: 200}}>
          {gameState === 'loading' && (
            <div style={{color: '#38BDF8', fontSize: 24, fontFamily: 'monospace'}}>
              [STATUS] Khởi tạo sàn đấu... <span className="animate-pulse">_</span>
            </div>
          )}
          
          {gameState === 'playing' && questions.length > 0 && (
            <div className="game-overlay game-panel p-10 max-w-5xl">
              <div className="game-header flex justify-between items-center mb-10">
                <div style={{fontSize: 20}}>Câu {currentQIndex + 1} / 10</div>
                <div className="stat-badge score-cup p-3" style={{fontSize: 18}}>
                  <Trophy size={20}/> {gameScore}
                </div>
              </div>
              
              <div className="timer-container rounded-full overflow-hidden mb-16">
                <div className={`timer-bar ${timeLeft <= 3 ? 'warning' : ''}`} style={{ width: `${(timeLeft / 10) * 100}%` }}></div>
              </div>

              <div className="game-sentence text-center mb-10">
                {questions[currentQIndex].sentence.split('____').map((part: string, idx: number, arr: any[]) => (
                  <span key={idx}>
                    {part}
                    {idx < arr.length - 1 && (
                      <span className="game-input-wrapper">
                        <input ref={inputRef} type="text" className="game-input" value={userInput} onChange={handleGameInput} autoFocus autoComplete="off" spellCheck="false" />
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="game-hint">[GỢI Ý] {questions[currentQIndex].vietnamese}</div>
              
              <button onClick={quitGame} className="mt-16 block mx-auto text-sky-400 opacity-60 hover:opacity-100 transition">
                [ cite: THOÁT GAME ]
              </button>
            </div>
          )}

          {gameState === 'gameover' && (
            <div className="game-overlay p-20 text-center">
              <h2 className="gameover-title font-mono mb-5">GAME_OVER</h2>
              <p className="text-xl text-sky-200 mb-10">Dữ liệu game đã bị hủy.</p>
              <div className="flex gap-4 justify-center">
                <button className="btn-glass" onClick={quitGame}>Trở về</button>
                <button className="btn-glass btn-game-mini" onClick={() => startMinigame()}>Chơi lại</button>
              </div>
            </div>
          )}

          {gameState === 'victory' && (
            <div className="game-overlay p-20 text-center">
              <h2 className="victory-title font-mono mb-5">V_ICTORY!</h2>
              <p className="text-xl text-sky-200 mb-10">Xác nhận hoàn tất sàn đấu. Bạn đã thắng!</p>
              <button className="btn-glass btn-game-mini w-full" onClick={quitGame}>Thu thập +100pts</button>
            </div>
          )}
        </div>
      )}
    </>
  )
}