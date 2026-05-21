'use client'
import { useState, useEffect } from 'react'

export default function ThemeToggle() {
  // Mặc định là Dark Mode (true) như giao diện bạn đang ưng ý
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    // Khi đổi state, gán thuộc tính 'data-theme' vào thẻ gốc (HTML)
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      style={{
        position: 'relative', width: '64px', height: '32px',
        borderRadius: '100px',
        background: isDark ? '#1E293B' : '#E2E8F0',
        border: `1px solid ${isDark ? '#334155' : '#CBD5E1'}`,
        display: 'flex', alignItems: 'center', cursor: 'pointer',
        padding: '4px', transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
        flexShrink: 0
      }}
      aria-label="Chuyển đổi Sáng Tối"
    >
      <div style={{
        position: 'absolute',
        left: isDark ? '34px' : '4px',
        width: '24px', height: '24px',
        background: isDark ? '#0B1120' : 'white',
        borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isDark ? 'rotate(-360deg)' : 'rotate(0deg)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        fontSize: '13px'
      }}>
        {isDark ? '🌙' : '☀️'}
      </div>
    </button>
  )
}