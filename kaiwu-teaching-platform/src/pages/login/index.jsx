import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Input, message, Checkbox } from 'antd'
import { 
  BookFilled, 
  CheckCircleFilled, 
  DatabaseFilled, 
  LockOutlined, 
  LoginOutlined, 
  SafetyOutlined, 
  ToolFilled, 
  UserOutlined
} from '@ant-design/icons'
import { useAuthStore } from '@/stores/auth'

const Login = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [captcha, setCaptcha] = useState('8K3M')
  const [rememberMe, setRememberMe] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuthStore()

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    let result = ''
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setCaptcha(result)
  }

  useEffect(() => {
    generateCaptcha()
  }, [])

  const detectRole = (username) => {
    if (username.startsWith('admin') || username.startsWith('jw')) {
      return 'admin'
    } else if (username.startsWith('t') || username.startsWith('teacher')) {
      return 'teacher'
    } else {
      return 'student'
    }
  }

  const handleSubmit = async (values) => {
    if (values.captcha?.toUpperCase() !== captcha) {
      message.error('验证码错误')
      generateCaptcha()
      form.setFieldValue('captcha', '')
      return
    }

    setLoading(true)
    
    setTimeout(() => {
      const detectedRole = detectRole(values.username)
      
      let userData = {
        id: '1',
        role: detectedRole,
        avatar: null,
      }
      
      if (detectedRole === 'admin') {
        userData.name = '张管理员'
      } else if (detectedRole === 'teacher') {
        userData.name = '李教师'
      } else if (detectedRole === 'student') {
        userData.name = '王同学'
        userData.studentId = '2023001'
        userData.class = '机械2301班'
      }
      
      login(userData)
      message.success('登录成功！')
      
      if (detectedRole === 'admin') {
        navigate('/admin/dashboard')
      } else if (detectedRole === 'teacher') {
        navigate('/teacher/dashboard')
      } else if (detectedRole === 'student') {
        navigate('/student/dashboard')
      }
      
      setLoading(false)
    }, 800)
  }

  const features = [
    {
      icon: <BookFilled />,
      title: '产教深度融合',
      desc: '教学任务与生产工单无缝对接',
      color: '#3b82f6'
    },
    {
      icon: <DatabaseFilled />,
      title: '数据驱动教学',
      desc: '设备数据实时采集，成绩客观评定',
      color: '#10b981'
    },
    {
      icon: <ToolFilled />,
      title: '资源智能调度',
      desc: '教室设备刀具统一管理与分配',
      color: '#f59e0b'
    },
    {
      icon: <CheckCircleFilled />,
      title: '全流程数字化',
      desc: '从教学到生产的完整闭环管理',
      color: '#ef4444'
    }
  ]

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* 全局CSS动画 */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(200%) skewX(-15deg); }
        }
        .feature-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
        }
        .input-focus:focus {
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1) !important;
        }
      `}</style>

      {/* 背景光晕 */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 60%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'pulse 4s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 60%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'pulse 4s ease-in-out infinite 2s',
      }} />

      {/* 左侧品牌区域 */}
      <div style={{
        flex: 1.2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '60px 80px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Logo */}
        <div style={{ marginBottom: '60px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '20px',
          }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              fontWeight: 'bold',
              color: 'white',
              boxShadow: '0 10px 30px -5px rgba(99, 102, 241, 0.5)',
            }}>
              开
            </div>
            <div>
              <h1 style={{ 
                fontSize: '28px', 
                fontWeight: '700', 
                color: 'white',
                margin: 0,
                letterSpacing: '-0.5px',
              }}>
                开物教学实训平台
              </h1>
              <p style={{ 
                fontSize: '13px', 
                color: '#94a3b8',
                margin: '4px 0 0 0',
                letterSpacing: '0.5px',
              }}>
                Kaiwu Teaching & Training Platform
              </p>
            </div>
          </div>
          <p style={{ 
            fontSize: '15px', 
            color: '#64748b',
            maxWidth: '420px',
            lineHeight: 1.7,
            margin: 0,
          }}>
            产教融合一体化教学实训管理系统，连接教学与生产，实现数据驱动的智慧教育
          </p>
        </div>

        {/* 特性卡片 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
          maxWidth: '480px',
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              style={{
                padding: '20px',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                backdropFilter: 'blur(10px)',
                cursor: 'default',
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px',
                fontSize: '18px',
                color: 'white',
                boxShadow: `0 8px 20px ${feature.color}30`,
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: '14px',
                fontWeight: '600',
                color: 'white',
                margin: '0 0 6px 0',
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: '12px',
                color: '#64748b',
                margin: 0,
                lineHeight: 1.5,
              }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 统计数据 */}
        <div style={{
          display: 'flex',
          gap: '40px',
          marginTop: '48px',
          paddingTop: '32px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          {[
            { value: '50+', label: '合作院校' },
            { value: '10,000+', label: '在校学生' },
            { value: '99.9%', label: '系统稳定性' },
          ].map((stat, index) => (
            <div key={index}>
              <div style={{ 
                fontSize: '24px', 
                fontWeight: '700',
                color: 'white',
                marginBottom: '4px',
              }}>
                {stat.value}
              </div>
              <div style={{ color: '#64748b', fontSize: '12px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 右侧登录表单 */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* 表单光晕背景 */}
        <div style={{
          position: 'absolute',
          right: '20%',
          top: '40%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          zIndex: -1,
        }} />

        <div style={{
          width: '100%',
          maxWidth: '400px',
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '24px',
          padding: '40px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        }}>
          {/* 标题 */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: 'white',
              margin: '0 0 8px 0',
            }}>
              欢迎回来
            </h2>
            <p style={{ 
              color: '#64748b', 
              fontSize: '14px',
              margin: 0,
            }}>
              请登录您的账号继续使用
            </p>
          </div>

          <Form
            form={form}
            onFinish={handleSubmit}
            layout="vertical"
          >
            {/* 用户名 */}
            <Form.Item
              name="username"
              rules={[{ required: true, message: '请输入用户名' }]}
              style={{ marginBottom: '20px' }}
            >
              <div>
                <label style={{
                  display: 'block',
                  color: '#94a3b8',
                  fontSize: '13px',
                  marginBottom: '8px',
                  fontWeight: '500',
                }}>
                  用户名
                </label>
                <Input
                  prefix={<UserOutlined style={{ color: '#64748b', fontSize: '16px' }} />}
                  placeholder="请输入用户名 / 工号 / 学号"
                  className="input-focus"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    height: '48px',
                    color: 'white',
                    fontSize: '14px',
                    transition: 'all 0.2s',
                  }}
                />
              </div>
            </Form.Item>

            {/* 密码 */}
            <Form.Item
              name="password"
              rules={[{ required: true, message: '请输入密码' }]}
              style={{ marginBottom: '20px' }}
            >
              <div>
                <label style={{
                  display: 'block',
                  color: '#94a3b8',
                  fontSize: '13px',
                  marginBottom: '8px',
                  fontWeight: '500',
                }}>
                  密码
                </label>
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#64748b', fontSize: '16px' }} />}
                  placeholder="请输入登录密码"
                  className="input-focus"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    height: '48px',
                    color: 'white',
                    fontSize: '14px',
                    transition: 'all 0.2s',
                  }}
                />
              </div>
            </Form.Item>

            {/* 验证码 */}
            <Form.Item
              name="captcha"
              rules={[{ required: true, message: '请输入验证码' }]}
              style={{ marginBottom: '20px' }}
            >
              <div>
                <label style={{
                  display: 'block',
                  color: '#94a3b8',
                  fontSize: '13px',
                  marginBottom: '8px',
                  fontWeight: '500',
                }}>
                  验证码
                </label>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Input
                    prefix={<SafetyOutlined style={{ color: '#64748b', fontSize: '16px' }} />}
                    placeholder="请输入验证码"
                    className="input-focus"
                    maxLength={4}
                    style={{
                      flex: 1,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      height: '48px',
                      color: 'white',
                      fontSize: '14px',
                      transition: 'all 0.2s',
                    }}
                  />
                  <div
                    onClick={generateCaptcha}
                    style={{
                      padding: '0 20px',
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontFamily: 'monospace',
                      fontSize: '18px',
                      letterSpacing: '6px',
                      color: 'white',
                      fontWeight: '600',
                      minWidth: '100px',
                      boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
                      transition: 'all 0.2s',
                    }}
                  >
                    {captcha}
                  </div>
                </div>
              </div>
            </Form.Item>

            {/* 记住密码和忘记密码 */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px',
            }}>
              <Checkbox 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ color: '#64748b' }}
              >
                记住密码
              </Checkbox>
              <a href="#" style={{
                color: '#6366f1',
                fontSize: '13px',
                textDecoration: 'none',
                fontWeight: '500',
              }}>
                忘记密码?
              </a>
            </div>

            {/* 登录按钮 */}
            <Form.Item style={{ marginBottom: 0 }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  border: 'none',
                  fontSize: '15px',
                  fontWeight: '600',
                  color: 'white',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1,
                  boxShadow: '0 8px 30px rgba(99, 102, 241, 0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '50%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                  animation: 'shimmer 2.5s infinite',
                  pointerEvents: 'none',
                }} />
                <LoginOutlined style={{ fontSize: '16px' }} />
                {loading ? '登录中...' : '立即登录'}
              </button>
            </Form.Item>
          </Form>

          <p style={{
            textAlign: 'center',
            color: '#475569',
            fontSize: '12px',
            marginTop: '24px',
          }}>
            演示账号: <span style={{ color: '#64748b' }}>admin</span> / <span style={{ color: '#64748b' }}>123456</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
