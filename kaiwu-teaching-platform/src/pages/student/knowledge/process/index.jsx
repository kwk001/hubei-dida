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
  Avatar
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
  SettingFilled,
  BuildFilled,
  FilePdfFilled,
  VideoCameraFilled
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

const Process = () => {
  const { theme, isDark } = useTheme()
  const [searchForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isFilterExpanded, setIsFilterExpanded] = useState(true)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [viewMode, setViewMode] = useState('all')

  // 统计数据
  const stats = {
    totalProcess: 28,
    studied: 18,
    notStudied: 10,
    mastered: 12
  }

  // 使用动画数字
  const animatedStats = {
    totalProcess: useAnimatedNumber(stats.totalProcess),
    studied: useAnimatedNumber(stats.studied),
    notStudied: useAnimatedNumber(stats.notStudied),
    mastered: useAnimatedNumber(stats.mastered)
  }

  // 统计卡片配置
  const statsCards = [
    {
      title: '工艺总数',
      value: animatedTotalProcess,
      suffix: '个',
      icon: <SettingFilled />,
      color: '#6366F1',
      trend: '+3',
      trendUp: true
    },
    {
      title: '已学习',
      value: animatedStudied,
      suffix: '个',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+5',
      trendUp: true
    },
    {
      title: '未学习',
      value: animatedNotStudied,
      suffix: '个',
      icon: <HourglassFilled />,
      color: '#F59E0B',
      trend: '-2',
      trendUp: false
    },
    {
      title: '已掌握',
      value: animatedMastered,
      suffix: '个',
      icon: <TrophyFilled />,
      color: '#8B5CF6',
      trend: '+4',
      trendUp: true
    }
  ]

  // 模拟数据
  const mockData = [
    {
      key: '1',
      processName: '数控车削加工工艺',
      processCode: 'PROC-CNC-001',
      category: '数控加工',
      difficulty: 'medium',
      status: 'mastered',
      studyProgress: 100,
      studyTime: '12小时',
      updateTime: '2026-03-14 15:30',
      description: '数控车削加工是一种高精度的加工方法，适用于加工回转体零件。本工艺详细介绍了数控车床的编程方法、刀具选择、切削参数设置等内容。',
      steps: [
        { name: '工艺分析', completed: true },
        { name: '程序编制', completed: true },
        { name: '刀具准备', completed: true },
        { name: '工件装夹', completed: true },
        { name: '程序调试', completed: true },
        { name: '正式加工', completed: true }
      ],
      attachments: [
        { name: '数控车削工艺卡.pdf', type: 'pdf', size: '2.3MB' },
        { name: '操作视频.mp4', type: 'video', size: '156MB' }
      ]
    },
    {
      key: '2',
      processName: '铣削加工工艺',
      processCode: 'PROC-MILL-002',
      category: '铣削加工',
      difficulty: 'hard',
      status: 'studying',
      studyProgress: 65,
      studyTime: '8小时',
      updateTime: '2026-03-13 10:20',
      description: '铣削加工是机械加工中最常用的方法之一，适用于加工平面、沟槽、齿轮等零件。本工艺涵盖立式铣床和卧式铣床的操作方法。',
      steps: [
        { name: '工艺分析', completed: true },
        { name: '程序编制', completed: true },
        { name: '刀具准备', completed: true },
        { name: '工件装夹', completed: false },
        { name: '程序调试', completed: false },
        { name: '正式加工', completed: false }
      ],
      attachments: [
        { name: '铣削工艺规范.pdf', type: 'pdf', size: '3.1MB' }
      ]
    },
    {
      key: '3',
      processName: '钻孔加工工艺',
      processCode: 'PROC-DRILL-003',
      category: '孔加工',
      difficulty: 'easy',
      status: 'mastered',
      studyProgress: 100,
      studyTime: '6小时',
      updateTime: '2026-03-10 09:15',
      description: '钻孔是机械加工中最基本的工序之一。本工艺介绍各种钻孔方法、钻头选择、切削液使用等内容。',
      steps: [
        { name: '工艺分析', completed: true },
        { name: '钻头选择', completed: true },
        { name: '参数设置', completed: true },
        { name: '加工操作', completed: true }
      ],
      attachments: [
        { name: '钻孔工艺手册.pdf', type: 'pdf', size: '1.8MB' },
        { name: '钻头选用指南.pdf', type: 'pdf', size: '890KB' }
      ]
    },
    {
      key: '4',
      processName: '磨削加工工艺',
      processCode: 'PROC-GRIND-004',
      category: '精密加工',
      difficulty: 'hard',
      status: 'notStarted',
      studyProgress: 0,
      studyTime: '-',
      updateTime: '-',
      description: '磨削加工是精密加工的重要方法，可获得较高的尺寸精度和表面质量。本工艺介绍平面磨削、外圆磨削、内圆磨削等技术。',
      steps: [
        { name: '工艺分析', completed: false },
        { name: '砂轮选择', completed: false },
        { name: '参数设置', completed: false },
        { name: '加工操作', completed: false }
      ],
      attachments: [
        { name: '磨削工艺详解.pdf', type: 'pdf', size: '4.2MB' }
      ]
    },
    {
      key: '5',
      processName: '线切割加工工艺',
      processCode: 'PROC-WIRE-005',
      category: '特种加工',
      difficulty: 'medium',
      status: 'studying',
      studyProgress: 40,
      studyTime: '5小时',
      updateTime: '2026-03-12 14:00',
      description: '电火花线切割加工是一种特种加工方法，适用于加工复杂形状的导电材料。本工艺介绍快走丝和慢走丝线切割技术。',
      steps: [
        { name: '工艺分析', completed: true },
        { name: '程序编制', completed: true },
        { name: '参数设置', completed: false },
        { name: '加工操作', completed: false }
      ],
      attachments: [
        { name: '线切割工艺指南.pdf', type: 'pdf', size: '2.8MB' },
        { name: '操作演示.mp4', type: 'video', size: '89MB' }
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

  // 处理学习
  const handleStudy = (record) => {
    message.info(`开始学习工艺: ${record.processName}`)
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
        工艺名称: '示例工艺',
        工艺代码: 'PROC-001',
        工艺分类: '数控加工',
        难度等级: '中等'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '工艺模板')
    XLSX.writeFile(wb, '工艺导入模板.xlsx')
    message.success('模板下载成功')
  }

  // 处理批量导入
  const handleBatchImport = () => {
    message.info('批量导入功能开发中...')
  }

  // 处理批量导出
  const handleBatchExport = () => {
    const exportData = data.map(item => ({
      '工艺名称': item.processName,
      '工艺代码': item.processCode,
      '工艺分类': item.category,
      '难度': item.difficulty === 'easy' ? '简单' : item.difficulty === 'medium' ? '中等' : '困难',
      '状态': item.status === 'mastered' ? '已掌握' : item.status === 'studying' ? '学习中' : '未学习',
      '学习进度': item.studyProgress + '%',
      '学习时间': item.studyTime,
      '更新时间': item.updateTime
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '工艺数据')
    XLSX.writeFile(wb, `工艺数据_${dayjs().format('YYYYMMDD')}.xlsx`)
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
      title: '工艺名称',
      dataIndex: 'processName',
      width: 220,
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
            <SettingFilled />
          </div>
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, fontSize: '14px' }}>{text}</div>
            <div style={{ fontSize: '12px', color: theme.text.secondary }}>{record.processCode}</div>
          </div>
        </div>
      )
    },
    {
      title: '工艺分类',
      dataIndex: 'category',
      width: 130,
      render: (text) => (
        <Tag color="blue" style={{ fontSize: '12px', padding: '2px 8px' }}>{text}</Tag>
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
      title: '学习进度',
      dataIndex: 'studyProgress',
      width: 180,
      render: (progress) => (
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
      title: '学习时间',
      dataIndex: 'studyTime',
      width: 120,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ClockCircleFilled style={{ color: '#8B5CF6', fontSize: '14px' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{text}</span>
        </div>
      )
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      width: 160,
      render: (text) => (
        <span style={{ fontSize: '13px', color: theme.text.secondary }}>{text}</span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (status) => {
        const statusMap = {
          'notStarted': { text: '未学习', color: '#9CA3AF', bg: isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)', icon: <HourglassFilled /> },
          'studying': { text: '学习中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <PlayCircleFilled /> },
          'mastered': { text: '已掌握', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> }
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
          {record.status !== 'mastered' ? (
            <Button
              type="primary"
              size="small"
              icon={<PlayCircleOutlined />}
              onClick={(e) => {
                e.stopPropagation()
                handleStudy(record)
              }}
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
              onClick={(e) => {
                e.stopPropagation()
                handleView(record)
              }}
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
          工艺管理
        </h1>
        <p style={{ margin: '8px 0 0 0', color: theme.text.secondary, fontSize: '14px' }}>
          学习和管理各类加工工艺知识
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
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><SettingFilled style={{ marginRight: '6px' }} />工艺名称</span>} name="processName">
                    <Input placeholder="请输入工艺名称" allowClear style={{ borderRadius: '8px' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><BuildFilled style={{ marginRight: '6px' }} />工艺分类</span>} name="category">
                    <Select placeholder="请选择分类" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="数控加工">数控加工</Select.Option>
                      <Select.Option value="铣削加工">铣削加工</Select.Option>
                      <Select.Option value="孔加工">孔加工</Select.Option>
                      <Select.Option value="精密加工">精密加工</Select.Option>
                      <Select.Option value="特种加工">特种加工</Select.Option>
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
                  <Form.Item label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><CheckCircleFilled style={{ marginRight: '6px' }} />学习状态</span>} name="status">
                    <Select placeholder="请选择状态" allowClear style={{ borderRadius: '8px' }}>
                      <Select.Option value="notStarted">未学习</Select.Option>
                      <Select.Option value="studying">学习中</Select.Option>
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
              type={viewMode === 'studying' ? 'primary' : 'default'}
              size="small"
              onClick={() => setViewMode('studying')}
              style={{ borderRadius: '6px' }}
            >
              学习中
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
          currentRecord?.status !== 'mastered' && (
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
                <SettingFilled />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
                  {currentRecord.processName}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                  <Tag color="blue">{currentRecord.category}</Tag>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>{currentRecord.processCode}</span>
                </div>
              </div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 16px',
                borderRadius: '20px',
                background: currentRecord.status === 'mastered' ? (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)') :
                           currentRecord.status === 'studying' ? (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)') :
                           (isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)'),
                color: currentRecord.status === 'mastered' ? '#10B981' :
                       currentRecord.status === 'studying' ? '#F59E0B' : '#9CA3AF',
                fontSize: '14px',
                fontWeight: 600
              }}>
                {currentRecord.status === 'mastered' ? <CheckCircleFilled /> :
                 currentRecord.status === 'studying' ? <PlayCircleFilled /> : <HourglassFilled />}
                {currentRecord.status === 'mastered' ? '已掌握' :
                 currentRecord.status === 'studying' ? '学习中' : '未学习'}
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>学习时间</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.studyTime}</div>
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>学习进度</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#6366F1' }}>{currentRecord.studyProgress}%</div>
                </div>
              </Col>
            </Row>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>学习进度</div>
              <Progress
                percent={currentRecord.studyProgress}
                strokeColor={
                  currentRecord.studyProgress === 100 ? '#10B981' :
                  currentRecord.studyProgress >= 60 ? '#6366F1' :
                  currentRecord.studyProgress >= 30 ? '#F59E0B' : '#EF4444'
                }
                trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
                strokeWidth={12}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>工艺步骤</div>
              <div style={{
                maxHeight: '200px',
                overflow: 'auto',
                padding: '12px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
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

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>附件资料</div>
              <div style={{
                padding: '12px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
              }}>
                {currentRecord.attachments?.map((file, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px',
                      borderRadius: '8px',
                      background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
                      marginBottom: index < currentRecord.attachments.length - 1 ? '8px' : 0
                    }}
                  >
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: file.type === 'pdf' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      color: file.type === 'pdf' ? '#EF4444' : '#6366F1'
                    }}>
                      {file.type === 'pdf' ? <FilePdfFilled /> : <VideoCameraFilled />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>{file.name}</div>
                      <div style={{ fontSize: '12px', color: theme.text.secondary }}>{file.size}</div>
                    </div>
                    <Button type="text" size="small" icon={<EyeOutlined />} style={{ color: theme.primary }}>
                      查看
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>工艺简介</div>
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

export default Process
