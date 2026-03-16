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
  SafetyCertificateFilled,
  AlertFilled,
  ExperimentFilled,
  BuildFilled,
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

const PracticeTasks = () => {
  const { theme, isDark } = useTheme()
  const [searchForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isFilterExpanded, setIsFilterExpanded] = useState(true)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isStartModalOpen, setIsStartModalOpen] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [viewMode, setViewMode] = useState('all')

  // 统计数据
  const stats = {
    totalTasks: 15,
    notStarted: 4,
    inProgress: 6,
    completed: 5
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
      title: '实训总数',
      value: animatedTotalTasks,
      suffix: '个',
      icon: <ExperimentFilled />,
      color: '#6366F1',
      trend: '+2',
      trendUp: true
    },
    {
      title: '待开始',
      value: animatedNotStarted,
      suffix: '个',
      icon: <ClockCircleFilled />,
      color: '#9CA3AF',
      trend: '-1',
      trendUp: true
    },
    {
      title: '实训中',
      value: animatedInProgress,
      suffix: '个',
      icon: <BuildFilled />,
      color: '#F59E0B',
      trend: '+2',
      trendUp: true
    },
    {
      title: '已完成',
      value: animatedCompleted,
      suffix: '个',
      icon: <SafetyCertificateFilled />,
      color: '#10B981',
      trend: '+1',
      trendUp: true
    }
  ]

  // 模拟数据
  const mockData = [
    {
      key: '1',
      taskName: '数控车床对刀与试切实训',
      taskType: '机床操作',
      courseName: '数控车床实训',
      teacher: '陈师傅',
      location: '数控实训中心A区',
      status: 'inProgress',
      progress: 60,
      deadline: '2026-03-22',
      startTime: '2026-03-15 08:30',
      safetyLevel: '中',
      duration: '4学时',
      description: '学习数控车床的对刀方法和试切操作，掌握工件坐标系的建立。',
      requirements: [
        '穿戴好劳动保护用品',
        '熟悉机床操作面板',
        '正确安装刀具和工件',
        '完成对刀和试切操作',
        '填写实训记录表'
      ],
      steps: [
        { name: '安全教育和准备', completed: true },
        { name: '机床开机与回零', completed: true },
        { name: '刀具安装与对刀', completed: true },
        { name: '试切操作练习', completed: false },
        { name: '工件测量与调整', completed: false },
        { name: '填写实训报告', completed: false }
      ],
      equipment: ['数控车床CK6140', '刀具套装', '量具', '毛坯料'],
      safetyItems: ['防护眼镜', '工作服', '防割手套'],
      score: null,
      maxScore: 100,
      instructorComment: null
    },
    {
      key: '2',
      taskName: '外圆车削加工实训',
      taskType: '切削加工',
      courseName: '数控车床实训',
      teacher: '陈师傅',
      location: '数控实训中心A区',
      status: 'notStarted',
      progress: 0,
      deadline: '2026-03-28',
      startTime: '-',
      safetyLevel: '高',
      duration: '6学时',
      description: '进行外圆车削加工实训，掌握粗车和精车的操作要领。',
      requirements: [
        '复习外圆车削工艺知识',
        '编写加工程序',
        '完成工件装夹',
        '进行实际加工',
        '质量自检'
      ],
      steps: [
        { name: '工艺分析', completed: false },
        { name: '程序编写', completed: false },
        { name: '工件装夹', completed: false },
        { name: '粗车加工', completed: false },
        { name: '精车加工', completed: false },
        { name: '质量检验', completed: false }
      ],
      equipment: ['数控车床CK6140', '外圆车刀', '游标卡尺', '千分尺'],
      safetyItems: ['防护眼镜', '工作服', '防割手套', '耳塞'],
      score: null,
      maxScore: 100,
      instructorComment: null
    },
    {
      key: '3',
      taskName: '螺纹加工综合实训',
      taskType: '综合实训',
      courseName: '数控车床实训',
      teacher: '李师傅',
      location: '数控实训中心B区',
      status: 'completed',
      progress: 100,
      deadline: '2026-03-12',
      startTime: '2026-03-10 13:00',
      safetyLevel: '高',
      duration: '8学时',
      description: '完成螺纹加工的综合实训，包括外螺纹和内螺纹的加工。',
      requirements: [
        '掌握螺纹加工参数计算',
        '正确选择螺纹刀具',
        '编写螺纹加工程序',
        '完成螺纹加工',
        '使用螺纹规检验'
      ],
      steps: [
        { name: '参数计算', completed: true },
        { name: '程序编写', completed: true },
        { name: '刀具准备', completed: true },
        { name: '外螺纹加工', completed: true },
        { name: '内螺纹加工', completed: true },
        { name: '质量检验', completed: true }
      ],
      equipment: ['数控车床CK6140', '螺纹车刀', '螺纹规', '内径千分尺'],
      safetyItems: ['防护眼镜', '工作服', '防割手套', '耳塞'],
      score: 95,
      maxScore: 100,
      instructorComment: '操作规范，加工精度高，安全意识强。'
    },
    {
      key: '4',
      taskName: '铣床基本操作实训',
      taskType: '机床操作',
      courseName: '数控铣床实训',
      teacher: '王师傅',
      location: '数控实训中心C区',
      status: 'inProgress',
      progress: 40,
      deadline: '2026-03-25',
      startTime: '2026-03-18 09:00',
      safetyLevel: '中',
      duration: '4学时',
      description: '学习数控铣床的基本操作，包括开机、回零、手动操作等。',
      requirements: [
        '熟悉铣床操作面板',
        '掌握坐标系设定',
        '学会手动操作',
        '了解安全注意事项'
      ],
      steps: [
        { name: '安全教育', completed: true },
        { name: '面板熟悉', completed: true },
        { name: '开机回零', completed: false },
        { name: '手动操作', completed: false },
        { name: '实训记录', completed: false }
      ],
      equipment: ['数控铣床XK7132', '平口钳', '寻边器'],
      safetyItems: ['防护眼镜', '工作服', '防割手套'],
      score: null,
      maxScore: 100,
      instructorComment: null
    },
    {
      key: '5',
      taskName: '加工中心多工序实训',
      taskType: '综合实训',
      courseName: '加工中心实训',
      teacher: '赵师傅',
      location: '数控实训中心D区',
      status: 'completed',
      progress: 100,
      deadline: '2026-03-08',
      startTime: '2026-03-05 08:30',
      safetyLevel: '高',
      duration: '12学时',
      description: '在加工中心上完成包含多道工序的复杂零件加工。',
      requirements: [
        '制定加工工艺方案',
        '编写多工序程序',
        '完成刀具准备',
        '进行实际加工',
        '完成质量检验'
      ],
      steps: [
        { name: '工艺制定', completed: true },
        { name: '程序编写', completed: true },
        { name: '刀具准备', completed: true },
        { name: '装夹对刀', completed: true },
        { name: '粗加工', completed: true },
        { name: '精加工', completed: true },
        { name: '检验交付', completed: true }
      ],
      equipment: ['加工中心VMC850', '刀柄套装', '测头', '夹具'],
      safetyItems: ['防护眼镜', '工作服', '防割手套', '耳塞', '安全鞋'],
      score: 88,
      maxScore: 100,
      instructorComment: '加工效率较高，但需要注意刀具路径优化。'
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

  // 处理开始实训
  const handleStart = (record, e) => {
    e.stopPropagation()
    setCurrentRecord(record)
    setIsStartModalOpen(true)
  }

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的数据')
      return
    }
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个实训任务吗？`,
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
        实训名称: '示例实训',
        实训类型: '机床操作',
        课程名称: '数控实训',
        实训地点: '实训中心',
        安全等级: '中',
        学时: '4'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '实训模板')
    XLSX.writeFile(wb, '实训导入模板.xlsx')
    message.success('模板下载成功')
  }

  // 处理批量导入
  const handleBatchImport = () => {
    message.info('批量导入功能开发中...')
  }

  // 处理批量导出
  const handleBatchExport = () => {
    const exportData = data.map(item => ({
      '实训名称': item.taskName,
      '实训类型': item.taskType,
      '课程名称': item.courseName,
      '指导教师': item.teacher,
      '实训地点': item.location,
      '状态': item.status === 'completed' ? '已完成' : item.status === 'inProgress' ? '实训中' : '待开始',
      '进度': item.progress + '%',
      '安全等级': item.safetyLevel,
      '学时': item.duration,
      '成绩': item.score || '-'
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '实训数据')
    XLSX.writeFile(wb, `实训数据_${dayjs().format('YYYYMMDD')}.xlsx`)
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
      title: '实训名称',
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
            {record.status === 'completed' ? <SafetyCertificateFilled /> : record.status === 'inProgress' ? <BuildFilled /> : <ExperimentFilled />}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, fontSize: '14px', lineHeight: 1.5 }}>{text}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <Tag color="blue" style={{ fontSize: '11px', padding: '0 6px' }}>{record.taskType}</Tag>
              <span style={{ fontSize: '12px', color: theme.text.secondary }}>{record.location}</span>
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
            background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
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
      title: '安全等级',
      dataIndex: 'safetyLevel',
      width: 100,
      render: (level) => {
        const levelMap = {
          '低': { color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          '中': { color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          '高': { color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
        }
        const config = levelMap[level] || levelMap['中']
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
            fontWeight: 600
          }}>
            <AlertFilled style={{ fontSize: '11px' }} />
            {level}
          </div>
        )
      }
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
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (status) => {
        const statusMap = {
          completed: { text: '已完成', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> },
          inProgress: { text: '实训中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <BuildFilled /> },
          notStarted: { text: '待开始', color: '#9CA3AF', bg: isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)', icon: <ClockCircleFilled /> }
        }
        const config = statusMap[status]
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
            fontWeight: 600
          }}>
            {config.icon}
            {config.text}
          </div>
        )
      }
    },
    {
      title: '成绩',
      dataIndex: 'score',
      width: 100,
      render: (score, record) => (
        score !== null ? (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 12px',
            borderRadius: '20px',
            background: score >= 90 ? (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)') :
                       score >= 60 ? (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)') :
                       (isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)'),
            color: score >= 90 ? '#10B981' : score >= 60 ? '#F59E0B' : '#EF4444',
            fontSize: '14px',
            fontWeight: 700
          }}>
            <TrophyFilled style={{ fontSize: '12px' }} />
            {score}分
          </div>
        ) : (
          <span style={{ color: theme.text.secondary, fontSize: '13px' }}>-</span>
        )
      )
    },
    {
      title: '截止时间',
      dataIndex: 'deadline',
      width: 120,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ScheduleFilled style={{ color: theme.text.secondary, fontSize: '12px' }} />
          <span style={{ fontSize: '13px', color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      width: 140,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => handleView(record)}
              style={{
                color: '#6366F1',
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Tooltip>
          {record.status !== 'completed' && (
            <Tooltip title={record.status === 'notStarted' ? '开始实训' : '继续实训'}>
              <Button
                type="primary"
                size="small"
                icon={record.status === 'notStarted' ? <PlayCircleFilled /> : <BuildFilled />}
                onClick={(e) => handleStart(record, e)}
                style={{
                  borderRadius: '6px',
                  background: record.status === 'notStarted'
                    ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
                    : 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
                  border: 'none',
                  fontSize: '12px'
                }}
              >
                {record.status === 'notStarted' ? '开始' : '继续'}
              </Button>
            </Tooltip>
          )}
        </Space>
      )
    }
  ]

  // 行选择配置
  const rowSelection = {
    selectedRowKeys,
    onChange: (keys) => setSelectedRowKeys(keys)
  }

  const [hoveredRow, setHoveredRow] = useState(null)

  return (
    <PageContainer>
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
          borderRadius: '16px',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          background: isDark
            ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          boxShadow: isDark
            ? '0 4px 20px rgba(0,0,0,0.3)'
            : '0 4px 20px rgba(0,0,0,0.05)',
          marginBottom: '24px',
          overflow: 'hidden'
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
            background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              color: '#fff'
            }}>
              <SearchOutlined />
            </div>
            <span style={{ fontSize: '16px', fontWeight: 600, color: theme.text.primary }}>筛选条件</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: theme.text.secondary }}>{isFilterExpanded ? '收起' : '展开'}</span>
            {isFilterExpanded ? <UpOutlined style={{ color: theme.text.secondary }} /> : <DownOutlined style={{ color: theme.text.secondary }} />}
          </div>
        </div>

        {isFilterExpanded && (
          <div style={{ padding: '20px' }}>
            <Form form={searchForm} layout="vertical">
              <Row gutter={[16, 0]}>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item name="taskName" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><ExperimentFilled style={{ marginRight: '6px' }} />实训名称</span>}>
                    <Input
                      placeholder="请输入实训名称"
                      style={{
                        borderRadius: '10px',
                        background: isDark ? 'rgba(255,255,255,0.05)' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`,
                        color: theme.text.primary
                      }}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item name="taskType" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><ToolFilled style={{ marginRight: '6px' }} />实训类型</span>}>
                    <Select
                      placeholder="请选择实训类型"
                      allowClear
                      style={{
                        borderRadius: '10px'
                      }}
                      dropdownStyle={{
                        background: isDark ? '#1e293b' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                      }}
                    >
                      <Select.Option value="机床操作">机床操作</Select.Option>
                      <Select.Option value="切削加工">切削加工</Select.Option>
                      <Select.Option value="综合实训">综合实训</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item name="status" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><CheckCircleFilled style={{ marginRight: '6px' }} />实训状态</span>}>
                    <Select
                      placeholder="请选择状态"
                      allowClear
                      style={{
                        borderRadius: '10px'
                      }}
                      dropdownStyle={{
                        background: isDark ? '#1e293b' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                      }}
                    >
                      <Select.Option value="notStarted">待开始</Select.Option>
                      <Select.Option value="inProgress">实训中</Select.Option>
                      <Select.Option value="completed">已完成</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item name="safetyLevel" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><AlertFilled style={{ marginRight: '6px' }} />安全等级</span>}>
                    <Select
                      placeholder="请选择安全等级"
                      allowClear
                      style={{
                        borderRadius: '10px'
                      }}
                      dropdownStyle={{
                        background: isDark ? '#1e293b' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                      }}
                    >
                      <Select.Option value="低">低</Select.Option>
                      <Select.Option value="中">中</Select.Option>
                      <Select.Option value="高">高</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={24} style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  <Button
                    icon={<ReloadOutlined />}
                    onClick={handleReset}
                    style={{
                      borderRadius: '10px',
                      height: '40px',
                      padding: '0 24px',
                      border: `1px solid ${isDark ? 'rgba(255,255,255,0.15)' : '#e5e7eb'}`,
                      color: theme.text.primary,
                      background: isDark ? 'rgba(255,255,255,0.05)' : '#fff'
                    }}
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
                      borderRadius: '10px',
                      height: '40px',
                      padding: '0 24px',
                      background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                      border: 'none',
                      boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)'
                    }}
                  >
                    查询
                  </Button>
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
          background: isDark
            ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          boxShadow: isDark
            ? '0 4px 20px rgba(0,0,0,0.3)'
            : '0 4px 20px rgba(0,0,0,0.05)'
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 批量操作按钮 */}
        <div style={{ marginBottom: '16px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="glow-button-primary"
            style={{
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none',
              boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)'
            }}
          >
            新增实训
          </Button>
          <Popconfirm
            title="确认删除"
            description={`确定要删除选中的 ${selectedRowKeys.length} 个实训任务吗？`}
            onConfirm={handleBatchDelete}
            okText="确认"
            cancelText="取消"
          >
            <Button
              danger
              icon={<DeleteOutlined />}
              disabled={selectedRowKeys.length === 0}
              style={{
                borderRadius: '10px'
              }}
            >
              批量删除
            </Button>
          </Popconfirm>
          <Button
            icon={<DownloadOutlined />}
            onClick={handleDownloadTemplate}
            style={{
              borderRadius: '10px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.15)' : '#e5e7eb'}`,
              color: theme.text.primary,
              background: isDark ? 'rgba(255,255,255,0.05)' : '#fff'
            }}
          >
            下载模板
          </Button>
          <Button
            icon={<UploadOutlined />}
            onClick={handleBatchImport}
            style={{
              borderRadius: '10px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.15)' : '#e5e7eb'}`,
              color: theme.text.primary,
              background: isDark ? 'rgba(255,255,255,0.05)' : '#fff'
            }}
          >
            批量导入
          </Button>
          <Button
            icon={<ExportOutlined />}
            onClick={handleBatchExport}
            style={{
              borderRadius: '10px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.15)' : '#e5e7eb'}`,
              color: theme.text.primary,
              background: isDark ? 'rgba(255,255,255,0.05)' : '#fff'
            }}
          >
            批量导出
          </Button>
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
              key="start"
              type="primary"
              icon={<PlayCircleFilled />}
              onClick={() => {
                setIsDetailModalOpen(false)
                setIsStartModalOpen(true)
              }}
              style={{
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                border: 'none'
              }}
            >
              {currentRecord?.status === 'notStarted' ? '开始实训' : '继续实训'}
            </Button>
          )
        ].filter(Boolean)}
        width={850}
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
                {currentRecord.status === 'completed' ? <SafetyCertificateFilled /> : currentRecord.status === 'inProgress' ? <BuildFilled /> : <ExperimentFilled />}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: theme.text.primary, lineHeight: 1.5 }}>
                  {currentRecord.taskName}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                  <Tag color="blue">{currentRecord.taskType}</Tag>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>{currentRecord.location}</span>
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
                {currentRecord.status === 'completed' ? <SafetyCertificateFilled /> :
                 currentRecord.status === 'inProgress' ? <BuildFilled /> : <ExperimentFilled />}
                {currentRecord.status === 'completed' ? '已完成' :
                 currentRecord.status === 'inProgress' ? '实训中' : '待开始'}
              </div>
            </div>

            <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
              <Col span={6}>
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
              <Col span={6}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>安全等级</div>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: currentRecord.safetyLevel === '高' ? '#EF4444' :
                           currentRecord.safetyLevel === '中' ? '#F59E0B' : '#10B981'
                  }}>{currentRecord.safetyLevel}</div>
                </div>
              </Col>
              <Col span={6}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>学时</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.duration}</div>
                </div>
              </Col>
              <Col span={6}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                    {currentRecord.score !== null ? '最终成绩' : '完成进度'}
                  </div>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: currentRecord.score !== null
                      ? (currentRecord.score >= 90 ? '#10B981' : currentRecord.score >= 60 ? '#F59E0B' : '#EF4444')
                      : (currentRecord.status === 'completed' ? '#10B981' :
                         currentRecord.status === 'inProgress' ? '#F59E0B' : '#9CA3AF')
                  }}>
                    {currentRecord.score !== null ? `${currentRecord.score}分` : `${currentRecord.progress}%`}
                  </div>
                </div>
              </Col>
            </Row>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>实训描述</div>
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
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>实训要求</div>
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

            <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
              <Col span={12}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>所需设备</div>
                <div style={{
                  padding: '12px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {currentRecord.equipment?.map((item, index) => (
                      <Tag key={index} color="purple" style={{ margin: 0 }}>{item}</Tag>
                    ))}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>安全用品</div>
                <div style={{
                  padding: '12px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {currentRecord.safetyItems?.map((item, index) => (
                      <Tag key={index} color="orange" style={{ margin: 0 }}>{item}</Tag>
                    ))}
                  </div>
                </div>
              </Col>
            </Row>

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>实训步骤</div>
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

            {currentRecord.instructorComment && (
              <div style={{ marginTop: '24px', padding: '16px', background: isDark ? 'rgba(99, 102, 241, 0.05)' : 'rgba(99, 102, 241, 0.03)', borderRadius: '10px', border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.08)'}` }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '8px' }}>
                  <ExclamationCircleFilled style={{ color: '#6366F1', marginRight: '8px' }} />
                  教师评语
                </div>
                <div style={{ fontSize: '14px', color: theme.text.secondary, lineHeight: 1.6 }}>
                  {currentRecord.instructorComment}
                </div>
              </div>
            )}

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

      {/* 开始实训弹窗 */}
      <Modal
        title={null}
        open={isStartModalOpen}
        onCancel={() => setIsStartModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsStartModalOpen(false)} style={{ borderRadius: '8px' }}>
            取消
          </Button>,
          <Button
            key="confirm"
            type="primary"
            icon={<CheckOutlined />}
            onClick={() => {
              message.success(currentRecord?.status === 'notStarted' ? '实训已开始' : '继续实训')
              setIsStartModalOpen(false)
            }}
            style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none'
            }}
          >
            确认{currentRecord?.status === 'notStarted' ? '开始' : '继续'}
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
                <BuildFilled />
              </div>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
                {currentRecord.status === 'notStarted' ? '开始实训' : '继续实训'}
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
                  实训地点: {currentRecord.location}
                </span>
              </div>
            </div>

            <div style={{
              padding: '16px',
              background: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)',
              borderRadius: '10px',
              border: `1px solid ${isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)'}`,
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <AlertFilled style={{ color: '#EF4444', fontSize: '16px' }} />
                <span style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>安全提醒</span>
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: theme.text.secondary, lineHeight: 1.6 }}>
                本实训安全等级为 <span style={{ color: '#EF4444', fontWeight: 600 }}>{currentRecord.safetyLevel}</span>，
                请严格遵守安全操作规程，正确佩戴防护用品。
              </p>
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
                请在 <span style={{ color: '#F59E0B', fontWeight: 600 }}>{currentRecord.deadline}</span> 前完成实训并提交报告。
                逾期未提交将影响最终成绩评定。
              </p>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default PracticeTasks