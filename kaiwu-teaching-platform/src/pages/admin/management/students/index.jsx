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
  UserOutlined,
  TeamOutlined,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,IdcardFilled,
  BookFilled,
  CheckCircleFilled,
  ClockCircleFilled,
  ManOutlined,
  WomanOutlined,
  CalendarFilled,
  StarFilled,
  TrophyFilled,
  SafetyCertificateFilled,
  HomeFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select

const StudentManagement = () => {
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
    studentNo: '',
    name: '',
    className: undefined,
    status: undefined,
    gender: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalStudents = useAnimatedNumber(356)
  const animatedActiveStudents = useAnimatedNumber(342)
  const animatedMaleStudents = useAnimatedNumber(218)
  const animatedFemaleStudents = useAnimatedNumber(138)

  // 目标数值
  

  

  // 班级选项
  const classOptions = [
    { label: '机械一班', value: '机械一班' },
    { label: '机械二班', value: '机械二班' },
    { label: '数控一班', value: '数控一班' },
    { label: '数控二班', value: '数控二班' },
    { label: '模具一班', value: '模具一班' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '在读', value: 'active' },
    { label: '休学', value: 'suspended' },
    { label: '退学', value: 'dropped' }
  ]

  // 性别选项
  const genderOptions = [
    { label: '男', value: 'male' },
    { label: '女', value: 'female' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '学生总数',
      value: animatedTotalStudents,
      suffix: '人',
      icon: <TeamOutlined />,
      color: '#6366F1',
      trend: '+12',
      trendUp: true
    },
    {
      title: '在读学生',
      value: animatedActiveStudents,
      suffix: '人',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+8',
      trendUp: true
    },
    {
      title: '男生',
      value: animatedMaleStudents,
      suffix: '人',
      icon: <ManOutlined />,
      color: '#3B82F6',
      trend: '+5',
      trendUp: true
    },
    {
      title: '女生',
      value: animatedFemaleStudents,
      suffix: '人',
      icon: <WomanOutlined />,
      color: '#EC4899',
      trend: '+7',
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
      title: '学号',
      dataIndex: 'studentNo',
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
            icon={record.gender === 'male' ? <ManOutlined /> : <WomanOutlined />}
          />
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
          'male': { text: '男', color: '#3B82F6', icon: <ManOutlined /> },
          'female': { text: '女', color: '#EC4899', icon: <WomanOutlined /> }
        }
        const item = config[gender] || config['male']
        return (
          <Tag
            color={item.color}
            style={{ borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}
          >
            {item.icon}
            {item.text}
          </Tag>
        )
      }
    },
    {
      title: '班级',
      dataIndex: 'className',
      width: 120,
      render: (text) => (
        <Tag color="purple" style={{ borderRadius: '4px' }}>
          <BookFilled style={{ marginRight: '4px' }} />
          {text}
        </Tag>
      )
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
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'active': { text: '在读', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'suspended': { text: '休学', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'dropped': { text: '退学', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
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
      title: '入学日期',
      dataIndex: 'enrollmentDate',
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
            description="确定要删除这个学生吗？"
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
      studentNo: '2023010101',
      name: '张三',
      gender: 'male',
      className: '机械一班',
      phone: '13800138001',
      email: 'zhangsan@example.com',
      status: 'active',
      enrollmentDate: '2023-09-01',
      address: '北京市海淀区',
      birthDate: '2005-03-15',
      idCard: '11010120050315001X',
      guardian: '张大明',
      guardianPhone: '13900139001',
      credits: 86,
      gpa: 3.8,
      achievements: ['优秀学生', '三好学生']
    },
    {
      key: '2',
      studentNo: '2023010102',
      name: '李四',
      gender: 'female',
      className: '机械一班',
      phone: '13800138002',
      email: 'lisi@example.com',
      status: 'active',
      enrollmentDate: '2023-09-01',
      address: '北京市朝阳区',
      birthDate: '2005-06-20',
      idCard: '110101200506200022',
      guardian: '李小红',
      guardianPhone: '13900139002',
      credits: 92,
      gpa: 3.9,
      achievements: ['优秀学生干部']
    },
    {
      key: '3',
      studentNo: '2023010201',
      name: '王五',
      gender: 'male',
      className: '数控一班',
      phone: '13800138003',
      email: 'wangwu@example.com',
      status: 'active',
      enrollmentDate: '2023-09-01',
      address: '北京市丰台区',
      birthDate: '2004-11-08',
      idCard: '110101200411080033',
      guardian: '王建国',
      guardianPhone: '13900139003',
      credits: 78,
      gpa: 3.5,
      achievements: []
    },
    {
      key: '4',
      studentNo: '2023010202',
      name: '赵六',
      gender: 'female',
      className: '数控一班',
      phone: '13800138004',
      email: 'zhaoliu@example.com',
      status: 'suspended',
      enrollmentDate: '2023-09-01',
      address: '北京市石景山区',
      birthDate: '2005-01-12',
      idCard: '110101200501120044',
      guardian: '赵秀英',
      guardianPhone: '13900139004',
      credits: 45,
      gpa: 2.8,
      achievements: []
    },
    {
      key: '5',
      studentNo: '2023010301',
      name: '钱七',
      gender: 'male',
      className: '模具一班',
      phone: '13800138005',
      email: 'qianqi@example.com',
      status: 'active',
      enrollmentDate: '2023-09-01',
      address: '北京市昌平区',
      birthDate: '2004-08-25',
      idCard: '110101200408250055',
      guardian: '钱大伟',
      guardianPhone: '13900139005',
      credits: 88,
      gpa: 3.7,
      achievements: ['技能竞赛一等奖']
    },
    {
      key: '6',
      studentNo: '2023010302',
      name: '孙八',
      gender: 'female',
      className: '模具一班',
      phone: '13800138006',
      email: 'sunba@example.com',
      status: 'dropped',
      enrollmentDate: '2023-09-01',
      address: '北京市大兴区',
      birthDate: '2005-02-28',
      idCard: '110101200502280066',
      guardian: '孙丽华',
      guardianPhone: '13900139006',
      credits: 12,
      gpa: 1.5,
      achievements: []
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
    message.success(`已删除学生：${record.name}`)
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
      studentNo: '',
      name: '',
      className: undefined,
      status: undefined,
      gender: undefined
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
      content: `确定要删除选中的 ${selectedRows.length} 个学生吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 个学生`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        学号: '2023XXXXXX',
        姓名: '姓名',
        性别: '男',
        班级: '机械一班',
        联系电话: '13800138000',
        邮箱: 'email@example.com',
        状态: '在读',
        入学日期: '2023-09-01',
        身份证号: '11010120050101001X',
        家庭地址: '北京市',
        出生日期: '2005-01-01',
        监护人姓名: '监护人',
        监护人电话: '13900139000'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '学生导入模板')
    XLSX.writeFile(wb, '学生导入模板.xlsx')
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
      '学号': item.studentNo,
      '姓名': item.name,
      '性别': item.gender === 'male' ? '男' : '女',
      '班级': item.className,
      '联系电话': item.phone,
      '邮箱': item.email,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '入学日期': item.enrollmentDate,
      '身份证号': item.idCard,
      '家庭地址': item.address,
      '出生日期': item.birthDate,
      '监护人姓名': item.guardian,
      '监护人电话': item.guardianPhone,
      '已修学分': item.credits,
      '平均绩点': item.gpa
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '学生列表')
    XLSX.writeFile(wb, `学生列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          学生管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理学生信息，维护学生档案，查看学生学业情况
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
                    学号
                  </span>
                </div>
                <Input
                  placeholder="请输入学号"
                  value={filters.studentNo}
                  onChange={(e) => setFilters({ ...filters, studentNo: e.target.value })}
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
                    <BookFilled style={{ marginRight: '6px' }} />
                    班级
                  </span>
                </div>
                <Select
                  placeholder="请选择班级"
                  value={filters.className}
                  onChange={(value) => setFilters({ ...filters, className: value })}
                  options={classOptions}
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
                    <CheckCircleFilled style={{ marginRight: '6px' }} />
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
            新增学生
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
          scroll={{ x: 1300 }}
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
                {isEditMode ? '编辑学生' : '新增学生'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改学生信息' : '录入新学生信息'}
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
                label="学号"
                name="studentNo"
                rules={[{ required: true, message: '请输入学号' }]}
              >
                <Input placeholder="请输入学号" />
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
                <Select placeholder="请选择性别" options={genderOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="班级"
                name="className"
                rules={[{ required: true, message: '请选择班级' }]}
              >
                <Select placeholder="请选择班级" options={classOptions} />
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
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="状态"
                name="status"
                rules={[{ required: true, message: '请选择状态' }]}
              >
                <Select placeholder="请选择状态" options={statusOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="入学日期"
                name="enrollmentDate"
                rules={[{ required: true, message: '请选择入学日期' }]}
              >
                <Input placeholder="请选择入学日期" />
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
                学生详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看学生完整信息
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
            {/* 学生基本信息 */}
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
                  icon={currentRecord.gender === 'male' ? <ManOutlined /> : <WomanOutlined />}
                />
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.name}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary, fontFamily: 'monospace' }}>
                    {currentRecord.studentNo}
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
                      班级
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.className}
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
                          'suspended': { text: '休学', color: '#F59E0B' },
                          'dropped': { text: '退学', color: '#EF4444' }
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
                      入学日期
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.enrollmentDate}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 学业统计 */}
            <Row gutter={16} style={{ marginBottom: '24px' }}>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)', border: 'none' }}>
                  <Statistic
                    title="已修学分"
                    value={currentRecord.credits}
                    suffix="分"
                    valueStyle={{ color: '#10B981' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)', border: 'none' }}>
                  <Statistic
                    title="平均绩点"
                    value={currentRecord.gpa}
                    valueStyle={{ color: '#3B82F6' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)', border: 'none' }}>
                  <Statistic
                    title="获得荣誉"
                    value={currentRecord.achievements?.length || 0}
                    suffix="项"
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

            {/* 家庭信息 */}
            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                <HomeFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                家庭信息
              </h4>
              <Row gutter={[24, 16]}>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      家庭地址
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.address}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      监护人姓名
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.guardian}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      监护人电话
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.guardianPhone}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      出生日期
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.birthDate}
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

export default StudentManagement
