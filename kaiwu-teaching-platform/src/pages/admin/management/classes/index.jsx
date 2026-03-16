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
  Progress,
  Timeline
} from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  TeamOutlined,
  UserOutlined,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,IdcardFilled,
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

const ClassManagement = () => {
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
    classCode: '',
    name: '',
    department: undefined,
    grade: undefined,
    status: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalClasses = useAnimatedNumber(42)
  const animatedTotalStudents = useAnimatedNumber(1865)
  const animatedAvgClassSize = useAnimatedNumber(44)
  const animatedActiveClasses = useAnimatedNumber(38)

  // 目标数值
  

  

  // 院系选项
  const departmentOptions = [
    { label: '机械工程学院', value: '机械工程学院' },
    { label: '数控技术系', value: '数控技术系' },
    { label: '电气工程学院', value: '电气工程学院' },
    { label: '自动化学院', value: '自动化学院' },
    { label: '材料工程学院', value: '材料工程学院' }
  ]

  // 年级选项
  const gradeOptions = [
    { label: '2024级', value: '2024' },
    { label: '2023级', value: '2023' },
    { label: '2022级', value: '2022' },
    { label: '2021级', value: '2021' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '在读', value: 'active' },
    { label: '已毕业', value: 'graduated' },
    { label: '休学', value: 'suspended' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '班级总数',
      value: animatedTotalClasses,
      suffix: '个',
      icon: <TeamOutlined />,
      color: '#6366F1',
      trend: '+2',
      trendUp: true
    },
    {
      title: '学生总数',
      value: animatedTotalStudents,
      suffix: '人',
      icon: <UsergroupAddOutlined />,
      color: '#10B981',
      trend: '+45',
      trendUp: true
    },
    {
      title: '平均班额',
      value: animatedAvgClassSize,
      suffix: '人',
      icon: <TeamOutlined />,
      color: '#F59E0B',
      trend: '+1',
      trendUp: true
    },
    {
      title: '在读班级',
      value: animatedActiveClasses,
      suffix: '个',
      icon: <CheckCircleFilled />,
      color: '#EC4899',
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
      title: '班级编号',
      dataIndex: 'classCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '班级名称',
      dataIndex: 'name',
      width: 200,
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
            <TeamOutlined />
          </div>
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '所属院系',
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
      title: '年级',
      dataIndex: 'grade',
      width: 100,
      render: (grade) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <CalendarFilled style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{grade}级</span>
        </div>
      )
    },
    {
      title: '专业',
      dataIndex: 'major',
      width: 160,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <BookFilled style={{ color: '#10B981' }} />
          <span style={{ color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '班主任',
      dataIndex: 'headTeacher',
      width: 120,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Avatar size="small" style={{ background: '#F59E0B', fontSize: '12px' }}>
            {text.charAt(0)}
          </Avatar>
          <span style={{ color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '人数',
      dataIndex: 'studentCount',
      width: 120,
      render: (count, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <UsergroupAddOutlined style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{count}</span>
          <span style={{ color: theme.text.secondary, fontSize: '12px' }}>/ {record.capacity}</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'active': { text: '在读', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'graduated': { text: '已毕业', color: '#6366F1', bg: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)' },
          'suspended': { text: '休学', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' }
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
      title: '创建时间',
      dataIndex: 'createTime',
      width: 140,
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
            description="确定要删除这个班级吗？"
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
      classCode: 'ME202401',
      name: '机械工程24-1班',
      department: '机械工程学院',
      grade: '2024',
      major: '机械设计制造',
      headTeacher: '王教授',
      studentCount: 45,
      capacity: 50,
      status: 'active',
      createTime: '2024-09-01',
      maleCount: 32,
      femaleCount: 13,
      courses: ['机械制图', '工程力学', '材料力学'],
      description: '机械工程学院2024级机械设计制造专业1班，学风优良，成绩优异。',
      achievements: ['2024年度优秀班集体', '机械创新大赛一等奖'],
      events: [
        { date: '2024-09-01', title: '班级成立', type: 'create' },
        { date: '2024-10-15', title: '第一次班会', type: 'meeting' },
        { date: '2024-12-20', title: '期末考试', type: 'exam' }
      ]
    },
    {
      key: '2',
      classCode: 'NC202302',
      name: '数控技术23-2班',
      department: '数控技术系',
      grade: '2023',
      major: '数控技术',
      headTeacher: '李老师',
      studentCount: 42,
      capacity: 45,
      status: 'active',
      createTime: '2023-09-01',
      maleCount: 35,
      femaleCount: 7,
      courses: ['数控编程', '机械制图', 'CAD/CAM'],
      description: '数控技术系2023级数控技术专业2班，实践能力强，多次获得技能竞赛奖项。',
      achievements: ['数控技能大赛团体一等奖', '优秀团支部'],
      events: [
        { date: '2023-09-01', title: '班级成立', type: 'create' },
        { date: '2024-05-20', title: '技能竞赛获奖', type: 'award' }
      ]
    },
    {
      key: '3',
      classCode: 'EE202203',
      name: '电气工程22-3班',
      department: '电气工程学院',
      grade: '2022',
      major: '电气自动化',
      headTeacher: '张老师',
      studentCount: 38,
      capacity: 45,
      status: 'active',
      createTime: '2022-09-01',
      maleCount: 28,
      femaleCount: 10,
      courses: ['电路原理', '电机拖动', 'PLC编程'],
      description: '电气工程学院2022级电气自动化专业3班，理论学习扎实，实践能力突出。',
      achievements: ['电子设计竞赛省二等奖'],
      events: [
        { date: '2022-09-01', title: '班级成立', type: 'create' }
      ]
    },
    {
      key: '4',
      classCode: 'AU202104',
      name: '自动化21-4班',
      department: '自动化学院',
      grade: '2021',
      major: '自动化',
      headTeacher: '赵教授',
      studentCount: 0,
      capacity: 50,
      status: 'graduated',
      createTime: '2021-09-01',
      maleCount: 0,
      femaleCount: 0,
      courses: ['自动控制原理', '传感器技术', '机器人技术'],
      description: '自动化学院2021级自动化专业4班，已顺利毕业，就业率达98%。',
      achievements: ['优秀毕业班', '就业率98%'],
      events: [
        { date: '2021-09-01', title: '班级成立', type: 'create' },
        { date: '2025-06-30', title: '毕业', type: 'graduate' }
      ]
    },
    {
      key: '5',
      classCode: 'MT202305',
      name: '材料工程23-5班',
      department: '材料工程学院',
      grade: '2023',
      major: '材料成型',
      headTeacher: '刘老师',
      studentCount: 40,
      capacity: 45,
      status: 'active',
      createTime: '2023-09-01',
      maleCount: 30,
      femaleCount: 10,
      courses: ['材料科学基础', '材料成型工艺', '热处理技术'],
      description: '材料工程学院2023级材料成型专业5班。',
      achievements: [],
      events: [
        { date: '2023-09-01', title: '班级成立', type: 'create' }
      ]
    },
    {
      key: '6',
      classCode: 'ME202306',
      name: '机械工程23-6班',
      department: '机械工程学院',
      grade: '2023',
      major: '机械设计制造',
      headTeacher: '陈老师',
      studentCount: 44,
      capacity: 50,
      status: 'suspended',
      createTime: '2023-09-01',
      maleCount: 31,
      femaleCount: 13,
      courses: ['机械制图', '工程力学'],
      description: '机械工程学院2023级机械设计制造专业6班，因特殊情况暂时休学。',
      achievements: [],
      events: [
        { date: '2023-09-01', title: '班级成立', type: 'create' },
        { date: '2024-03-01', title: '休学', type: 'suspend' }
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
    message.success(`已删除班级：${record.name}`)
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
      classCode: '',
      name: '',
      department: undefined,
      grade: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 个班级吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 个班级`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        班级编号: 'ME202401',
        班级名称: '机械工程24-1班',
        所属院系: '机械工程学院',
        年级: '2024',
        专业: '机械设计制造',
        班主任: '王教授',
        容量: '50',
        状态: '在读'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '班级导入模板')
    XLSX.writeFile(wb, '班级导入模板.xlsx')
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
      '班级编号': item.classCode,
      '班级名称': item.name,
      '所属院系': item.department,
      '年级': item.grade,
      '专业': item.major,
      '班主任': item.headTeacher,
      '学生人数': item.studentCount,
      '容量': item.capacity,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '创建时间': item.createTime
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '班级列表')
    XLSX.writeFile(wb, `班级列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          班级管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理班级信息，查看班级构成，跟踪班级发展情况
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
                    班级编号
                  </span>
                </div>
                <Input
                  placeholder="请输入班级编号"
                  value={filters.classCode}
                  onChange={(e) => setFilters({ ...filters, classCode: e.target.value })}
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
                    <TeamOutlined style={{ marginRight: '6px' }} />
                    班级名称
                  </span>
                </div>
                <Input
                  placeholder="请输入班级名称"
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
                    所属院系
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
                    <CalendarFilled style={{ marginRight: '6px' }} />
                    年级
                  </span>
                </div>
                <Select
                  placeholder="请选择年级"
                  value={filters.grade}
                  onChange={(value) => setFilters({ ...filters, grade: value })}
                  options={gradeOptions}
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
            新增班级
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
              <TeamOutlined />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑班级' : '新增班级'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改班级信息' : '录入新班级信息'}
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
                label="班级编号"
                name="classCode"
                rules={[{ required: true, message: '请输入班级编号' }]}
              >
                <Input placeholder="请输入班级编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="班级名称"
                name="name"
                rules={[{ required: true, message: '请输入班级名称' }]}
              >
                <Input placeholder="请输入班级名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="所属院系"
                name="department"
                rules={[{ required: true, message: '请选择所属院系' }]}
              >
                <Select placeholder="请选择院系" options={departmentOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="年级"
                name="grade"
                rules={[{ required: true, message: '请选择年级' }]}
              >
                <Select placeholder="请选择年级" options={gradeOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="专业"
                name="major"
                rules={[{ required: true, message: '请输入专业' }]}
              >
                <Input placeholder="请输入专业名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="班主任"
                name="headTeacher"
                rules={[{ required: true, message: '请输入班主任姓名' }]}
              >
                <Input placeholder="请输入班主任姓名" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="容量"
                name="capacity"
                rules={[{ required: true, message: '请输入班级容量' }]}
              >
                <Input type="number" placeholder="请输入班级容量" />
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
                班级详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看班级完整信息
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
            {/* 班级基本信息 */}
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
                  <TeamOutlined />
                </div>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.name}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary, fontFamily: 'monospace' }}>
                    {currentRecord.classCode}
                  </div>
                </div>
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      所属院系
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.department}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      年级
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.grade}级
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      专业
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.major}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      班主任
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.headTeacher}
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
                          'active': { text: '在读', color: '#10B981' },
                          'graduated': { text: '已毕业', color: '#6366F1' },
                          'suspended': { text: '休学', color: '#F59E0B' }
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
                      创建时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.createTime}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 学生统计 */}
            <Row gutter={16} style={{ marginBottom: '24px' }}>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)', border: 'none' }}>
                  <Statistic
                    title="学生总数"
                    value={currentRecord.studentCount}
                    suffix="人"
                    valueStyle={{ color: '#10B981' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)', border: 'none' }}>
                  <Statistic
                    title="男生"
                    value={currentRecord.maleCount}
                    suffix="人"
                    valueStyle={{ color: '#3B82F6' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(236, 72, 153, 0.1)' : 'rgba(236, 72, 153, 0.05)', border: 'none' }}>
                  <Statistic
                    title="女生"
                    value={currentRecord.femaleCount}
                    suffix="人"
                    valueStyle={{ color: '#EC4899' }}
                  />
                </Card>
              </Col>
            </Row>

            {/* 班级描述 */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                <ProfileFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                班级简介
              </h4>
              <p style={{ color: theme.text.secondary, lineHeight: 1.8 }}>
                {currentRecord.description}
              </p>
            </div>

            {/* 开设课程 */}
            {currentRecord.courses && currentRecord.courses.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <BookFilled style={{ marginRight: '8px', color: '#10B981' }} />
                  开设课程
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {currentRecord.courses.map((course, index) => (
                    <Tag key={index} color="blue" style={{ borderRadius: '4px', padding: '4px 12px' }}>
                      {course}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {/* 班级荣誉 */}
            {currentRecord.achievements && currentRecord.achievements.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <TrophyFilled style={{ marginRight: '8px', color: '#F59E0B' }} />
                  班级荣誉
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {currentRecord.achievements.map((achievement, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CrownFilled style={{ color: '#F59E0B' }} />
                      <span style={{ color: theme.text.primary }}>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 班级大事记 */}
            {currentRecord.events && currentRecord.events.length > 0 && (
              <div>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <ScheduleFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                  班级大事记
                </h4>
                <Timeline
                  items={currentRecord.events.map(event => ({
                    color: event.type === 'create' ? '#10B981' : event.type === 'graduate' ? '#6366F1' : event.type === 'award' ? '#F59E0B' : '#8B5CF6',
                    children: (
                      <div>
                        <div style={{ fontWeight: 500, color: theme.text.primary }}>{event.title}</div>
                        <div style={{ fontSize: '13px', color: theme.text.secondary }}>{event.date}</div>
                      </div>
                    )
                  }))}
                />
              </div>
            )}
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ClassManagement