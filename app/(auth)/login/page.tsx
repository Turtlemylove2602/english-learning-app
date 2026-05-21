'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (result?.error) {
      setError('Email hoặc mật khẩu không chính xác!')
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes blobBounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        .auth-wrapper {
          min-height: 100vh; display: flex; align-items: center; justify-content: center;
          background-color: #E2E8F0; position: relative; overflow: hidden;
          font-family: 'Outfit', 'Inter', sans-serif;
        }
        .glow-blob-1 {
          position: absolute; width: 400px; height: 400px;
          background: linear-gradient(135deg, #3B82F6, #8B5CF6);
          border-radius: 50%; filter: blur(80px); opacity: 0.6;
          top: -100px; left: -100px; animation: blobBounce 8s infinite ease-in-out;
        }
        .glow-blob-2 {
          position: absolute; width: 350px; height: 350px;
          background: linear-gradient(135deg, #EC4899, #F59E0B);
          border-radius: 50%; filter: blur(80px); opacity: 0.5;
          bottom: -50px; right: -50px; animation: blobBounce 10s infinite ease-in-out reverse;
        }
        .auth-card {
          background: rgba(255, 255, 255, 0.65); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
          width: 100%; max-width: 440px; padding: 48px 40px; border-radius: 32px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.8);
          position: relative; z-index: 10;
        }
        .auth-header { text-align: center; margin-bottom: 36px; }
        .auth-title { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 900; color: #0F172A; margin-bottom: 8px; }
        .auth-desc { font-size: 15px; color: #475569; }
        .input-group { margin-bottom: 20px; position: relative; }
        .input-label { display: flex; justify-content: space-between; font-size: 13px; font-weight: 800; color: #1E293B; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
        .input-field { width: 100%; padding: 16px 20px; border-radius: 16px; border: 2px solid rgba(255,255,255,0.5); background: rgba(255,255,255,0.9); font-size: 15px; color: #0F172A; transition: all 0.3s; box-sizing: border-box; outline: none; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); }
        .input-field:focus { border-color: #8B5CF6; background: #FFF; box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.15); }
        .forgot-link { color: #6366F1; font-size: 12px; font-weight: 700; text-decoration: none; text-transform: none; letter-spacing: 0; transition: color 0.2s; }
        .forgot-link:hover { color: #4338CA; text-decoration: underline; }
        .auth-btn { width: 100%; padding: 16px; border-radius: 16px; border: none; background: #0F172A; color: white; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s; margin-top: 12px; box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.3); }
        .auth-btn:hover { transform: translateY(-2px); box-shadow: 0 15px 35px -5px rgba(15, 23, 42, 0.4); background: #1E293B; }
        .auth-btn:disabled { opacity: 0.7; transform: none; cursor: not-allowed; }
        .auth-footer { text-align: center; margin-top: 32px; font-size: 14px; color: #475569; font-weight: 500; }
        .auth-link { color: #8B5CF6; font-weight: 800; text-decoration: none; transition: all 0.2s; margin-left: 6px; }
        .auth-link:hover { color: #6D28D9; text-decoration: underline; }
        .error-msg { background: rgba(254, 242, 242, 0.9); color: #DC2626; padding: 14px 16px; border-radius: 14px; font-size: 14px; font-weight: 700; margin-bottom: 24px; border: 1px solid #FECACA; display: flex; align-items: center; gap: 8px; backdrop-filter: blur(10px); }
      `}} />
      <div className="auth-wrapper">
        <div className="glow-blob-1"></div>
        <div className="glow-blob-2"></div>
        
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-desc">Đăng nhập để tiếp tục hành trình của bạn</p>
          </div>

          {error && <div className="error-msg">⚠️ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label">Địa chỉ Email</label>
              <input name="email" type="email" required placeholder="tin.doan@example.com" className="input-field" />
            </div>
            
            <div className="input-group">
              <div className="input-label">
                <span>Mật khẩu</span>
                <Link href="/forgot-password" className="forgot-link">Quên mật khẩu?</Link>
              </div>
              <input name="password" type="password" required placeholder="••••••••" className="input-field" />
            </div>
            
            <button type="submit" disabled={loading} className="auth-btn">
              {loading ? 'Đang xác thực...' : 'Đăng nhập ngay'}
            </button>
          </form>

          <div className="auth-footer">
            Chưa có tài khoản? 
            <Link href="/register" className="auth-link">Tạo tài khoản mới</Link>
          </div>
        </div>
      </div>
    </>
  )
}