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
  UserOutlined,
  TeamOutlined,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,IdcardFilled,
  BookFilled,
  CheckCircleFilled,
  CalendarFilled,
  StarFilled,
  TrophyFilled,
  SafetyCertificateFilled,
  ReadFilled,
  CrownFilled,
  BankFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select

const TeacherManagement = () => {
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
    teacherNo: '',
    name: '',
    department: undefined,
    title: undefined,
    status: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalTeachers = useAnimatedNumber(48)
  const animatedActiveTeachers = useAnimatedNumber(45)
  const animatedSeniorTeachers = useAnimatedNumber(12)
  const animatedAvgTeachingYears = useAnimatedNumber(8)

  // 目标数值
  

  

  // 院系选项
  const departmentOptions = [
    { label: '机械工程学院', value: '机械工程学院' },
    { label: '数控技术系', value: '数控技术系' },
    { label: '电气工程学院', value: '电气工程学院' },
    { label: '自动化学院', value: '自动化学院' },
    { label: '材料工程学院', value: '材料工程学院' }
  ]

  // 职称选项
  const titleOptions = [
    { label: '教授', value: '教授' },
    { label: '副教授', value: '副教授' },
    { label: '讲师', value: '讲师' },
    { label: '助教', value: '助教' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '在职', value: 'active' },
    { label: '休假', value: 'leave' },
    { label: '离职', value: 'resigned' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '教师总数',
      value: animatedTotalTeachers,
      suffix: '人',
      icon: <TeamOutlined />,
      color: '#6366F1',
      trend: '+3',
      trendUp: true
    },
    {
      title: '在职教师',
      value: animatedActiveTeachers,
      suffix: '人',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+2',
      trendUp: true
    },
    {
      title: '高级职称',
      value: animatedSeniorTeachers,
      suffix: '人',
      icon: <CrownFilled />,
      color: '#F59E0B',
      trend: '+1',
      trendUp: true
    },
    {
      title: '平均教龄',
      value: animatedAvgTeachingYears,
      suffix: '年',
      icon: <CalendarFilled />,
      color: '#EC4899',
      trend: '+0.5',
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
      title: '工号',
      dataIndex: 'teacherNo',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '姓名',
      dataIndex: 'name',
      width: 150,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Avatar
            size="small"
            style={{
              background: record.gender === 'male' ? '#3B82F6' : '#EC4899',
              fontSize: '12px'
            }}
          >
            {text.charAt(0)}
          </Avatar>
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '性别',
      dataIndex: 'gender',
      width: 80,
      render: (gender) => {
        const config = {
          'male': { text: '男', color: '#3B82F6' },
          'female': { text: '女', color: '#EC4899' }
        }
        const item = config[gender] || config['male']
        return (
          <Tag
            color={item.color}
            style={{ borderRadius: '4px', width: 'fit-content' }}
          >
            {item.text}
          </Tag>
        )
      }
    },
    {
      title: '院系',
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
      title: '职称',
      dataIndex: 'title',
      width: 100,
      render: (text) => {
        const titleColors = {
          '教授': '#F59E0B',
          '副教授': '#6366F1',
          '讲师': '#10B981',
          '助教': '#94A3B8'
        }
        return (
          <Tag
            color={titleColors[text] || '#6366F1'}
            style={{ borderRadius: '4px' }}
          >
            <CrownFilled style={{ marginRight: '4px' }} />
            {text}
          </Tag>
        )
      }
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      width: 140,
      render: (text) => (
        <span style={{ color: theme.text.secondary, fontFamily: 'monospace' }}>{text}</span>
      )
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      width: 200,
      render: (text) => (
        <span style={{ color: theme.text.secondary }}>{text}</span>
      )
    },
    {
      title: '教龄',
      dataIndex: 'teachingYears',
      width: 100,
      render: (years) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Progress
            percent={Math.min(years * 5, 100)}
            size="small"
            strokeColor={years >= 10 ? '#F59E0B' : years >= 5 ? '#6366F1' : '#10B981'}
            style={{ flex: 1 }}
            showInfo={false}
          />
          <span style={{ fontSize: '12px', color: theme.text.secondary, minWidth: '32px' }}>
            {years}年
          </span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'active': { text: '在职', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'leave': { text: '休假', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'resigned': { text: '离职', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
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
      title: '入职日期',
      dataIndex: 'hireDate',
      width: 120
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
            description="确定要删除这个教师吗？"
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
      teacherNo: 'T2023001',
      name: '王教授',
      gender: 'male',
      department: '机械工程学院',
      title: '教授',
      phone: '13800138001',
      email: 'wang@example.com',
      teachingYears: 15,
      status: 'active',
      hireDate: '2008-09-01',
      address: '北京市海淀区',
      birthDate: '1975-03-15',
      idCard: '11010119750315001X',
      education: '博士',
      major: '机械工程',
      researchArea: '智能制造',
      courses: ['机械设计', '制造工艺'],
      achievements: ['国家级教学成果奖', '优秀教师'],
      studentsCount: 156,
      publications: 28
    },
    {
      key: '2',
      teacherNo: 'T2023002',
      name: '李老师',
      gender: 'female',
      department: '数控技术系',
      title: '副教授',
      phone: '13800138002',
      email: 'li@example.com',
      teachingYears: 10,
      status: 'active',
      hireDate: '2013-09-01',
      address: '北京市朝阳区',
      birthDate: '1980-06-20',
      idCard: '110101198006200022',
      education: '硕士',
      major: '数控技术',
      researchArea: '数控编程',
      courses: ['数控编程', 'CAD/CAM'],
      achievements: ['教学能手'],
      studentsCount: 128,
      publications: 15
    },
    {
      key: '3',
      teacherNo: 'T2023003',
      name: '张讲师',
      gender: 'male',
      department: '电气工程学院',
      title: '讲师',
      phone: '13800138003',
      email: 'zhang@example.com',
      teachingYears: 5,
      status: 'active',
      hireDate: '2018-09-01',
      address: '北京市丰台区',
      birthDate: '1985-11-08',
      idCard: '110101198511080033',
      education: '硕士',
      major: '电气工程',
      researchArea: '自动化控制',
      courses: ['电路原理', '电机拖动'],
      achievements: [],
      studentsCount: 98,
      publications: 8
    },
    {
      key: '4',
      teacherNo: 'T2023004',
      name: '赵教授',
      gender: 'female',
      department: '自动化学院',
      title: '教授',
      phone: '13800138004',
      email: 'zhao@example.com',
      teachingYears: 20,
      status: 'active',
      hireDate: '2003-09-01',
      address: '北京市石景山区',
      birthDate: '1970-01-12',
      idCard: '110101197001120044',
      education: '博士',
      major: '自动化',
      researchArea: '工业机器人',
      courses: ['自动控制原理', '机器人技术'],
      achievements: ['省级教学名师', '科技进步奖'],
      studentsCount: 189,
      publications: 45
    },
    {
      key: '5',
      teacherNo: 'T2023005',
      name: '陈讲师',
      gender: 'male',
      department: '机械工程学院',
      title: '讲师',
      phone: '13800138005',
      email: 'chen@example.com',
      teachingYears: 3,
      status: 'leave',
      hireDate: '2020-09-01',
      address: '北京市昌平区',
      birthDate: '1988-08-25',
      idCard: '110101198808250055',
      education: '硕士',
      major: '机械设计',
      researchArea: '机械设计',
      courses: ['机械制图', '材料力学'],
      achievements: [],
      studentsCount: 76,
      publications: 5
    },
    {
      key: '6',
      teacherNo: 'T2023006',
      name: '刘老师',
      gender: 'female',
      department: '材料工程学院',
      title: '副教授',
      phone: '13800138006',
      email: 'liu@example.com',
      teachingYears: 8,
      status: 'resigned',
      hireDate: '2015-09-01',
      address: '北京市大兴区',
      birthDate: '1982-02-28',
      idCard: '110101198202280066',
      education: '博士',
      major: '材料工程',
      researchArea: '新材料',
      courses: ['材料科学', '热处理'],
      achievements: ['青年骨干教师'],
      studentsCount: 112,
      publications: 22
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
    message.success(`已删除教师：${record.name}`)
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
      teacherNo: '',
      name: '',
      department: undefined,
      title: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 个教师吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 个教师`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        工号: 'T2023XXXX',
        姓名: '姓名',
        性别: '男',
        院系: '机械工程学院',
        职称: '讲师',
        联系电话: '13800138000',
        邮箱: 'email@example.com',
        教龄: '5',
        状态: '在职',
        入职日期: '2018-09-01',
        身份证号: '11010119850101001X',
        学历: '硕士',
        专业: '机械工程'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '教师导入模板')
    XLSX.writeFile(wb, '教师导入模板.xlsx')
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
      '工号': item.teacherNo,
      '姓名': item.name,
      '性别': item.gender === 'male' ? '男' : '女',
      '院系': item.department,
      '职称': item.title,
      '联系电话': item.phone,
      '邮箱': item.email,
      '教龄': item.teachingYears,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '入职日期': item.hireDate,
      '身份证号': item.idCard,
      '学历': item.education,
      '专业': item.major,
      '研究方向': item.researchArea,
      '指导学生数': item.studentsCount,
      '发表论文数': item.publications
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '教师列表')
    XLSX.writeFile(wb, `教师列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          教师管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理教师信息，维护教师档案，查看教师教学情况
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
                    工号
                  </span>
                </div>
                <Input
                  placeholder="请输入工号"
                  value={filters.teacherNo}
                  onChange={(e) => setFilters({ ...filters, teacherNo: e.target.value })}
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
                    姓名
                  </span>
                </div>
                <Input
                  placeholder="请输入姓名"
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
                    院系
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
                    <CrownFilled style={{ marginRight: '6px' }} />
                    职称
                  </span>
                </div>
                <Select
                  placeholder="请选择职称"
                  value={filters.title}
                  onChange={(value) => setFilters({ ...filters, title: value })}
                  options={titleOptions}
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
            新增教师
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
          scroll={{ x: 1500 }}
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
              <UserOutlined />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑教师' : '新增教师'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改教师信息' : '录入新教师信息'}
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
                label="工号"
                name="teacherNo"
                rules={[{ required: true, message: '请输入工号' }]}
              >
                <Input placeholder="请输入工号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="姓名"
                name="name"
                rules={[{ required: true, message: '请输入姓名' }]}
              >
                <Input placeholder="请输入姓名" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="性别"
                name="gender"
                rules={[{ required: true, message: '请选择性别' }]}
              >
                <Select
                  placeholder="请选择性别"
                  options={[
                    { label: '男', value: 'male' },
                    { label: '女', value: 'female' }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="院系"
                name="department"
                rules={[{ required: true, message: '请选择院系' }]}
              >
                <Select placeholder="请选择院系" options={departmentOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="职称"
                name="title"
                rules={[{ required: true, message: '请选择职称' }]}
              >
                <Select placeholder="请选择职称" options={titleOptions} />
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
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="联系电话"
                name="phone"
                rules={[{ required: true, message: '请输入联系电话' }]}
              >
                <Input placeholder="请输入联系电话" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="邮箱"
                name="email"
                rules={[{ required: true, message: '请输入邮箱' }]}
              >
                <Input placeholder="请输入邮箱" />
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
                教师详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看教师完整信息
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
            {/* 教师基本信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <Avatar
                  size={64}
                  style={{
                    background: currentRecord.gender === 'male' ? '#3B82F6' : '#EC4899',
                    fontSize: '28px'
                  }}
                >
                  {currentRecord.name.charAt(0)}
                </Avatar>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.name}
                    <Tag color={currentRecord.title === '教授' ? '#F59E0B' : currentRecord.title === '副教授' ? '#6366F1' : '#10B981'} style={{ marginLeft: '8px' }}>
                      {currentRecord.title}
                    </Tag>
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary, fontFamily: 'monospace' }}>
                    {currentRecord.teacherNo}
                  </div>
                </div>
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      性别
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.gender === 'male' ? '男' : '女'}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      院系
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
                          'active': { text: '在职', color: '#10B981' },
                          'leave': { text: '休假', color: '#F59E0B' },
                          'resigned': { text: '离职', color: '#EF4444' }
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
                      联系电话
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.phone}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      邮箱
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.email}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      入职日期
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.hireDate}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 教学统计 */}
            <Row gutter={16} style={{ marginBottom: '24px' }}>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)', border: 'none' }}>
                  <Statistic
                    title="指导学生数"
                    value={currentRecord.studentsCount}
                    suffix="人"
                    valueStyle={{ color: '#10B981' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)', border: 'none' }}>
                  <Statistic
                    title="发表论文数"
                    value={currentRecord.publications}
                    suffix="篇"
                    valueStyle={{ color: '#3B82F6' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)', border: 'none' }}>
                  <Statistic
                    title="教龄"
                    value={currentRecord.teachingYears}
                    suffix="年"
                    valueStyle={{ color: '#F59E0B' }}
                  />
                </Card>
              </Col>
            </Row>

            {/* 荣誉展示 */}
            {currentRecord.achievements && currentRecord.achievements.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <TrophyFilled style={{ marginRight: '8px', color: '#F59E0B' }} />
                  获得荣誉
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {currentRecord.achievements.map((achievement, index) => (
                    <Tag key={index} color="gold" style={{ padding: '4px 12px' }}>
                      <StarFilled style={{ marginRight: '4px' }} />
                      {achievement}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {/* 教学信息 */}
            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                <ReadFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                教学信息
              </h4>
              <Row gutter={[24, 16]}>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      学历
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.education}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      专业
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.major}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      研究方向
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.researchArea}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      授课课程
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {currentRecord.courses?.map((course, index) => (
                        <Tag key={index} color="blue" style={{ borderRadius: '4px' }}>
                          {course}
                        </Tag>
                      ))}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default TeacherManagement