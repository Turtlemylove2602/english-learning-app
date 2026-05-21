'use client'

import { signOut } from 'next-auth/react'
import { useState } from 'react'

export default function LogoutButton() {
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    setLoading(true)
    await signOut({ callbackUrl: '/' })
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      style={{
        background: loading ? '#FEE2E2' : '#FEF2F2',
        color: '#EF4444',
        border: '1.5px solid #FECACA',
        borderRadius: 10,
        padding: '8px 18px',
        fontSize: 13,
        fontWeight: 600,
        cursor: loading ? 'not-allowed' : 'pointer',
        fontFamily: "'Outfit', sans-serif",
        transition: 'all 0.2s',
        whiteSpace: 'nowrap',
      }}
    >
      {loading ? 'Đang thoát...' : '🚪 Đăng xuất'}
    </button>
  )
}