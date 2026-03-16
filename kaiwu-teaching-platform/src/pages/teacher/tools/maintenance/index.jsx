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
  DatePicker,
  Card,
  Row,
  Col,
  Popconfirm,
  Upload,
  Progress,
  Timeline,
  Avatar
} from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  CheckCircleFilled,
  WarningFilled,
  ClockCircleFilled,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,FileExcelOutlined,
  InboxOutlined,
  HistoryOutlined,
  CalendarFilled,
  UserOutlined,
  ScheduleFilled,
  SettingFilled,
  ToolFilled,
  TagsFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { TextArea } = Input

const ToolMaintenance = () => {
  const { theme, isDark } = useTheme()
  const [searchText, setSearchText] = useState('')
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
    maintenanceNo: '',
    toolName: '',
    maintenanceType: undefined,
    status: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalTasks = useAnimatedNumber(86)
  const animatedCompleted = useAnimatedNumber(52)
  const animatedInProgress = useAnimatedNumber(24)
  const animatedPending = useAnimatedNumber(10)

  // 目标数值
  

  

  // 保养类型选项
  const maintenanceTypeOptions = [
    { label: '日常保养', value: 'daily' },
    { label: '定期保养', value: 'periodic' },
    { label: '故障维修', value: 'repair' },
    { label: '大修', value: 'overhaul' }
  ]

  // 状态配置
  const getStatusConfig = (status) => {
    const config = {
      'completed': { text: '已完成', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> },
      'in_progress': { text: '保养中', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)', icon: <SettingFilled /> },
      'pending': { text: '待保养', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ClockCircleFilled /> },
      'overdue': { text: '已逾期', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <WarningFilled /> }
    }
    return config[status] || config['pending']
  }

  // 统计数据卡片
  const statsCards = [
    {
      title: '保养任务总数',
      value: animatedTotalTasks,
      suffix: '个',
      icon: <ToolFilled />,
      color: '#6366F1',
      trend: '+12.5%',
      trendUp: true
    },
    {
      title: '已完成',
      value: animatedCompleted,
      suffix: '个',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+18.2%',
      trendUp: true
    },
    {
      title: '保养中',
      value: animatedInProgress,
      suffix: '个',
      icon: <SettingFilled />,
      color: '#3B82F6',
      trend: '+5.8%',
      trendUp: true
    },
    {
      title: '待保养',
      value: animatedPending,
      suffix: '个',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '-8.3%',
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
      title: '保养单号',
      dataIndex: 'maintenanceNo',
      width: 150,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '刀具名称',
      dataIndex: 'toolName',
      width: 180,
      render: (text) => (
        <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '保养类型',
      dataIndex: 'maintenanceType',
      width: 120,
      render: (text) => {
        const typeMap = {
          'daily': '日常保养',
          'periodic': '定期保养',
          'repair': '故障维修',
          'overhaul': '大修'
        }
        const typeColors = {
          'daily': 'green',
          'periodic': 'blue',
          'repair': 'orange',
          'overhaul': 'purple'
        }
        return <Tag color={typeColors[text] || 'default'}>{typeMap[text] || text}</Tag>
      }
    },
    {
      title: '计划日期',
      dataIndex: 'plannedDate',
      width: 120
    },
    {
      title: '完成日期',
      dataIndex: 'completedDate',
      width: 120,
      render: (text) => text || '-'
    },
    {
      title: '保养人',
      dataIndex: 'maintenanceBy',
      width: 100
    },
    {
      title: '保养内容',
      dataIndex: 'content',
      width: 200,
      ellipsis: true
    },
    {
      title: '保养进度',
      dataIndex: 'progress',
      width: 140,
      render: (progress, record) => {
        const status = record.status
        const strokeColor = status === 'completed' ? '#10B981' : status === 'in_progress' ? '#3B82F6' : '#F59E0B'
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Progress
              percent={progress}
              size="small"
              strokeColor={strokeColor}
              style={{ flex: 1 }}
            />
            <span style={{ fontSize: '12px', color: theme.text.secondary, minWidth: '32px' }}>
              {progress}%
            </span>
          </div>
        )
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (status) => {
        const config = getStatusConfig(status)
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
            description="确定要删除这条保养记录吗？"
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
      maintenanceNo: 'MT-2026-001',
      toolName: '硬质合金铣刀 Φ10',
      toolCode: 'TOOL-001',
      maintenanceType: 'periodic',
      plannedDate: '2026-03-15',
      completedDate: '2026-03-15',
      maintenanceBy: '张师傅',
      content: '清洁刀具表面，检查刀刃磨损情况，涂抹防锈油',
      progress: 100,
      status: 'completed',
      cost: 50,
      duration: 30,
      result: '保养完成，刀具状态良好',
      nextMaintenance: '2026-06-15',
      attachments: ['保养记录单.pdf'],
      history: [
        { date: '2026-03-15 09:00', action: '创建保养任务', operator: '系统', status: 'success' },
        { date: '2026-03-15 09:30', action: '开始保养', operator: '张师傅', status: 'success' },
        { date: '2026-03-15 10:00', action: '完成保养', operator: '张师傅', status: 'success' }
      ]
    },
    {
      key: '2',
      maintenanceNo: 'MT-2026-002',
      toolName: '钻头套装 HSS',
      toolCode: 'TOOL-015',
      maintenanceType: 'daily',
      plannedDate: '2026-03-15',
      completedDate: null,
      maintenanceBy: '李师傅',
      content: '日常清洁保养，检查钻头锋利度',
      progress: 60,
      status: 'in_progress',
      cost: 0,
      duration: 15,
      result: '',
      nextMaintenance: '2026-03-16',
      attachments: [],
      history: [
        { date: '2026-03-15 14:00', action: '创建保养任务', operator: '系统', status: 'success' },
        { date: '2026-03-15 14:30', action: '开始保养', operator: '李师傅', status: 'success' }
      ]
    },
    {
      key: '3',
      maintenanceNo: 'MT-2026-003',
      toolName: '车刀杆 20×20',
      toolCode: 'TOOL-032',
      maintenanceType: 'repair',
      plannedDate: '2026-03-14',
      completedDate: null,
      maintenanceBy: '王师傅',
      content: '更换刀片，调整刀杆角度，校准刀具',
      progress: 0,
      status: 'pending',
      cost: 0,
      duration: 45,
      result: '',
      nextMaintenance: '2026-03-14',
      attachments: [],
      history: [
        { date: '2026-03-14 08:00', action: '创建保养任务', operator: '系统', status: 'success' }
      ]
    },
    {
      key: '4',
      maintenanceNo: 'MT-2026-004',
      toolName: '丝锥 M8',
      toolCode: 'TOOL-058',
      maintenanceType: 'overhaul',
      plannedDate: '2026-03-10',
      completedDate: null,
      maintenanceBy: '赵师傅',
      content: '全面检修，更换磨损部件，重新磨削',
      progress: 0,
      status: 'overdue',
      cost: 0,
      duration: 120,
      result: '',
      nextMaintenance: '2026-03-10',
      attachments: [],
      history: [
        { date: '2026-03-10 08:00', action: '创建保养任务', operator: '系统', status: 'success' },
        { date: '2026-03-11 08:00', action: '任务逾期提醒', operator: '系统', status: 'warning' }
      ]
    },
    {
      key: '5',
      maintenanceNo: 'MT-2026-005',
      toolName: '铰刀 Φ12H7',
      toolCode: 'TOOL-067',
      maintenanceType: 'periodic',
      plannedDate: '2026-03-16',
      completedDate: null,
      maintenanceBy: '陈师傅',
      content: '定期检查铰刀精度，清洁保养',
      progress: 0,
      status: 'pending',
      cost: 0,
      duration: 20,
      result: '',
      nextMaintenance: '2026-03-16',
      attachments: [],
      history: [
        { date: '2026-03-15 16:00', action: '创建保养任务', operator: '系统', status: 'success' }
      ]
    },
    {
      key: '6',
      maintenanceNo: 'MT-2026-006',
      toolName: '镗刀 BT40',
      toolCode: 'TOOL-089',
      maintenanceType: 'daily',
      plannedDate: '2026-03-15',
      completedDate: '2026-03-15',
      maintenanceBy: '刘师傅',
      content: '清洁刀柄，检查拉钉，涂抹防锈油',
      progress: 100,
      status: 'completed',
      cost: 20,
      duration: 10,
      result: '保养完成',
      nextMaintenance: '2026-03-16',
      attachments: [],
      history: [
        { date: '2026-03-15 16:00', action: '创建保养任务', operator: '系统', status: 'success' },
        { date: '2026-03-15 16:05', action: '开始保养', operator: '刘师傅', status: 'success' },
        { date: '2026-03-15 16:15', action: '完成保养', operator: '刘师傅', status: 'success' }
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
      ...record,
      plannedDate: record.plannedDate ? dayjs(record.plannedDate) : null,
      completedDate: record.completedDate ? dayjs(record.completedDate) : null
    })
    setIsModalOpen(true)
  }

  // 处理删除
  const handleDelete = (record) => {
    message.success(`已删除保养记录：${record.maintenanceNo}`)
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
      maintenanceNo: '',
      toolName: '',
      maintenanceType: undefined,
      status: undefined,
      dateRange: null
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
      content: `确定要删除选中的 ${selectedRows.length} 条保养记录吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 条记录`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        保养单号: 'MT-2026-XXX',
        刀具编号: 'TOOL-XXX',
        刀具名称: '示例刀具',
        保养类型: 'periodic',
        计划日期: '2026-03-15',
        保养人: '张师傅',
        保养内容: '保养内容描述',
        预计时长: 30,
        备注: '备注信息'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '保养导入模板')
    XLSX.writeFile(wb, '保养导入模板.xlsx')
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
      '保养单号': item.maintenanceNo,
      '刀具名称': item.toolName,
      '刀具编号': item.toolCode,
      '保养类型': maintenanceTypeOptions.find(opt => opt.value === item.maintenanceType)?.label || item.maintenanceType,
      '计划日期': item.plannedDate,
      '完成日期': item.completedDate || '-',
      '保养人': item.maintenanceBy,
      '保养内容': item.content,
      '保养进度': item.progress + '%',
      '状态': getStatusConfig(item.status).text,
      '保养费用': item.cost + '元',
      '保养时长': item.duration + '分钟',
      '下次保养': item.nextMaintenance
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '保养记录')
    XLSX.writeFile(wb, `保养记录_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          刀具保养管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理刀具保养计划、执行保养任务、跟踪保养进度和记录保养历史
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
                    <TagsFilled style={{ marginRight: '6px' }} />
                    保养单号
                  </span>
                </div>
                <Input
                  placeholder="请输入保养单号"
                  value={filters.maintenanceNo}
                  onChange={(e) => setFilters({ ...filters, maintenanceNo: e.target.value })}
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
                    <ToolFilled style={{ marginRight: '6px' }} />
                    刀具名称
                  </span>
                </div>
                <Input
                  placeholder="请输入刀具名称"
                  value={filters.toolName}
                  onChange={(e) => setFilters({ ...filters, toolName: e.target.value })}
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
                    <ToolFilled style={{ marginRight: '6px' }} />
                    保养类型
                  </span>
                </div>
                <Select
                  placeholder="请选择保养类型"
                  value={filters.maintenanceType}
                  onChange={(value) => setFilters({ ...filters, maintenanceType: value })}
                  options={maintenanceTypeOptions}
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
                    保养状态
                  </span>
                </div>
                <Select
                  placeholder="请选择保养状态"
                  value={filters.status}
                  onChange={(value) => setFilters({ ...filters, status: value })}
                  options={[
                    { label: '已完成', value: 'completed' },
                    { label: '保养中', value: 'in_progress' },
                    { label: '待保养', value: 'pending' },
                    { label: '已逾期', value: 'overdue' }
                  ]}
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
                    计划日期
                  </span>
                </div>
                <RangePicker
                  value={filters.dateRange}
                  onChange={(dates) => setFilters({ ...filters, dateRange: dates })}
                  style={{ width: '100%' }}
                  placeholder={['开始日期', '结束日期']}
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
            新增保养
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
              <ToolFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑保养任务' : '新增保养任务'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改保养任务信息' : '创建新的刀具保养任务'}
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
                label="保养单号"
                name="maintenanceNo"
                rules={[{ required: true, message: '请输入保养单号' }]}
              >
                <Input placeholder="请输入保养单号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="刀具名称"
                name="toolName"
                rules={[{ required: true, message: '请输入刀具名称' }]}
              >
                <Input placeholder="请输入刀具名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="保养类型"
                name="maintenanceType"
                rules={[{ required: true, message: '请选择保养类型' }]}
              >
                <Select placeholder="请选择保养类型" options={maintenanceTypeOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="计划日期"
                name="plannedDate"
                rules={[{ required: true, message: '请选择计划日期' }]}
              >
                <DatePicker style={{ width: '100%' }} placeholder="请选择计划日期" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="保养人"
                name="maintenanceBy"
                rules={[{ required: true, message: '请输入保养人' }]}
              >
                <Input placeholder="请输入保养人" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="预计时长(分钟)"
                name="duration"
              >
                <Input type="number" placeholder="请输入预计时长" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            label="保养内容"
            name="content"
            rules={[{ required: true, message: '请输入保养内容' }]}
          >
            <TextArea rows={3} placeholder="请输入保养内容" />
          </Form.Item>
          <Form.Item
            label="备注"
            name="notes"
          >
            <TextArea rows={2} placeholder="请输入备注信息" />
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
                保养详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看保养任务详情和历史记录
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
            <Row gutter={[24, 24]}>
              {/* 左侧：基本信息 */}
              <Col span={14}>
                <div style={{
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                  borderRadius: '12px',
                  padding: '20px',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px'
                  }}>
                    <div>
                      <h3 style={{
                        margin: 0,
                        fontSize: '18px',
                        fontWeight: 600,
                        color: theme.text.primary
                      }}>
                        {currentRecord.toolName}
                      </h3>
                      <p style={{
                        margin: '4px 0 0 0',
                        fontSize: '13px',
                        color: theme.text.secondary,
                        fontFamily: 'monospace'
                      }}>
                        {currentRecord.maintenanceNo} | {currentRecord.toolCode}
                      </p>
                    </div>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 16px',
                      borderRadius: '20px',
                      background: getStatusConfig(currentRecord.status).bg,
                      color: getStatusConfig(currentRecord.status).color,
                      fontSize: '14px',
                      fontWeight: 500
                    }}>
                      {getStatusConfig(currentRecord.status).icon}
                      {getStatusConfig(currentRecord.status).text}
                    </div>
                  </div>

                  <Row gutter={[16, 12]}>
                    <Col span={12}>
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                          保养类型
                        </div>
                        <Tag color="blue">
                          {maintenanceTypeOptions.find(opt => opt.value === currentRecord.maintenanceType)?.label}
                        </Tag>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                          保养人
                        </div>
                        <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                          <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: '8px' }} />
                          {currentRecord.maintenanceBy}
                        </div>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                          计划日期
                        </div>
                        <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                          {currentRecord.plannedDate}
                        </div>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                          完成日期
                        </div>
                        <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                          {currentRecord.completedDate || '-'}
                        </div>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                          保养费用
                        </div>
                        <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                          ¥{currentRecord.cost}
                        </div>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                          保养时长
                        </div>
                        <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                          {currentRecord.duration} 分钟
                        </div>
                      </div>
                    </Col>
                  </Row>

                  <Divider style={{ margin: '16px 0' }} />

                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '8px' }}>
                      保养内容
                    </div>
                    <p style={{
                      fontSize: '14px',
                      color: theme.text.primary,
                      lineHeight: 1.6,
                      margin: 0
                    }}>
                      {currentRecord.content}
                    </p>
                  </div>

                  {currentRecord.result && (
                    <>
                      <Divider style={{ margin: '16px 0' }} />
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '8px' }}>
                          保养结果
                        </div>
                        <p style={{
                          fontSize: '14px',
                          color: '#10B981',
                          lineHeight: 1.6,
                          margin: 0
                        }}>
                          {currentRecord.result}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </Col>

              {/* 右侧：进度和历史 */}
              <Col span={10}>
                {/* 保养进度 */}
                <div style={{
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                  borderRadius: '12px',
                  padding: '20px',
                  marginBottom: '20px'
                }}>
                  <h4 style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: theme.text.primary,
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <ScheduleFilled style={{ color: theme.primary }} />
                    保养进度
                  </h4>
                  <Progress
                    percent={currentRecord.progress}
                    strokeColor={currentRecord.status === 'completed' ? '#10B981' : currentRecord.status === 'in_progress' ? '#3B82F6' : '#F59E0B'}
                    strokeWidth={12}
                    showInfo={true}
                    format={(percent) => <span style={{ color: theme.text.primary }}>{percent}%</span>}
                  />
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '12px',
                    fontSize: '13px'
                  }}>
                    <span style={{ color: theme.text.secondary }}>下次保养</span>
                    <span style={{ color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.nextMaintenance}
                    </span>
                  </div>
                </div>

                {/* 操作历史 */}
                <div style={{
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                  borderRadius: '12px',
                  padding: '20px'
                }}>
                  <h4 style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: theme.text.primary,
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <HistoryOutlined style={{ color: theme.primary }} />
                    操作历史
                  </h4>
                  <Timeline mode="left">
                    {currentRecord.history?.map((item, index) => (
                      <Timeline.Item
                        key={index}
                        color={item.status === 'success' ? 'green' : item.status === 'warning' ? 'orange' : 'blue'}
                        label={<span style={{ color: theme.text.secondary, fontSize: '12px' }}>{item.date}</span>}
                      >
                        <div style={{ color: theme.text.primary, fontSize: '13px', fontWeight: 500 }}>
                          {item.action}
                        </div>
                        <div style={{ color: theme.text.secondary, fontSize: '12px' }}>
                          操作人：{item.operator}
                        </div>
                      </Timeline.Item>
                    ))}
                  </Timeline>
                </div>
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ToolMaintenance
