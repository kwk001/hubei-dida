import { useTheme } from '@/contexts/ThemeContext'

export const PageContainer = ({ children, showDecorations = true }) => {
  const { isDark } = useTheme()

  return (
    <div style={{ padding: '24px', animation: 'fadeIn 0.5s ease-out' }}>
      {showDecorations && (
        <div style={{ marginBottom: '24px', position: 'relative' }}>
          {/* 背景装饰 - 网格纹理 */}
          <div style={{
            position: 'absolute',
            top: -20,
            left: -20,
            right: -20,
            bottom: -20,
            background: isDark
              ? 'radial-gradient(circle at 20% 50%, rgba(10, 132, 255, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(90, 200, 250, 0.05) 0%, transparent 50%)'
              : 'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)',
            pointerEvents: 'none',
            zIndex: 0
          }} />

          {/* 浮动光球装饰 */}
          <div style={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: isDark
              ? 'radial-gradient(circle, rgba(10, 132, 255, 0.12) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
            filter: 'blur(40px)',
            animation: 'float 8s ease-in-out infinite',
            pointerEvents: 'none',
            zIndex: 0
          }} />
          <div style={{
            position: 'absolute',
            top: '20%',
            right: '10%',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            background: isDark
              ? 'radial-gradient(circle, rgba(52, 199, 89, 0.1) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%)',
            filter: 'blur(35px)',
            animation: 'float 10s ease-in-out infinite reverse',
            pointerEvents: 'none',
            zIndex: 0
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            {children}
          </div>
        </div>
      )}
      {!showDecorations && children}
    </div>
  )
}

export default PageContainer
