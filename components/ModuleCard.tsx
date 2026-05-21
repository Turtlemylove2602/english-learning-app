'use client'
import Link from 'next/link'

interface ModuleType {
  icon: string; title: string; desc: string; color: string; bg: string; href: string; tag: string;
}

export default function ModuleCard({ module }: { module: ModuleType }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .card-${module.tag} {
          background: var(--card-bg); 
          border-radius: 28px; padding: 28px 24px;
          text-decoration: none; display: flex; flex-direction: column; gap: 16px;
          border: 1.5px solid var(--card-border); position: relative; overflow: hidden;
          box-shadow: var(--card-shadow);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-${module.tag}:hover {
          transform: translateY(-8px);
          border-color: ${module.color}80; 
          box-shadow: 0 24px 40px -12px ${module.color}30;
          background: var(--card-hover-bg);
        }
        .card-${module.tag} .card-arrow { transition: transform 0.3s ease; }
        .card-${module.tag}:hover .card-arrow { transform: translateX(6px); }
        
        .card-bg-glow-${module.tag} {
          position: absolute; top: 0; right: 0; width: 150px; height: 150px;
          background: radial-gradient(circle, ${module.color}25 0%, transparent 70%);
          border-radius: 50%; z-index: 0; transition: transform 0.5s ease;
        }
        .card-${module.tag}:hover .card-bg-glow-${module.tag} { transform: scale(1.6); }
      `}} />

      <Link href={module.href} className={`card-${module.tag}`}>
        <div className={`card-bg-glow-${module.tag}`}></div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
          <div style={{ 
            width: 56, height: 56, background: module.bg, borderRadius: '18px', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
            border: `1px solid ${module.color}40`, boxShadow: `0 8px 20px -6px ${module.color}40`
          }}>
            {module.icon}
          </div>
          <span style={{ 
            background: module.bg, color: module.color, fontSize: 11, fontWeight: 800, 
            borderRadius: '100px', padding: '6px 12px', textTransform: 'uppercase', letterSpacing: '0.5px',
            border: `1px solid ${module.color}40`
          }}>
            {module.tag}
          </span>
        </div>

        <div style={{ position: 'relative', zIndex: 1, flex: 1, marginTop: '8px' }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-main)', marginBottom: 8, transition: 'color 0.5s' }}>
            {module.title}
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6, fontWeight: 500, transition: 'color 0.5s' }}>
            {module.desc}
          </div>
        </div>

        <div style={{ 
          fontSize: 14, fontWeight: 800, color: module.color, 
          display: 'flex', alignItems: 'center', gap: 6, position: 'relative', zIndex: 1, marginTop: '8px'
        }}>
          Bắt đầu học ngay 
          <span className="card-arrow" style={{ fontSize: 18 }}>→</span>
        </div>
      </Link>
    </>
  )
}