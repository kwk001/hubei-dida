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
  TimePicker,
  Switch,
  Badge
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
  ClockCircleFilled,
  ScheduleFilled,
  CalendarFilled,
  ClockCircleOutlined,
  FieldTimeOutlined,
  HourglassFilled,
  CoffeeOutlined,
  CheckCircleFilled,
  CloseCircleFilled,
  ProfileFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select
const { RangePicker } = TimePicker

const TimeSlotManagement = () => {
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
    slotCode: '',
    name: '',
    period: undefined,
    status: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalSlots = useAnimatedNumber(12)
  const animatedMorningSlots = useAnimatedNumber(4)
  const animatedAfternoonSlots = useAnimatedNumber(4)
  const animatedEveningSlots = useAnimatedNumber(4)

  // 目标数值
  

  

  // 时段选项
  const periodOptions = [
    { label: '上午', value: 'morning' },
    { label: '下午', value: 'afternoon' },
    { label: '晚上', value: 'evening' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '启用', value: 'active' },
    { label: '停用', value: 'inactive' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '时间段总数',
      value: animatedTotalSlots,
      suffix: '个',
      icon: <ClockCircleFilled />,
      color: '#6366F1',
      trend: '+1',
      trendUp: true
    },
    {
      title: '上午时段',
      value: animatedMorningSlots,
      suffix: '个',
      color: '#F59E0B',
      trend: '0',
      trendUp: true
    },
    {
      title: '下午时段',
      value: animatedAfternoonSlots,
      suffix: '个',
      icon: <CoffeeOutlined />,
      color: '#10B981',
      trend: '0',
      trendUp: true
    },
    {
      title: '晚上时段',
      value: animatedEveningSlots,
      suffix: '个',
      color: '#8B5CF6',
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
      title: '时段编号',
      dataIndex: 'slotCode',
      width: 120,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '时段名称',
      dataIndex: 'name',
      width: 150,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: record.period === 'morning' ? '#F59E0B' : 
                       record.period === 'afternoon' ? '#10B981' : '#8B5CF6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: '#fff'
          }}>
          </div>
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '时段',
      dataIndex: 'period',
      width: 100,
      render: (period) => {
        const config = {
          'morning': { text: '上午', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'afternoon': { text: '下午', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'evening': { text: '晚上', color: '#8B5CF6', bg: isDark ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.1)' }
        }
        const item = config[period] || config['morning']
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
      title: '开始时间',
      dataIndex: 'startTime',
      width: 120,
      render: (time) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ClockCircleOutlined style={{ color: '#10B981' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{time}</span>
        </div>
      )
    },
    {
      title: '结束时间',
      dataIndex: 'endTime',
      width: 120,
      render: (time) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ClockCircleOutlined style={{ color: '#EF4444' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{time}</span>
        </div>
      )
    },
    {
      title: '时长',
      dataIndex: 'duration',
      width: 100,
      render: (duration) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <HourglassFilled style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{duration}分钟</span>
        </div>
      )
    },
    {
      title: '排序',
      dataIndex: 'sortOrder',
      width: 80,
      render: (order) => (
        <div style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '13px',
          color: '#fff',
          fontWeight: 600
        }}>
          {order}
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'active': { text: '启用', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'inactive': { text: '停用', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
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
            description="确定要删除这个时间段吗？"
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
      slotCode: 'TS001',
      name: '第1节',
      period: 'morning',
      startTime: '08:00',
      endTime: '08:45',
      duration: 45,
      sortOrder: 1,
      status: 'active',
      description: '上午第一节课，45分钟课时',
      courses: ['高等数学', '大学英语', 'C语言程序设计']
    },
    {
      key: '2',
      slotCode: 'TS002',
      name: '第2节',
      period: 'morning',
      startTime: '08:55',
      endTime: '09:40',
      duration: 45,
      sortOrder: 2,
      status: 'active',
      description: '上午第二节课，45分钟课时',
      courses: ['高等数学', '大学物理', '数据结构']
    },
    {
      key: '3',
      slotCode: 'TS003',
      name: '第3节',
      period: 'morning',
      startTime: '10:00',
      endTime: '10:45',
      duration: 45,
      sortOrder: 3,
      status: 'active',
      description: '上午第三节课，45分钟课时',
      courses: ['线性代数', '电路原理', '机械制图']
    },
    {
      key: '4',
      slotCode: 'TS004',
      name: '第4节',
      period: 'morning',
      startTime: '10:55',
      endTime: '11:40',
      duration: 45,
      sortOrder: 4,
      status: 'active',
      description: '上午第四节课，45分钟课时',
      courses: ['概率论', '电子技术', '工程力学']
    },
    {
      key: '5',
      slotCode: 'TS005',
      name: '第5节',
      period: 'afternoon',
      startTime: '14:00',
      endTime: '14:45',
      duration: 45,
      sortOrder: 5,
      status: 'active',
      description: '下午第一节课，45分钟课时',
      courses: ['数据库原理', '操作系统', '计算机网络']
    },
    {
      key: '6',
      slotCode: 'TS006',
      name: '第6节',
      period: 'afternoon',
      startTime: '14:55',
      endTime: '15:40',
      duration: 45,
      sortOrder: 6,
      status: 'active',
      description: '下午第二节课，45分钟课时',
      courses: ['软件工程', '编译原理', '人工智能']
    },
    {
      key: '7',
      slotCode: 'TS007',
      name: '第7节',
      period: 'afternoon',
      startTime: '16:00',
      endTime: '16:45',
      duration: 45,
      sortOrder: 7,
      status: 'active',
      description: '下午第三节课，45分钟课时',
      courses: ['机器学习', '深度学习', '计算机视觉']
    },
    {
      key: '8',
      slotCode: 'TS008',
      name: '第8节',
      period: 'afternoon',
      startTime: '16:55',
      endTime: '17:40',
      duration: 45,
      sortOrder: 8,
      status: 'active',
      description: '下午第四节课，45分钟课时',
      courses: ['自然语言处理', '数据挖掘', '大数据分析']
    },
    {
      key: '9',
      slotCode: 'TS009',
      name: '晚自习1',
      period: 'evening',
      startTime: '19:00',
      endTime: '19:45',
      duration: 45,
      sortOrder: 9,
      status: 'active',
      description: '晚上第一节自习，45分钟课时',
      courses: ['自习', '答疑', '实验']
    },
    {
      key: '10',
      slotCode: 'TS010',
      name: '晚自习2',
      period: 'evening',
      startTime: '19:55',
      endTime: '20:40',
      duration: 45,
      sortOrder: 10,
      status: 'active',
      description: '晚上第二节自习，45分钟课时',
      courses: ['自习', '答疑', '实验']
    },
    {
      key: '11',
      slotCode: 'TS011',
      name: '晚自习3',
      period: 'evening',
      startTime: '20:50',
      endTime: '21:35',
      duration: 45,
      sortOrder: 11,
      status: 'inactive',
      description: '晚上第三节自习，45分钟课时',
      courses: []
    },
    {
      key: '12',
      slotCode: 'TS012',
      name: '晚自习4',
      period: 'evening',
      startTime: '21:45',
      endTime: '22:30',
      duration: 45,
      sortOrder: 12,
      status: 'inactive',
      description: '晚上第四节自习，45分钟课时',
      courses: []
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
      ...record,
      timeRange: [dayjs(record.startTime, 'HH:mm'), dayjs(record.endTime, 'HH:mm')]
    })
    setIsModalOpen(true)
  }

  // 处理删除
  const handleDelete = (record) => {
    message.success(`已删除时间段：${record.name}`)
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
      slotCode: '',
      name: '',
      period: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 个时间段吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 个时间段`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        时段编号: 'TS001',
        时段名称: '第1节',
        时段: '上午',
        开始时间: '08:00',
        结束时间: '08:45',
        时长: '45',
        排序: '1',
        状态: '启用'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '时间段导入模板')
    XLSX.writeFile(wb, '时间段导入模板.xlsx')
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
      '时段编号': item.slotCode,
      '时段名称': item.name,
      '时段': periodOptions.find(opt => opt.value === item.period)?.label || item.period,
      '开始时间': item.startTime,
      '结束时间': item.endTime,
      '时长': item.duration + '分钟',
      '排序': item.sortOrder,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '时间段列表')
    XLSX.writeFile(wb, `时间段列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          上课时间段
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理课程时间段设置，配置上课时间安排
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
                    时段编号
                  </span>
                </div>
                <Input
                  placeholder="请输入时段编号"
                  value={filters.slotCode}
                  onChange={(e) => setFilters({ ...filters, slotCode: e.target.value })}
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
                    <ClockCircleFilled style={{ marginRight: '6px' }} />
                    时段名称
                  </span>
                </div>
                <Input
                  placeholder="请输入时段名称"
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
                    <FieldTimeOutlined style={{ marginRight: '6px' }} />
                    时段
                  </span>
                </div>
                <Select
                  placeholder="请选择时段"
                  value={filters.period}
                  onChange={(value) => setFilters({ ...filters, period: value })}
                  options={periodOptions}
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
            新增时段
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
          scroll={{ x: 1200 }}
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
              <ClockCircleFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑时段' : '新增时段'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改时间段信息' : '录入新时间段信息'}
              </div>
            </div>
          </div>
        }
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        width={640}
        bodyStyle={{ padding: '24px' }}
      >
        <Form
          form={form}
          layout="vertical"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="时段编号"
                name="slotCode"
                rules={[{ required: true, message: '请输入时段编号' }]}
              >
                <Input placeholder="请输入时段编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="时段名称"
                name="name"
                rules={[{ required: true, message: '请输入时段名称' }]}
              >
                <Input placeholder="请输入时段名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="时段"
                name="period"
                rules={[{ required: true, message: '请选择时段' }]}
              >
                <Select placeholder="请选择时段" options={periodOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="时间范围"
                name="timeRange"
                rules={[{ required: true, message: '请选择时间范围' }]}
              >
                <RangePicker
                  format="HH:mm"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="排序"
                name="sortOrder"
                rules={[{ required: true, message: '请输入排序' }]}
              >
                <Input type="number" placeholder="请输入排序" />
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
          <Form.Item
            label="描述"
            name="description"
          >
            <Input.TextArea rows={3} placeholder="请输入描述" />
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
              <EyeOutlined />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                时段详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看时间段完整信息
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
            {/* 时段基本信息 */}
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
                  background: currentRecord.period === 'morning' ? '#F59E0B' : 
                             currentRecord.period === 'afternoon' ? '#10B981' : '#8B5CF6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  color: '#fff'
                }}>
                </div>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.name}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary, fontFamily: 'monospace' }}>
                    {currentRecord.slotCode}
                  </div>
                </div>
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      时段
                    </div>
                    <div>
                      {(() => {
                        const periodMap = {
                          'morning': { text: '上午', color: '#F59E0B' },
                          'afternoon': { text: '下午', color: '#10B981' },
                          'evening': { text: '晚上', color: '#8B5CF6' }
                        }
                        const config = periodMap[currentRecord.period]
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
                      开始时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.startTime}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      结束时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.endTime}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      时长
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.duration} 分钟
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      排序
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      第 {currentRecord.sortOrder} 节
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
                          'active': { text: '启用', color: '#10B981' },
                          'inactive': { text: '停用', color: '#EF4444' }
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

            {/* 时段描述 */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                <ProfileFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                时段描述
              </h4>
              <p style={{ color: theme.text.secondary, lineHeight: 1.8 }}>
                {currentRecord.description}
              </p>
            </div>

            {/* 课程安排 */}
            {currentRecord.courses && currentRecord.courses.length > 0 && (
              <div>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <ScheduleFilled style={{ marginRight: '8px', color: '#10B981' }} />
                  课程安排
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
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default TimeSlotManagement