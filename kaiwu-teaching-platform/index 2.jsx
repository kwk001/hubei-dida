import { useState, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { Button, Form, Input, message } from 'antd'
import {
  BookFilled,
  CheckCircleFilled,
  DatabaseFilled,
  LockOutlined,
  LoginOutlined,
  SafetyOutlined,
  ToolFilled,
  UserOutlined,
} from '@ant-design/icons'
import { motion } from 'framer-motion'
import { useAuthStore } from '../../stores/auth'

const Login = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState('admin')
  const [captcha, setCaptcha] = useState('8K3M')
  const navigate = useNavigate()
  const { login } = useAuthStore()

  // 生成随机验证码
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

  const handleSubmit = async (values) => {
    // 验证码校验
    if (values.captcha?.toUpperCase() !== captcha) {
      message.error('验证码错误')
      generateCaptcha()
      form.setFieldValue('captcha', '')
      return
    }

    setLoading(true)
    
    setTimeout(() => {
      let userData = {
        id: '1',
        role: role,
        avatar: null,
      }
      
      if (role === 'admin') {
        userData.name = '张管理员'
      } else if (role === 'teacher') {
        userData.name = '李教师'
      } else if (role === 'student') {
        userData.name = '王同学'
        userData.studentId = '2023001'
        userData.class = '机械2301班'
      }
      
      login(userData)
      message.success('登录成功！')
      
      if (role === 'admin') {
        navigate('/admin/dashboard')
      } else if (role === 'teacher') {
        navigate('/teacher/dashboard')
      } else if (role === 'student') {
        navigate('/student/dashboard')
      }
      
      setLoading(false)
    }, 800)
  }

  const features = [
    {
      icon: <BookFilled className="text-xl" />,
      title: '产教深度融合',
      desc: '教学任务与生产工单无缝对接',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: <DatabaseFilled className="text-xl" />,
      title: '数据驱动教学',
      desc: '设备数据实时采集，成绩客观评定',
      color: 'from-emerald-500 to-teal-600'
    },
    {
      icon: <ToolFilled className="text-xl" />,
      title: '资源智能调度',
      desc: '教室设备刀具统一管理与分配',
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: <CheckCircleFilled className="text-xl" />,
      title: '全流程数字化',
      desc: '从教学到生产的完整闭环管理',
      color: 'from-rose-500 to-pink-600'
    }
  ]

  const roleConfig = {
    admin: { label: '教务管理', color: '#6366f1', desc: '系统管理与数据监控' },
    teacher: { label: '教师', color: '#14b8a6', desc: '教学管理与成绩评定' },
    student: { label: '学生', color: '#f59e0b', desc: '课程学习与实训任务' }
  }

  return (
    <div className="min-h-screen w-full flex relative overflow-hidden bg-[#0f172a]">
      {/* 动态背景 */}
      <div className="absolute inset-0 overflow-hidden">
        {/* 渐变光晕 */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-600/10 rounded-full blur-[150px]" />
        
        {/* 网格背景 */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        
        {/* 浮动粒子 */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* 左侧品牌区域 */}
      <motion.div 
        className="hidden lg:flex flex-1 flex-col justify-center px-16 relative z-10"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Logo区域 */}
        <div className="mb-12">
          <motion.div 
            className="flex items-center gap-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
              <span className="text-white font-bold text-3xl tracking-tight">开</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white tracking-tight">
                开物教学实训平台
              </h1>
              <p className="text-slate-400 mt-1 text-lg">Kaiwu Teaching & Training Platform</p>
            </div>
          </motion.div>
          
          <motion.p 
            className="text-slate-400 text-lg max-w-lg leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            产教融合一体化教学实训管理系统，连接教学与生产，实现数据驱动的智慧教育
          </motion.p>
        </div>

        {/* 特性卡片 */}
        <div className="grid grid-cols-2 gap-4 max-w-xl">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-default"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-3 shadow-lg group-hover:shadow-xl transition-shadow`}>
                {feature.icon}
              </div>
              <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* 底部统计 */}
        <motion.div 
          className="flex gap-12 mt-12 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          {[
            { value: '50+', label: '合作院校' },
            { value: '10,000+', label: '在校学生' },
            { value: '99.9%', label: '系统稳定性' },
          ].map((stat, index) => (
            <div key={index}>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* 右侧登录表单 */}
      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <motion.div 
          className="w-full max-w-md"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* 登录卡片 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
            {/* 卡片头部 */}
            <div className="px-8 pt-8 pb-6 border-b border-white/10 relative overflow-hidden">
              {/* 装饰背景 */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/20 to-transparent rounded-bl-full" />
              
              <motion.div 
                className="lg:hidden flex items-center gap-3 mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <span className="text-white font-bold text-xl">开</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">开物教学实训平台</h2>
                  <p className="text-slate-400 text-sm">产教融合一体化系统</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative z-10"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-1 h-6 bg-gradient-to-b from-indigo-400 to-purple-500 rounded-full" />
                  <h2 className="text-2xl font-bold text-white tracking-wide">欢迎回来</h2>
                </div>
                <p className="text-slate-400 text-sm pl-4">请选择您的身份，开启教学实训之旅</p>
              </motion.div>
            </div>

            {/* 表单区域 */}
            <div className="p-8">
              <Form
                form={form}
                onFinish={handleSubmit}
                layout="vertical"
                size="large"
              >
                {/* 角色选择 */}
                <Form.Item className="mb-6">
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(roleConfig).map(([key, config]) => (
                      <motion.button
                        key={key}
                        type="button"
                        onClick={() => setRole(key)}
                        className={`group relative p-4 rounded-2xl border transition-all duration-300 text-left overflow-hidden ${
                          role === key 
                            ? 'border-white/40 bg-gradient-to-br from-white/15 to-white/5 shadow-lg shadow-white/5' 
                            : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/8'
                        }`}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {/* 选中状态光晕 */}
                        {role === key && (
                          <div 
                            className="absolute inset-0 opacity-30 blur-xl transition-opacity"
                            style={{ background: `radial-gradient(circle at 30% 30%, ${config.color}, transparent 70%)` }}
                          />
                        )}
                        
                        <div className="relative z-10">
                          {/* 图标区域 */}
                          <div 
                            className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 ${
                              role === key ? 'shadow-lg' : 'group-hover:scale-110'
                            }`}
                            style={{ 
                              background: role === key 
                                ? `linear-gradient(135deg, ${config.color}, ${config.color}dd)` 
                                : 'rgba(255,255,255,0.1)'
                            }}
                          >
                            {key === 'admin' && <span className="text-white text-lg">⚙</span>}
                            {key === 'teacher' && <span className="text-white text-lg">👨‍🏫</span>}
                            {key === 'student' && <span className="text-white text-lg">🎓</span>}
                          </div>
                          
                          {/* 文字区域 */}
                          <div className="text-white font-semibold text-sm mb-1">{config.label}</div>
                          <div className="text-slate-400 text-xs leading-relaxed hidden sm:block">{config.desc}</div>
                        </div>
                        
                        {/* 选中指示器 */}
                        {role === key && (
                          <motion.div
                            layoutId="activeRoleIndicator"
                            className="absolute bottom-0 left-0 right-0 h-1 rounded-full"
                            style={{ background: config.color }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                          />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </Form.Item>

                {/* 表单区域容器 */}
                <div className="space-y-4">
                  {/* 用户名 */}
                  <Form.Item
                    name="username"
                    rules={[{ required: true, message: '请输入用户名' }]}
                    className="mb-0"
                  >
                    <div className="group">
                      <label className="block text-slate-300 text-sm mb-2 font-medium">
                        用户名
                      </label>
                      <Input
                        prefix={
                          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mr-2">
                            <UserOutlined className="text-slate-300" />
                          </div>
                        }
                        placeholder="请输入用户名 / 工号 / 学号"
                        className="h-12 bg-white/5 border-white/10 text-white placeholder:text-slate-500 rounded-xl hover:border-white/30 focus:border-indigo-400 transition-all duration-300 hover:bg-white/8"
                        style={{ 
                          background: 'rgba(255,255,255,0.05)',
                          paddingLeft: '4px'
                        }}
                      />
                    </div>
                  </Form.Item>

                  {/* 密码 */}
                  <Form.Item
                    name="password"
                    rules={[{ required: true, message: '请输入密码' }]}
                    className="mb-0"
                  >
                    <div className="group">
                      <label className="block text-slate-300 text-sm mb-2 font-medium">
                        密码
                      </label>
                      <Input.Password
                        prefix={
                          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mr-2">
                            <LockOutlined className="text-slate-300" />
                          </div>
                        }
                        placeholder="请输入登录密码"
                        className="h-12 bg-white/5 border-white/10 text-white placeholder:text-slate-500 rounded-xl hover:border-white/30 focus:border-indigo-400 transition-all duration-300 hover:bg-white/8"
                        style={{ 
                          background: 'rgba(255,255,255,0.05)',
                          paddingLeft: '4px'
                        }}
                        iconRender={(visible) => (
                          <span className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                            {visible ? '👁' : '👁‍🗨'}
                          </span>
                        )}
                      />
                    </div>
                  </Form.Item>

                  {/* 验证码 */}
                  <Form.Item
                    name="captcha"
                    rules={[{ required: true, message: '请输入验证码' }]}
                    className="mb-0"
                  >
                    <div className="group">
                      <label className="block text-slate-300 text-sm mb-2 font-medium">
                        验证码
                      </label>
                      <div className="flex gap-3">
                        <Input
                          prefix={
                            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mr-2">
                              <SafetyOutlined className="text-slate-300" />
                            </div>
                          }
                          placeholder="请输入验证码"
                          className="h-12 bg-white/5 border-white/10 text-white placeholder:text-slate-500 rounded-xl hover:border-white/30 focus:border-indigo-400 transition-all duration-300 hover:bg-white/8 flex-1"
                          style={{ 
                            background: 'rgba(255,255,255,0.05)',
                            paddingLeft: '4px'
                          }}
                          maxLength={4}
                        />
                        <motion.div 
                          className="h-12 px-5 bg-gradient-to-br from-indigo-500/30 via-purple-500/30 to-pink-500/30 border border-white/30 rounded-xl flex items-center justify-center cursor-pointer select-none min-w-[110px] relative overflow-hidden group"
                          onClick={generateCaptcha}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          title="点击刷新验证码"
                        >
                          {/* 光效背景 */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                          <span className="text-white font-mono text-lg tracking-[0.25em] font-bold relative z-10" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                            {captcha}
                          </span>
                        </motion.div>
                      </div>
                    </div>
                  </Form.Item>
                </div>

                {/* 记住密码和忘记密码 */}
                <div className="flex items-center justify-between mt-4 mb-6">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-white/30 bg-white/10 text-indigo-500 focus:ring-indigo-500/50" />
                    <span className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">记住密码</span>
                  </label>
                  <motion.a 
                    href="#" 
                    className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
                    whileHover={{ x: 2 }}
                  >
                    忘记密码?
                  </motion.a>
                </div>

                {/* 登录按钮 */}
                <Form.Item className="mb-0">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="primary"
                      htmlType="submit"
                      loading={loading}
                      className="w-full h-12 rounded-xl text-base font-semibold border-0 shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${roleConfig[role].color} 0%, ${roleConfig[role].color}dd 100%)`,
                        boxShadow: `0 8px 32px ${roleConfig[role].color}40`,
                      }}
                      icon={<LoginOutlined />}
                    >
                      {loading ? '登录中...' : '立即登录'}
                    </Button>
                  </motion.div>
                </Form.Item>
              </Form>

              {/* 演示账号提示 */}
              <div className="mt-6 text-center">
                <span className="text-slate-500 text-sm">
                  演示账号: <span className="text-slate-400 font-medium">admin</span> / <span className="text-slate-400 font-medium">123456</span>
                </span>
              </div>
            </div>
          </div>

          {/* 底部版权 */}
          <motion.p 
            className="text-center text-slate-500 text-xs mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            © 2026 开物教学实训平台 · 产教融合一体化解决方案
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}

export default Login
