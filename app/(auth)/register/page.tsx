'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp!')
      setLoading(false)
      return
    }

    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })

    const data = await res.json()

    if (!res.ok) {
      setError(data.error || 'Đăng ký thất bại. Vui lòng thử lại.')
      setLoading(false)
      return
    }

    router.push('/login?registered=true')
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f8fafc;
          background-image: 
            radial-gradient(circle at 85% 50%, rgba(219, 39, 119, 0.1), transparent 30%),
            radial-gradient(circle at 15% 80%, rgba(59, 130, 246, 0.15), transparent 30%);
          font-family: 'Outfit', 'Inter', sans-serif;
          padding: 30px 20px;
        }
        .auth-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          width: 100%;
          max-width: 480px;
          padding: 50px 40px;
          border-radius: 32px;
          box-shadow: 0 40px 80px -20px rgba(15, 23, 42, 0.1), inset 0 0 0 1px rgba(255, 255, 255, 0.5);
        }
        .auth-icon {
          width: 56px; height: 56px;
          background: linear-gradient(135deg, #DB2777, #8B5CF6);
          border-radius: 16px;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px;
          margin: 0 auto 24px auto;
          box-shadow: 0 10px 25px -5px rgba(219, 39, 119, 0.4);
        }
        .auth-title { font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 900; color: #0f172a; text-align: center; margin-bottom: 8px; line-height: 1.2; }
        .auth-desc { font-size: 15px; color: #64748b; text-align: center; margin-bottom: 40px; font-weight: 500; }
        .input-group { margin-bottom: 20px; }
        .input-label { display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px; }
        .input-field { width: 100%; padding: 16px 20px; border-radius: 16px; border: 2px solid #e2e8f0; background: #f8fafc; font-size: 15px; color: #0f172a; transition: all 0.3s; box-sizing: border-box; outline: none; }
        .input-field:focus { border-color: #8b5cf6; background: #ffffff; box-shadow: 0 0 0 5px rgba(139, 92, 246, 0.15); }
        .auth-btn { width: 100%; padding: 18px; border-radius: 16px; border: none; background: linear-gradient(135deg, #db2777, #8b5cf6); color: white; font-size: 16px; font-weight: 800; cursor: pointer; transition: all 0.3s; margin-top: 16px; box-shadow: 0 12px 30px -10px rgba(219, 39, 119, 0.5); }
        .auth-btn:hover { transform: translateY(-3px); box-shadow: 0 20px 40px -10px rgba(219, 39, 119, 0.6); }
        .auth-btn:disabled { opacity: 0.7; transform: none; cursor: not-allowed; }
        .auth-link-text { text-align: center; margin-top: 32px; font-size: 15px; color: #64748b; font-weight: 500; }
        .auth-link { color: #db2777; font-weight: 800; text-decoration: none; transition: all 0.2s; margin-left: 6px; }
        .auth-link:hover { color: #be185d; text-decoration: underline; }
        .error-msg { background: #fef2f2; color: #dc2626; padding: 16px; border-radius: 16px; font-size: 14px; font-weight: 700; margin-bottom: 24px; border: 1px solid #fecaca; display: flex; align-items: center; gap: 10px; }
        .hint { font-size: 12px; color: #94a3b8; font-weight: 500; text-transform: none; letter-spacing: 0; margin-left: 4px; }
      `}} />
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-icon">🚀</div>
          <h1 className="auth-title">Tạo tài khoản</h1>
          <p className="auth-desc">Bắt đầu hành trình chinh phục tiếng Anh</p>

          {error && <div className="error-msg">⚠️ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label">Họ và tên</label>
              <input name="name" type="text" required placeholder="Đoàn Bá Thành" className="input-field" />
            </div>

            <div className="input-group">
              <label className="input-label">Địa chỉ Email</label>
              <input name="email" type="email" required placeholder="tin.doan@example.com" className="input-field" />
            </div>

            <div className="input-group">
              <label className="input-label">Mật khẩu <span className="hint">(Tối thiểu 8 ký tự)</span></label>
              <input name="password" type="password" required placeholder="••••••••" className="input-field" />
            </div>

            <div className="input-group">
              <label className="input-label">Xác nhận mật khẩu</label>
              <input name="confirmPassword" type="password" required placeholder="••••••••" className="input-field" />
            </div>

            <button type="submit" disabled={loading} className="auth-btn">
              {loading ? 'Đang thiết lập...' : 'Hoàn tất đăng ký →'}
            </button>
          </form>

          <div className="auth-link-text">
            Đã có tài khoản? 
            <Link href="/login" className="auth-link">Đăng nhập ngay</Link>
          </div>
        </div>
      </div>
    </>
  )
}