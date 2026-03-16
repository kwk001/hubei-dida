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
  DatePicker,
  Descriptions,
  Divider,
  List,
  Avatar,
  Statistic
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
  CheckCircleFilled,
  ClockCircleFilled,
  TrophyFilled,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  ReadOutlined,
  HourglassFilled,
  StarFilled,
  PlayCircleOutlined,
  CheckOutlined,
  ExclamationCircleFilled,
  FileFilled,
  ScheduleFilled,
  RocketFilled,
  PauseCircleFilled,
  PlaySquareFilled,
  ToolFilled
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

const NormalTasks = () => {
  const { theme, isDark } = useTheme()
  const [searchForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isFilterExpanded, setIsFilterExpanded] = useState(true)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isContinueModalOpen, setIsContinueModalOpen] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [viewMode, setViewMode] = useState('all')

  // 统计数据
  const stats = {
    totalTasks: 28,
    notStarted: 8,
    inProgress: 12,
    completed: 8
  }

  // 使用动画数字
  const animatedStats = {
    totalTasks: useAnimatedNumber(stats.totalTasks),
    notStarted: useAnimatedNumber(stats.notStarted),
    inProgress: useAnimatedNumber(stats.inProgress),
    completed: useAnimatedNumber(stats.completed)
  }

  // 统计卡片配置
  const statsCards = [
    {
      title: '任务总数',
      value: animatedTotalTasks,
      suffix: '个',
      icon: <FileFilled />,
      color: '#6366F1',
      trend: '+5',
      trendUp: true
    },
    {
      title: '未开始',
      value: animatedNotStarted,
      suffix: '个',
      icon: <ClockCircleFilled />,
      color: '#9CA3AF',
      trend: '-2',
      trendUp: true
    },
    {
      title: '进行中',
      value: animatedInProgress,
      suffix: '个',
      icon: <RocketFilled />,
      color: '#F59E0B',
      trend: '+3',
      trendUp: true
    },
    {
      title: '已完成',
      value: animatedCompleted,
      suffix: '个',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+4',
      trendUp: true
    }
  ]

  // 模拟数据
  const mockData = [
    {
      key: '1',
      taskName: '数控车床基础操作练习',
      taskType: '技能训练',
      courseName: '数控车床编程与操作',
      teacher: '张老师',
      status: 'inProgress',
      progress: 65,
      deadline: '2026-03-20',
      startTime: '2026-03-10 09:00',
      description: '完成数控车床的基本操作练习，包括开机、回零、手动操作等。',
      requirements: [
        '正确完成机床开机和回零操作',
        '掌握手动进给和手轮操作',
        '完成工件装夹和对刀',
        '编写并运行简单程序'
      ],
      steps: [
        { name: '机床开机与回零', completed: true },
        { name: '手动操作练习', completed: true },
        { name: '工件装夹', completed: true },
        { name: '对刀操作', completed: false },
        { name: '程序编写与运行', completed: false }
      ],
      score: null,
      maxScore: 100,
      submitCount: 2,
      maxSubmit: 5
    },
    {
      key: '2',
      taskName: 'G71外圆粗车循环编程',
      taskType: '编程练习',
      courseName: '数控车床编程与操作',
      teacher: '李老师',
      status: 'notStarted',
      progress: 0,
      deadline: '2026-03-25',
      startTime: '-',
      description: '学习并掌握G71外圆粗车循环指令的编程方法。',
      requirements: [
        '理解G71指令的格式和参数含义',
        '编写完整的G71循环程序',
        '在仿真软件中验证程序',
        '分析加工路径和切削参数'
      ],
      steps: [
        { name: '学习G71指令格式', completed: false },
        { name: '编写程序代码', completed: false },
        { name: '仿真验证', completed: false },
        { name: '提交作业', completed: false }
      ],
      score: null,
      maxScore: 100,
      submitCount: 0,
      maxSubmit: 3
    },
    {
      key: '3',
      taskName: '螺纹切削加工实训',
      taskType: '综合实训',
      courseName: '机械加工工艺',
      teacher: '王老师',
      status: 'completed',
      progress: 100,
      deadline: '2026-03-15',
      startTime: '2026-03-05 14:00',
      description: '完成螺纹切削加工的综合实训任务。',
      requirements: [
        '正确选择螺纹切削刀具',
        '计算螺纹切削参数',
        '编写螺纹加工程序',
        '完成实际加工并检验'
      ],
      steps: [
        { name: '刀具选择与安装', completed: true },
        { name: '参数计算', completed: true },
        { name: '程序编写', completed: true },
        { name: '实际加工', completed: true },
        { name: '质量检验', completed: true }
      ],
      score: 92,
      maxScore: 100,
      submitCount: 2,
      maxSubmit: 3
    },
    {
      key: '4',
      taskName: '铣削加工工艺分析',
      taskType: '理论作业',
      courseName: '机械加工工艺',
      teacher: '赵老师',
      status: 'inProgress',
      progress: 45,
      deadline: '2026-03-22',
      startTime: '2026-03-12 10:00',
      description: '分析给定的零件图纸，制定铣削加工工艺方案。',
      requirements: [
        '分析零件图纸和技术要求',
        '确定加工工艺流程',
        '选择刀具和切削参数',
        '填写工艺卡片'
      ],
      steps: [
        { name: '图纸分析', completed: true },
        { name: '工艺方案制定', completed: true },
        { name: '刀具选择', completed: false },
        { name: '工艺卡片填写', completed: false }
      ],
      score: null,
      maxScore: 100,
      submitCount: 1,
      maxSubmit: 3
    },
    {
      key: '5',
      taskName: '刀具磨损分析实验',
      taskType: '实验报告',
      courseName: '金属切削原理',
      teacher: '刘老师',
      status: 'completed',
      progress: 100,
      deadline: '2026-03-12',
      startTime: '2026-03-08 08:30',
      description: '观察并分析不同切削条件下刀具的磨损情况。',
      requirements: [
        '完成实验操作并记录数据',
        '绘制刀具磨损曲线',
        '分析磨损原因',
        '撰写实验报告'
      ],
      steps: [
        { name: '实验操作', completed: true },
        { name: '数据记录', completed: true },
        { name: '曲线绘制', completed: true },
        { name: '报告撰写', completed: true }
      ],
      score: 88,
      maxScore: 100,
      submitCount: 1,
      maxSubmit: 2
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

  // 处理继续任务
  const handleContinue = (record, e) => {
    e.stopPropagation()
    setCurrentRecord(record)
    setIsContinueModalOpen(true)
  }

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的数据')
      return
    }
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个任务吗？`,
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
        任务名称: '示例任务',
        任务类型: '技能训练',
        课程名称: '数控编程',
        截止时间: '2026-03-20'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '任务模板')
    XLSX.writeFile(wb, '任务导入模板.xlsx')
    message.success('模板下载成功')
  }

  // 处理批量导入
  const handleBatchImport = () => {
    message.info('批量导入功能开发中...')
  }

  // 处理批量导出
  const handleBatchExport = () => {
    const exportData = data.map(item => ({
      '任务名称': item.taskName,
      '任务类型': item.taskType,
      '课程名称': item.courseName,
      '教师': item.teacher,
      '状态': item.status === 'completed' ? '已完成' : item.status === 'inProgress' ? '进行中' : '未开始',
      '进度': item.progress + '%',
      '截止时间': item.deadline,
      '成绩': item.score || '-'
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '任务数据')
    XLSX.writeFile(wb, `任务数据_${dayjs().format('YYYYMMDD')}.xlsx`)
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
      title: '任务名称',
      dataIndex: 'taskName',
      width: 280,
      fixed: 'left',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: record.status === 'completed'
              ? (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)')
              : record.status === 'inProgress'
                ? (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)')
                : (isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)'),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: record.status === 'completed' ? '#10B981' : record.status === 'inProgress' ? '#F59E0B' : '#9CA3AF',
            flexShrink: 0,
            marginTop: '2px'
          }}>
            {record.status === 'completed' ? <CheckCircleFilled /> : record.status === 'inProgress' ? <RocketFilled /> : <ClockCircleFilled />}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, fontSize: '14px', lineHeight: 1.5 }}>{text}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <Tag color="blue" style={{ fontSize: '11px', padding: '0 6px' }}>{record.taskType}</Tag>
              <span style={{ fontSize: '12px', color: theme.text.secondary }}>{record.courseName}</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '指导教师',
      dataIndex: 'teacher',
      width: 120,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            color: '#fff'
          }}>
            {text.charAt(0)}
          </div>
          <span style={{ fontSize: '13px', color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '进度',
      dataIndex: 'progress',
      width: 160,
      render: (progress, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Progress
            percent={progress}
            size="small"
            strokeColor={
              record.status === 'completed' ? '#10B981' :
              record.status === 'inProgress' ? '#F59E0B' : '#9CA3AF'
            }
            trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
            style={{ flex: 1 }}
          />
          <span style={{
            fontSize: '12px',
            fontWeight: 600,
            color: record.status === 'completed' ? '#10B981' :
                   record.status === 'inProgress' ? '#F59E0B' : '#9CA3AF'
          }}>
            {progress}%
          </span>
        </div>
      )
    },
    {
      title: '截止时间',
      dataIndex: 'deadline',
      width: 140,
      render: (text) => {
        const isOverdue = dayjs(text).isBefore(dayjs(), 'day')
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ScheduleFilled style={{ color: isOverdue ? '#EF4444' : '#8B5CF6', fontSize: '14px' }} />
            <span style={{ fontSize: '13px', color: isOverdue ? '#EF4444' : theme.text.secondary }}>{text}</span>
          </div>
        )
      }
    },
    {
      title: '成绩',
      dataIndex: 'score',
      width: 100,
      render: (score, record) => (
        <div style={{ textAlign: 'center' }}>
          {score !== null ? (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 12px',
              borderRadius: '12px',
              background: score >= 90 ? (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)') :
                         score >= 60 ? (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)') :
                         (isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)'),
              color: score >= 90 ? '#10B981' : score >= 60 ? '#F59E0B' : '#EF4444',
              fontSize: '14px',
              fontWeight: 700
            }}>
              <TrophyFilled style={{ fontSize: '12px' }} />
              {score}
            </div>
          ) : (
            <span style={{ fontSize: '13px', color: theme.text.secondary }}>未评分</span>
          )}
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (status) => {
        const statusMap = {
          'notStarted': { text: '未开始', color: '#9CA3AF', bg: isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)', icon: <ClockCircleFilled /> },
          'inProgress': { text: '进行中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <RocketFilled /> },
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
          {record.status !== 'completed' && (
            <Button
              type="primary"
              size="small"
              icon={<PlayCircleFilled />}
              onClick={(e) => handleContinue(record, e)}
              style={{
                borderRadius: '6px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
              }}
            >
              {record.status === 'notStarted' ? '开始' : '继续'}
            </Button>
          )}
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={(e) => {
              e.stopPropagation()
              handleView(record)
            }}
            style={{ color: theme.primary }}
          >
            详情
          </Button>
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
          我的普通任务
        </h1>
        <p style={{ margin: '8px 0 0 0', color: theme.text.secondary, fontSize: '14px' }}>
          查看和管理您的学习任务，跟踪学习进度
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
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><FileFilled style={{ marginRight: '6px' }} />任务名称</span>} name="taskName">
                    <Input placeholder="请输入任务名称" allowClear style={{ borderRadius: '8px' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><BookFilled style={{ marginRight: '6px' }} />课程名称</span>} name="courseName">
                    <Select placeholder="请选择课程" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="数控车床编程与操作">数控车床编程与操作</Select.Option>
                      <Select.Option value="机械加工工艺">机械加工工艺</Select.Option>
                      <Select.Option value="金属切削原理">金属切削原理</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><ToolFilled style={{ marginRight: '6px' }} />任务类型</span>} name="taskType">
                    <Select placeholder="请选择类型" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="技能训练">技能训练</Select.Option>
                      <Select.Option value="编程练习">编程练习</Select.Option>
                      <Select.Option value="综合实训">综合实训</Select.Option>
                      <Select.Option value="理论作业">理论作业</Select.Option>
                      <Select.Option value="实验报告">实验报告</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><CheckCircleFilled style={{ marginRight: '6px' }} />任务状态</span>} name="status">
                    <Select placeholder="请选择状态" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="notStarted">未开始</Select.Option>
                      <Select.Option value="inProgress">进行中</Select.Option>
                      <Select.Option value="completed">已完成</Select.Option>
                    </Select>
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
              type={viewMode === 'notStarted' ? 'primary' : 'default'}
              size="small"
              onClick={() => setViewMode('notStarted')}
              style={{ borderRadius: '6px' }}
            >
              未开始
            </Button>
            <Button
              type={viewMode === 'inProgress' ? 'primary' : 'default'}
              size="small"
              onClick={() => setViewMode('inProgress')}
              style={{ borderRadius: '6px' }}
            >
              进行中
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
          scroll={{ x: 1300 }}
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
          currentRecord && currentRecord.status !== 'completed' && (
            <Button
              key="continue"
              type="primary"
              icon={<PlayCircleFilled />}
              onClick={() => {
                setIsDetailModalOpen(false)
                setIsContinueModalOpen(true)
              }}
              style={{
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                border: 'none'
              }}
            >
              {currentRecord?.status === 'notStarted' ? '开始任务' : '继续任务'}
            </Button>
          )
        ].filter(Boolean)}
        width={800}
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
              background: currentRecord.status === 'completed'
                ? (isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)')
                : currentRecord.status === 'inProgress'
                  ? (isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)')
                  : (isDark ? 'rgba(156, 163, 175, 0.1)' : 'rgba(156, 163, 175, 0.05)'),
              borderRadius: '12px',
              border: `1px solid ${currentRecord.status === 'completed'
                ? (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)')
                : currentRecord.status === 'inProgress'
                  ? (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)')
                  : (isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)')}`
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '12px',
                background: currentRecord.status === 'completed'
                  ? 'linear-gradient(135deg, #10B981 0%, #34D399 100%)'
                  : currentRecord.status === 'inProgress'
                    ? 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)'
                    : 'linear-gradient(135deg, #9CA3AF 0%, #D1D5DB 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                color: '#fff'
              }}>
                {currentRecord.status === 'completed' ? <CheckCircleFilled /> : currentRecord.status === 'inProgress' ? <RocketFilled /> : <ClockCircleFilled />}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: theme.text.primary, lineHeight: 1.5 }}>
                  {currentRecord.taskName}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                  <Tag color="blue">{currentRecord.taskType}</Tag>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>{currentRecord.courseName}</span>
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
                 currentRecord.status === 'inProgress' ? <RocketFilled /> : <ClockCircleFilled />}
                {currentRecord.status === 'completed' ? '已完成' :
                 currentRecord.status === 'inProgress' ? '进行中' : '未开始'}
              </div>
            </div>

            <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
              <Col span={8}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>指导教师</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.teacher}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>完成进度</div>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: currentRecord.status === 'completed' ? '#10B981' :
                           currentRecord.status === 'inProgress' ? '#F59E0B' : '#9CA3AF'
                  }}>{currentRecord.progress}%</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                    {currentRecord.score !== null ? '最终成绩' : '提交次数'}
                  </div>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: currentRecord.score !== null
                      ? (currentRecord.score >= 90 ? '#10B981' : currentRecord.score >= 60 ? '#F59E0B' : '#EF4444')
                      : theme.text.primary
                  }}>
                    {currentRecord.score !== null ? `${currentRecord.score}分` : `${currentRecord.submitCount}/${currentRecord.maxSubmit}`}
                  </div>
                </div>
              </Col>
            </Row>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>任务描述</div>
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

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>任务要求</div>
              <div style={{
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
              }}>
                {currentRecord.requirements?.map((req, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      padding: '8px 0',
                      borderBottom: index < currentRecord.requirements.length - 1 ? `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}` : 'none'
                    }}
                  >
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: '#6366F1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      color: '#fff',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>
                      {index + 1}
                    </div>
                    <span style={{ fontSize: '14px', color: theme.text.primary, lineHeight: 1.6 }}>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>任务步骤</div>
              <div style={{
                maxHeight: '200px',
                overflow: 'auto',
                padding: '12px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
              }}>
                {currentRecord.steps?.map((step, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 0',
                      borderBottom: index < currentRecord.steps.length - 1 ? `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}` : 'none'
                    }}
                  >
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: step.completed ? '#10B981' : (isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      color: step.completed ? '#fff' : theme.text.secondary
                    }}>
                      {step.completed ? <CheckCircleFilled /> : index + 1}
                    </div>
                    <span style={{
                      flex: 1,
                      fontSize: '14px',
                      color: step.completed ? theme.text.primary : theme.text.secondary
                    }}>
                      {step.name}
                    </span>
                    {step.completed && <Tag color="success" style={{ fontSize: '11px' }}>已完成</Tag>}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}` }}>
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>开始时间</div>
                  <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                    {currentRecord.startTime !== '-' ? currentRecord.startTime : '未开始'}
                  </div>
                </Col>
                <Col span={12}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>截止时间</div>
                  <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>{currentRecord.deadline}</div>
                </Col>
              </Row>
            </div>
          </div>
        )}
      </Modal>

      {/* 继续任务弹窗 */}
      <Modal
        title={null}
        open={isContinueModalOpen}
        onCancel={() => setIsContinueModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsContinueModalOpen(false)} style={{ borderRadius: '8px' }}>
            稍后继续
          </Button>,
          <Button
            key="submit"
            type="primary"
            icon={<CheckOutlined />}
            onClick={() => {
              message.success('任务进度已保存')
              setIsContinueModalOpen(false)
            }}
            style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none'
            }}
          >
            保存进度
          </Button>
        ]}
        width={600}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        {currentRecord && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '36px',
                color: '#fff',
                margin: '0 auto 16px'
              }}>
                <PlayCircleFilled />
              </div>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
                {currentRecord.status === 'notStarted' ? '开始任务' : '继续任务'}
              </h3>
              <p style={{ margin: '8px 0 0 0', color: theme.text.secondary, fontSize: '14px' }}>
                {currentRecord.taskName}
              </p>
            </div>

            <div style={{
              padding: '20px',
              background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
              borderRadius: '12px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', color: theme.text.secondary }}>当前进度</span>
                <span style={{ fontSize: '16px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.progress}%</span>
              </div>
              <Progress
                percent={currentRecord.progress}
                strokeColor={{ '0%': '#6366F1', '100%': '#8B5CF6' }}
                trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
                strokeWidth={10}
                showInfo={false}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <span style={{ fontSize: '12px', color: theme.text.secondary }}>
                  已完成 {currentRecord.steps?.filter(s => s.completed).length || 0} / {currentRecord.steps?.length || 0} 个步骤
                </span>
                <span style={{ fontSize: '12px', color: theme.text.secondary }}>
                  剩余提交次数: {currentRecord.maxSubmit - currentRecord.submitCount}
                </span>
              </div>
            </div>

            <div style={{
              padding: '16px',
              background: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)',
              borderRadius: '10px',
              border: `1px solid ${isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)'}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <ScheduleFilled style={{ color: '#F59E0B', fontSize: '16px' }} />
                <span style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>截止时间提醒</span>
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: theme.text.secondary, lineHeight: 1.6 }}>
                请在 <span style={{ color: '#F59E0B', fontWeight: 600 }}>{currentRecord.deadline}</span> 前完成任务并提交。
                逾期未提交将影响最终成绩评定。
              </p>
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

export default NormalTasks
