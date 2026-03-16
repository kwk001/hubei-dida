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
  Badge,
  Tabs,
  Calendar,
  Tooltip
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
  IdcardFilled,
  ClockCircleFilled,
  ScheduleFilled,
  CalendarFilled,
  BookFilled,
  TeamOutlined,
  UserOutlined,
  CheckCircleFilled,
  CloseCircleFilled,
  CalendarOutlined,
  TableOutlined,
  ReloadOutlined,
  CopyOutlined,
  HomeFilled,
  ProfileFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select
const { TabPane } = Tabs

const TimetableManagement = () => {
  const { theme, isDark } = useTheme()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [selectedRows, setSelectedRows] = useState([])
  const [form] = Form.useForm()
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState('table')

  // 筛选条件状态
  const [filters, setFilters] = useState({
    courseCode: '',
    courseName: '',
    teacher: undefined,
    classroom: undefined,
    weekDay: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalCourses = useAnimatedNumber(156)
  const animatedTodayCourses = useAnimatedNumber(28)
  const animatedThisWeekCourses = useAnimatedNumber(156)
  const animatedConflictCount = useAnimatedNumber(0)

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
    { label: 'A101', value: 'A101' },
    { label: 'B205', value: 'B205' },
    { label: 'C301', value: 'C301' },
    { label: 'D102', value: 'D102' },
    { label: 'E501', value: 'E501' }
  ]

  // 星期选项
  const weekDayOptions = [
    { label: '周一', value: '1' },
    { label: '周二', value: '2' },
    { label: '周三', value: '3' },
    { label: '周四', value: '4' },
    { label: '周五', value: '5' },
    { label: '周六', value: '6' },
    { label: '周日', value: '7' }
  ]

  // 时段选项
  const timeSlotOptions = [
    { label: '第1节 (08:00-08:45)', value: '1' },
    { label: '第2节 (08:55-09:40)', value: '2' },
    { label: '第3节 (10:00-10:45)', value: '3' },
    { label: '第4节 (10:55-11:40)', value: '4' },
    { label: '第5节 (14:00-14:45)', value: '5' },
    { label: '第6节 (14:55-15:40)', value: '6' },
    { label: '第7节 (16:00-16:45)', value: '7' },
    { label: '第8节 (16:55-17:40)', value: '8' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '本周课程',
      value: animatedTotalCourses,
      suffix: '节',
      icon: <BookFilled />,
      color: '#6366F1',
      trend: '+5',
      trendUp: true
    },
    {
      title: '今日课程',
      value: animatedTodayCourses,
      suffix: '节',
      icon: <CalendarFilled />,
      color: '#10B981',
      trend: '+2',
      trendUp: true
    },
    {
      title: '本周总课时',
      value: animatedThisWeekCourses,
      suffix: '节',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '+8',
      trendUp: true
    },
    {
      title: '冲突检测',
      value: animatedConflictCount,
      suffix: '个',
      icon: <CloseCircleFilled />,
      color: '#EF4444',
      trend: '0',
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
      title: '课程编号',
      dataIndex: 'courseCode',
      width: 120,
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
      width: 180,
      render: (text, record) => (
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
      render: (teacher) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <UserOutlined style={{ color: '#10B981' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{teacher}</span>
        </div>
      )
    },
    {
      title: '上课班级',
      dataIndex: 'className',
      width: 150,
      render: (className) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <TeamOutlined style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.primary }}>{className}</span>
        </div>
      )
    },
    {
      title: '教室',
      dataIndex: 'classroom',
      width: 100,
      render: (classroom) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <HomeFilled style={{ color: '#F59E0B' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{classroom}</span>
        </div>
      )
    },
    {
      title: '星期',
      dataIndex: 'weekDay',
      width: 80,
      render: (weekDay) => {
        const weekMap = {
          '1': '周一',
          '2': '周二',
          '3': '周三',
          '4': '周四',
          '5': '周五',
          '6': '周六',
          '7': '周日'
        }
        const colors = {
          '1': '#EF4444',
          '2': '#F59E0B',
          '3': '#10B981',
          '4': '#3B82F6',
          '5': '#8B5CF6',
          '6': '#EC4899',
          '7': '#6366F1'
        }
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '20px',
            background: isDark ? `${colors[weekDay]}30` : `${colors[weekDay]}15`,
            color: colors[weekDay],
            fontSize: '13px',
            fontWeight: 500
          }}>
            {weekMap[weekDay]}
          </div>
        )
      }
    },
    {
      title: '节次',
      dataIndex: 'timeSlot',
      width: 180,
      render: (timeSlot) => {
        const slot = timeSlotOptions.find(opt => opt.value === timeSlot)
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ClockCircleFilled style={{ color: '#6366F1' }} />
            <span style={{ color: theme.text.primary }}>{slot?.label || timeSlot}</span>
          </div>
        )
      }
    },
    {
      title: '周次',
      dataIndex: 'weeks',
      width: 150,
      render: (weeks) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <CalendarOutlined style={{ color: '#10B981' }} />
          <span style={{ color: theme.text.secondary }}>{weeks}</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'active': { text: '正常', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'conflict': { text: '冲突', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' },
          'adjusted': { text: '已调', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' }
        }
        const config = statusMap[status] || statusMap['active']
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
            description="确定要删除这个课程安排吗？"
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
      courseCode: 'CS101',
      courseName: '高等数学',
      teacher: '王老师',
      className: '计算机2401班',
      classroom: 'A101',
      weekDay: '1',
      timeSlot: '1',
      weeks: '第1-16周',
      status: 'active',
      description: '高等数学基础课程'
    },
    {
      key: '2',
      courseCode: 'CS102',
      courseName: '大学英语',
      teacher: '李老师',
      className: '计算机2401班',
      classroom: 'B205',
      weekDay: '1',
      timeSlot: '3',
      weeks: '第1-16周',
      status: 'active',
      description: '大学英语必修课程'
    },
    {
      key: '3',
      courseCode: 'CS103',
      courseName: 'C语言程序设计',
      teacher: '张老师',
      className: '计算机2401班',
      classroom: 'C301',
      weekDay: '2',
      timeSlot: '1',
      weeks: '第1-16周',
      status: 'active',
      description: '编程基础课程'
    },
    {
      key: '4',
      courseCode: 'CS104',
      courseName: '数据结构',
      teacher: '张老师',
      className: '计算机2402班',
      classroom: 'C301',
      weekDay: '2',
      timeSlot: '3',
      weeks: '第1-16周',
      status: 'active',
      description: '核心专业课程'
    },
    {
      key: '5',
      courseCode: 'CS105',
      courseName: '电路原理',
      teacher: '刘老师',
      className: '电子2401班',
      classroom: 'D102',
      weekDay: '3',
      timeSlot: '1',
      weeks: '第1-16周',
      status: 'active',
      description: '电子技术基础'
    },
    {
      key: '6',
      courseCode: 'CS106',
      courseName: '机械制图',
      teacher: '陈老师',
      className: '机械2401班',
      classroom: 'E501',
      weekDay: '3',
      timeSlot: '5',
      weeks: '第1-16周',
      status: 'active',
      description: '机械设计基础'
    },
    {
      key: '7',
      courseCode: 'CS107',
      courseName: '数据库原理',
      teacher: '王老师',
      className: '计算机2401班',
      classroom: 'A101',
      weekDay: '4',
      timeSlot: '1',
      weeks: '第1-16周',
      status: 'active',
      description: '数据库系统课程'
    },
    {
      key: '8',
      courseCode: 'CS108',
      courseName: '操作系统',
      teacher: '李老师',
      className: '计算机2402班',
      classroom: 'B205',
      weekDay: '4',
      timeSlot: '3',
      weeks: '第1-16周',
      status: 'active',
      description: '系统软件课程'
    },
    {
      key: '9',
      courseCode: 'CS109',
      courseName: '计算机网络',
      teacher: '张老师',
      className: '计算机2401班',
      classroom: 'C301',
      weekDay: '5',
      timeSlot: '1',
      weeks: '第1-16周',
      status: 'active',
      description: '网络技术课程'
    },
    {
      key: '10',
      courseCode: 'CS110',
      courseName: '软件工程',
      teacher: '王老师',
      className: '软件2401班',
      classroom: 'A101',
      weekDay: '5',
      timeSlot: '3',
      weeks: '第1-16周',
      status: 'active',
      description: '软件开发方法论'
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
    message.success(`已删除课程安排：${record.courseName}`)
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
      courseCode: '',
      courseName: '',
      teacher: undefined,
      classroom: undefined,
      weekDay: undefined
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
      content: `确定要删除选中的 ${selectedRows.length} 个课程安排吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 个课程安排`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        课程编号: 'CS101',
        课程名称: '高等数学',
        任课教师: '王老师',
        上课班级: '计算机2401班',
        教室: 'A101',
        星期: '周一',
        节次: '第1节',
        周次: '第1-16周'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '课程表导入模板')
    XLSX.writeFile(wb, '课程表导入模板.xlsx')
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
      '课程编号': item.courseCode,
      '课程名称': item.courseName,
      '任课教师': item.teacher,
      '上课班级': item.className,
      '教室': item.classroom,
      '星期': weekDayOptions.find(opt => opt.value === item.weekDay)?.label || item.weekDay,
      '节次': timeSlotOptions.find(opt => opt.value === item.timeSlot)?.label || item.timeSlot,
      '周次': item.weeks
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '课程表')
    XLSX.writeFile(wb, `课程表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 处理冲突检测
  const handleConflictCheck = () => {
    message.success('冲突检测完成，未发现冲突')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows.map(row => row.key),
    onChange: (_, selected) => {
      setSelectedRows(selected)
    }
  }

  // 生成周课表数据
  const generateWeekSchedule = () => {
    const weekDays = ['周一', '周二', '周三', '周四', '周五']
    const timeSlots = ['第1节', '第2节', '第3节', '第4节', '第5节', '第6节', '第7节', '第8节']
    
    const schedule = {}
    weekDays.forEach(day => {
      schedule[day] = {}
      timeSlots.forEach(slot => {
        schedule[day][slot] = null
      })
    })

    data.forEach(item => {
      const dayMap = { '1': '周一', '2': '周二', '3': '周三', '4': '周四', '5': '周五' }
      const slotMap = { '1': '第1节', '2': '第2节', '3': '第3节', '4': '第4节', '5': '第5节', '6': '第6节', '7': '第7节', '8': '第8节' }
      const day = dayMap[item.weekDay]
      const slot = slotMap[item.timeSlot]
      if (day && slot) {
        schedule[day][slot] = item
      }
    })

    return { weekDays, timeSlots, schedule }
  }

  const { weekDays, timeSlots, schedule } = generateWeekSchedule()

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
          课程表管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理课程安排，查看课表，检测冲突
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
                    课程编号
                  </span>
                </div>
                <Input
                  placeholder="请输入课程编号"
                  value={filters.courseCode}
                  onChange={(e) => setFilters({ ...filters, courseCode: e.target.value })}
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
                    <UserOutlined style={{ marginRight: '6px' }} />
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

      {/* 数据表格/周课表 */}
      <Card
        style={{
          background: theme.background.paper,
          borderRadius: '16px',
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow.sm
        }}
        bodyStyle={{ padding: '20px' }}
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '16px', fontWeight: 600, color: theme.text.primary }}>
              课程安排
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button
                type={viewMode === 'table' ? 'primary' : 'default'}
                size="small"
                icon={<TableOutlined />}
                onClick={() => setViewMode('table')}
                style={{ borderRadius: '6px' }}
              >
                列表
              </Button>
              <Button
                type={viewMode === 'week' ? 'primary' : 'default'}
                size="small"
                icon={<CalendarOutlined />}
                onClick={() => setViewMode('week')}
                style={{ borderRadius: '6px' }}
              >
                周课表
              </Button>
            </div>
          </div>
        }
        extra={
          <Button
            icon={<ReloadOutlined />}
            onClick={handleConflictCheck}
            style={{ borderRadius: '10px' }}
          >
            冲突检测
          </Button>
        }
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
            新增安排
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

        {viewMode === 'table' ? (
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
            scroll={{ x: 1400 }}
            rowClassName={() => 'table-row-hover'}
            style={{
              '.ant-table-thead > tr > th': {
                background: isDark ? 'rgba(255,255,255,0.04)' : '#F9FAFB',
                color: theme.text.primary,
                fontWeight: 600
              }
            }}
          />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
              <thead>
                <tr>
                  <th style={{
                    padding: '16px',
                    background: isDark ? 'rgba(255,255,255,0.04)' : '#F9FAFB',
                    border: `1px solid ${theme.border}`,
                    color: theme.text.primary,
                    fontWeight: 600,
                    textAlign: 'center'
                  }}>
                    时间 / 星期
                  </th>
                  {weekDays.map(day => (
                    <th key={day} style={{
                      padding: '16px',
                      background: isDark ? 'rgba(255,255,255,0.04)' : '#F9FAFB',
                      border: `1px solid ${theme.border}`,
                      color: theme.text.primary,
                      fontWeight: 600,
                      textAlign: 'center'
                    }}>
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((slot, slotIndex) => (
                  <tr key={slot}>
                    <td style={{
                      padding: '12px',
                      border: `1px solid ${theme.border}`,
                      background: isDark ? 'rgba(255,255,255,0.02)' : '#FAFAFA',
                      color: theme.text.secondary,
                      fontWeight: 500,
                      textAlign: 'center'
                    }}>
                      {slot}
                    </td>
                    {weekDays.map(day => {
                      const course = schedule[day][slot]
                      return (
                        <td key={`${day}-${slot}`} style={{
                          padding: '8px',
                          border: `1px solid ${theme.border}`,
                          background: course ? (isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)') : 'transparent',
                          minWidth: '150px',
                          height: '80px',
                          verticalAlign: 'top'
                        }}>
                          {course && (
                            <Tooltip title={`${course.courseName} - ${course.teacher} - ${course.classroom}`}>
                              <div style={{
                                padding: '8px',
                                borderRadius: '8px',
                                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                                color: '#fff',
                                cursor: 'pointer',
                                fontSize: '12px'
                              }}>
                                <div style={{ fontWeight: 600, marginBottom: '4px' }}>{course.courseName}</div>
                                <div>{course.teacher}</div>
                                <div>{course.classroom}</div>
                              </div>
                            </Tooltip>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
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
                {isEditMode ? '编辑安排' : '新增安排'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改课程安排信息' : '录入新课程安排'}
              </div>
            </div>
          </div>
        }
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        width={720}
        bodyStyle={{ padding: '24px' }}
      >
        <Form
          form={form}
          layout="vertical"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="课程编号"
                name="courseCode"
                rules={[{ required: true, message: '请输入课程编号' }]}
              >
                <Input placeholder="请输入课程编号" />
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
                rules={[{ required: true, message: '请输入上课班级' }]}
              >
                <Input placeholder="请输入上课班级" />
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
                name="weekDay"
                rules={[{ required: true, message: '请选择星期' }]}
              >
                <Select placeholder="请选择星期" options={weekDayOptions} />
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
                <Input placeholder="如：第1-16周" />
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
                安排详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看课程安排完整信息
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
        width={700}
      >
        {currentRecord && (
          <div>
            {/* 课程基本信息 */}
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
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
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
                    {currentRecord.courseCode}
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
                      {weekDayOptions.find(opt => opt.value === currentRecord.weekDay)?.label} {timeSlotOptions.find(opt => opt.value === currentRecord.timeSlot)?.label?.split(' ')[0]}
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
                          'active': { text: '正常', color: '#10B981' },
                          'conflict': { text: '冲突', color: '#EF4444' },
                          'adjusted': { text: '已调', color: '#F59E0B' }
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

            {/* 课程描述 */}
            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                <ProfileFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                课程简介
              </h4>
              <p style={{ color: theme.text.secondary, lineHeight: 1.8 }}>
                {currentRecord.description}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default TimetableManagement