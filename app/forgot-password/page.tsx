'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2>(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const [email, setEmail] = useState('')
  const [smsCode, setSmsCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // BƯỚC 1: GỌI API GỬI EMAIL
  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error)

      setSuccessMsg('Mã OTP đã được gửi đến hộp thư Email của bạn!')
      setStep(2)
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra khi gửi mail')
    } finally {
      setLoading(false)
    }
  }

  // BƯỚC 2: GỌI API ĐỔI MẬT KHẨU
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccessMsg('')

    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp!')
      setLoading(false)
      return
    }

    try {
      const res = await fetch('/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: smsCode, newPassword }),
      })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error)

      setSuccessMsg('Đổi mật khẩu thành công! Đang chuyển hướng...')
      setTimeout(() => router.push('/login'), 2000)
    } catch (err: any) {
      setError(err.message || 'Khôi phục thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes blobBounce { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-20px) scale(1.05); } }
        .auth-wrapper { min-height: 100vh; display: flex; align-items: center; justify-content: center; background-color: #E2E8F0; position: relative; overflow: hidden; font-family: 'Outfit', 'Inter', sans-serif; }
        .glow-blob-1 { position: absolute; width: 400px; height: 400px; background: linear-gradient(135deg, #F59E0B, #EF4444); border-radius: 50%; filter: blur(80px); opacity: 0.5; top: -100px; right: -100px; animation: blobBounce 8s infinite ease-in-out; }
        .glow-blob-2 { position: absolute; width: 350px; height: 350px; background: linear-gradient(135deg, #8B5CF6, #3B82F6); border-radius: 50%; filter: blur(80px); opacity: 0.5; bottom: -50px; left: -50px; animation: blobBounce 10s infinite ease-in-out reverse; }
        .auth-card { background: rgba(255, 255, 255, 0.65); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); width: 100%; max-width: 440px; padding: 48px 40px; border-radius: 32px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15); border: 1px solid rgba(255, 255, 255, 0.8); position: relative; z-index: 10; }
        .auth-header { text-align: center; margin-bottom: 32px; }
        .auth-title { font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 900; color: #0F172A; margin-bottom: 8px; }
        .auth-desc { font-size: 15px; color: #475569; }
        .input-group { margin-bottom: 20px; }
        .input-label { display: block; font-size: 13px; font-weight: 800; color: #1E293B; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
        .input-field { width: 100%; padding: 16px 20px; border-radius: 16px; border: 2px solid rgba(255,255,255,0.5); background: rgba(255,255,255,0.9); font-size: 15px; color: #0F172A; transition: all 0.3s; box-sizing: border-box; outline: none; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); }
        .input-field:focus { border-color: #F59E0B; background: #FFF; box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.15); }
        .auth-btn { width: 100%; padding: 16px; border-radius: 16px; border: none; background: #0F172A; color: white; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s; margin-top: 12px; box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.3); }
        .auth-btn:hover { transform: translateY(-2px); box-shadow: 0 15px 35px -5px rgba(15, 23, 42, 0.4); background: #1E293B; }
        .auth-btn:disabled { opacity: 0.7; transform: none; cursor: not-allowed; }
        .auth-footer { text-align: center; margin-top: 32px; font-size: 14px; color: #475569; font-weight: 500; }
        .auth-link { color: #0F172A; font-weight: 800; text-decoration: none; transition: all 0.2s; margin-left: 6px; }
        .auth-link:hover { color: #F59E0B; text-decoration: underline; }
        .error-msg { background: rgba(254, 242, 242, 0.9); color: #DC2626; padding: 14px 16px; border-radius: 14px; font-size: 14px; font-weight: 700; margin-bottom: 20px; border: 1px solid #FECACA; }
        .success-msg { background: rgba(240, 253, 244, 0.9); color: #16A34A; padding: 14px 16px; border-radius: 14px; font-size: 14px; font-weight: 700; margin-bottom: 20px; border: 1px solid #BBF7D0; }
      `}} />

      <div className="auth-wrapper">
        <div className="glow-blob-1"></div>
        <div className="glow-blob-2"></div>
        
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">Khôi phục mật khẩu</h1>
            <p className="auth-desc">
              {step === 1 ? "Nhập email của bạn để nhận mã xác thực." : "Nhập mã OTP 6 số và tạo mật khẩu mới."}
            </p>
          </div>

          {error && <div className="error-msg">⚠️ {error}</div>}
          {successMsg && <div className="success-msg">✅ {successMsg}</div>}

          {step === 1 && (
            <form onSubmit={handleRequestCode}>
              <div className="input-group">
                <label className="input-label">Địa chỉ Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="tin.doan@example.com" className="input-field" />
              </div>
              <button type="submit" disabled={loading} className="auth-btn">
                {loading ? 'Đang gửi mã...' : 'Gửi mã OTP'}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleResetPassword}>
              <div className="input-group">
                <label className="input-label">Mã xác thực OTP (Từ Email)</label>
                <input type="text" value={smsCode} onChange={(e) => setSmsCode(e.target.value)} required placeholder="Ví dụ: 123456" maxLength={6} className="input-field" style={{ letterSpacing: '4px', fontSize: '18px', textAlign: 'center', fontWeight: 'bold' }} />
              </div>

              <div className="input-group">
                <label className="input-label">Mật khẩu mới</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required placeholder="••••••••" className="input-field" />
              </div>

              <div className="input-group">
                <label className="input-label">Xác nhận mật khẩu</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required placeholder="••••••••" className="input-field" />
              </div>

              <button type="submit" disabled={loading} className="auth-btn">
                {loading ? 'Đang cập nhật...' : 'Xác nhận khôi phục'}
              </button>
            </form>
          )}

          <div className="auth-footer">
            Nhớ mật khẩu rồi? <Link href="/login" className="auth-link">Quay lại Đăng nhập</Link>
          </div>
        </div>
      </div>
    </>
  )
}