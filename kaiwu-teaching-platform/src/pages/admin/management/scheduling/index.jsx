import { useState, useEffect } from 'react'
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
  Upload,
  Statistic,
  Badge,
  Tooltip,
  Progress,
  Steps,
  DatePicker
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
  ReloadOutlined,IdcardFilled,
  TeamOutlined,
  CheckCircleFilled,
  ClockCircleFilled,
  BankFilled,
  TrophyFilled,
  SafetyCertificateFilled,
  CrownFilled,
  StarFilled,
  CalendarFilled,
  ApartmentOutlined,
  UsergroupAddOutlined,
  ManOutlined,
  WomanOutlined,
  BookFilled,
  ContactsFilled,
  ScheduleFilled,
  RiseOutlined,
  FallOutlined,
  DesktopOutlined,
  LayoutFilled,
  MonitorOutlined,
  CheckSquareFilled,
  ExclamationCircleFilled,
  PlayCircleFilled,
  PauseCircleFilled,
  CloseCircleFilled,
  HomeFilled,
  ProfileFilled,
  SettingFilled,
  ContainerFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select
const { RangePicker } = DatePicker
const { Step } = Steps

const SchedulingManagement = () => {
  const { theme, isDark } = useTheme()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [selectedRows, setSelectedRows] = useState([])
  const [form] = Form.useForm()
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [loading, setLoading] = useState(false)

  // 筛选条件状态
  const [filters, setFilters] = useState({
    scheduleCode: '',
    courseName: '',
    teacher: undefined,
    classroom: undefined,
    status: undefined,
    semester: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalSchedules = useAnimatedNumber(156)
  const animatedPublishedSchedules = useAnimatedNumber(142)
  const animatedDraftSchedules = useAnimatedNumber(8)
  const animatedConflictSchedules = useAnimatedNumber(6)

  // 目标数值
  

  

  // 教师选项
  const teacherOptions = [
    { label: '王老师', value: '王老师' },
    { label: '李老师', value: '李老师' },
    { label: '张老师', value: '张老师' },
    { label: '刘老师', value: '刘老师' },
    { label: '陈老师', value: '陈老师' }
  ]

  // 教室选项
  const classroomOptions = [
    { label: 'A101 多媒体教室', value: 'A101' },
    { label: 'B205 数控实训室', value: 'B205' },
    { label: 'C301 计算机机房', value: 'C301' },
    { label: 'D102 普通教室', value: 'D102' },
    { label: 'E501 阶梯教室', value: 'E501' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '已发布', value: 'published' },
    { label: '草稿', value: 'draft' },
    { label: '冲突', value: 'conflict' },
    { label: '已停用', value: 'disabled' }
  ]

  // 学期选项
  const semesterOptions = [
    { label: '2024-2025学年第一学期', value: '2024-2025-1' },
    { label: '2024-2025学年第二学期', value: '2024-2025-2' },
    { label: '2025-2026学年第一学期', value: '2025-2026-1' }
  ]

  // 时间段选项
  const timeSlotOptions = [
    { label: '第1-2节 (08:00-09:40)', value: '1-2' },
    { label: '第3-4节 (10:00-11:40)', value: '3-4' },
    { label: '第5-6节 (14:00-15:40)', value: '5-6' },
    { label: '第7-8节 (16:00-17:40)', value: '7-8' },
    { label: '第9-10节 (19:00-20:40)', value: '9-10' }
  ]

  // 星期选项
  const weekdayOptions = [
    { label: '周一', value: '1' },
    { label: '周二', value: '2' },
    { label: '周三', value: '3' },
    { label: '周四', value: '4' },
    { label: '周五', value: '5' },
    { label: '周六', value: '6' },
    { label: '周日', value: '7' }
  ]

  // 班级选项
  const classOptions = [
    { label: '数控2301班', value: '数控2301' },
    { label: '数控2302班', value: '数控2302' },
    { label: '机电2301班', value: '机电2301' },
    { label: '机电2302班', value: '机电2302' },
    { label: '机器人2301班', value: '机器人2301' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '排课总数',
      value: animatedTotalSchedules,
      suffix: '条',
      icon: <ScheduleFilled />,
      color: '#6366F1',
      trend: '+12',
      trendUp: true
    },
    {
      title: '已发布',
      value: animatedPublishedSchedules,
      suffix: '条',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+8',
      trendUp: true
    },
    {
      title: '草稿',
      value: animatedDraftSchedules,
      suffix: '条',
      icon: <ContainerFilled />,
      color: '#F59E0B',
      trend: '-2',
      trendUp: false
    },
    {
      title: '冲突',
      value: animatedConflictSchedules,
      suffix: '条',
      icon: <ExclamationCircleFilled />,
      color: '#EF4444',
      trend: '+1',
      trendUp: true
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
      title: '排课编号',
      dataIndex: 'scheduleCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '课程名称',
      dataIndex: 'courseName',
      width: 200,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: record.status === 'published' ? '#6366F1' : 
                       record.status === 'draft' ? '#F59E0B' : 
                       record.status === 'conflict' ? '#EF4444' : '#9CA3AF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: '#fff'
          }}>
            <BookFilled />
          </div>
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '任课教师',
      dataIndex: 'teacher',
      width: 120,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ContactsFilled style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '上课班级',
      dataIndex: 'className',
      width: 140,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <TeamOutlined style={{ color: '#10B981' }} />
          <span style={{ color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '教室',
      dataIndex: 'classroom',
      width: 160,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <HomeFilled style={{ color: '#F59E0B' }} />
          <span style={{ color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '上课时间',
      dataIndex: 'scheduleTime',
      width: 180,
      render: (text, record) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <CalendarFilled style={{ color: '#8B5CF6', fontSize: '12px' }} />
            <span style={{ color: theme.text.primary, fontSize: '13px' }}>周{['一', '二', '三', '四', '五', '六', '日'][parseInt(record.weekday) - 1]}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ClockCircleFilled style={{ color: '#6366F1', fontSize: '12px' }} />
            <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{record.timeSlot}</span>
          </div>
        </div>
      )
    },
    {
      title: '周次',
      dataIndex: 'weeks',
      width: 120,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ScheduleFilled style={{ color: '#3B82F6' }} />
          <span style={{ color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (status) => {
        const statusMap = {
          'published': { text: '已发布', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> },
          'draft': { text: '草稿', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ContainerFilled /> },
          'conflict': { text: '冲突', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <ExclamationCircleFilled /> },
          'disabled': { text: '已停用', color: '#9CA3AF', bg: isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)', icon: <CloseCircleFilled /> }
        }
        const config = statusMap[status] || statusMap['draft']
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
      title: '更新时间',
      dataIndex: 'updateTime',
      width: 160,
      render: (text) => (
        <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{text}</span>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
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
          <Popconfirm
            title="确认删除"
            description="确定要删除这条排课记录吗？"
            onConfirm={() => handleDelete(record)}
            okText="确认"
            cancelText="取消"
          >
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 表格数据
  const data = [
    {
      key: '1',
      scheduleCode: 'SC2024001',
      courseName: '高等数学',
      teacher: '王老师',
      className: '数控2301班',
      classroom: 'A101 多媒体教室',
      weekday: '1',
      timeSlot: '第1-2节',
      weeks: '1-16周',
      status: 'published',
      updateTime: '2024-12-20 10:30',
      semester: '2024-2025-1',
      description: '高等数学基础课程，涵盖微积分、线性代数等内容。',
      scheduleHistory: [
        { date: '2024-12-20 10:30', action: '发布排课', operator: '管理员', status: 'completed' },
        { date: '2024-12-19 15:20', action: '创建排课', operator: '管理员', status: 'completed' }
      ]
    },
    {
      key: '2',
      scheduleCode: 'SC2024002',
      courseName: '数控编程技术',
      teacher: '李老师',
      className: '数控2301班',
      classroom: 'B205 数控实训室',
      weekday: '2',
      timeSlot: '第3-4节',
      weeks: '1-16周',
      status: 'published',
      updateTime: '2024-12-19 14:20',
      semester: '2024-2025-1',
      description: '数控编程实践课程，学习G代码编程和机床操作。',
      scheduleHistory: [
        { date: '2024-12-19 14:20', action: '发布排课', operator: '管理员', status: 'completed' }
      ]
    },
    {
      key: '3',
      scheduleCode: 'SC2024003',
      courseName: 'C语言程序设计',
      teacher: '张老师',
      className: '机电2301班',
      classroom: 'C301 计算机机房',
      weekday: '3',
      timeSlot: '第5-6节',
      weeks: '1-16周',
      status: 'conflict',
      updateTime: '2024-12-18 16:45',
      semester: '2024-2025-1',
      description: 'C语言基础编程课程，培养编程思维和实践能力。',
      conflictInfo: '与SC2024012时间冲突：同一教室同一时间段已有安排',
      scheduleHistory: [
        { date: '2024-12-18 16:45', action: '检测到冲突', operator: '系统', status: 'error' },
        { date: '2024-12-18 16:30', action: '创建排课', operator: '管理员', status: 'completed' }
      ]
    },
    {
      key: '4',
      scheduleCode: 'SC2024004',
      courseName: '机械制图',
      teacher: '刘老师',
      className: '机电2302班',
      classroom: 'D102 普通教室',
      weekday: '4',
      timeSlot: '第1-2节',
      weeks: '1-16周',
      status: 'draft',
      updateTime: '2024-12-17 11:20',
      semester: '2024-2025-1',
      description: '机械制图基础课程，学习工程制图标准和CAD软件使用。',
      scheduleHistory: [
        { date: '2024-12-17 11:20', action: '创建排课', operator: '管理员', status: 'pending' }
      ]
    },
    {
      key: '5',
      scheduleCode: 'SC2024005',
      courseName: '大学英语',
      teacher: '陈老师',
      className: '机器人2301班',
      classroom: 'E501 阶梯教室',
      weekday: '5',
      timeSlot: '第3-4节',
      weeks: '1-16周',
      status: 'published',
      updateTime: '2024-12-16 09:15',
      semester: '2024-2025-1',
      description: '大学英语综合课程，提升英语听说读写能力。',
      scheduleHistory: [
        { date: '2024-12-16 09:15', action: '发布排课', operator: '管理员', status: 'completed' }
      ]
    },
    {
      key: '6',
      scheduleCode: 'SC2024006',
      courseName: '电工电子技术',
      teacher: '王老师',
      className: '数控2302班',
      classroom: 'A101 多媒体教室',
      weekday: '1',
      timeSlot: '第5-6节',
      weeks: '1-16周',
      status: 'disabled',
      updateTime: '2024-12-15 14:30',
      semester: '2024-2025-1',
      description: '电工电子技术基础课程，学习电路分析和电子元器件使用。',
      scheduleHistory: [
        { date: '2024-12-15 14:30', action: '停用排课', operator: '管理员', status: 'completed' },
        { date: '2024-12-10 10:00', action: '发布排课', operator: '管理员', status: 'completed' }
      ]
    }
  ]

  // 处理查看
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
  }

  // 处理编辑
  const handleEdit = (record) => {
    setIsEditMode(true)
    setCurrentRecord(record)
    form.setFieldsValue({
      ...record
    })
    setIsModalOpen(true)
  }

  // 处理删除
  const handleDelete = (record) => {
    message.success(`已删除排课记录：${record.scheduleCode}`)
  }

  // 处理新增
  const handleAdd = () => {
    setIsEditMode(false)
    setCurrentRecord(null)
    form.resetFields()
    setIsModalOpen(true)
  }

  // 处理模态框确认
  const handleModalOk = () => {
    form.validateFields().then((values) => {
      console.log('Form values:', values)
      message.success(isEditMode ? '编辑成功' : '新增成功')
      setIsModalOpen(false)
      form.resetFields()
    })
  }

  // 处理模态框取消
  const handleModalCancel = () => {
    setIsModalOpen(false)
    form.resetFields()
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
      scheduleCode: '',
      courseName: '',
      teacher: undefined,
      classroom: undefined,
      status: undefined,
      semester: undefined
    })
    message.success('已重置筛选条件')
  }

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedRows.length === 0) {
      message.warning('请先选择要删除的记录')
      return
    }
    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRows.length} 条排课记录吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 条排课记录`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        排课编号: 'SC2024001',
        课程名称: '高等数学',
        任课教师: '王老师',
        上课班级: '数控2301班',
        教室: 'A101',
        星期: '1',
        节次: '1-2',
        周次: '1-16周',
        学期: '2024-2025-1'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '排课导入模板')
    XLSX.writeFile(wb, '排课导入模板.xlsx')
    message.success('模板下载成功')
  }

  // 处理批量导入
  const handleImport = (info) => {
    if (info.file.status === 'done') {
      message.success(`${info.file.name} 导入成功`)
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} 导入失败`)
    }
  }

  // 处理批量导出
  const handleExport = () => {
    const exportData = data.map(item => ({
      '排课编号': item.scheduleCode,
      '课程名称': item.courseName,
      '任课教师': item.teacher,
      '上课班级': item.className,
      '教室': item.classroom,
      '星期': '周' + ['一', '二', '三', '四', '五', '六', '日'][parseInt(item.weekday) - 1],
      '节次': item.timeSlot,
      '周次': item.weeks,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '学期': semesterOptions.find(opt => opt.value === item.semester)?.label || item.semester,
      '更新时间': item.updateTime
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '排课列表')
    XLSX.writeFile(wb, `排课列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows.map(row => row.key),
    onChange: (_, selected) => {
      setSelectedRows(selected)
    }
  }

  const [hoveredRow, setHoveredRow] = useState(null)

  return (
    <PageContainer>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: 700,
          color: theme.text.primary,
          margin: 0,
          marginBottom: '8px'
        }}>
          排课管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理课程排课，处理排课冲突，发布课程安排
        </p>
      </div>

      {/* 数据统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {statsCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <StatCard {...card} isDark={isDark} index={index} />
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
                    <IdcardFilled style={{ marginRight: '6px' }} />
                    排课编号
                  </span>
                </div>
                <Input
                  placeholder="请输入排课编号"
                  value={filters.scheduleCode}
                  onChange={(e) => setFilters({ ...filters, scheduleCode: e.target.value })}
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
                    <BookFilled style={{ marginRight: '6px' }} />
                    课程名称
                  </span>
                </div>
                <Input
                  placeholder="请输入课程名称"
                  value={filters.courseName}
                  onChange={(e) => setFilters({ ...filters, courseName: e.target.value })}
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
                    <ContactsFilled style={{ marginRight: '6px' }} />
                    任课教师
                  </span>
                </div>
                <Select
                  placeholder="请选择教师"
                  value={filters.teacher}
                  onChange={(value) => setFilters({ ...filters, teacher: value })}
                  options={teacherOptions}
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
                    <HomeFilled style={{ marginRight: '6px' }} />
                    教室
                  </span>
                </div>
                <Select
                  placeholder="请选择教室"
                  value={filters.classroom}
                  onChange={(value) => setFilters({ ...filters, classroom: value })}
                  options={classroomOptions}
                  style={{ width: '100%' }}
                  dropdownStyle={{
                    background: theme.background.paper,
                    border: `1px solid ${theme.border}`
                  }}
                />
              </Col>
            </Row>
            <Row gutter={[16, 16]} style={{ marginTop: '16px' }}>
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
                    <CalendarFilled style={{ marginRight: '6px' }} />
                    学期
                  </span>
                </div>
                <Select
                  placeholder="请选择学期"
                  value={filters.semester}
                  onChange={(value) => setFilters({ ...filters, semester: value })}
                  options={semesterOptions}
                  style={{ width: '100%' }}
                  dropdownStyle={{
                    background: theme.background.paper,
                    border: `1px solid ${theme.border}`
                  }}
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

      {/* 数据表格 */}
      <Card
        style={{
          background: theme.background.paper,
          borderRadius: '16px',
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow.sm
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 批量操作按钮 */}
        <div style={{ marginBottom: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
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
            新增排课
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={handleBatchDelete}
            disabled={selectedRows.length === 0}
            style={{
              borderRadius: '10px'
            }}
          >
            批量删除
          </Button>
          <Button
            icon={<DownloadOutlined />}
            onClick={handleDownloadTemplate}
            style={{
              borderRadius: '10px'
            }}
          >
            下载模板
          </Button>
          <Upload
            accept=".xlsx,.xls"
            showUploadList={false}
            customRequest={handleImport}
          >
            <Button
              icon={<UploadOutlined />}
              style={{
                borderRadius: '10px'
              }}
            >
              批量导入
            </Button>
          </Upload>
          <Button
            icon={<ExportOutlined />}
            onClick={handleExport}
            style={{
              borderRadius: '10px'
            }}
          >
            批量导出
          </Button>
        </div>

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
          scroll={{ x: 1600 }}
          rowClassName={() => 'table-row-hover'}
          style={{
            '.ant-table-thead > tr > th': {
              background: isDark ? 'rgba(255,255,255,0.04)' : '#F9FAFB',
              color: theme.text.primary,
              fontWeight: 600
            }
          }}
        />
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
              <ScheduleFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑排课' : '新增排课'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改排课信息' : '创建新的课程安排'}
              </div>
            </div>
          </div>
        }
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        width={800}
        bodyStyle={{ padding: '24px' }}
      >
        <Form
          form={form}
          layout="vertical"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="排课编号"
                name="scheduleCode"
                rules={[{ required: true, message: '请输入排课编号' }]}
              >
                <Input placeholder="请输入排课编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="课程名称"
                name="courseName"
                rules={[{ required: true, message: '请输入课程名称' }]}
              >
                <Input placeholder="请输入课程名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="任课教师"
                name="teacher"
                rules={[{ required: true, message: '请选择任课教师' }]}
              >
                <Select placeholder="请选择教师" options={teacherOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="上课班级"
                name="className"
                rules={[{ required: true, message: '请选择上课班级' }]}
              >
                <Select placeholder="请选择班级" options={classOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="教室"
                name="classroom"
                rules={[{ required: true, message: '请选择教室' }]}
              >
                <Select placeholder="请选择教室" options={classroomOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="星期"
                name="weekday"
                rules={[{ required: true, message: '请选择星期' }]}
              >
                <Select placeholder="请选择星期" options={weekdayOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="节次"
                name="timeSlot"
                rules={[{ required: true, message: '请选择节次' }]}
              >
                <Select placeholder="请选择节次" options={timeSlotOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="周次"
                name="weeks"
                rules={[{ required: true, message: '请输入周次' }]}
              >
                <Input placeholder="如：1-16周" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="学期"
                name="semester"
                rules={[{ required: true, message: '请选择学期' }]}
              >
                <Select placeholder="请选择学期" options={semesterOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="状态"
                name="status"
                rules={[{ required: true, message: '请选择状态' }]}
              >
                <Select placeholder="请选择状态" options={statusOptions} />
              </Form.Item>
            </Col>
          </Row>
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
              <EyeOutlined />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                排课详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看排课完整信息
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
        width={800}
      >
        {currentRecord && (
          <div>
            {/* 排课基本信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '12px',
                  background: currentRecord.status === 'published' ? '#6366F1' : 
                             currentRecord.status === 'draft' ? '#F59E0B' : 
                             currentRecord.status === 'conflict' ? '#EF4444' : '#9CA3AF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  color: '#fff'
                }}>
                  <BookFilled />
                </div>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.courseName}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary, fontFamily: 'monospace' }}>
                    {currentRecord.scheduleCode}
                  </div>
                </div>
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      任课教师
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.teacher}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      上课班级
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.className}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      教室
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.classroom}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      上课时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      周{['一', '二', '三', '四', '五', '六', '日'][parseInt(currentRecord.weekday) - 1]} {currentRecord.timeSlot}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      周次
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.weeks}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      状态
                    </div>
                    <div>
                      {(() => {
                        const statusMap = {
                          'published': { text: '已发布', color: '#10B981' },
                          'draft': { text: '草稿', color: '#F59E0B' },
                          'conflict': { text: '冲突', color: '#EF4444' },
                          'disabled': { text: '已停用', color: '#9CA3AF' }
                        }
                        const config = statusMap[currentRecord.status]
                        return (
                          <span style={{ color: config.color, fontWeight: 500 }}>{config.text}</span>
                        )
                      })()}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 冲突警告 */}
            {currentRecord.conflictInfo && (
              <div style={{
                background: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)',
                border: `1px solid ${isDark ? 'rgba(239, 68, 68, 0.3)' : 'rgba(239, 68, 68, 0.2)'}`,
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <ExclamationCircleFilled style={{ color: '#EF4444', fontSize: '18px' }} />
                  <span style={{ fontSize: '15px', fontWeight: 600, color: '#EF4444' }}>
                    排课冲突
                  </span>
                </div>
                <p style={{ color: theme.text.secondary, margin: 0, lineHeight: 1.6 }}>
                  {currentRecord.conflictInfo}
                </p>
              </div>
            )}

            {/* 课程描述 */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                <ProfileFilled style={{ marginRight: '8px', color: '#10B981' }} />
                课程简介
              </h4>
              <p style={{ color: theme.text.secondary, lineHeight: 1.8 }}>
                {currentRecord.description}
              </p>
            </div>

            {/* 排课历史 */}
            {currentRecord.scheduleHistory && currentRecord.scheduleHistory.length > 0 && (
              <div>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <ScheduleFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                  排课历史
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {currentRecord.scheduleHistory.map((record, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                      borderRadius: '8px'
                    }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: record.status === 'completed' ? '#10B981' : 
                                   record.status === 'error' ? '#EF4444' : '#F59E0B'
                      }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500, color: theme.text.primary }}>{record.action}</div>
                        <div style={{ fontSize: '13px', color: theme.text.secondary }}>{record.operator} · {record.date}</div>
                      </div>
                      <Tag color={record.status === 'completed' ? 'success' : record.status === 'error' ? 'error' : 'warning'} style={{ borderRadius: '4px' }}>
                        {record.status === 'completed' ? '已完成' : record.status === 'error' ? '异常' : '进行中'}
                      </Tag>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default SchedulingManagement
