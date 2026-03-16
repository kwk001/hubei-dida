import { useState } from 'react'
import { Table, Button, Tag, Space, Input, Modal, message, Card, Badge, Tooltip, Select, Progress, Steps } from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  DownOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  CheckCircleFilled,
  ClockCircleFilled,
  LoadingOutlined,
  TeamOutlined,
  TrophyFilled,
  BarChartOutlined,
  CalendarFilled,
  PlayCircleFilled,
  PauseCircleFilled,
  SafetyOutlined,
  WarningFilled,
  ExperimentFilled,
  ToolFilled,
  SettingFilled,
  FileTextFilled,
  ContainerFilled,
  DatabaseFilled,
  FlagFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const { Option } = Select
const { Step } = Steps

const PracticeTask = () => {
  const { theme, isDark } = useTheme()
  const [searchText, setSearchText] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [hoveredRow, setHoveredRow] = useState(null)
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false)
  const [typeFilter, setTypeFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [safetyFilter, setSafetyFilter] = useState('all')
  const [isSearching, setIsSearching] = useState(false)
  const [filteredData, setFilteredData] = useState(null)
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  // 表单状态
  const [taskName, setTaskName] = useState('')
  const [taskType, setTaskType] = useState('machining')
  const [taskDifficulty, setTaskDifficulty] = useState('medium')
  const [taskDuration, setTaskDuration] = useState('')
  const [taskPoints, setTaskPoints] = useState(20)
  const [safetyLevel, setSafetyLevel] = useState('medium')
  const [taskDescription, setTaskDescription] = useState('')
  const [steps, setSteps] = useState([{ title: '', description: '' }])

  // 统计数据
  const animatedStats = {
    total: useAnimatedNumber(96, 1500),
    machining: useAnimatedNumber(45, 1500),
    assembly: useAnimatedNumber(32, 1500),
    inspection: useAnimatedNumber(19, 1500)
  }

  // 查询处理函数
  const handleSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      let result = [...data]
      if (searchText.trim()) {
        result = result.filter(item =>
          item.name.toLowerCase().includes(searchText.toLowerCase())
        )
      }
      if (typeFilter !== 'all') {
        result = result.filter(item => item.type === typeFilter)
      }
      if (difficultyFilter !== 'all') {
        result = result.filter(item => item.difficulty === difficultyFilter)
      }
      if (safetyFilter !== 'all') {
        result = result.filter(item => item.safetyLevel === safetyFilter)
      }
      setFilteredData(result)
      setIsSearching(false)
      message.success(`查询完成，共找到 ${result.length} 条记录`)
    }, 800)
  }

  const handleReset = () => {
    setSearchText('')
    setTypeFilter('all')
    setDifficultyFilter('all')
    setSafetyFilter('all')
    setFilteredData(null)
    message.success('筛选条件已重置')
  }

  // 表格数据
  const data = [
    {
      key: '1',
      name: '数控车床操作实训',
      type: 'machining',
      typeText: '加工类',
      difficulty: 'hard',
      difficultyText: '困难',
      category: '数控车床',
      duration: 120,
      points: 25,
      safetyLevel: 'high',
      safetyText: '高风险',
      status: 'active',
      completionCount: 128,
      avgScore: 76,
      passRate: 82,
      creator: '张教授',
      createTime: '2026-03-15 10:30',
      description: '数控车床基本操作与编程实训',
      equipment: ['数控车床CK6140', '刀具套装', '量具'],
      steps: [
        { title: '安全培训', description: '学习数控车床安全操作规程' },
        { title: '机床认识', description: '熟悉数控车床各部件功能' },
        { title: '程序输入', description: '学习数控程序输入与编辑' },
        { title: '对刀操作', description: '掌握工件坐标系设定方法' },
        { title: '实际加工', description: '完成简单零件的数控加工' }
      ]
    },
    {
      key: '2',
      name: '机械装配基础实训',
      type: 'assembly',
      typeText: '装配类',
      difficulty: 'medium',
      difficultyText: '中等',
      category: '机械装配',
      duration: 90,
      points: 20,
      safetyLevel: 'low',
      safetyText: '低风险',
      status: 'active',
      completionCount: 234,
      avgScore: 84,
      passRate: 91,
      creator: '李老师',
      createTime: '2026-03-14 14:20',
      description: '机械零部件装配与调试实训',
      equipment: ['装配工具套装', '测量仪器', '标准件'],
      steps: [
        { title: '图纸识读', description: '学习装配图纸的识读方法' },
        { title: '零件准备', description: '检查并准备装配所需零件' },
        { title: '装配操作', description: '按照工艺要求进行装配' },
        { title: '调试检验', description: '完成装配后的调试与检验' }
      ]
    },
    {
      key: '3',
      name: '三坐标测量实训',
      type: 'inspection',
      typeText: '检测类',
      difficulty: 'hard',
      difficultyText: '困难',
      category: '精密测量',
      duration: 100,
      points: 22,
      safetyLevel: 'medium',
      safetyText: '中风险',
      status: 'draft',
      completionCount: 0,
      avgScore: 0,
      passRate: 0,
      creator: '王工程师',
      createTime: '2026-03-13 09:15',
      description: '三坐标测量机操作与编程实训',
      equipment: ['三坐标测量机', '标准球', '测头'],
      steps: [
        { title: '设备认识', description: '了解三坐标测量机结构' },
        { title: '软件操作', description: '学习测量软件基本操作' },
        { title: '坐标系建立', description: '掌握工件坐标系建立方法' },
        { title: '测量编程', description: '学习自动测量程序编写' },
        { title: '数据分析', description: '测量数据处理与报告输出' }
      ]
    },
    {
      key: '4',
      name: '铣削加工实训',
      type: 'machining',
      typeText: '加工类',
      difficulty: 'medium',
      difficultyText: '中等',
      category: '数控铣床',
      duration: 100,
      points: 20,
      safetyLevel: 'high',
      safetyText: '高风险',
      status: 'active',
      completionCount: 156,
      avgScore: 79,
      passRate: 86,
      creator: '赵老师',
      createTime: '2026-03-12 16:45',
      description: '数控铣床操作与编程实训',
      equipment: ['数控铣床XK7132', '刀具库', '夹具'],
      steps: [
        { title: '安全教育', description: '铣床操作安全注意事项' },
        { title: '机床操作', description: '数控铣床面板操作练习' },
        { title: '程序编制', description: '铣削加工程序编写' },
        { title: '实际加工', description: '完成平面和轮廓加工' }
      ]
    },
    {
      key: '5',
      name: '焊接技术基础实训',
      type: 'assembly',
      typeText: '装配类',
      difficulty: 'easy',
      difficultyText: '简单',
      category: '焊接技术',
      duration: 60,
      points: 15,
      safetyLevel: 'high',
      safetyText: '高风险',
      status: 'disabled',
      completionCount: 89,
      avgScore: 87,
      passRate: 94,
      creator: '刘老师',
      createTime: '2026-03-11 11:20',
      description: '手工电弧焊基础操作实训',
      equipment: ['电焊机', '焊条', '防护用具'],
      steps: [
        { title: '安全培训', description: '焊接作业安全防护要求' },
        { title: '设备调试', description: '电焊机参数设置与调试' },
        { title: '基本操作', description: '引弧、运条、收弧练习' },
        { title: '焊接练习', description: '平焊、立焊基本技能训练' }
      ]
    }
  ]

  const displayData = filteredData || data

  // 表格列定义
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      fixed: 'left',
      render: (_, __, index) => (
        <span style={{
          fontWeight: 600,
          color: theme.text.secondary,
          fontSize: '14px'
        }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      )
    },
{
      title: '任务信息',
      dataIndex: 'name',
      width: 320,
      fixed: 'left',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)'}`,
          }}>
            <ExperimentFilled style={{ fontSize: '20px', color: '#6366F1' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontWeight: 600,
              color: theme.text.primary,
              fontSize: '14px',
              lineHeight: 1.4,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>{text}</div>
            <div style={{
              fontSize: '13px',
              color: theme.text.secondary,
              marginTop: '6px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>{record.description}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <Tag color="blue" style={{ fontSize: '11px', padding: '0 6px' }}>{record.category}</Tag>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '类型',
      dataIndex: 'typeText',
      width: 100,
      render: (text, record) => {
        const typeColors = {
          machining: '#6366F1',
          assembly: '#10B981',
          inspection: '#F59E0B'
        }
        return (
          <Tag style={{
            background: isDark ? `${typeColors[record.type]}20` : `${typeColors[record.type]}10`,
            color: typeColors[record.type],
            border: `1px solid ${typeColors[record.type]}40`,
            fontSize: '12px',
            fontWeight: 500
          }}>
            {text}
          </Tag>
        )
      }
    },
    {
      title: '难度',
      dataIndex: 'difficultyText',
      width: 90,
      render: (text, record) => {
        const difficultyColors = {
          easy: { color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          medium: { color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          hard: { color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
        }
        const config = difficultyColors[record.difficulty]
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
            <TrophyFilled style={{ fontSize: '10px' }} />
            {text}
          </div>
        )
      }
    },
    {
      title: '安全等级',
      dataIndex: 'safetyText',
      width: 100,
      render: (text, record) => {
        const safetyColors = {
          low: { color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          medium: { color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          high: { color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
        }
        const config = safetyColors[record.safetyLevel]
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
            <SafetyOutlined style={{ fontSize: '11px' }} />
            {text}
          </div>
        )
      }
    },
    {
      title: '时长',
      dataIndex: 'duration',
      width: 90,
      render: (duration) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ClockCircleFilled style={{ color: '#6366F1', fontSize: '14px' }} />
          <span style={{ fontWeight: 600, color: theme.text.primary }}>{duration}分钟</span>
        </div>
      )
    },
    {
      title: '积分',
      dataIndex: 'points',
      width: 80,
      render: (points) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <TrophyFilled style={{ color: '#F59E0B', fontSize: '14px' }} />
          <span style={{ fontWeight: 600, color: theme.text.primary }}>{points}</span>
        </div>
      )
    },
    {
      title: '完成人数',
      dataIndex: 'completionCount',
      width: 100,
      render: (count) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <TeamOutlined style={{ color: '#10B981', fontSize: '14px' }} />
          <span style={{ fontWeight: 600, color: theme.text.primary }}>{count}</span>
        </div>
      )
    },
    {
      title: '平均分',
      dataIndex: 'avgScore',
      width: 100,
      render: (score) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: `conic-gradient(#6366F1 ${score * 3.6}deg, ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'} 0deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px',
            fontWeight: 700,
            color: theme.text.primary
          }}>
            {score}
          </div>
        </div>
      )
    },
    {
      title: '及格率',
      dataIndex: 'passRate',
      width: 120,
      render: (rate) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Progress
            percent={rate}
            size="small"
            strokeColor={rate >= 80 ? '#10B981' : rate >= 60 ? '#F59E0B' : '#EF4444'}
            trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
            style={{ width: '60px' }}
          />
          <span style={{
            fontSize: '12px',
            fontWeight: 600,
            color: rate >= 80 ? '#10B981' : rate >= 60 ? '#F59E0B' : '#EF4444'
          }}>{rate}%</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 90,
      render: (status) => {
        const statusMap = {
          active: { text: '启用', color: 'success' },
          draft: { text: '草稿', color: 'warning' },
          disabled: { text: '停用', color: 'default' }
        }
        const config = statusMap[status]
        return (
          <Badge
            status={config.color}
            text={config.text}
            style={{ color: theme.text.primary }}
          />
        )
      }
    },
    {
      title: '创建人',
      dataIndex: 'creator',
      width: 100,
      render: (text) => (
        <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{text}</span>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="查看">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => handleView(record)}
              style={{ color: '#6366F1' }}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
              style={{ color: '#10B981' }}
            />
          </Tooltip>
          <Tooltip title="删除">
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ]

  // 步骤管理
  const addStep = () => {
    setSteps([...steps, { title: '', description: '' }])
  }

  const removeStep = (index) => {
    if (steps.length > 1) {
      setSteps(steps.filter((_, i) => i !== index))
    }
  }

  const updateStep = (index, field, value) => {
    const newSteps = [...steps]
    newSteps[index][field] = value
    setSteps(newSteps)
  }

  // 事件处理函数
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
  }

  const handleEdit = (record) => {
    setIsEditMode(true)
    setCurrentRecord(record)
    setTaskName(record.name)
    setTaskType(record.type)
    setTaskDifficulty(record.difficulty)
    setTaskDuration(record.duration.toString())
    setTaskPoints(record.points)
    setSafetyLevel(record.safetyLevel)
    setTaskDescription(record.description)
    setSteps(record.steps.map(s => ({ ...s })))
    setIsModalOpen(true)
  }

  const handleDelete = (record) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除任务"${record.name}"吗？`,
      okText: '确认',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        message.success('删除成功')
      }
    })
  }

  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的任务')
      return
    }
    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个任务吗？`,
      okText: '确认',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        setSelectedRowKeys([])
        message.success('批量删除成功')
      }
    })
  }

  const handleAdd = () => {
    setIsEditMode(false)
    setCurrentRecord(null)
    setTaskName('')
    setTaskType('machining')
    setTaskDifficulty('medium')
    setTaskDuration('')
    setTaskPoints(20)
    setSafetyLevel('medium')
    setTaskDescription('')
    setSteps([{ title: '', description: '' }])
    setIsModalOpen(true)
  }

  const handleSave = () => {
    if (!taskName.trim()) {
      message.error('请输入任务名称')
      return
    }
    message.success(isEditMode ? '编辑成功' : '添加成功')
    setIsModalOpen(false)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  }

  

  return (
    <PageContainer>
      {/* 统计卡片 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '24px'
      }}>
        {[
          { title: '任务总数', value: animatedStats.total, suffix: '个', icon: <DatabaseFilled />, color: '#6366F1', trend: '+6', trendUp: true },
          { title: '加工类', value: animatedStats.machining, suffix: '个', icon: <ToolFilled />, color: '#10B981', trend: '+3', trendUp: true },
          { title: '装配类', value: animatedStats.assembly, suffix: '个', icon: <CheckCircleFilled />, color: '#F59E0B', trend: '+2', trendUp: true },
          { title: '检测类', value: animatedStats.inspection, suffix: '个', icon: <ExperimentFilled />, color: '#8B5CF6', trend: '+1', trendUp: true }
        ].map((stat, index) => (
          <Card
            key={index}
            style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
              borderRadius: '16px',
              boxShadow: isDark ? 'none' : '0 1px 3px rgba(0,0,0,0.02)',
              overflow: 'hidden'
            }}
            bodyStyle={{ padding: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '14px', color: theme.text.secondary, marginBottom: '8px' }}>{stat.title}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontSize: '32px', fontWeight: 700, color: theme.text.primary }}>{stat.value}</span>
                  <span style={{ fontSize: '14px', color: theme.text.secondary }}>{stat.suffix}</span>
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: '8px',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  background: stat.trendUp ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: stat.trendUp ? '#10B981' : '#EF4444',
                  fontSize: '12px',
                  fontWeight: 500
                }}>
                  {stat.trendUp ? '↑' : '↓'} {stat.trend}
                </div>
              </div>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: `${stat.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: stat.color,
                fontSize: '24px'
              }}>
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* 筛选模块 */}
      <Card
        style={{
          background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
          borderRadius: '16px',
          marginBottom: '20px',
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div
          style={{
            padding: '16px 20px',
            borderBottom: showAdvancedFilter ? `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}` : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)',
            borderRadius: showAdvancedFilter ? '16px 16px 0 0' : '16px'
          }}
          onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SearchOutlined style={{ color: '#6366F1', fontSize: '16px' }} />
            <span style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>筛选条件</span>
            {(typeFilter !== 'all' || difficultyFilter !== 'all' || safetyFilter !== 'all') && (
              <Badge count={(typeFilter !== 'all' ? 1 : 0) + (difficultyFilter !== 'all' ? 1 : 0) + (safetyFilter !== 'all' ? 1 : 0)} style={{ backgroundColor: '#6366F1' }} />
            )}
          </div>
          <DownOutlined style={{
            color: theme.text.secondary,
            transform: showAdvancedFilter ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s'
          }} />
        </div>

        {showAdvancedFilter && (
          <div style={{ padding: '20px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px 24px'
            }}>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FileTextFilled style={{ color: '#6366F1' }} />
                  任务名称
                </div>
                <Input
                  placeholder="请输入任务名称"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ borderRadius: '10px' }}
                  prefix={<SearchOutlined style={{ color: theme.text.secondary }} />}
                />
              </div>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FlagFilled style={{ color: '#10B981' }} />
                  任务类型
                </div>
                <Select
                  value={typeFilter}
                  onChange={setTypeFilter}
                  style={{ width: '100%' }}
                  placeholder="全部类型"
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="all">全部类型</Option>
                  <Option value="machining">加工类</Option>
                  <Option value="assembly">装配类</Option>
                  <Option value="inspection">检测类</Option>
                </Select>
              </div>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <TrophyFilled style={{ color: '#F59E0B' }} />
                  难度等级
                </div>
                <Select
                  value={difficultyFilter}
                  onChange={setDifficultyFilter}
                  style={{ width: '100%' }}
                  placeholder="全部难度"
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="all">全部难度</Option>
                  <Option value="easy">简单</Option>
                  <Option value="medium">中等</Option>
                  <Option value="hard">困难</Option>
                </Select>
              </div>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <SafetyOutlined style={{ color: '#EF4444' }} />
                  安全等级
                </div>
                <Select
                  value={safetyFilter}
                  onChange={setSafetyFilter}
                  style={{ width: '100%' }}
                  placeholder="全部等级"
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="all">全部等级</Option>
                  <Option value="low">低风险</Option>
                  <Option value="medium">中风险</Option>
                  <Option value="high">高风险</Option>
                </Select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
              <Button
                icon={<ReloadOutlined />}
                onClick={handleReset}
                style={{ borderRadius: '10px' }}
              >
                重置
              </Button>
              <Button
                type="primary"
                icon={isSearching ? <LoadingOutlined /> : <SearchOutlined />}
                onClick={handleSearch}
                className="glow-button-primary"
                style={{
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                  border: 'none'
                }}
              >
                查询
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* 表格区域 */}
      <Card
        style={{
          background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
          borderRadius: '16px',
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 批量操作按钮 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAdd}
              className="glow-button-primary"
              style={{
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                border: 'none'
              }}
            >
              新增任务
            </Button>
            <Button
              danger
              icon={<DeleteOutlined />}
              onClick={handleBatchDelete}
              disabled={selectedRowKeys.length === 0}
              style={{ borderRadius: '10px' }}
            >
              批量删除
            </Button>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button icon={<DownloadOutlined />} style={{ borderRadius: '10px' }}>下载模板</Button>
            <Button icon={<UploadOutlined />} style={{ borderRadius: '10px' }}>批量导入</Button>
            <Button icon={<ExportOutlined />} style={{ borderRadius: '10px' }}>批量导出</Button>
          </div>
        </div>

        {/* 表格 */}
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={displayData}
          rowKey="key"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => (
              <span style={{ color: theme.text.secondary }}>
                共 <span style={{ color: theme.text.primary, fontWeight: 600 }}>{total}</span> 条记录
              </span>
            ),
            style: { marginTop: '16px' }
          }}
          scroll={{ x: 1400 }}
          onRow={(record) => ({
            onMouseEnter: () => setHoveredRow(record.key),
            onMouseLeave: () => setHoveredRow(null),
          })}
          rowClassName={(record) =>
            hoveredRow === record.key ? 'table-row-hover' : ''
          }
        />
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={null}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsModalOpen(false)} style={{ borderRadius: '10px' }}>
            取消
          </Button>,
          <Button
            key="submit"
            type="primary"
            onClick={handleSave}
            style={{
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none'
            }}
          >
            {isEditMode ? '保存修改' : '确认添加'}
          </Button>
        ]}
        width={700}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            fontSize: '28px',
            color: '#fff'
          }}>
            <ExperimentFilled />
          </div>
          <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
            {isEditMode ? '编辑实训任务' : '新增实训任务'}
          </h3>
          <p style={{ margin: '8px 0 0', fontSize: '14px', color: theme.text.secondary }}>
            {isEditMode ? '修改实训任务信息' : '创建新的实训任务'}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
              任务名称 <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <Input
              placeholder="请输入任务名称"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              style={{ borderRadius: '10px' }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                任务类型 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Select
                value={taskType}
                onChange={setTaskType}
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="machining">加工类</Option>
                <Option value="assembly">装配类</Option>
                <Option value="inspection">检测类</Option>
              </Select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                难度等级 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Select
                value={taskDifficulty}
                onChange={setTaskDifficulty}
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="easy">简单</Option>
                <Option value="medium">中等</Option>
                <Option value="hard">困难</Option>
              </Select>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                预计时长(分钟) <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Input
                placeholder="如：90"
                value={taskDuration}
                onChange={(e) => setTaskDuration(e.target.value)}
                style={{ borderRadius: '10px' }}
                type="number"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                任务积分 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Input
                placeholder="如：20"
                value={taskPoints}
                onChange={(e) => setTaskPoints(Number(e.target.value))}
                style={{ borderRadius: '10px' }}
                type="number"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                安全等级 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Select
                value={safetyLevel}
                onChange={setSafetyLevel}
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="low">低风险</Option>
                <Option value="medium">中风险</Option>
                <Option value="high">高风险</Option>
              </Select>
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
              任务描述
            </label>
            <Input.TextArea
              placeholder="请输入任务描述"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              rows={2}
              style={{ borderRadius: '10px' }}
            />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <label style={{ fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                实训步骤
              </label>
              <Button type="dashed" onClick={addStep} icon={<PlusOutlined />} size="small">
                添加步骤
              </Button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {steps.map((step, index) => (
                <div key={index} style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                }}>
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#6366F1',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    fontWeight: 600,
                    flexShrink: 0
                  }}>
                    {index + 1}
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <Input
                      placeholder="步骤标题"
                      value={step.title}
                      onChange={(e) => updateStep(index, 'title', e.target.value)}
                      style={{ borderRadius: '8px' }}
                    />
                    <Input.TextArea
                      placeholder="步骤描述"
                      value={step.description}
                      onChange={(e) => updateStep(index, 'description', e.target.value)}
                      rows={2}
                      style={{ borderRadius: '8px' }}
                    />
                  </div>
                  {steps.length > 1 && (
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => removeStep(index)}
                      style={{ flexShrink: 0 }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Modal>

      {/* 详情弹窗 */}
      <Modal
        title={null}
        open={isDetailModalOpen}
        onCancel={() => setIsDetailModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalOpen(false)} style={{ borderRadius: '10px' }}>
            关闭
          </Button>
        ]}
        width={700}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        {currentRecord && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontSize: '28px',
                color: '#fff'
              }}>
                <ExperimentFilled />
              </div>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
                {currentRecord.name}
              </h3>
              <p style={{ margin: '8px 0 0', fontSize: '14px', color: theme.text.secondary }}>
                {currentRecord.description}
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              marginBottom: '24px',
              padding: '16px',
              background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
              borderRadius: '12px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
            }}>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>类型：</span>
                <Tag style={{
                  background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
                  color: '#6366F1',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  marginLeft: '8px'
                }}>{currentRecord.typeText}</Tag>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>难度：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.difficultyText}</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>分类：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.category}</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>积分：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: '#F59E0B' }}>{currentRecord.points}分</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>时长：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.duration}分钟</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>安全等级：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: currentRecord.safetyLevel === 'high' ? '#EF4444' : currentRecord.safetyLevel === 'medium' ? '#F59E0B' : '#10B981' }}>
                  {currentRecord.safetyText}
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>
                <ToolFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                所需设备
              </div>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
              }}>
                {currentRecord.equipment?.map((item, index) => (
                  <Tag key={index} color="blue" style={{ fontSize: '13px', padding: '4px 12px' }}>
                    {item}
                  </Tag>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>
                <CheckCircleFilled style={{ marginRight: '8px', color: '#10B981' }} />
                实训步骤
              </div>
              <Steps
                direction="vertical"
                current={-1}
                style={{ padding: '16px', background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc', borderRadius: '10px' }}
              >
                {currentRecord.steps?.map((step, index) => (
                  <Step
                    key={index}
                    title={<span style={{ color: theme.text.primary, fontWeight: 500 }}>{step.title}</span>}
                    description={<span style={{ color: theme.text.secondary }}>{step.description}</span>}
                  />
                ))}
              </Steps>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>完成统计</div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px'
              }}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px' }}>完成人数</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#6366F1' }}>{currentRecord.completionCount}</div>
                </div>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px' }}>平均分</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#10B981' }}>{currentRecord.avgScore}</div>
                </div>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px' }}>及格率</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#F59E0B' }}>{currentRecord.passRate}%</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default PracticeTask
