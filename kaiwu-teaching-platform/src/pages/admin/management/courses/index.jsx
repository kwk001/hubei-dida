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
  Avatar,
  Statistic,
  Badge,
  Tooltip,
  Progress
} from 'antd'
import {
  SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  BookOutlined,
  TeamOutlined,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,
  IdcardFilled,
  BookFilled,
  CheckCircleFilled,
  ClockCircleFilled,
  UserOutlined,
  CalendarFilled,
  StarFilled,
  TrophyFilled,
  SafetyCertificateFilled,
  ReadFilled,
  CrownFilled,
  BankFilled,
  HourglassFilled,
  FileTextFilled,
  SettingFilled,
  ContainerFilled,
  ProfileFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select

const CourseManagement = () => {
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
    courseCode: '',
    name: '',
    department: undefined,
    courseType: undefined,
    status: undefined
  })

  // 使用动画数字 hook
  const animatedTotalCourses = useAnimatedNumber(86)
  const animatedActiveCourses = useAnimatedNumber(78)
  const animatedTotalCredits = useAnimatedNumber(268)
  const animatedTotalHours = useAnimatedNumber(3456)

  // 院系选项
  const departmentOptions = [
    { label: '机械工程学院', value: '机械工程学院' },
    { label: '数控技术系', value: '数控技术系' },
    { label: '电气工程学院', value: '电气工程学院' },
    { label: '自动化学院', value: '自动化学院' },
    { label: '材料工程学院', value: '材料工程学院' }
  ]

  // 课程类型选项
  const courseTypeOptions = [
    { label: '必修课', value: 'required' },
    { label: '选修课', value: 'elective' },
    { label: '实践课', value: 'practical' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '开设中', value: 'active' },
    { label: '已停开', value: 'inactive' },
    { label: '筹备中', value: 'preparing' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '课程总数',
      value: animatedTotalCourses,
      suffix: '门',
      icon: <BookFilled />,
      color: '#6366F1',
      trend: '+5',
      trendUp: true
    },
    {
      title: '开设中',
      value: animatedActiveCourses,
      suffix: '门',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+3',
      trendUp: true
    },
    {
      title: '总学分',
      value: animatedTotalCredits,
      suffix: '分',
      icon: <StarFilled />,
      color: '#F59E0B',
      trend: '+12',
      trendUp: true
    },
    {
      title: '总学时',
      value: animatedTotalHours,
      suffix: '时',
      icon: <ClockCircleFilled />,
      color: '#EC4899',
      trend: '+48',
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
      dataIndex: 'name',
      width: 200,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: record.courseType === 'required' ? '#6366F1' : record.courseType === 'elective' ? '#10B981' : '#F59E0B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: '#fff'
          }}>
            <BookOutlined />
          </div>
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '课程类型',
      dataIndex: 'courseType',
      width: 100,
      render: (type) => {
        const config = {
          'required': { text: '必修课', color: '#6366F1', bg: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)' },
          'elective': { text: '选修课', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'practical': { text: '实践课', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' }
        }
        const item = config[type] || config['required']
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '20px',
            background: item.bg,
            color: item.color,
            fontSize: '13px',
            fontWeight: 500
          }}>
            {item.text}
          </div>
        )
      }
    },
    {
      title: '开课院系',
      dataIndex: 'department',
      width: 160,
      render: (text) => (
        <Tag color="purple" style={{ borderRadius: '4px' }}>
          <BankFilled style={{ marginRight: '4px' }} />
          {text}
        </Tag>
      )
    },
    {
      title: '学分',
      dataIndex: 'credits',
      width: 80,
      render: (credits) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <StarFilled style={{ color: '#F59E0B' }} />
          <span style={{ fontWeight: 600, color: theme.text.primary }}>{credits}</span>
        </div>
      )
    },
    {
      title: '学时',
      dataIndex: 'hours',
      width: 100,
      render: (hours) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ClockCircleFilled style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.secondary }}>{hours}h</span>
        </div>
      )
    },
    {
      title: '授课教师',
      dataIndex: 'teacher',
      width: 120,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Avatar size="small" style={{ background: '#3B82F6', fontSize: '12px' }}>
            {text.charAt(0)}
          </Avatar>
          <span style={{ color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'active': { text: '开设中', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'inactive': { text: '已停开', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' },
          'preparing': { text: '筹备中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' }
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
      title: '选课人数',
      dataIndex: 'enrollment',
      width: 120,
      render: (enrollment, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TeamOutlined style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{enrollment}</span>
          <span style={{ color: theme.text.secondary, fontSize: '12px' }}>/ {record.capacity}</span>
        </div>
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
            description="确定要删除这门课程吗？"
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
      courseCode: 'ME101',
      name: '机械设计基础',
      courseType: 'required',
      department: '机械工程学院',
      credits: 4,
      hours: 64,
      teacher: '王教授',
      status: 'active',
      enrollment: 156,
      capacity: 180,
      description: '本课程是机械工程专业的核心基础课程，主要介绍机械设计的基本原理和方法。',
      objectives: ['掌握机械设计基本原理', '学会使用设计软件', '培养工程实践能力'],
      outline: ['绪论', '机械零件设计', '传动系统设计', '结构设计'],
      textbook: '《机械设计基础》第5版',
      prerequisites: ['高等数学', '工程力学']
    },
    {
      key: '2',
      courseCode: 'NC201',
      name: '数控编程技术',
      courseType: 'required',
      department: '数控技术系',
      credits: 3,
      hours: 48,
      teacher: '李老师',
      status: 'active',
      enrollment: 128,
      capacity: 150,
      description: '本课程介绍数控加工的基本原理和编程技术，培养学生数控编程能力。',
      objectives: ['掌握数控编程基础', '熟悉常用数控系统', '具备实际操作能力'],
      outline: ['数控技术概述', '数控编程基础', '数控铣削编程', '数控车削编程'],
      textbook: '《数控编程技术》第3版',
      prerequisites: ['机械制图', '机械制造基础']
    },
    {
      key: '3',
      courseCode: 'EE301',
      name: '电路原理',
      courseType: 'required',
      department: '电气工程学院',
      credits: 4,
      hours: 64,
      teacher: '张讲师',
      status: 'active',
      enrollment: 98,
      capacity: 120,
      description: '电路原理是电气工程及其自动化专业的重要基础课程。',
      objectives: ['掌握电路分析方法', '理解电路基本定律', '具备电路设计能力'],
      outline: ['电路基本概念', '电阻电路分析', '动态电路分析', '正弦稳态分析'],
      textbook: '《电路原理》第6版',
      prerequisites: ['高等数学', '大学物理']
    },
    {
      key: '4',
      courseCode: 'AU401',
      name: '自动控制原理',
      courseType: 'elective',
      department: '自动化学院',
      credits: 3,
      hours: 48,
      teacher: '赵教授',
      status: 'active',
      enrollment: 89,
      capacity: 100,
      description: '自动控制原理是自动化专业的核心课程，介绍控制系统的分析与设计方法。',
      objectives: ['掌握控制系统建模', '学会系统分析方法', '具备控制器设计能力'],
      outline: ['控制系统概述', '数学模型', '时域分析', '频域分析'],
      textbook: '《自动控制原理》第7版',
      prerequisites: ['电路原理', '信号与系统']
    },
    {
      key: '5',
      courseCode: 'ME501',
      name: '机械制图实训',
      courseType: 'practical',
      department: '机械工程学院',
      credits: 2,
      hours: 32,
      teacher: '陈讲师',
      status: 'preparing',
      enrollment: 0,
      capacity: 40,
      description: '通过实际绘图训练，培养学生的机械制图能力。',
      objectives: ['掌握制图标准', '熟练使用CAD软件', '具备工程图纸阅读能力'],
      outline: ['制图基础', '零件图绘制', '装配图绘制', 'CAD软件应用'],
      textbook: '《机械制图实训指导》',
      prerequisites: ['机械制图']
    },
    {
      key: '6',
      courseCode: 'MT601',
      name: '材料力学',
      courseType: 'required',
      department: '材料工程学院',
      credits: 4,
      hours: 64,
      teacher: '刘老师',
      status: 'inactive',
      enrollment: 0,
      capacity: 100,
      description: '材料力学是研究构件在外力作用下的强度、刚度和稳定性问题的学科。',
      objectives: ['掌握材料力学基本理论', '学会强度计算方法', '具备工程分析能力'],
      outline: ['绪论', '拉伸与压缩', '剪切', '扭转', '弯曲'],
      textbook: '《材料力学》第6版',
      prerequisites: ['高等数学', '理论力学']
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
    message.success(`已删除课程：${record.name}`)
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
      name: '',
      department: undefined,
      courseType: undefined,
      status: undefined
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
      content: `确定要删除选中的 ${selectedRows.length} 门课程吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 门课程`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        课程编号: 'ME101',
        课程名称: '机械设计基础',
        课程类型: '必修课',
        开课院系: '机械工程学院',
        学分: '4',
        学时: '64',
        授课教师: '王教授',
        状态: '开设中',
        容量: '180',
        课程描述: '课程简介'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '课程导入模板')
    XLSX.writeFile(wb, '课程导入模板.xlsx')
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
      '课程名称': item.name,
      '课程类型': courseTypeOptions.find(opt => opt.value === item.courseType)?.label || item.courseType,
      '开课院系': item.department,
      '学分': item.credits,
      '学时': item.hours,
      '授课教师': item.teacher,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '选课人数': item.enrollment,
      '容量': item.capacity,
      '课程描述': item.description
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '课程列表')
    XLSX.writeFile(wb, `课程列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows.map(row => row.key),
    onChange: (_, selected) => {
      setSelectedRows(selected)
    }
  }

  // 添加 hoveredRow 状态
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
          课程管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理课程信息，维护课程体系，查看课程开设情况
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
                  value={filters.name}
                  onChange={(e) => setFilters({ ...filters, name: e.target.value })}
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
                    <BankFilled style={{ marginRight: '6px' }} />
                    开课院系
                  </span>
                </div>
                <Select
                  placeholder="请选择院系"
                  value={filters.department}
                  onChange={(value) => setFilters({ ...filters, department: value })}
                  options={departmentOptions}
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
                    <ContainerFilled style={{ marginRight: '6px' }} />
                    课程类型
                  </span>
                </div>
                <Select
                  placeholder="请选择类型"
                  value={filters.courseType}
                  onChange={(value) => setFilters({ ...filters, courseType: value })}
                  options={courseTypeOptions}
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
            新增课程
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
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => (
              <span style={{
                color: theme.text.secondary,
                fontSize: '14px',
                marginRight: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <span>显示</span>
                <strong style={{ color: '#6366F1', fontWeight: 600 }}>{range[0]}-{range[1]}</strong>
                <span>条，共</span>
                <strong style={{ color: '#6366F1', fontWeight: 600 }}>{total}</strong>
                <span>条记录</span>
              </span>
            ),
            itemRender: (page, type, originalElement) => {
              if (type === 'page') {
                return (
                  <div style={{
                    minWidth: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '8px',
                    background: page === 1 ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)' : 'transparent',
                    color: page === 1 ? '#fff' : theme.text.primary,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: page === 1 ? 'none' : `1px solid ${theme.border.light}`
                  }}>
                    {page}
                  </div>
                )
              }
              return originalElement
            },
            style: { padding: '16px 24px', margin: 0 }
          }}
          scroll={{ x: 1400 }}
          rowClassName={() => 'custom-table-row'}
          onRow={(record, index) => ({
            onClick: () => handleView(record),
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
          style={{
            '--table-header-bg': isDark ? 'rgba(99, 102, 241, 0.1)' : '#F9FAFB',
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
              <BookOutlined />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑课程' : '新增课程'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改课程信息' : '录入新课程信息'}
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
                name="name"
                rules={[{ required: true, message: '请输入课程名称' }]}
              >
                <Input placeholder="请输入课程名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="课程类型"
                name="courseType"
                rules={[{ required: true, message: '请选择课程类型' }]}
              >
                <Select placeholder="请选择课程类型" options={courseTypeOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="开课院系"
                name="department"
                rules={[{ required: true, message: '请选择开课院系' }]}
              >
                <Select placeholder="请选择开课院系" options={departmentOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                label="学分"
                name="credits"
                rules={[{ required: true, message: '请输入学分' }]}
              >
                <Input type="number" placeholder="请输入学分" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="学时"
                name="hours"
                rules={[{ required: true, message: '请输入学时' }]}
              >
                <Input type="number" placeholder="请输入学时" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="容量"
                name="capacity"
                rules={[{ required: true, message: '请输入容量' }]}
              >
                <Input type="number" placeholder="请输入容量" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="授课教师"
                name="teacher"
                rules={[{ required: true, message: '请输入授课教师' }]}
              >
                <Input placeholder="请输入授课教师" />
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
                课程详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看课程完整信息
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
                  background: currentRecord.courseType === 'required' ? '#6366F1' : currentRecord.courseType === 'elective' ? '#10B981' : '#F59E0B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  color: '#fff'
                }}>
                  <BookOutlined />
                </div>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.name}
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
                      课程类型
                    </div>
                    <div>
                      {(() => {
                        const typeMap = {
                          'required': { text: '必修课', color: '#6366F1' },
                          'elective': { text: '选修课', color: '#10B981' },
                          'practical': { text: '实践课', color: '#F59E0B' }
                        }
                        const config = typeMap[currentRecord.courseType]
                        return (
                          <span style={{ color: config.color, fontWeight: 500 }}>{config.text}</span>
                        )
                      })()}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      开课院系
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.department}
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
                          'active': { text: '开设中', color: '#10B981' },
                          'inactive': { text: '已停开', color: '#EF4444' },
                          'preparing': { text: '筹备中', color: '#F59E0B' }
                        }
                        const config = statusMap[currentRecord.status]
                        return (
                          <span style={{ color: config.color, fontWeight: 500 }}>{config.text}</span>
                        )
                      })()}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      学分
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.credits} 学分
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      学时
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.hours} 小时
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      授课教师
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.teacher}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 选课统计 */}
            <Row gutter={16} style={{ marginBottom: '24px' }}>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)', border: 'none' }}>
                  <Statistic
                    title="已选人数"
                    value={currentRecord.enrollment}
                    suffix="人"
                    valueStyle={{ color: '#10B981' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)', border: 'none' }}>
                  <Statistic
                    title="课程容量"
                    value={currentRecord.capacity}
                    suffix="人"
                    valueStyle={{ color: '#3B82F6' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)', border: 'none' }}>
                  <Statistic
                    title="剩余名额"
                    value={currentRecord.capacity - currentRecord.enrollment}
                    suffix="人"
                    valueStyle={{ color: '#F59E0B' }}
                  />
                </Card>
              </Col>
            </Row>

            {/* 课程描述 */}
            <div style={{ marginBottom: '24px' }}>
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

            {/* 教学目标 */}
            {currentRecord.objectives && currentRecord.objectives.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <TrophyFilled style={{ marginRight: '8px', color: '#F59E0B' }} />
                  教学目标
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {currentRecord.objectives.map((objective, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircleFilled style={{ color: '#10B981' }} />
                      <span style={{ color: theme.text.primary }}>{objective}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 教学大纲 */}
            {currentRecord.outline && currentRecord.outline.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <ContainerFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                  教学大纲
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {currentRecord.outline.map((item, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        color: '#6366F1',
                        fontWeight: 600
                      }}>
                        {index + 1}
                      </div>
                      <span style={{ color: theme.text.primary }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 教材与先修课程 */}
            <Row gutter={[24, 16]}>
              <Col span={12}>
                <div>
                  <h4 style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: theme.text.primary,
                    marginBottom: '12px'
                  }}>
                    <BookFilled style={{ marginRight: '8px', color: '#10B981' }} />
                    参考教材
                  </h4>
                  <p style={{ color: theme.text.secondary }}>{currentRecord.textbook}</p>
                </div>
              </Col>
              <Col span={12}>
                <div>
                  <h4 style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: theme.text.primary,
                    marginBottom: '12px'
                  }}>
                    <SafetyCertificateFilled style={{ marginRight: '8px', color: '#F59E0B' }} />
                    先修课程
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {currentRecord.prerequisites?.map((prereq, index) => (
                      <Tag key={index} color="blue" style={{ borderRadius: '4px' }}>
                        {prereq}
                      </Tag>
                    ))}
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default CourseManagement