import { useState } from 'react'
import { Card } from 'antd'
import { useTheme } from '@/contexts/ThemeContext'

export const StatCard = ({ title, value, suffix, icon, color, trend, trendUp, index }) => {
  const { theme, isDark } = useTheme()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className="stat-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderRadius: '16px',
        border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.15)' : theme.border.light}`,
        background: isDark
          ? 'linear-gradient(135deg, rgba(30, 37, 56, 0.8) 0%, rgba(21, 27, 43, 0.9) 100%)'
          : 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        boxShadow: isDark
          ? `0 4px 20px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 0 30px ${color}10`
          : `0 0 0 1px rgba(255,255,255,0.9) inset, 0 1px 3px rgba(0,0,0,0.05), 0 16px 32px -10px rgba(0,0,0,0.08), 0 0 0 1px ${color}08`,
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        cursor: 'pointer'
      }}
      bodyStyle={{ padding: '20px' }}
    >
      {/* 顶部发光边框 */}
      <div
        className="stat-glow-border"
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '1px',
          background: isDark
            ? `linear-gradient(90deg, transparent 0%, ${color} 30%, ${color} 70%, transparent 100%)`
            : `linear-gradient(90deg, transparent 0%, ${color}60 50%, transparent 100%)`,
          opacity: isDark ? 0.6 : 0.8,
          transition: 'opacity 0.3s ease',
          boxShadow: isDark ? `0 0 10px ${color}` : 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '120px',
          height: '120px',
          background: `radial-gradient(circle at top right, ${color}15 0%, transparent 70%)`,
          pointerEvents: 'none'
        }}
      />
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b', marginBottom: '8px', fontWeight: 500 }}>
            {title}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
            <span style={{ fontSize: '32px', fontWeight: 700, color: isDark ? '#f1f5f9' : '#1e293b', lineHeight: 1 }}>
              {value}
            </span>
            {suffix && (
              <span style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b', fontWeight: 500 }}>
                {suffix}
              </span>
            )}
          </div>
          {trend && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 8px',
              borderRadius: '12px',
              background: trendUp ? (isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.1)') : (isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.1)'),
              color: trendUp ? '#10b981' : '#ef4444',
              fontSize: '12px',
              fontWeight: 600
            }}>
              {trendUp ? '↑' : '↓'} {trend}
            </div>
          )}
        </div>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          color: color,
          border: `1px solid ${color}30`,
          transition: 'all 0.3s ease',
          transform: isHovered ? 'scale(1.1)' : 'scale(1)'
        }}>
          {icon}
        </div>
      </div>
    </Card>
  )
}

export default StatCard
