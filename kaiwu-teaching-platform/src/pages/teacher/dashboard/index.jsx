import { useState, useEffect } from 'react'
import { Row, Col, Progress, Tag, Avatar, Badge } from 'antd'
import { BookOutlined, TeamOutlined, FileTextOutlined, CheckCircleOutlined, EditOutlined, ClockCircleOutlined, CalendarOutlined, RightOutlined, FireOutlined, StarOutlined, ThunderboltOutlined, RiseOutlined, ArrowUpOutlined, MoreOutlined, CheckOutlined, HourglassOutlined } from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'

const TeacherDashboard = () => {
  const { theme, isDark } = useTheme()
  const [hoveredCard, setHoveredCard] = useState(null)
  const [animatedValues, setAnimatedValues] = useState({})

  useEffect(() => {
    const targets = { 0: 5, 1: 128, 2: 23, 3: 156 }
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
    { title: '我的课程', value: 5, icon: <BookOutlined />, color: '#6366F1', gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)', subtitle: '本学期授课', badge: null },
    { title: '学生人数', value: 128, icon: <TeamOutlined />, color: '#10B981', gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)', subtitle: '总计学生', badge: null },
    { title: '待批阅', value: 23, icon: <EditOutlined />, color: '#F59E0B', gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)', subtitle: '任务/试卷', badge: 5 },
    { title: '已完成', value: 156, icon: <CheckCircleOutlined />, color: '#EC4899', gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)', subtitle: '已批阅', badge: null },
  ]

  const todayCourses = [
    { time: '08:00-09:40', name: '数控加工技术', class: '数控2301班', classroom: '实训楼A301', status: 'completed', students: 35 },
    { time: '10:00-11:40', name: '机械制图', class: '机制2302班', classroom: '教学楼B205', status: 'ongoing', students: 42 },
    { time: '14:00-15:40', name: 'CAD/CAM技术', class: '数控2302班', classroom: '机房C301', status: 'upcoming', students: 38 },
  ]

  const pendingTasks = [
    { title: '数控加工实训报告', course: '数控加工技术', class: '数控2301班', count: 12, deadline: '今天 18:00', type: '实训任务', progress: 75, urgent: true },
    { title: '机械制图作业', course: '机械制图', class: '机制2302班', count: 8, deadline: '明天 12:00', type: '普通任务', progress: 30, urgent: false },
    { title: '期中考试试卷', course: '数控加工技术', class: '数控2301班', count: 35, deadline: '3天后', type: '试卷', progress: 0, urgent: false },
    { title: 'G代码编程练习', course: '数控加工技术', class: '数控2302班', count: 20, deadline: '5天后', type: '练习题', progress: 50, urgent: false },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#10B981'
      case 'ongoing': return '#6366F1'
      case 'upcoming': return '#F59E0B'
      default: return '#6B7280'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return '已完成'
      case 'ongoing': return '进行中'
      case 'upcoming': return '待开始'
      default: return '未知'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckOutlined />
      case 'ongoing': return <FireOutlined />
      case 'upcoming': return <HourglassOutlined />
      default: return <ClockCircleOutlined />
    }
  }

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
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
          50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.5); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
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
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }
      `}</style>

      {/* 头部欢迎区 */}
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
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />
        
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{
                padding: '8px 16px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.1))',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                color: '#10B981',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <StarOutlined />
                今日有3节课
              </div>
              <div style={{
                padding: '8px 16px',
                borderRadius: '20px',
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                color: '#F59E0B',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <FireOutlined />
                待批阅 23 项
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
              教师工作台
            </h1>
            <p style={{ fontSize: '16px', color: theme.text.secondary, margin: 0, maxWidth: '600px', lineHeight: 1.6 }}>
              欢迎回来，张老师！今日课程安排紧凑，共有 <span style={{ color: '#F59E0B', fontWeight: 700 }}>23</span> 项任务待批阅，请合理安排时间。
            </p>
          </div>
          
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.1))',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            color: '#10B981',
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
                {card.badge && (
                  <Badge 
                    count={card.badge} 
                    style={{ 
                      backgroundColor: card.color,
                      boxShadow: `0 2px 8px ${card.color}50`,
                    }} 
                  />
                )}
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
        {/* 今日课程 */}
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
                <h3 style={{ color: theme.text.primary, margin: '0 0 4px 0', fontSize: '18px', fontWeight: 700 }}>今日课程</h3>
                <p style={{ color: theme.text.secondary, fontSize: '13px', margin: 0 }}>2024年3月15日 星期五</p>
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
                cursor: 'pointer',
              }}>
                <CalendarOutlined />
                查看课表
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {todayCourses.map((course, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '20px',
                    borderRadius: '16px',
                    background: course.status === 'ongoing'
                      ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(139, 92, 246, 0.04) 100%)'
                      : isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    border: course.status === 'ongoing' 
                      ? '1px solid rgba(99, 102, 241, 0.3)' 
                      : `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    if (course.status !== 'ongoing') {
                      e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (course.status !== 'ongoing') {
                      e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'
                    }
                  }}
                >
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '14px',
                    background: getStatusColor(course.status) + '15',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: getStatusColor(course.status),
                    flexShrink: 0,
                  }}>
                    <div style={{ fontSize: '18px', marginBottom: '2px' }}>
                      {getStatusIcon(course.status)}
                    </div>
                    <div style={{ fontSize: '11px', fontWeight: 600 }}>
                      {getStatusText(course.status)}
                    </div>
                  </div>
                  
                  <div style={{ flex: 1, marginLeft: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '16px', fontWeight: 700, color: theme.text.primary }}>{course.name}</span>
                      {course.status === 'ongoing' && (
                        <span style={{
                          padding: '3px 10px',
                          borderRadius: '10px',
                          background: 'rgba(99, 102, 241, 0.15)',
                          color: '#6366F1',
                          fontSize: '11px',
                          fontWeight: 600,
                        }}>进行中</span>
                      )}
                    </div>
                    <div style={{ fontSize: '13px', color: theme.text.secondary, display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <ClockCircleOutlined style={{ fontSize: '12px' }} />
                        {course.time}
                      </span>
                      <span style={{ color: theme.border.light }}>|</span>
                      <span>{course.class}</span>
                      <span style={{ color: theme.border.light }}>|</span>
                      <span>{course.classroom}</span>
                    </div>
                  </div>
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '20px',
                    background: getStatusColor(course.status) + '15',
                    color: getStatusColor(course.status),
                    fontSize: '13px',
                    fontWeight: 600,
                  }}>
                    <TeamOutlined />
                    {course.students}人
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Col>

        {/* 待批阅任务 */}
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
                <h3 style={{ color: theme.text.primary, margin: '0 0 4px 0', fontSize: '18px', fontWeight: 700 }}>待批阅任务</h3>
                <p style={{ color: theme.text.secondary, fontSize: '13px', margin: 0 }}>按优先级排序</p>
              </div>
              <div style={{
                padding: '8px 16px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.05))',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                color: '#F59E0B',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}>
                <EditOutlined />
                去批阅
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {pendingTasks.map((task, index) => (
                <div
                  key={index}
                  style={{
                    padding: '20px',
                    borderRadius: '16px',
                    background: task.urgent
                      ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(245, 158, 11, 0.02) 100%)'
                      : isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    border: task.urgent 
                      ? '1px solid rgba(245, 158, 11, 0.3)' 
                      : `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'}`,
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(4px)'
                    if (!task.urgent) {
                      e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)'
                    if (!task.urgent) {
                      e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>{task.title}</span>
                        {task.urgent && (
                          <span style={{
                            padding: '3px 10px',
                            borderRadius: '10px',
                            background: 'rgba(245, 158, 11, 0.15)',
                            color: '#F59E0B',
                            fontSize: '11px',
                            fontWeight: 600,
                          }}>即将截止</span>
                        )}
                      </div>
                      <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                        {task.course} · {task.class}
                      </div>
                    </div>
                    <div style={{
                      padding: '10px 18px',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                      color: '#6366F1',
                      fontWeight: 800,
                      fontSize: '16px',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                    }}>
                      {task.count} <span style={{ fontSize: '12px', fontWeight: 500 }}>份</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ 
                        height: '6px', 
                        borderRadius: '3px', 
                        background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                        overflow: 'hidden',
                      }}>
                        <div style={{
                          height: '100%',
                          width: `${task.progress}%`,
                          background: task.urgent 
                            ? 'linear-gradient(90deg, #F59E0B, #FBBF24)'
                            : 'linear-gradient(90deg, #6366F1, #8B5CF6)',
                          borderRadius: '3px',
                          transition: 'width 1s ease-out',
                        }} />
                      </div>
                    </div>
                    <div style={{ 
                      fontSize: '12px', 
                      color: task.urgent ? '#F59E0B' : theme.text.secondary,
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}>
                      {task.deadline}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>

      {/* 底部快捷入口 */}
      <Row gutter={[24, 24]}>
        <Col xs={24}>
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
                <h3 style={{ color: theme.text.primary, margin: '0 0 4px 0', fontSize: '18px', fontWeight: 700 }}>快捷操作</h3>
                <p style={{ color: theme.text.secondary, fontSize: '13px', margin: 0 }}>常用教学功能快速访问</p>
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
            
            <Row gutter={[16, 16]}>
              {[
                { title: '发布任务', icon: <FileTextOutlined />, color: '#6366F1', desc: '创建新的教学任务' },
                { title: '批阅作业', icon: <EditOutlined />, color: '#10B981', desc: '查看待批阅列表', badge: 23 },
                { title: '成绩录入', icon: <CheckCircleOutlined />, color: '#F59E0B', desc: '批量录入学生成绩' },
                { title: '课程资料', icon: <BookOutlined />, color: '#EC4899', desc: '管理课程相关资料' },
                { title: '学生考勤', icon: <TeamOutlined />, color: '#8B5CF6', desc: '查看学生出勤情况' },
                { title: '教学日历', icon: <CalendarOutlined />, color: '#06B6D4', desc: '查看教学安排' },
              ].map((item, index) => (
                <Col xs={24} sm={12} md={8} lg={4} key={index}>
                  <div
                    style={{
                      padding: '24px',
                      borderRadius: '16px',
                      background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      border: '2px solid transparent',
                      textAlign: 'center',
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
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'center',
                      marginBottom: '16px',
                      position: 'relative',
                    }}>
                      <div style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '16px',
                        background: `linear-gradient(135deg, ${item.color}, ${item.color}80)`,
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
                        <div style={{
                          position: 'absolute',
                          top: '-4px',
                          right: 'calc(50% - 36px)',
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          background: '#EF4444',
                          color: 'white',
                          fontSize: '11px',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)',
                        }}>
                          {item.badge}
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: theme.text.primary, marginBottom: '6px' }}>{item.title}</div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary }}>{item.desc}</div>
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

export default TeacherDashboard
