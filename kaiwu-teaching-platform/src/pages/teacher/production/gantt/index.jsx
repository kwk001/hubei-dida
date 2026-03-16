import { useState, useEffect, useRef } from 'react'
import {
  Table,
  Button,
  Tag,
  Space,
  Input,
  Modal,
  message,
  Form,
  Select,
  Card,
  Row,
  Col,
  Popconfirm,
  DatePicker,
  Progress,
  Avatar,
  Tooltip,
  Badge,
  Slider,
  Checkbox,
  Timeline,
  Divider
} from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,CheckCircleFilled,
  ClockCircleFilled,
  CalendarFilled,
  TeamOutlined,
  TrophyFilled,
  EditFilled,
  CheckSquareFilled,
  EyeFilled,
  IdcardFilled,
  BookFilled,
  ContactsFilled,
  ScheduleFilled,
  RiseOutlined,
  FallOutlined,
  CheckOutlined,
  CloseOutlined,
  ProjectFilled,
  BarsOutlined,
  PlayCircleFilled,
  PauseCircleFilled,
  ExclamationCircleFilled,
  BarChartOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  FlagFilled,
  AppstoreFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select
const { RangePicker } = DatePicker
const { TextArea } = Input

const Gantt = () => {
  const { theme, isDark } = useTheme()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [selectedRows, setSelectedRows] = useState([])
  const [form] = Form.useForm()
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list') // 'list' | 'gantt'
  const [isFullscreen, setIsFullscreen] = useState(false)
  const ganttRef = useRef(null)

  // 筛选条件状态
  const [filters, setFilters] = useState({
    projectName: '',
    status: undefined,
    priority: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalProjects = useAnimatedNumber(28)
  const animatedInProgress = useAnimatedNumber(12)
  const animatedCompleted = useAnimatedNumber(14)
  const animatedDelayed = useAnimatedNumber(2)

  // 目标数值
  

  

  // 状态选项
  const statusOptions = [
    { label: '未开始', value: 'pending' },
    { label: '进行中', value: 'inProgress' },
    { label: '已完成', value: 'completed' },
    { label: '延期', value: 'delayed' }
  ]

  // 优先级选项
  const priorityOptions = [
    { label: '高', value: 'high' },
    { label: '中', value: 'medium' },
    { label: '低', value: 'low' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '项目总数',
      value: animatedTotalProjects,
      suffix: '个',
      icon: <ProjectFilled />,
      color: '#6366F1',
      trend: '+3',
      trendUp: true
    },
    {
      title: '进行中',
      value: animatedInProgress,
      suffix: '个',
      icon: <PlayCircleFilled />,
      color: '#F59E0B',
      trend: '+2',
      trendUp: true
    },
    {
      title: '已完成',
      value: animatedCompleted,
      suffix: '个',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+5',
      trendUp: true
    },
    {
      title: '延期项目',
      value: animatedDelayed,
      suffix: '个',
      icon: <ExclamationCircleFilled />,
      color: '#EF4444',
      trend: '-1',
      trendUp: false
    }
  ]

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
      title: '项目编号',
      dataIndex: 'projectCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '项目名称',
      dataIndex: 'projectName',
      width: 220,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: record.status === 'completed' ? '#10B981' : 
                       record.status === 'inProgress' ? '#F59E0B' : 
                       record.status === 'delayed' ? '#EF4444' : '#9CA3AF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: '#fff'
          }}>
            <ProjectFilled />
          </div>
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '负责人',
      dataIndex: 'manager',
      width: 140,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Avatar size="small" style={{ backgroundColor: '#6366F1' }}>
            {text.charAt(0)}
          </Avatar>
          <span style={{ color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      width: 100,
      render: (priority) => {
        const priorityMap = {
          'high': { text: '高', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' },
          'medium': { text: '中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'low': { text: '低', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' }
        }
        const config = priorityMap[priority] || priorityMap['medium']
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
            {config.text}
          </div>
        )
      }
    },
    {
      title: '进度',
      dataIndex: 'progress',
      width: 160,
      render: (progress, record) => (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ 
              color: progress >= 80 ? '#10B981' : progress >= 50 ? '#F59E0B' : '#6366F1',
              fontWeight: 600 
            }}>
              {progress}%
            </span>
          </div>
          <Progress 
            percent={progress} 
            size="small" 
            strokeColor={progress >= 80 ? '#10B981' : progress >= 50 ? '#F59E0B' : '#6366F1'}
            showInfo={false}
            style={{ margin: 0 }}
          />
        </div>
      )
    },
    {
      title: '开始时间',
      dataIndex: 'startDate',
      width: 120,
      render: (text) => (
        <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{text}</span>
      )
    },
    {
      title: '结束时间',
      dataIndex: 'endDate',
      width: 120,
      render: (text) => (
        <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{text}</span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (status) => {
        const statusMap = {
          'pending': { text: '未开始', color: '#9CA3AF', bg: isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)', icon: <ClockCircleFilled /> },
          'inProgress': { text: '进行中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <PlayCircleFilled /> },
          'completed': { text: '已完成', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> },
          'delayed': { text: '延期', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <ExclamationCircleFilled /> }
        }
        const config = statusMap[status] || statusMap['pending']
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
      width: 180,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            style={{ color: theme.primary }}
          >
            查看
          </Button>
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            style={{ color: '#F59E0B' }}
          >
            编辑
          </Button>
        </Space>
      )
    }
  ]

  // 表格数据
  const data = [
    {
      key: '1',
      projectCode: 'PRJ2024001',
      projectName: '数控实训室建设项目',
      manager: '张工',
      priority: 'high',
      progress: 85,
      startDate: '2024-11-01',
      endDate: '2024-12-31',
      status: 'inProgress',
      description: '建设新的数控实训室，配置5台数控机床',
      tasks: [
        { name: '设备采购', start: '2024-11-01', end: '2024-11-15', progress: 100, status: 'completed' },
        { name: '场地改造', start: '2024-11-10', end: '2024-11-30', progress: 100, status: 'completed' },
        { name: '设备安装', start: '2024-12-01', end: '2024-12-20', progress: 60, status: 'inProgress' },
        { name: '调试验收', start: '2024-12-20', end: '2024-12-31', progress: 0, status: 'pending' }
      ]
    },
    {
      key: '2',
      projectCode: 'PRJ2024002',
      projectName: '机器人实训基地升级',
      manager: '李工',
      priority: 'high',
      progress: 100,
      startDate: '2024-10-01',
      endDate: '2024-12-15',
      status: 'completed',
      description: '升级现有机器人实训基地，增加协作机器人',
      tasks: [
        { name: '需求分析', start: '2024-10-01', end: '2024-10-10', progress: 100, status: 'completed' },
        { name: '方案设计', start: '2024-10-11', end: '2024-10-25', progress: 100, status: 'completed' },
        { name: '设备采购', start: '2024-10-26', end: '2024-11-20', progress: 100, status: 'completed' },
        { name: '安装调试', start: '2024-11-21', end: '2024-12-15', progress: 100, status: 'completed' }
      ]
    },
    {
      key: '3',
      projectCode: 'PRJ2024003',
      projectName: '智能制造产线建设',
      manager: '王工',
      priority: 'medium',
      progress: 45,
      startDate: '2024-12-01',
      endDate: '2025-03-31',
      status: 'inProgress',
      description: '建设智能制造产线，实现自动化生产',
      tasks: [
        { name: '产线规划', start: '2024-12-01', end: '2024-12-20', progress: 100, status: 'completed' },
        { name: '设备选型', start: '2024-12-21', end: '2025-01-10', progress: 80, status: 'inProgress' },
        { name: '系统集成', start: '2025-01-11', end: '2025-03-15', progress: 0, status: 'pending' },
        { name: '调试验收', start: '2025-03-16', end: '2025-03-31', progress: 0, status: 'pending' }
      ]
    },
    {
      key: '4',
      projectCode: 'PRJ2024004',
      projectName: '虚拟仿真实验室',
      manager: '赵工',
      priority: 'low',
      progress: 20,
      startDate: '2025-01-01',
      endDate: '2025-06-30',
      status: 'inProgress',
      description: '建设虚拟仿真实验室，提供VR/AR教学',
      tasks: [
        { name: '需求调研', start: '2025-01-01', end: '2025-01-31', progress: 60, status: 'inProgress' },
        { name: '方案设计', start: '2025-02-01', end: '2025-02-28', progress: 0, status: 'pending' },
        { name: '软件开发', start: '2025-03-01', end: '2025-05-31', progress: 0, status: 'pending' },
        { name: '测试上线', start: '2025-06-01', end: '2025-06-30', progress: 0, status: 'pending' }
      ]
    },
    {
      key: '5',
      projectCode: 'PRJ2024005',
      projectName: '工业互联网平台建设',
      manager: '钱工',
      priority: 'high',
      progress: 0,
      startDate: '2025-02-01',
      endDate: '2025-08-31',
      status: 'pending',
      description: '建设工业互联网平台，实现设备联网',
      tasks: [
        { name: '平台架构', start: '2025-02-01', end: '2025-02-28', progress: 0, status: 'pending' },
        { name: '系统开发', start: '2025-03-01', end: '2025-06-30', progress: 0, status: 'pending' },
        { name: '设备接入', start: '2025-07-01', end: '2025-08-15', progress: 0, status: 'pending' },
        { name: '上线运维', start: '2025-08-16', end: '2025-08-31', progress: 0, status: 'pending' }
      ]
    },
    {
      key: '6',
      projectCode: 'PRJ2024006',
      projectName: '数字化车间改造',
      manager: '孙工',
      priority: 'medium',
      progress: 30,
      startDate: '2024-11-15',
      endDate: '2025-01-15',
      status: 'delayed',
      description: '对现有车间进行数字化改造',
      tasks: [
        { name: '现状调研', start: '2024-11-15', end: '2024-11-30', progress: 100, status: 'completed' },
        { name: '方案设计', start: '2024-12-01', end: '2024-12-15', progress: 100, status: 'completed' },
        { name: '系统部署', start: '2024-12-16', end: '2025-01-05', progress: 40, status: 'delayed' },
        { name: '联调测试', start: '2025-01-06', end: '2025-01-15', progress: 0, status: 'pending' }
      ]
    }
  ]

  // 甘特图视图组件
  const GanttView = () => {
    const days = []
    const startDate = dayjs('2024-11-01')
    const endDate = dayjs('2025-08-31')
    let current = startDate

    while (current.isBefore(endDate) || current.isSame(endDate)) {
      days.push(current.format('YYYY-MM-DD'))
      current = current.add(1, 'day')
    }

    // 只显示每月1号和15号
    const displayDays = days.filter((day, index) => {
      const d = dayjs(day)
      return d.date() === 1 || d.date() === 15
    })

    return (
      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: '1200px' }}>
          {/* 时间轴头部 */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${theme.border}` }}>
            <div style={{ width: '300px', padding: '12px', fontWeight: 600, color: theme.text.primary, borderRight: `1px solid ${theme.border}` }}>
              项目/任务
            </div>
            <div style={{ flex: 1, display: 'flex' }}>
              {displayDays.map((day, index) => (
                <div
                  key={day}
                  style={{
                    flex: 1,
                    padding: '8px 4px',
                    textAlign: 'center',
                    fontSize: '12px',
                    color: theme.text.secondary,
                    borderRight: `1px solid ${theme.border}`,
                    minWidth: '60px'
                  }}
                >
                  {dayjs(day).format('MM-DD')}
                </div>
              ))}
            </div>
          </div>

          {/* 项目行 */}
          {data.map((project, projectIndex) => (
            <div key={project.key}>
              {/* 项目标题行 */}
              <div style={{ display: 'flex', borderBottom: `1px solid ${theme.border}`, background: isDark ? 'rgba(255,255,255,0.02)' : '#F9FAFB' }}>
                <div style={{ width: '300px', padding: '12px', display: 'flex', alignItems: 'center', gap: '8px', borderRight: `1px solid ${theme.border}` }}>
                  <ProjectFilled style={{ color: '#6366F1' }} />
                  <span style={{ fontWeight: 600, color: theme.text.primary }}>{project.projectName}</span>
                  <Tag color={project.status === 'completed' ? 'success' : project.status === 'delayed' ? 'error' : 'processing'} style={{ marginLeft: 'auto' }}>
                    {project.progress}%
                  </Tag>
                </div>
                <div style={{ flex: 1, position: 'relative', height: '44px' }}>
                  {/* 项目总进度条 */}
                  <div
                    style={{
                      position: 'absolute',
                      left: `${((dayjs(project.startDate).diff(startDate, 'day')) / days.length) * 100}%`,
                      width: `${((dayjs(project.endDate).diff(dayjs(project.startDate), 'day') + 1) / days.length) * 100}%`,
                      top: '12px',
                      height: '20px',
                      background: project.status === 'completed' ? '#10B981' : project.status === 'delayed' ? '#EF4444' : '#F59E0B',
                      borderRadius: '4px',
                      opacity: 0.3
                    }}
                  />
                </div>
              </div>

              {/* 任务行 */}
              {project.tasks.map((task, taskIndex) => (
                <div key={taskIndex} style={{ display: 'flex', borderBottom: `1px solid ${theme.border}` }}>
                  <div style={{ width: '300px', padding: '10px 12px 10px 32px', display: 'flex', alignItems: 'center', gap: '8px', borderRight: `1px solid ${theme.border}` }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: task.status === 'completed' ? '#10B981' : task.status === 'inProgress' ? '#F59E0B' : '#9CA3AF' }} />
                    <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{task.name}</span>
                  </div>
                  <div style={{ flex: 1, position: 'relative', height: '36px' }}>
                    {/* 任务进度条 */}
                    <Tooltip title={`${task.name}: ${task.start} ~ ${task.end} (${task.progress}%)`}>
                      <div
                        style={{
                          position: 'absolute',
                          left: `${((dayjs(task.start).diff(startDate, 'day')) / days.length) * 100}%`,
                          width: `${((dayjs(task.end).diff(dayjs(task.start), 'day') + 1) / days.length) * 100}%`,
                          top: '8px',
                          height: '20px',
                          background: task.status === 'completed' ? '#10B981' : task.status === 'inProgress' ? '#F59E0B' : '#9CA3AF',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        <div
                          style={{
                            height: '100%',
                            width: `${task.progress}%`,
                            background: 'rgba(255,255,255,0.3)',
                            borderRadius: '4px'
                          }}
                        />
                      </div>
                    </Tooltip>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 处理查看
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
  }

  // 处理编辑
  const handleEdit = (record) => {
    setCurrentRecord(record)
    form.setFieldsValue({
      projectName: record.projectName,
      manager: record.manager,
      priority: record.priority,
      startDate: dayjs(record.startDate),
      endDate: dayjs(record.endDate),
      description: record.description
    })
    setIsModalOpen(true)
  }

  // 处理查询
  const handleSearch = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      message.success('查询完成')
    }, 500)
  }

  // 处理重置
  const handleReset = () => {
    setFilters({
      projectName: '',
      status: undefined,
      priority: undefined,
      dateRange: null
    })
    message.success('已重置筛选条件')
  }

  // 处理导出
  const handleExport = () => {
    const exportData = data.map(item => ({
      '项目编号': item.projectCode,
      '项目名称': item.projectName,
      '负责人': item.manager,
      '优先级': priorityOptions.find(opt => opt.value === item.priority)?.label || item.priority,
      '进度': `${item.progress}%`,
      '开始时间': item.startDate,
      '结束时间': item.endDate,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '项目甘特图列表')
    XLSX.writeFile(wb, `项目甘特图列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 切换全屏
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      ganttRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows.map(row => row.key),
    onChange: (_, selected) => {
      setSelectedRows(selected)
    }
  }

  return (
    <div style={{ padding: '24px' }} ref={ganttRef}>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: 700,
          color: theme.text.primary,
          margin: 0,
          marginBottom: '8px'
        }}>
          项目甘特图
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          可视化项目进度管理，跟踪任务执行情况
        </p>
      </div>

      {/* 数据统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {statsCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <StatCard {...card} isDark={isDark} theme={theme} index={index} />
          </Col>
        ))}
      </Row>

      {/* 筛选模块 */}
      <Card
        style={{
          background: theme.background.paper,
          borderRadius: '16px',
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow.sm,
          marginBottom: '24px'
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div
          style={{
            padding: '16px 20px',
            borderBottom: filterExpanded ? `1px solid ${theme.border}` : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            borderRadius: filterExpanded ? '16px 16px 0 0' : '16px'
          }}
          onClick={() => setFilterExpanded(!filterExpanded)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FilterOutlined style={{ color: theme.primary }} />
            <span style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>
              筛选条件
            </span>
            {!filterExpanded && (
              <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                点击展开筛选
              </span>
            )}
          </div>
          <Button type="text" icon={filterExpanded ? <UpOutlined /> : <DownOutlined />} />
        </div>

        {filterExpanded && (
          <div style={{ padding: '20px' }}>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <ProjectFilled style={{ marginRight: '6px' }} />
                    项目名称
                  </span>
                </div>
                <Input
                  placeholder="请输入项目名称"
                  value={filters.projectName}
                  onChange={(e) => setFilters({ ...filters, projectName: e.target.value })}
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB',
                    border: `1px solid ${theme.border}`,
                    borderRadius: '10px',
                    color: theme.text.primary
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <CheckSquareFilled style={{ marginRight: '6px' }} />
                    状态
                  </span>
                </div>
                <Select
                  placeholder="请选择状态"
                  value={filters.status}
                  onChange={(value) => setFilters({ ...filters, status: value })}
                  options={statusOptions}
                  style={{ width: '100%' }}
                  dropdownStyle={{
                    background: theme.background.paper,
                    border: `1px solid ${theme.border}`
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <FlagFilled style={{ marginRight: '6px' }} />
                    优先级
                  </span>
                </div>
                <Select
                  placeholder="请选择优先级"
                  value={filters.priority}
                  onChange={(value) => setFilters({ ...filters, priority: value })}
                  options={priorityOptions}
                  style={{ width: '100%' }}
                  dropdownStyle={{
                    background: theme.background.paper,
                    border: `1px solid ${theme.border}`
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <CalendarFilled style={{ marginRight: '6px' }} />
                    时间范围
                  </span>
                </div>
                <RangePicker
                  value={filters.dateRange}
                  onChange={(dates) => setFilters({ ...filters, dateRange: dates })}
                  style={{ width: '100%' }}
                />
              </Col>
            </Row>
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <Button
                onClick={handleReset}
                style={{
                  borderRadius: '10px',
                  padding: '0 20px'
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
                  padding: '0 24px',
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

      {/* 数据展示区域 */}
      <Card
        style={{
          background: theme.background.paper,
          borderRadius: '16px',
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow.sm
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 操作按钮 */}
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <Space>
            <Button
              icon={<PlusOutlined />}
              type="primary"
              className="glow-button-primary"
              onClick={() => {
                setCurrentRecord(null)
                form.resetFields()
                setIsModalOpen(true)
              }}
              style={{
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                border: 'none'
              }}
            >
              新增项目
            </Button>
            <Button
              icon={<ExportOutlined />}
              onClick={handleExport}
              style={{ borderRadius: '10px' }}
            >
              导出
            </Button>
          </Space>
          <Space>
            <Button
              icon={viewMode === 'list' ? <BarsOutlined /> : <AppstoreFilled />}
              onClick={() => setViewMode(viewMode === 'list' ? 'gantt' : 'list')}
              style={{ borderRadius: '10px' }}
            >
              {viewMode === 'list' ? '甘特图' : '列表'}
            </Button>
            <Button
              icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
              onClick={toggleFullscreen}
              style={{ borderRadius: '10px' }}
            >
              {isFullscreen ? '退出全屏' : '全屏'}
            </Button>
          </Space>
        </div>

        {/* 列表视图 */}
        {viewMode === 'list' && (
          <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={data}
          onRow={(record, index) => ({
            onMouseEnter: () => setHoveredRow(index),
            onMouseLeave: () => setHoveredRow(null),
            style: {
              cursor: 'pointer',
              background: hoveredRow === index
                ? isDark
                  ? 'linear-gradient(90deg, rgba(99, 102, 241, 0.25) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 100%)'
                  : 'linear-gradient(90deg, rgba(99, 102, 241, 0.12) 0%, rgba(99, 102, 241, 0.03) 50%, transparent 100%)'
                : 'transparent',
              borderLeft: hoveredRow === index ? '3px solid #6366F1' : '3px solid transparent',
              transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
            }
          })}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total) => `共 ${total} 条记录`
            }}
            scroll={{ x: 1300 }}
            rowClassName={() => 'table-row-hover'}
          />
        )}

        {/* 甘特图视图 */}
        {viewMode === 'gantt' && <GanttView />}
      </Card>

      {/* 新增/编辑模态框 */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              color: '#6366F1'
            }}>
              {currentRecord ? <EditFilled /> : <PlusOutlined />}
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {currentRecord ? '编辑项目' : '新增项目'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {currentRecord ? '修改项目信息' : '创建新的项目'}
              </div>
            </div>
          </div>
        }
        open={isModalOpen}
        onOk={() => {
          form.validateFields().then(() => {
            message.success(currentRecord ? '编辑成功' : '新增成功')
            setIsModalOpen(false)
            form.resetFields()
          })
        }}
        onCancel={() => {
          setIsModalOpen(false)
          form.resetFields()
        }}
        width={700}
        bodyStyle={{ padding: '24px' }}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="项目名称"
                name="projectName"
                rules={[{ required: true, message: '请输入项目名称' }]}
              >
                <Input placeholder="请输入项目名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="负责人"
                name="manager"
                rules={[{ required: true, message: '请输入负责人' }]}
              >
                <Input placeholder="请输入负责人" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="优先级"
                name="priority"
                rules={[{ required: true, message: '请选择优先级' }]}
              >
                <Select placeholder="请选择优先级" options={priorityOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="时间范围"
                name="dateRange"
                rules={[{ required: true, message: '请选择时间范围' }]}
              >
                <RangePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            label="项目描述"
            name="description"
          >
            <TextArea rows={3} placeholder="请输入项目描述" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 详情模态框 */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              color: '#6366F1'
            }}>
              <EyeFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                项目详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看项目详细信息和任务进度
              </div>
            </div>
          </div>
        }
        open={isDetailModalOpen}
        onCancel={() => setIsDetailModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
            关闭
          </Button>
        ]}
        width={900}
      >
        {currentRecord && (
          <div>
            {/* 项目信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  background: currentRecord.status === 'completed' ? '#10B981' : 
                             currentRecord.status === 'delayed' ? '#EF4444' : '#F59E0B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  color: '#fff'
                }}>
                  <ProjectFilled />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.projectName}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary }}>
                    {currentRecord.projectCode} · {currentRecord.manager}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    background: currentRecord.status === 'completed' ? 
                      (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)') : 
                      currentRecord.status === 'delayed' ? 
                      (isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)') : 
                      (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)'),
                    color: currentRecord.status === 'completed' ? '#10B981' : 
                           currentRecord.status === 'delayed' ? '#EF4444' : '#F59E0B',
                    fontSize: '14px',
                    fontWeight: 500
                  }}>
                    {currentRecord.status === 'completed' ? <CheckCircleFilled /> : 
                     currentRecord.status === 'delayed' ? <ExclamationCircleFilled /> : <PlayCircleFilled />}
                    {statusOptions.find(opt => opt.value === currentRecord.status)?.label}
                  </div>
                </div>
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      项目进度
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Progress percent={currentRecord.progress} size="small" style={{ flex: 1 }} />
                      <span style={{ fontSize: '16px', fontWeight: 600, color: '#6366F1' }}>
                        {currentRecord.progress}%
                      </span>
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      开始时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.startDate}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      结束时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.endDate}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 任务列表 */}
            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '16px'
              }}>
                <CheckSquareFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                任务进度
              </h4>
              <Timeline
                items={currentRecord.tasks.map((task, index) => ({
                  color: task.status === 'completed' ? 'green' : task.status === 'inProgress' ? 'blue' : 'gray',
                  children: (
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 500, color: theme.text.primary }}>{task.name}</span>
                        <Tag color={task.status === 'completed' ? 'success' : task.status === 'inProgress' ? 'processing' : 'default'}>
                          {task.status === 'completed' ? '已完成' : task.status === 'inProgress' ? '进行中' : '未开始'}
                        </Tag>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                          {task.start} ~ {task.end}
                        </span>
                        <div style={{ flex: 1, maxWidth: '200px' }}>
                          <Progress percent={task.progress} size="small" />
                        </div>
                      </div>
                    </div>
                  )
                }))}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Gantt
