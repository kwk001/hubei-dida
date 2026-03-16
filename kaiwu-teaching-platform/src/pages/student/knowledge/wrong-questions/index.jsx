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
  Radio,
  Checkbox,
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
  CloseCircleFilled,
  QuestionCircleFilled,
  RedoOutlined,
  CheckOutlined,
  ExclamationCircleFilled,
  FireFilled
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

const WrongQuestions = () => {
  const { theme, isDark } = useTheme()
  const [searchForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isFilterExpanded, setIsFilterExpanded] = useState(true)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [viewMode, setViewMode] = useState('all')
  const [reviewAnswer, setReviewAnswer] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)

  // 统计数据
  const stats = {
    totalWrong: 32,
    notReviewed: 15,
    reviewed: 12,
    mastered: 5
  }

  // 使用动画数字
  const animatedStats = {
    totalWrong: useAnimatedNumber(stats.totalWrong),
    notReviewed: useAnimatedNumber(stats.notReviewed),
    reviewed: useAnimatedNumber(stats.reviewed),
    mastered: useAnimatedNumber(stats.mastered)
  }

  // 统计卡片配置
  const statsCards = [
    {
      title: '错题总数',
      value: animatedTotalWrong,
      suffix: '道',
      icon: <CloseCircleFilled />,
      color: '#EF4444',
      trend: '+3',
      trendUp: false
    },
    {
      title: '待复习',
      value: animatedNotReviewed,
      suffix: '道',
      icon: <QuestionCircleFilled />,
      color: '#F59E0B',
      trend: '-2',
      trendUp: true
    },
    {
      title: '已复习',
      value: animatedReviewed,
      suffix: '道',
      icon: <CheckCircleFilled />,
      color: '#6366F1',
      trend: '+5',
      trendUp: true
    },
    {
      title: '已掌握',
      value: animatedMastered,
      suffix: '道',
      icon: <TrophyFilled />,
      color: '#10B981',
      trend: '+2',
      trendUp: true
    }
  ]

  // 模拟数据
  const mockData = [
    {
      key: '1',
      questionTitle: '数控车床G71指令的含义是什么？',
      questionType: '单选题',
      category: '数控编程',
      difficulty: 'medium',
      status: 'notReviewed',
      wrongCount: 3,
      lastWrongTime: '2026-03-14 15:30',
      nextReviewTime: '2026-03-15',
      description: 'G71是数控车床中的外圆粗车循环指令，用于对工件进行粗加工。',
      options: [
        { label: 'A', text: '外圆粗车循环', correct: true },
        { label: 'B', text: '端面粗车循环', correct: false },
        { label: 'C', text: '螺纹切削循环', correct: false },
        { label: 'D', text: '钻孔循环', correct: false }
      ],
      analysis: 'G71指令是外圆粗车循环指令，主要用于对棒料进行粗加工，去除大部分余量。G72是端面粗车循环，G76是螺纹切削循环，G83是钻孔循环。',
      yourAnswer: 'B',
      correctAnswer: 'A',
      sourceExam: '数控编程期中考试',
      sourceDate: '2026-03-10'
    },
    {
      key: '2',
      questionTitle: '铣削加工时，顺铣和逆铣的区别是什么？',
      questionType: '多选题',
      category: '铣削加工',
      difficulty: 'hard',
      status: 'reviewed',
      wrongCount: 2,
      lastWrongTime: '2026-03-12 10:20',
      nextReviewTime: '2026-03-16',
      description: '顺铣和逆铣是铣削加工的两种基本方式，它们的切削力方向和加工特点不同。',
      options: [
        { label: 'A', text: '顺铣时切削厚度从大到小', correct: true },
        { label: 'B', text: '逆铣时切削厚度从小到大', correct: true },
        { label: 'C', text: '顺铣适合加工硬材料', correct: false },
        { label: 'D', text: '逆铣适合加工薄壁件', correct: false }
      ],
      analysis: '顺铣时，铣刀切入工件时的切削厚度最大，然后逐渐减小；逆铣时，切削厚度从小到大。顺铣适合加工一般材料，逆铣适合加工硬材料和薄壁件。',
      yourAnswer: 'AC',
      correctAnswer: 'AB',
      sourceExam: '机械加工工艺考试',
      sourceDate: '2026-03-08'
    },
    {
      key: '3',
      questionTitle: '车刀的前角主要影响什么？',
      questionType: '单选题',
      category: '刀具知识',
      difficulty: 'easy',
      status: 'mastered',
      wrongCount: 1,
      lastWrongTime: '2026-03-05 09:15',
      nextReviewTime: '-',
      description: '前角是车刀前面与基面之间的夹角，对切削性能有重要影响。',
      options: [
        { label: 'A', text: '切削力大小', correct: true },
        { label: 'B', text: '刀具寿命', correct: false },
        { label: 'C', text: '表面粗糙度', correct: false },
        { label: 'D', text: '切屑形状', correct: false }
      ],
      analysis: '前角主要影响切削力的大小。增大前角可以减小切削力，降低切削温度，但过大的前角会削弱刀尖强度。',
      yourAnswer: 'B',
      correctAnswer: 'A',
      sourceExam: '刀具知识测验',
      sourceDate: '2026-03-01'
    },
    {
      key: '4',
      questionTitle: '以下哪些是数控程序中的准备功能指令？',
      questionType: '多选题',
      category: '数控编程',
      difficulty: 'medium',
      status: 'notReviewed',
      wrongCount: 4,
      lastWrongTime: '2026-03-13 14:00',
      nextReviewTime: '2026-03-14',
      description: '准备功能指令（G代码）是数控程序中最常用的指令类型。',
      options: [
        { label: 'A', text: 'G00', correct: true },
        { label: 'B', text: 'G01', correct: true },
        { label: 'C', text: 'M03', correct: false },
        { label: 'D', text: 'M08', correct: false }
      ],
      analysis: 'G00和G01是准备功能指令（G代码），分别表示快速定位和直线插补。M03和M08是辅助功能指令（M代码），分别表示主轴正转和冷却液开。',
      yourAnswer: 'ABCD',
      correctAnswer: 'AB',
      sourceExam: '数控编程期末考试',
      sourceDate: '2026-03-12'
    },
    {
      key: '5',
      questionTitle: '钻孔时产生振动的主要原因是什么？',
      questionType: '单选题',
      category: '孔加工',
      difficulty: 'medium',
      status: 'reviewed',
      wrongCount: 2,
      lastWrongTime: '2026-03-11 16:30',
      nextReviewTime: '2026-03-15',
      description: '钻孔振动会影响加工质量和刀具寿命，需要了解其原因并采取相应措施。',
      options: [
        { label: 'A', text: '切削速度过高', correct: false },
        { label: 'B', text: '钻头横刃过长', correct: true },
        { label: 'C', text: '进给量太小', correct: false },
        { label: 'D', text: '冷却液不足', correct: false }
      ],
      analysis: '钻头横刃过长会导致定心不良，产生振动。解决方法是修磨横刃或采用群钻。切削速度过高会导致刀具磨损，进给量太小会导致摩擦增大。',
      yourAnswer: 'A',
      correctAnswer: 'B',
      sourceExam: '孔加工实训考核',
      sourceDate: '2026-03-09'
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

  // 处理复习
  const handleReview = (record) => {
    setCurrentRecord(record)
    setReviewAnswer(null)
    setShowAnswer(false)
    setIsReviewModalOpen(true)
  }

  // 处理提交答案
  const handleSubmitAnswer = () => {
    if (!reviewAnswer) {
      message.warning('请先选择答案')
      return
    }
    setShowAnswer(true)
    const isCorrect = reviewAnswer === currentRecord.correctAnswer
    if (isCorrect) {
      message.success('回答正确！')
    } else {
      message.error('回答错误，请查看解析')
    }
  }

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的数据')
      return
    }
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 条错题吗？`,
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
        题目: '示例题目',
        题型: '单选题',
        分类: '数控编程',
        难度: '中等'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '错题模板')
    XLSX.writeFile(wb, '错题导入模板.xlsx')
    message.success('模板下载成功')
  }

  // 处理批量导入
  const handleBatchImport = () => {
    message.info('批量导入功能开发中...')
  }

  // 处理批量导出
  const handleBatchExport = () => {
    const exportData = data.map(item => ({
      '题目': item.questionTitle,
      '题型': item.questionType,
      '分类': item.category,
      '难度': item.difficulty === 'easy' ? '简单' : item.difficulty === 'medium' ? '中等' : '困难',
      '状态': item.status === 'mastered' ? '已掌握' : item.status === 'reviewed' ? '已复习' : '待复习',
      '错误次数': item.wrongCount,
      '最后错误时间': item.lastWrongTime,
      '来源考试': item.sourceExam
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '错题数据')
    XLSX.writeFile(wb, `错题数据_${dayjs().format('YYYYMMDD')}.xlsx`)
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
      title: '题目',
      dataIndex: 'questionTitle',
      width: 350,
      fixed: 'left',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: '#EF4444',
            flexShrink: 0,
            marginTop: '2px'
          }}>
            <CloseCircleFilled />
          </div>
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, fontSize: '14px', lineHeight: 1.5 }}>{text}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <Tag color="blue" style={{ fontSize: '11px', padding: '0 6px' }}>{record.category}</Tag>
              <Tag color="purple" style={{ fontSize: '11px', padding: '0 6px' }}>{record.questionType}</Tag>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      width: 100,
      render: (difficulty) => {
        const difficultyMap = {
          'easy': { text: '简单', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'medium': { text: '中等', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'hard': { text: '困难', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
        }
        const config = difficultyMap[difficulty] || difficultyMap['easy']
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 10px',
            borderRadius: '12px',
            background: config.bg,
            color: config.color,
            fontSize: '12px',
            fontWeight: 500
          }}>
            {config.text}
          </div>
        )
      }
    },
    {
      title: '错误次数',
      dataIndex: 'wrongCount',
      width: 100,
      render: (count) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <FireFilled style={{ color: count >= 3 ? '#EF4444' : '#F59E0B', fontSize: '14px' }} />
          <span style={{ color: count >= 3 ? '#EF4444' : theme.text.primary, fontWeight: 600 }}>{count}次</span>
        </div>
      )
    },
    {
      title: '最后错误',
      dataIndex: 'lastWrongTime',
      width: 160,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ClockCircleFilled style={{ color: '#8B5CF6', fontSize: '14px' }} />
          <span style={{ fontSize: '13px', color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '下次复习',
      dataIndex: 'nextReviewTime',
      width: 120,
      render: (text) => {
        if (text === '-') {
          return <span style={{ color: theme.text.secondary }}>-</span>
        }
        const isOverdue = dayjs(text).isBefore(dayjs(), 'day')
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: isOverdue ? '#EF4444' : '#10B981'
            }} />
            <span style={{ fontSize: '13px', color: isOverdue ? '#EF4444' : theme.text.secondary }}>{text}</span>
          </div>
        )
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (status) => {
        const statusMap = {
          'notReviewed': { text: '待复习', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <QuestionCircleFilled /> },
          'reviewed': { text: '已复习', color: '#6366F1', bg: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)', icon: <CheckCircleFilled /> },
          'mastered': { text: '已掌握', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <TrophyFilled /> }
        }
        const config = statusMap[status] || statusMap['notReviewed']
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
          <Button
            type="primary"
            size="small"
            icon={<RedoOutlined />}
            onClick={(e) => {
              e.stopPropagation()
              handleReview(record)
            }}
            style={{
              borderRadius: '6px',
              background: record.status === 'mastered'
                ? 'linear-gradient(135deg, #10B981 0%, #34D399 100%)'
                : 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
            }}
          >
            复习
          </Button>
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
          错题集
        </h1>
        <p style={{ margin: '8px 0 0 0', color: theme.text.secondary, fontSize: '14px' }}>
          管理您的错题，针对性复习提高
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
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><QuestionCircleFilled style={{ marginRight: '6px' }} />题目关键词</span>} name="keyword">
                    <Input placeholder="请输入题目关键词" allowClear style={{ borderRadius: '8px' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><BookFilled style={{ marginRight: '6px' }} />知识分类</span>} name="category">
                    <Select placeholder="请选择分类" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="数控编程">数控编程</Select.Option>
                      <Select.Option value="铣削加工">铣削加工</Select.Option>
                      <Select.Option value="刀具知识">刀具知识</Select.Option>
                      <Select.Option value="孔加工">孔加工</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><TrophyFilled style={{ marginRight: '6px' }} />难度等级</span>} name="difficulty">
                    <Select placeholder="请选择难度" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="easy">简单</Select.Option>
                      <Select.Option value="medium">中等</Select.Option>
                      <Select.Option value="hard">困难</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><CheckCircleFilled style={{ marginRight: '6px' }} />复习状态</span>} name="status">
                    <Select placeholder="请选择状态" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="notReviewed">待复习</Select.Option>
                      <Select.Option value="reviewed">已复习</Select.Option>
                      <Select.Option value="mastered">已掌握</Select.Option>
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
              type={viewMode === 'notReviewed' ? 'primary' : 'default'}
              size="small"
              onClick={() => setViewMode('notReviewed')}
              style={{ borderRadius: '6px' }}
            >
              待复习
            </Button>
            <Button
              type={viewMode === 'mastered' ? 'primary' : 'default'}
              size="small"
              onClick={() => setViewMode('mastered')}
              style={{ borderRadius: '6px' }}
            >
              已掌握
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
          <Button
            key="review"
            type="primary"
            icon={<RedoOutlined />}
            onClick={() => {
              setIsDetailModalOpen(false)
              handleReview(currentRecord)
            }}
            style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none'
            }}
          >
            开始复习
          </Button>
        ]}
        width={750}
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
              background: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)',
              borderRadius: '12px',
              border: `1px solid ${isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)'}`
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                color: '#fff'
              }}>
                <CloseCircleFilled />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: theme.text.primary, lineHeight: 1.5 }}>
                  {currentRecord.questionTitle}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                  <Tag color="blue">{currentRecord.category}</Tag>
                  <Tag color="purple">{currentRecord.questionType}</Tag>
                </div>
              </div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 16px',
                borderRadius: '20px',
                background: currentRecord.status === 'mastered' ? (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)') :
                           currentRecord.status === 'reviewed' ? (isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)') :
                           (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)'),
                color: currentRecord.status === 'mastered' ? '#10B981' :
                       currentRecord.status === 'reviewed' ? '#6366F1' : '#F59E0B',
                fontSize: '14px',
                fontWeight: 600
              }}>
                {currentRecord.status === 'mastered' ? <TrophyFilled /> :
                 currentRecord.status === 'reviewed' ? <CheckCircleFilled /> : <QuestionCircleFilled />}
                {currentRecord.status === 'mastered' ? '已掌握' :
                 currentRecord.status === 'reviewed' ? '已复习' : '待复习'}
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>难度等级</div>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: currentRecord.difficulty === 'easy' ? '#10B981' :
                           currentRecord.difficulty === 'medium' ? '#F59E0B' : '#EF4444'
                  }}>
                    {currentRecord.difficulty === 'easy' ? '简单' :
                     currentRecord.difficulty === 'medium' ? '中等' : '困难'}
                  </div>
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>错误次数</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#EF4444' }}>{currentRecord.wrongCount} 次</div>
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>来源考试</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.sourceExam}</div>
                </div>
              </Col>
            </Row>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>选项</div>
              <div style={{
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
              }}>
                {currentRecord.options?.map((option, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px',
                      borderRadius: '8px',
                      background: option.correct ? (isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)') : 'transparent',
                      border: option.correct ? `1px solid ${isDark ? 'rgba(16, 185, 129, 0.3)' : 'rgba(16, 185, 129, 0.2)'}` : 'none',
                      marginBottom: index < currentRecord.options.length - 1 ? '8px' : 0
                    }}
                  >
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: option.correct ? '#10B981' : (isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: option.correct ? '#fff' : theme.text.secondary
                    }}>
                      {option.label}
                    </div>
                    <span style={{ flex: 1, fontSize: '14px', color: theme.text.primary }}>{option.text}</span>
                    {option.correct && <Tag color="success">正确答案</Tag>}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>答题情况</div>
              <div style={{
                display: 'flex',
                gap: '16px',
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
              }}>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>您的答案</div>
                  <div style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: currentRecord.yourAnswer === currentRecord.correctAnswer ? '#10B981' : '#EF4444'
                  }}>
                    {currentRecord.yourAnswer}
                  </div>
                </div>
                <Divider type="vertical" style={{ height: '40px' }} />
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>正确答案</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#10B981' }}>{currentRecord.correctAnswer}</div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>解析</div>
              <div style={{
                padding: '16px',
                background: isDark ? 'rgba(99, 102, 241, 0.05)' : 'rgba(99, 102, 241, 0.03)',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.08)'}`,
                fontSize: '14px',
                color: theme.text.secondary,
                lineHeight: 1.8
              }}>
                <ExclamationCircleFilled style={{ color: '#6366F1', marginRight: '8px' }} />
                {currentRecord.analysis}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* 复习弹窗 */}
      <Modal
        title={null}
        open={isReviewModalOpen}
        onCancel={() => {
          setIsReviewModalOpen(false)
          setShowAnswer(false)
          setReviewAnswer(null)
        }}
        footer={!showAnswer ? [
          <Button key="cancel" onClick={() => {
            setIsReviewModalOpen(false)
            setShowAnswer(false)
            setReviewAnswer(null)
          }} style={{ borderRadius: '8px' }}>
            取消
          </Button>,
          <Button
            key="submit"
            type="primary"
            icon={<CheckOutlined />}
            onClick={handleSubmitAnswer}
            style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none'
            }}
          >
            提交答案
          </Button>
        ] : [
          <Button key="close" onClick={() => {
            setIsReviewModalOpen(false)
            setShowAnswer(false)
            setReviewAnswer(null)
          }} style={{ borderRadius: '8px' }}>
            关闭
          </Button>,
          <Button
            key="next"
            type="primary"
            icon={<RedoOutlined />}
            onClick={() => {
              setShowAnswer(false)
              setReviewAnswer(null)
              // 随机选择下一题
              const nextIndex = Math.floor(Math.random() * data.length)
              setCurrentRecord(data[nextIndex])
            }}
            style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
              border: 'none'
            }}
          >
            下一题
          </Button>
        ]}
        width={700}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        {currentRecord && (
          <div>
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Tag color="blue">{currentRecord.category}</Tag>
                <Tag color="purple">{currentRecord.questionType}</Tag>
                <Tag color={currentRecord.difficulty === 'easy' ? 'success' : currentRecord.difficulty === 'medium' ? 'warning' : 'error'}>
                  {currentRecord.difficulty === 'easy' ? '简单' : currentRecord.difficulty === 'medium' ? '中等' : '困难'}
                </Tag>
              </div>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: theme.text.primary, lineHeight: 1.6 }}>
                {currentRecord.questionTitle}
              </h3>
            </div>

            <div style={{ marginBottom: '24px' }}>
              {currentRecord.questionType === '单选题' ? (
                <Radio.Group
                  value={reviewAnswer}
                  onChange={(e) => setReviewAnswer(e.target.value)}
                  style={{ width: '100%' }}
                  disabled={showAnswer}
                >
                  <Space direction="vertical" style={{ width: '100%' }} size="middle">
                    {currentRecord.options?.map((option, index) => (
                      <div
                        key={index}
                        style={{
                          padding: '16px',
                          borderRadius: '10px',
                          border: `1px solid ${
                            showAnswer
                              ? option.correct
                                ? '#10B981'
                                : reviewAnswer === option.label && !option.correct
                                  ? '#EF4444'
                                  : isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'
                              : reviewAnswer === option.label
                                ? '#6366F1'
                                : isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'
                          }`,
                          background: showAnswer
                            ? option.correct
                              ? isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)'
                              : reviewAnswer === option.label && !option.correct
                                ? isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)'
                                : 'transparent'
                            : reviewAnswer === option.label
                              ? isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)'
                              : 'transparent',
                          cursor: showAnswer ? 'default' : 'pointer'
                        }}
                      >
                        <Radio value={option.label} style={{ width: '100%' }}>
                          <span style={{ fontSize: '15px', color: theme.text.primary, marginLeft: '8px' }}>
                            {option.label}. {option.text}
                          </span>
                        </Radio>
                      </div>
                    ))}
                  </Space>
                </Radio.Group>
              ) : (
                <Checkbox.Group
                  value={reviewAnswer ? reviewAnswer.split('') : []}
                  onChange={(checkedValues) => setReviewAnswer(checkedValues.join(''))}
                  style={{ width: '100%' }}
                  disabled={showAnswer}
                >
                  <Space direction="vertical" style={{ width: '100%' }} size="middle">
                    {currentRecord.options?.map((option, index) => (
                      <div
                        key={index}
                        style={{
                          padding: '16px',
                          borderRadius: '10px',
                          border: `1px solid ${
                            showAnswer
                              ? option.correct
                                ? '#10B981'
                                : reviewAnswer?.includes(option.label) && !option.correct
                                  ? '#EF4444'
                                  : isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'
                              : reviewAnswer?.includes(option.label)
                                ? '#6366F1'
                                : isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'
                          }`,
                          background: showAnswer
                            ? option.correct
                              ? isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)'
                              : reviewAnswer?.includes(option.label) && !option.correct
                                ? isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)'
                                : 'transparent'
                            : reviewAnswer?.includes(option.label)
                              ? isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)'
                              : 'transparent',
                          cursor: showAnswer ? 'default' : 'pointer'
                        }}
                      >
                        <Checkbox value={option.label} style={{ width: '100%' }}>
                          <span style={{ fontSize: '15px', color: theme.text.primary, marginLeft: '8px' }}>
                            {option.label}. {option.text}
                          </span>
                        </Checkbox>
                      </div>
                    ))}
                  </Space>
                </Checkbox.Group>
              )}
            </div>

            {showAnswer && (
              <div style={{
                padding: '20px',
                background: isDark ? 'rgba(99, 102, 241, 0.05)' : 'rgba(99, 102, 241, 0.03)',
                borderRadius: '12px',
                border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.08)'}`
              }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>
                  <ExclamationCircleFilled style={{ color: '#6366F1', marginRight: '8px' }} />
                  答案解析
                </div>
                <div style={{ fontSize: '14px', color: theme.text.secondary, lineHeight: 1.8 }}>
                  {currentRecord.analysis}
                </div>
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div>
                      <span style={{ fontSize: '13px', color: theme.text.secondary }}>正确答案：</span>
                      <span style={{ fontSize: '16px', fontWeight: 700, color: '#10B981' }}>{currentRecord.correctAnswer}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '13px', color: theme.text.secondary }}>您的答案：</span>
                      <span style={{
                        fontSize: '16px',
                        fontWeight: 700,
                        color: reviewAnswer === currentRecord.correctAnswer ? '#10B981' : '#EF4444'
                      }}>
                        {reviewAnswer || '未作答'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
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

export default WrongQuestions
