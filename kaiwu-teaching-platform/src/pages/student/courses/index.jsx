import { useState, useEffect, useRef } from 'react'
import {
  Table,
  Button,
  Tag,
  Space,
  Input,
  Modal,
  message,
  Card,
  Row,
  Col,
  Form,
  Select,
  Progress,
  Badge,
  Tooltip,
  Empty,
  Popconfirm,
  DatePicker
} from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  DownOutlined,
  UpOutlined,
  BookFilled,
  PlayCircleFilled,
  PlayCircleOutlined,
  CheckCircleFilled,
  ClockCircleFilled,
  TrophyFilled,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  ReadOutlined,
  HourglassFilled,
  StarFilled,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker

// 使用自定义Hook实现数字动画
const useAnimatedNumber = (endValue, duration = 1500) => {
  const [displayValue, setDisplayValue] = useState(0)
  const startTimeRef = useRef(null)
  const startValueRef = useRef(0)

  useEffect(() => {
    const animate = (currentTime) => {
      if (!startTimeRef.current) {
        startTimeRef.current = currentTime
        startValueRef.current = displayValue
      }

      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)

      // 使用easeOutQuart缓动函数
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = Math.floor(startValueRef.current + (endValue - startValueRef.current) * easeOutQuart)

      setDisplayValue(currentValue)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)

    return () => {
      startTimeRef.current = null
    }
  }, [endValue, duration])

  return displayValue
}

// 统计卡片组件
const StatCard = ({ title, value, suffix, icon, color, trend, trendUp, isDark }) => (
  <Card
    className="stat-card"
    style={{
      borderRadius: '16px',
      border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
      background: isDark
        ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%)'
        : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      boxShadow: isDark
        ? '0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
        : '0 4px 20px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)',
      height: '100%',
      position: 'relative',
      overflow: 'hidden'
    }}
    bodyStyle={{ padding: '20px' }}
  >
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
        border: `1px solid ${color}30`
      }}>
        {icon}
      </div>
    </div>
  </Card>
)

