import { useState, useEffect } from 'react'
import { Row, Col, Statistic, Tag, Progress, Avatar, Badge } from 'antd'
import { BookOutlined, TeamOutlined, FileTextOutlined, CheckCircleOutlined, UserOutlined, CalendarOutlined, NotificationOutlined, TrophyOutlined, RiseOutlined, ArrowUpOutlined, ClockCircleOutlined, MoreOutlined, RightOutlined, FireOutlined, StarOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'

const AdminDashboard = () => {
  const { theme, isDark } = useTheme()
  const [loading, setLoading] = useState(true)
  const [hoveredCard, setHoveredCard] = useState(null)
  const [animatedValues, setAnimatedValues] = useState({})

  useEffect(() => {
    setTimeout(() => setLoading(false), 800)
    
    // 数字增长动画
    const targets = { 0: 12, 1: 24, 2: 356, 3: 156 }
    const duration = 1500
    const steps = 60
    
    let step = 0
    const interval = setInterval(() => {
      step++
      const progress = step / steps
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      
      const newValues = {}
      Object.keys(targets).forEach(key => {
        newValues[key] = Math.floor(targets[key] * easeOutQuart)
      })
      setAnimatedValues(newValues)
      
      if (step >= steps) {
        clearInterval(interval)
        setAnimatedValues(targets)
      }
    }, duration / steps)
    
    return () => clearInterval(interval)
  }, [])

  const statCards = [
    { title: '专业数量', value: 12, icon: <BookOutlined />, color: '#6366F1', gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)', trend: '+2', trendUp: true, subtitle: '本学期新增2个' },
    { title: '教师人数', value: 24, icon: <TeamOutlined />, color: '#10B981', gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)', trend: '+5', trendUp: true, subtitle: '较上月增长26%' },
    { title: '学生人数', value: 356, icon: <UserOutlined />, color: '#F59E0B', gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)', trend: '+12', trendUp: true, subtitle: '活跃学生占比89%' },
    { title: '全部任务', value: 156, icon: <FileTextOutlined />, color: '#EC4899', gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)', trend: '+8', trendUp: true, subtitle: '本周新增8项' },
  ]

  const taskStatusData = [
    { label: '已完成', value: 128, color: '#10B981', percentage: 82, icon: <CheckCircleOutlined /> },
    { label: '进行中', value: 18, color: '#6366F1', percentage: 12, icon: <ClockCircleOutlined /> },
    { label: '待开始', value: 10, color: '#94A3B8', percentage: 6, icon: <CalendarOutlined /> },
  ]

  const teacherRanking = [
    { name: '王教授', department: '机械工程学院', count: 28, avatar: 'W', trend: '+3' },
    { name: '李老师', department: '数控技术系', count: 24, avatar: 'L', trend: '+2' },
    { name: '张讲师', department: '电气工程学院', count: 21, avatar: 'Z', trend: '+5' },
    { name: '赵教授', department: '自动化学院', count: 19, avatar: 'Z', trend: '+1' },
    { name: '陈讲师', department: '机械工程学院', count: 17, avatar: 'C', trend: '+4' },
  ]

  const recentActivities = [
    { title: '新学期课程安排已发布', time: '10分钟前', type: '通知', icon: <NotificationOutlined />, color: '#6366F1', tag: '重要' },
    { title: '王教授提交了实训任务', time: '30分钟前', type: '任务', icon: <FileTextOutlined />, color: '#10B981', tag: '新提交' },
    { title: '数控2301班完成考试', time: '1小时前', type: '考试', icon: <CheckCircleOutlined />, color: '#F59E0B', tag: '已完成' },
    { title: '新增3位教师账号', time: '2小时前', type: '系统', icon: <UserOutlined />, color: '#EC4899', tag: '系统' },
  ]

  const quickActions = [
    { title: '课程管理', icon: <BookOutlined />, color: '#6366F1', desc: '管理所有课程', badge: 3 },
    { title: '教师管理', icon: <TeamOutlined />, color: '#10B981', desc: '教师信息管理', badge: null },
    { title: '学生管理', icon: <UserOutlined />, color: '#F59E0B', desc: '学生信息查询', badge: 12 },
    { title: '任务发布', icon: <FileTextOutlined />, color: '#EC4899', desc: '发布教学任务', badge: null },
  ]

  return (
    <div style={{ 
      padding: '32px', 
      maxWidth: '1600px', 
      margin: '0 auto',
      background: isDark ? 'transparent' : '#F8FAFC',
      minHeight: 'calc(100vh - 64px)',
    }}>
      {/* 全局动画样式 */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
          50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.5); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(200%) skewX(-15deg); }
        }
        .card-enter {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .stat-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .stat-card:hover {
          transform: translateY(-8px) scale(1.02);
        }
        .glass-card {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }
      `}</style>

      {/* 头部欢迎区 - 玻璃拟态风格 */}
      <div 
        className="card-enter"
        style={{
          marginBottom: '32px',
          padding: '40px',
          borderRadius: '24px',
          background: isDark 
            ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(139, 92, 246, 0.08) 50%, rgba(236, 72, 153, 0.05) 100%)'
            : 'linear-gradient(135deg, rgba(99, 102, 241, 0.06) 0%, rgba(139, 92, 246, 0.04) 50%, rgba(236, 72, 153, 0.02) 100%)',
          border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.12)'}`,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: isDark 
            ? '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
            : '0 8px 32px rgba(99, 102, 241, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        }}
      >
        {/* 装饰光晕 */}
        <div style={{
          position: 'absolute',
          top: '-60%',
          right: '-5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-40%',
          left: '10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />
        
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{
                padding: '8px 16px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.1))',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                color: '#6366F1',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <FireOutlined />
                系统运行正常
              </div>
              <div style={{
                padding: '8px 16px',
                borderRadius: '20px',
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                color: '#10B981',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <StarOutlined />
                今日待处理 3 项
              </div>
            </div>
            
            <h1 style={{
              fontSize: '36px',
              fontWeight: 800,
              margin: '0 0 12px 0',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 30%, #EC4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.5px',
            }}>
              欢迎使用教务管理系统
            </h1>
            <p style={{ fontSize: '16px', color: theme.text.secondary, margin: 0, maxWidth: '600px', lineHeight: 1.6 }}>
              欢迎回来，系统管理员！今日系统运行稳定，共有 <span style={{ color: '#6366F1', fontWeight: 700 }}>128</span> 项任务已完成，<span style={{ color: '#F59E0B', fontWeight: 700 }}>18</span> 项进行中。
            </p>
          </div>
          
          {/* 右侧装饰图标 */}
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.1))',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            color: '#6366F1',
            animation: 'float 3s ease-in-out infinite',
          }}>
            <ThunderboltOutlined />
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
        {statCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <div
              className="stat-card card-enter"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                background: theme.background.paper,
                borderRadius: '20px',
                padding: '28px',
                boxShadow: hoveredCard === index 
                  ? `0 25px 50px -12px ${card.color}30, 0 0 0 1px ${card.color}20`
                  : isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                animationDelay: `${index * 0.1}s`,
                border: hoveredCard === index ? `1px solid ${card.color}30` : `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
              }}
            >
              {/* 顶部渐变条 */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: card.gradient,
                opacity: hoveredCard === index ? 1 : 0.7,
                transition: 'opacity 0.3s',
              }} />
              
              {/* 背景光晕 */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '200px',
                height: '200px',
                background: `radial-gradient(circle, ${card.color}15 0%, transparent 70%)`,
                opacity: hoveredCard === index ? 1 : 0,
                transition: 'opacity 0.3s',
              }} />
              
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: card.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '24px',
                  boxShadow: hoveredCard === index 
                    ? `0 12px 30px ${card.color}50`
                    : `0 8px 20px ${card.color}30`,
                  transition: 'all 0.3s',
                  transform: hoveredCard === index ? 'scale(1.1)' : 'scale(1)',
                }}>
                  {card.icon}
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '8px 14px',
                  borderRadius: '20px',
                  background: card.trendUp ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: card.trendUp ? '#10B981' : '#EF4444',
                  fontSize: '13px',
                  fontWeight: 700,
                  border: `1px solid ${card.trendUp ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
                }}>
                  <RiseOutlined style={{ fontSize: '12px' }} />
                  {card.trend}
                </div>
              </div>
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: '14px', color: theme.text.secondary, marginBottom: '8px', fontWeight: 500 }}>
                  {card.title}
                </div>
                <div style={{ 
                  fontSize: '40px', 
                  fontWeight: 800, 
                  color: theme.text.primary, 
                  lineHeight: 1.2,
                  background: hoveredCard === index ? card.gradient : 'none',
                  WebkitBackgroundClip: hoveredCard === index ? 'text' : 'unset',
                  WebkitTextFillColor: hoveredCard === index ? 'transparent' : 'inherit',
                  transition: 'all 0.3s',
                }}>
                  {animatedValues[index] || 0}
                </div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginTop: '8px', fontWeight: 500 }}>
                  {card.subtitle}
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* 中间区域 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        {/* 任务完成进度 */}
        <Col xs={24} lg={12}>
          <div 
            className="card-enter hover-lift"
            style={{
              background: theme.background.paper,
              borderRadius: '20px',
              padding: '32px',
              boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
              height: '100%',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
              <div>
                <h3 style={{ color: theme.text.primary, margin: '0 0 4px 0', fontSize: '18px', fontWeight: 700 }}>任务完成进度</h3>
                <p style={{ color: theme.text.secondary, fontSize: '13px', margin: 0 }}>实时监控教学任务执行情况</p>
              </div>
              <div style={{
                padding: '8px 16px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.05))',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                color: '#6366F1',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#10B981',
                  animation: 'pulse-glow 2s infinite',
                }} />
                实时更新
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
              {/* 环形进度 */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <Progress
                  type="circle"
                  percent={82}
                  strokeColor={{
                    '0%': '#6366F1',
                    '50%': '#8B5CF6',
                    '100%': '#EC4899',
                  }}
                  strokeWidth={12}
                  width={200}
                  trailColor={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)'}
                />
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                }}>
                  <div style={{ 
                    fontSize: '42px', 
                    fontWeight: 800, 
                    color: theme.text.primary,
                    background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>82%</div>
                  <div style={{ fontSize: '13px', color: theme.text.secondary, fontWeight: 500 }}>完成率</div>
                </div>
              </div>
              
              {/* 状态列表 */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {taskStatusData.map((item, index) => (
                  <div key={index} style={{ 
                    padding: '16px 20px', 
                    borderRadius: '12px',
                    background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '10px',
                          background: `${item.color}15`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: item.color,
                          fontSize: '16px',
                        }}>
                          {item.icon}
                        </div>
                        <span style={{ color: theme.text.secondary, fontSize: '14px', fontWeight: 500 }}>{item.label}</span>
                      </div>
                      <span style={{ color: theme.text.primary, fontWeight: 800, fontSize: '20px' }}>{item.value}</span>
                    </div>
                    <div style={{
                      height: '6px',
                      borderRadius: '3px',
                      background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${item.percentage}%`,
                        background: `linear-gradient(90deg, ${item.color}, ${item.color}80)`,
                        borderRadius: '3px',
                        transition: 'width 1s ease-out',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Col>

        {/* 教师发布排行 */}
        <Col xs={24} lg={12}>
          <div 
            className="card-enter hover-lift"
            style={{
              background: theme.background.paper,
              borderRadius: '20px',
              padding: '32px',
              boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
              height: '100%',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <div>
                <h3 style={{ color: theme.text.primary, margin: '0 0 4px 0', fontSize: '18px', fontWeight: 700 }}>教师发布排行</h3>
                <p style={{ color: theme.text.secondary, fontSize: '13px', margin: 0 }}>本月教学任务发布数量统计</p>
              </div>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '20px',
                boxShadow: '0 8px 20px rgba(245, 158, 11, 0.3)',
              }}>
                <TrophyOutlined />
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {teacherRanking.map((teacher, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '16px 20px',
                    borderRadius: '14px',
                    background: index === 0 
                      ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.12) 0%, rgba(255, 215, 0, 0.04) 100%)'
                      : isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    border: index === 0 ? '1px solid rgba(255, 215, 0, 0.3)' : `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    if (index !== 0) {
                      e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (index !== 0) {
                      e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'
                    }
                  }}
                >
                  {/* 排名 */}
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: index < 3 
                      ? ['linear-gradient(135deg, #FFD700, #FFA500)', 'linear-gradient(135deg, #C0C0C0, #A0A0A0)', 'linear-gradient(135deg, #CD7F32, #B87333)'][index]
                      : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    color: index < 3 ? '#FFF' : theme.text.secondary,
                    fontSize: '14px',
                    boxShadow: index < 3 ? '0 4px 12px rgba(0,0,0,0.2)' : 'none',
                  }}>
                    {index < 3 ? <TrophyOutlined /> : index + 1}
                  </div>
                  
                  {/* 头像 */}
                  <Avatar
                    size={48}
                    style={{
                      marginLeft: '16px',
                      background: `linear-gradient(135deg, ${statCards[index % statCards.length].color}, ${statCards[index % statCards.length].color}80)`,
                      fontWeight: 700,
                      fontSize: '18px',
                      boxShadow: `0 4px 12px ${statCards[index % statCards.length].color}40`,
                    }}
                  >
                    {teacher.avatar}
                  </Avatar>
                  
                  {/* 信息 */}
                  <div style={{ flex: 1, marginLeft: '16px' }}>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: theme.text.primary }}>{teacher.name}</div>
                    <div style={{ fontSize: '13px', color: theme.text.secondary, marginTop: '2px' }}>{teacher.department}</div>
                  </div>
                  
                  {/* 趋势 */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    color: '#10B981',
                    fontSize: '12px',
                    fontWeight: 600,
                    marginRight: '12px',
                  }}>
                    <ArrowUpOutlined />
                    {teacher.trend}
                  </div>
                  
                  {/* 数量 */}
                  <div style={{
                    padding: '10px 18px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                    color: '#6366F1',
                    fontWeight: 800,
                    fontSize: '16px',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                  }}>
                    {teacher.count} <span style={{ fontSize: '12px', fontWeight: 500 }}>项</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>

      {/* 底部区域 */}
      <Row gutter={[24, 24]}>
        {/* 最近动态 */}
        <Col xs={24} lg={12}>
          <div 
            className="card-enter hover-lift"
            style={{
              background: theme.background.paper,
              borderRadius: '20px',
              padding: '32px',
              boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <div>
                <h3 style={{ color: theme.text.primary, margin: '0 0 4px 0', fontSize: '18px', fontWeight: 700 }}>最近动态</h3>
                <p style={{ color: theme.text.secondary, fontSize: '13px', margin: 0 }}>系统最新活动记录</p>
              </div>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: theme.text.secondary,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)'
                e.currentTarget.style.color = '#6366F1'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'
                e.currentTarget.style.color = theme.text.secondary
              }}
              >
                <MoreOutlined style={{ fontSize: '20px' }} />
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px',
                    padding: '18px 20px',
                    borderRadius: '14px',
                    background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = isDark ? 'rgba(99, 102, 241, 0.08)' : 'rgba(99, 102, 241, 0.04)'
                    e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.2)'
                    e.currentTarget.style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'
                    e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: `${activity.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: activity.color,
                    fontSize: '22px',
                    flexShrink: 0,
                  }}>
                    {activity.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>{activity.title}</span>
                      <span style={{
                        padding: '3px 10px',
                        borderRadius: '10px',
                        background: `${activity.color}15`,
                        color: activity.color,
                        fontSize: '11px',
                        fontWeight: 600,
                      }}>{activity.tag}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ClockCircleOutlined style={{ fontSize: '12px', color: theme.text.secondary }} />
                      <span style={{ fontSize: '13px', color: theme.text.secondary }}>{activity.time}</span>
                      <span style={{ color: theme.border.light }}>|</span>
                      <span style={{ fontSize: '13px', color: theme.text.secondary }}>{activity.type}</span>
                    </div>
                  </div>
                  <RightOutlined style={{ color: theme.text.secondary, fontSize: '14px', opacity: 0.5 }} />
                </div>
              ))}
            </div>
          </div>
        </Col>

        {/* 快捷入口 */}
        <Col xs={24} lg={12}>
          <div 
            className="card-enter hover-lift"
            style={{
              background: theme.background.paper,
              borderRadius: '20px',
              padding: '32px',
              boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
            }}
          >
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ color: theme.text.primary, margin: '0 0 4px 0', fontSize: '18px', fontWeight: 700 }}>快捷入口</h3>
              <p style={{ color: theme.text.secondary, fontSize: '13px', margin: 0 }}>常用功能快速访问</p>
            </div>
            
            <Row gutter={[16, 16]}>
              {quickActions.map((item, index) => (
                <Col span={12} key={index}>
                  <div
                    style={{
                      padding: '24px',
                      borderRadius: '16px',
                      background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      border: '2px solid transparent',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${item.color}40`
                      e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)'
                      e.currentTarget.style.boxShadow = `0 12px 30px ${item.color}20`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'transparent'
                      e.currentTarget.style.transform = 'translateY(0) scale(1)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    {/* 背景光晕 */}
                    <div style={{
                      position: 'absolute',
                      top: '-50%',
                      right: '-50%',
                      width: '150px',
                      height: '150px',
                      background: `radial-gradient(circle, ${item.color}15 0%, transparent 70%)`,
                      opacity: 0,
                      transition: 'opacity 0.3s',
                    }} className="hover-glow" />
                    
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <div style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '14px',
                        background: item.gradient || `linear-gradient(135deg, ${item.color}, ${item.color}80)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '24px',
                        boxShadow: `0 8px 20px ${item.color}40`,
                      }}>
                        {item.icon}
                      </div>
                      {item.badge && (
                        <Badge 
                          count={item.badge} 
                          style={{ 
                            backgroundColor: item.color,
                            boxShadow: `0 2px 8px ${item.color}50`,
                          }} 
                        />
                      )}
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: theme.text.primary, marginBottom: '6px' }}>{item.title}</div>
                    <div style={{ fontSize: '13px', color: theme.text.secondary, lineHeight: 1.5 }}>{item.desc}</div>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default AdminDashboard