const MyCourses = () => {
  const { theme, isDark } = useTheme()
  const [searchForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isFilterExpanded, setIsFilterExpanded] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const [form] = Form.useForm()
  const [viewMode, setViewMode] = useState('all')

  // 统计数据
  const stats = {
    totalCourses: 12,
    inProgress: 4,
    completed: 6,
    notStarted: 2,
    totalHours: 128,
    avgProgress: 68
  }

  // 使用动画数字
  const animatedStats = {
    totalCourses: useAnimatedNumber(stats.totalCourses),
    inProgress: useAnimatedNumber(stats.inProgress),
    completed: useAnimatedNumber(stats.completed),
    avgProgress: useAnimatedNumber(stats.avgProgress)
  }

  // 统计卡片配置
  const statsCards = [
    {
      title: '课程总数',
      value: animatedTotalCourses,
      suffix: '门',
      icon: <BookFilled />,
      color: '#6366F1',
      trend: '+2',
      trendUp: true
    },
    {
      title: '学习中',
      value: animatedInProgress,
      suffix: '门',
      icon: <PlayCircleFilled />,
      color: '#F59E0B',
      trend: '+1',
      trendUp: true
    },
    {
      title: '已完成',
      value: animatedCompleted,
      suffix: '门',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+3',
      trendUp: true
    },
    {
      title: '平均进度',
      value: animatedAvgProgress,
      suffix: '%',
      icon: <TrophyFilled />,
      color: '#8B5CF6',
      trend: '+5',
      trendUp: true
    }
  ]

  // 模拟数据
  const mockData = [
    {
      key: '1',
      courseName: '数控车床编程与操作',
      courseCode: 'CNC-001',
      teacher: '张教授',
      category: '数控技术',
      status: 'inProgress',
      progress: 75,
      totalHours: 48,
      completedHours: 36,
      startDate: '2026-01-15',
      endDate: '2026-06-30',
      lastStudyTime: '2026-03-14 15:30',
      description: '本课程系统讲解数控车床的编程方法和操作技巧，包括G代码、M代码的应用，以及常见零件的加工工艺。',
      chapters: [
        { name: '数控车床基础知识', completed: true },
        { name: 'G代码编程入门', completed: true },
        { name: '轴类零件加工', completed: true },
        { name: '盘类零件加工', completed: false },
        { name: '螺纹加工技术', completed: false },
        { name: '综合实训项目', completed: false }
      ]
    },
    {
      key: '2',
      courseName: '机械制图基础',
      courseCode: 'MECH-101',
      teacher: '李教授',
      category: '机械基础',
      status: 'completed',
      progress: 100,
      totalHours: 32,
      completedHours: 32,
      startDate: '2025-09-01',
      endDate: '2026-01-15',
      lastStudyTime: '2026-01-10 10:00',
      description: '学习机械制图的基本知识和技能，掌握工程图纸的识读和绘制方法。',
      chapters: [
        { name: '制图基本规范', completed: true },
        { name: '投影基础', completed: true },
        { name: '零件图绘制', completed: true },
        { name: '装配图绘制', completed: true }
      ]
    },
    {
      key: '3',
      courseName: 'CAD/CAM技术应用',
      courseCode: 'CAD-201',
      teacher: '王教授',
      category: '计算机辅助设计',
      status: 'inProgress',
      progress: 45,
      totalHours: 40,
      completedHours: 18,
      startDate: '2026-02-01',
      endDate: '2026-07-15',
      lastStudyTime: '2026-03-13 14:20',
      description: '学习CAD/CAM软件的使用，掌握三维建模、数控编程等技能。',
      chapters: [
        { name: 'CAD软件基础', completed: true },
        { name: '二维绘图', completed: true },
        { name: '三维建模', completed: false },
        { name: 'CAM编程基础', completed: false },
        { name: '仿真加工', completed: false }
      ]
    },
    {
      key: '4',
      courseName: '金属材料与热处理',
      courseCode: 'MAT-301',
      teacher: '赵教授',
      category: '材料科学',
      status: 'notStarted',
      progress: 0,
      totalHours: 36,
      completedHours: 0,
      startDate: '2026-03-20',
      endDate: '2026-08-30',
      lastStudyTime: '-',
      description: '了解常用金属材料的性能特点，学习热处理工艺的基本原理和应用。',
      chapters: [
        { name: '金属学基础', completed: false },
        { name: '钢的热处理', completed: false },
        { name: '常用金属材料', completed: false },
        { name: '材料选择与应用', completed: false }
      ]
    },
    {
      key: '5',
      courseName: '数控铣床加工技术',
      courseCode: 'CNC-002',
      teacher: '张教授',
      category: '数控技术',
      status: 'completed',
      progress: 100,
      totalHours: 56,
      completedHours: 56,
      startDate: '2025-09-15',
      endDate: '2026-02-28',
      lastStudyTime: '2026-02-25 16:00',
      description: '系统学习数控铣床的编程与操作，掌握复杂零件的加工工艺。',
      chapters: [
        { name: '数控铣床概述', completed: true },
        { name: '坐标系与编程', completed: true },
        { name: '轮廓加工', completed: true },
        { name: '型腔加工', completed: true },
        { name: '孔加工', completed: true },
        { name: '综合实训', completed: true }
      ]
    }
  ]

  useEffect(() => {
    setData(mockData)
  }, [])

  // 处理查询
  const handleSearch = async () => {
    setLoading(true)
    try {
      const values = await searchForm.validateFields()
      console.log('查询条件:', values)
      message.success('查询成功')
      // 模拟查询
      setTimeout(() => {
        setLoading(false)
      }, 500)
    } catch (error) {
      setLoading(false)
    }
  }

  // 处理重置
  const handleReset = () => {
    searchForm.resetFields()
    setViewMode('all')
    message.success('已重置')
    handleSearch()
  }

  // 处理查看详情
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
  }

  // 处理开始学习
  const handleStudy = (record) => {
    message.info(`开始学习: ${record.courseName}`)
  }

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的数据')
      return
    }
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 条数据吗？`,
      onOk: () => {
        message.success('批量删除成功')
        setSelectedRowKeys([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        课程名称: '示例课程',
        课程代码: 'COURSE-001',
        教师: '张教授',
        课程分类: '数控技术',
        总学时: '48',
        开始日期: '2026-01-15',
        结束日期: '2026-06-30'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '课程模板')
    XLSX.writeFile(wb, '课程导入模板.xlsx')
    message.success('模板下载成功')
  }

  // 处理批量导入
  const handleBatchImport = () => {
    message.info('批量导入功能开发中...')
  }

  // 处理批量导出
  const handleBatchExport = () => {
    const exportData = data.map(item => ({
      '课程名称': item.courseName,
      '课程代码': item.courseCode,
      '教师': item.teacher,
      '课程分类': item.category,
      '状态': item.status === 'inProgress' ? '学习中' : item.status === 'completed' ? '已完成' : '未开始',
      '进度': item.progress + '%',
      '总学时': item.totalHours,
      '已完成学时': item.completedHours,
      '开始日期': item.startDate,
      '结束日期': item.endDate
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '课程数据')
    XLSX.writeFile(wb, `课程数据_${dayjs().format('YYYYMMDD')}.xlsx`)
    message.success('导出成功')
  }

  // 筛选数据
  const filteredData = viewMode === 'all' ? data : data.filter(item => item.status === viewMode)

  // 表格列定义
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 70,
      fixed: 'left',
      render: (_, __, index) => (
        <span style={{ fontWeight: 500, color: theme.text.secondary }}>{index + 1}</span>
      )
    },
    {
      title: '课程名称',
      dataIndex: 'courseName',
      width: 200,
      fixed: 'left',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            color: '#6366F1'
          }}>
            <ReadOutlined />
          </div>
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, fontSize: '14px' }}>{text}</div>
            <div style={{ fontSize: '12px', color: theme.text.secondary }}>{record.courseCode}</div>
          </div>
        </div>
      )
    },
    {
      title: '教师',
      dataIndex: 'teacher',
      width: 120,
      render: (text) => (
        <span style={{ color: theme.text.primary, fontWeight: 500 }}>{text}</span>
      )
    },
    {
      title: '课程分类',
      dataIndex: 'category',
      width: 130,
      render: (text) => (
        <Tag color="blue" style={{ fontSize: '12px', padding: '2px 8px' }}>{text}</Tag>
      )
    },
    {
      title: '学习进度',
      dataIndex: 'progress',
      width: 180,
      render: (progress, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Progress
            percent={progress}
            size="small"
            strokeColor={
              progress === 100 ? '#10B981' :
              progress >= 60 ? '#6366F1' :
              progress >= 30 ? '#F59E0B' : '#EF4444'
            }
            trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
            style={{ flex: 1 }}
          />
          <span style={{
            fontSize: '12px',
            fontWeight: 600,
            color: progress === 100 ? '#10B981' : progress >= 60 ? '#6366F1' : '#F59E0B'
          }}>
            {progress}%
          </span>
        </div>
      )
    },
    {
      title: '学时',
      dataIndex: 'totalHours',
      width: 120,
      render: (total, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ClockCircleFilled style={{ color: '#8B5CF6', fontSize: '14px' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>
            {record.completedHours}/{total}h
          </span>
        </div>
      )
    },
    {
      title: '学习期限',
      dataIndex: 'startDate',
      width: 200,
      render: (start, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: dayjs(record.endDate).isBefore(dayjs()) ? '#EF4444' : '#10B981'
          }} />
          <span style={{ fontSize: '13px', color: theme.text.secondary }}>
            {start} ~ {record.endDate}
          </span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (status) => {
        const statusMap = {
          'notStarted': { text: '未开始', color: '#9CA3AF', bg: isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)', icon: <HourglassFilled /> },
          'inProgress': { text: '学习中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <PlayCircleFilled /> },
          'completed': { text: '已完成', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> }
        }
        const config = statusMap[status] || statusMap['notStarted']
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '20px',
            background: config.bg,
            color: config.color,
            fontSize: '13px',
            fontWeight: 500
          }}>
            {config.icon}
            {config.text}
          </div>
        )
      }
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {record.status !== 'completed' ? (
            <Button
              type="primary"
              size="small"
              icon={<PlayCircleOutlined />}
              onClick={() => handleStudy(record)}
              style={{
                borderRadius: '6px',
                background: record.status === 'notStarted'
                  ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
                  : 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)'
              }}
            >
              {record.status === 'notStarted' ? '开始学习' : '继续学习'}
            </Button>
          ) : (
            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => handleView(record)}
              style={{ color: theme.primary }}
            >
              查看详情
            </Button>
          )}
        </Space>
      )
    }
  ]

  // 行选择配置
  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
    columnWidth: 50
  }

  const [hoveredRow, setHoveredRow] = useState(null)

  return (
    <PageContainer>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, color: theme.text.primary, margin: 0 }}>
          我的课程
        </h1>
        <p style={{ margin: '8px 0 0 0', color: theme.text.secondary, fontSize: '14px' }}>
          管理您的学习课程，跟踪学习进度
        </p>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {statsCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <StatCard {...card} isDark={isDark} />
          </Col>
        ))}
      </Row>

      {/* 筛选模块 */}
      <Card
        style={{
          marginBottom: '24px',
          borderRadius: '16px',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          background: theme.background.paper,
          boxShadow: isDark ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.05)'
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div
          onClick={() => setIsFilterExpanded(!isFilterExpanded)}
          style={{
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            borderBottom: isFilterExpanded ? `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}` : 'none',
            borderRadius: isFilterExpanded ? '16px 16px 0 0' : '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SearchOutlined style={{ color: theme.primary, fontSize: '16px' }} />
            <span style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>筛选条件</span>
          </div>
          {isFilterExpanded ? <UpOutlined style={{ color: theme.text.secondary }} /> : <DownOutlined style={{ color: theme.text.secondary }} />}
        </div>

        {isFilterExpanded && (
          <div style={{ padding: '20px' }}>
            <Form form={searchForm} layout="vertical">
              <Row gutter={[16, 0]}>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><FileTextFilled style={{ marginRight: '6px' }} />课程名称</span>} name="courseName">
                    <Input placeholder="请输入课程名称" allowClear style={{ borderRadius: '8px' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><BookFilled style={{ marginRight: '6px' }} />课程分类</span>} name="category">
                    <Select placeholder="请选择分类" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="数控技术">数控技术</Select.Option>
                      <Select.Option value="机械基础">机械基础</Select.Option>
                      <Select.Option value="计算机辅助设计">计算机辅助设计</Select.Option>
                      <Select.Option value="材料科学">材料科学</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><CheckCircleFilled style={{ marginRight: '6px' }} />学习状态</span>} name="status">
                    <Select placeholder="请选择状态" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="notStarted">未开始</Select.Option>
                      <Select.Option value="inProgress">学习中</Select.Option>
                      <Select.Option value="completed">已完成</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><ClockCircleFilled style={{ marginRight: '6px' }} />学习期限</span>} name="dateRange">
                    <RangePicker style={{ width: '100%', borderRadius: '8px' }} />
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={24} style={{ textAlign: 'right' }}>
                  <Space>
                    <Button
                      icon={<ReloadOutlined />}
                      onClick={handleReset}
                      style={{ borderRadius: '8px' }}
                    >
                      重置
                    </Button>
                    <Button
                      type="primary"
                      icon={<SearchOutlined />}
                      onClick={handleSearch}
                      loading={loading}
                      className="glow-button-primary"
                      style={{
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                        border: 'none'
                      }}
                    >
                      查询
                    </Button>
                  </Space>
                </Col>
              </Row>
            </Form>
          </div>
        )}
      </Card>

      {/* 数据表格 */}
      <Card
        style={{
          borderRadius: '16px',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          background: theme.background.paper,
          boxShadow: isDark ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.05)'
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 批量操作按钮 */}
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <Button
              icon={<DeleteOutlined />}
              disabled={selectedRowKeys.length === 0}
              onClick={handleBatchDelete}
              style={{ borderRadius: '8px' }}
            >
              批量删除
            </Button>
            <Button
              icon={<DownloadOutlined />}
              onClick={handleDownloadTemplate}
              style={{ borderRadius: '8px' }}
            >
              下载模板
            </Button>
            <Button
              icon={<UploadOutlined />}
              onClick={handleBatchImport}
              style={{ borderRadius: '8px' }}
            >
              批量导入
            </Button>
            <Button
              icon={<ExportOutlined />}
              onClick={handleBatchExport}
              style={{ borderRadius: '8px' }}
            >
              批量导出
            </Button>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button
              type={viewMode === 'all' ? 'primary' : 'default'}
              size="small"
              onClick={() => setViewMode('all')}
              style={{ borderRadius: '6px' }}
            >
              全部
            </Button>
            <Button
              type={viewMode === 'inProgress' ? 'primary' : 'default'}
              size="small"
              onClick={() => setViewMode('inProgress')}
              style={{ borderRadius: '6px' }}
            >
              学习中
            </Button>
            <Button
              type={viewMode === 'completed' ? 'primary' : 'default'}
              size="small"
              onClick={() => setViewMode('completed')}
              style={{ borderRadius: '6px' }}
            >
              已完成
            </Button>
          </div>
        </div>

        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={filteredData}
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条记录`,
            style: { marginTop: '16px' }
          }}
          scroll={{ x: 1200 }}
          rowClassName={() => 'custom-table-row'}
          onRow={(record) => ({
            onClick: () => handleView(record),
            style: { cursor: 'pointer' }
          })}
        />
      </Card>

      {/* 详情弹窗 */}
      <Modal
        title={null}
        open={isDetailModalOpen}
        onCancel={() => setIsDetailModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalOpen(false)} style={{ borderRadius: '8px' }}>
            关闭
          </Button>,
          currentRecord?.status !== 'completed' && (
            <Button
              key="study"
              type="primary"
              onClick={() => {
                setIsDetailModalOpen(false)
                handleStudy(currentRecord)
              }}
              style={{
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                border: 'none'
              }}
            >
              {currentRecord?.status === 'notStarted' ? '开始学习' : '继续学习'}
            </Button>
          )
        ]}
        width={700}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        {currentRecord && (
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '24px',
              padding: '20px',
              background: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)',
              borderRadius: '12px',
              border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)'}`
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                color: '#fff'
              }}>
                <ReadOutlined />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
                  {currentRecord.courseName}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                  <Tag color="blue">{currentRecord.category}</Tag>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>{currentRecord.courseCode}</span>
                </div>
              </div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 16px',
                borderRadius: '20px',
                background: currentRecord.status === 'completed' ? (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)') :
                           currentRecord.status === 'inProgress' ? (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)') :
                           (isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)'),
                color: currentRecord.status === 'completed' ? '#10B981' :
                       currentRecord.status === 'inProgress' ? '#F59E0B' : '#9CA3AF',
                fontSize: '14px',
                fontWeight: 600
              }}>
                {currentRecord.status === 'completed' ? <CheckCircleFilled /> :
                 currentRecord.status === 'inProgress' ? <PlayCircleFilled /> : <HourglassFilled />}
                {currentRecord.status === 'completed' ? '已完成' :
                 currentRecord.status === 'inProgress' ? '学习中' : '未开始'}
              </div>
            </div>

            <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
              <Col span={12}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>授课教师</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.teacher}</div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>总学时</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.totalHours} 小时</div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>已完成学时</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#10B981' }}>{currentRecord.completedHours} 小时</div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>最后学习时间</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.lastStudyTime}</div>
                </div>
              </Col>
            </Row>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>学习进度</div>
              <Progress
                percent={currentRecord.progress}
                strokeColor={
                  currentRecord.progress === 100 ? '#10B981' :
                  currentRecord.progress >= 60 ? '#6366F1' :
                  currentRecord.progress >= 30 ? '#F59E0B' : '#EF4444'
                }
                trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
                strokeWidth={12}
                style={{ marginBottom: '8px' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: theme.text.secondary }}>
                <span>开始日期: {currentRecord.startDate}</span>
                <span>结束日期: {currentRecord.endDate}</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>课程章节</div>
              <div style={{
                maxHeight: '200px',
                overflow: 'auto',
                padding: '12px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
              }}>
                {currentRecord.chapters?.map((chapter, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 0',
                      borderBottom: index < currentRecord.chapters.length - 1 ? `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}` : 'none'
                    }}
                  >
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: chapter.completed ? '#10B981' : (isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      color: chapter.completed ? '#fff' : theme.text.secondary
                    }}>
                      {chapter.completed ? <CheckCircleFilled /> : index + 1}
                    </div>
                    <span style={{
                      flex: 1,
                      fontSize: '14px',
                      color: chapter.completed ? theme.text.primary : theme.text.secondary,
                      textDecoration: chapter.completed ? 'none' : 'none'
                    }}>
                      {chapter.name}
                    </span>
                    {chapter.completed && <Tag color="success" style={{ fontSize: '11px' }}>已完成</Tag>}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>课程简介</div>
              <div style={{
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                fontSize: '14px',
                color: theme.text.secondary,
                lineHeight: 1.8
              }}>
                {currentRecord.description}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* 全局样式 */}
      <style>{`
        .glow-button-primary {
          position: relative;
          overflow: hidden;
        }
        .glow-button-primary::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            to right,
            transparent 0%,
            rgba(255, 255, 255, 0.3) 50%,
            transparent 100%
          );
          transform: rotate(30deg);
          animation: shimmer 3s infinite;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) rotate(30deg); }
          100% { transform: translateX(100%) rotate(30deg); }
        }
        .custom-table-row:hover {
          background: ${isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)'} !important;
        }
        .ant-table-row:hover {
          background: ${isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)'} !important;
        }
      `}</style>
    </PageContainer>
  )
}

export default MyCourses
