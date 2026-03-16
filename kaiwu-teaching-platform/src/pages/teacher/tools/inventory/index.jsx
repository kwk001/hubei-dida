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
  Avatar,
  Statistic,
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
  CompassFilled,
  AimOutlined,
  GlobalOutlined,
  RocketFilled,
  CarFilled,
  ShopFilled,
  BankFilled,
  BoxPlotFilled,
  CalculatorFilled,
  ReconciliationFilled,
  AccountBookFilled,
  AlertFilled,
  ExclamationCircleFilled,
  MinusCircleFilled,
  PlusCircleFilled,
  CheckSquareFilled,
  SettingFilled,
  HomeFilled,
  TagsFilled,
  ToolFilled,
  ContainerFilled,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { TextArea } = Input

const ToolInventory = () => {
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
    inventoryNo: '',
    toolName: '',
    warehouse: undefined,
    status: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalItems = useAnimatedNumber(1256)
  const animatedMatched = useAnimatedNumber(1189)
  const animatedMismatched = useAnimatedNumber(42)
  const animatedPending = useAnimatedNumber(25)

  // 目标数值
  

  

  // 仓库选项
  const warehouseOptions = [
    { label: '中央仓库', value: 'central' },
    { label: '机加工车间仓库', value: 'machining' },
    { label: '数控车间仓库', value: 'cnc' },
    { label: '实训中心仓库', value: 'training' }
  ]

  // 状态配置
  const getStatusConfig = (status) => {
    const config = {
      'matched': { text: '账实相符', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> },
      'mismatched': { text: '账实不符', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <WarningFilled /> },
      'pending': { text: '待盘点', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ClockCircleFilled /> },
      'processing': { text: '盘点中', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)', icon: <SettingFilled /> }
    }
    return config[status] || config['pending']
  }

  // 统计数据卡片
  const statsCards = [
    {
      title: '盘点总数',
      value: animatedTotalItems,
      suffix: '项',
      icon: <ReconciliationFilled />,
      color: '#6366F1',
      trend: '+12.5%',
      trendUp: true
    },
    {
      title: '账实相符',
      value: animatedMatched,
      suffix: '项',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+8.3%',
      trendUp: true
    },
    {
      title: '账实不符',
      value: animatedMismatched,
      suffix: '项',
      icon: <WarningFilled />,
      color: '#EF4444',
      trend: '-5.2%',
      trendUp: false
    },
    {
      title: '待盘点',
      value: animatedPending,
      suffix: '项',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '-15.1%',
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
      title: '盘点单号',
      dataIndex: 'inventoryNo',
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
      title: '刀具编号',
      dataIndex: 'toolCode',
      width: 140,
      render: (text) => (
        <span style={{ fontFamily: 'monospace', color: theme.text.secondary }}>{text}</span>
      )
    },
    {
      title: '所属仓库',
      dataIndex: 'warehouse',
      width: 140,
      render: (text) => {
        const warehouseMap = {
          'central': '中央仓库',
          'machining': '机加工车间仓库',
          'cnc': '数控车间仓库',
          'training': '实训中心仓库'
        }
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <HomeFilled style={{ color: theme.primary }} />
            <span>{warehouseMap[text] || text}</span>
          </div>
        )
      }
    },
    {
      title: '系统数量',
      dataIndex: 'systemQty',
      width: 100,
      align: 'center',
      render: (text) => (
        <span style={{ fontWeight: 600, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '实际数量',
      dataIndex: 'actualQty',
      width: 100,
      align: 'center',
      render: (text, record) => {
        const diff = text - record.systemQty
        const color = diff === 0 ? '#10B981' : diff > 0 ? '#3B82F6' : '#EF4444'
        return (
          <span style={{ fontWeight: 600, color }}>{text}</span>
        )
      }
    },
    {
      title: '差异',
      dataIndex: 'difference',
      width: 80,
      align: 'center',
      render: (text) => {
        const num = parseInt(text)
        const color = num === 0 ? '#10B981' : num > 0 ? '#3B82F6' : '#EF4444'
        const sign = num > 0 ? '+' : ''
        return (
          <span style={{ fontWeight: 600, color }}>
            {num === 0 ? '-' : `${sign}${text}`}
          </span>
        )
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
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
      title: '盘点人',
      dataIndex: 'inventoryBy',
      width: 100,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Avatar size="small" icon={<UserOutlined />} />
          <span>{text}</span>
        </div>
      )
    },
    {
      title: '盘点日期',
      dataIndex: 'inventoryDate',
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
            description="确定要删除这条盘点记录吗？"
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
      inventoryNo: 'INV-2026-001',
      toolName: '硬质合金铣刀 Φ10',
      toolCode: 'TOOL-001',
      warehouse: 'central',
      systemQty: 50,
      actualQty: 50,
      difference: '0',
      status: 'matched',
      inventoryBy: '张三',
      inventoryDate: '2026-03-15',
      notes: '盘点正常，数量无误'
    },
    {
      key: '2',
      inventoryNo: 'INV-2026-002',
      toolName: '钻头套装 HSS',
      toolCode: 'TOOL-015',
      warehouse: 'machining',
      systemQty: 30,
      actualQty: 28,
      difference: '-2',
      status: 'mismatched',
      inventoryBy: '李四',
      inventoryDate: '2026-03-15',
      notes: '实际数量少于系统数量，需核查'
    },
    {
      key: '3',
      inventoryNo: 'INV-2026-003',
      toolName: '车刀杆 20×20',
      toolCode: 'TOOL-032',
      warehouse: 'cnc',
      systemQty: 20,
      actualQty: 20,
      difference: '0',
      status: 'matched',
      inventoryBy: '王五',
      inventoryDate: '2026-03-14',
      notes: '盘点正常'
    },
    {
      key: '4',
      inventoryNo: 'INV-2026-004',
      toolName: '丝锥 M8',
      toolCode: 'TOOL-058',
      warehouse: 'training',
      systemQty: 100,
      actualQty: 103,
      difference: '+3',
      status: 'mismatched',
      inventoryBy: '赵六',
      inventoryDate: '2026-03-14',
      notes: '发现3件未入库新品'
    },
    {
      key: '5',
      inventoryNo: 'INV-2026-005',
      toolName: '铰刀 Φ12H7',
      toolCode: 'TOOL-067',
      warehouse: 'central',
      systemQty: 15,
      actualQty: 15,
      difference: '0',
      status: 'matched',
      inventoryBy: '张三',
      inventoryDate: '2026-03-13',
      notes: '盘点正常'
    },
    {
      key: '6',
      inventoryNo: 'INV-2026-006',
      toolName: '镗刀 BT40',
      toolCode: 'TOOL-089',
      warehouse: 'machining',
      systemQty: 8,
      actualQty: 8,
      difference: '0',
      status: 'matched',
      inventoryBy: '李四',
      inventoryDate: '2026-03-13',
      notes: '盘点正常'
    },
    {
      key: '7',
      inventoryNo: 'INV-2026-007',
      toolName: '螺纹铣刀 M6',
      toolCode: 'TOOL-095',
      warehouse: 'cnc',
      systemQty: 25,
      actualQty: 0,
      difference: '0',
      status: 'pending',
      inventoryBy: '-',
      inventoryDate: '-',
      notes: '待盘点'
    },
    {
      key: '8',
      inventoryNo: 'INV-2026-008',
      toolName: '中心钻 Φ3',
      toolCode: 'TOOL-112',
      warehouse: 'training',
      systemQty: 40,
      actualQty: 0,
      difference: '0',
      status: 'processing',
      inventoryBy: '王五',
      inventoryDate: '2026-03-15',
      notes: '盘点进行中'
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
    message.success(`已删除盘点记录：${record.inventoryNo}`)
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
      inventoryNo: '',
      toolName: '',
      warehouse: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 条盘点记录吗？`,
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
        盘点单号: 'INV-2026-XXX',
        刀具编号: 'TOOL-XXX',
        刀具名称: '示例刀具',
        所属仓库: 'central',
        系统数量: 0,
        实际数量: 0,
        盘点人: '张三',
        备注: '备注信息'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '盘点导入模板')
    XLSX.writeFile(wb, '盘点导入模板.xlsx')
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
      '盘点单号': item.inventoryNo,
      '刀具名称': item.toolName,
      '刀具编号': item.toolCode,
      '所属仓库': warehouseOptions.find(opt => opt.value === item.warehouse)?.label || item.warehouse,
      '系统数量': item.systemQty,
      '实际数量': item.actualQty,
      '差异': item.difference,
      '状态': getStatusConfig(item.status).text,
      '盘点人': item.inventoryBy,
      '盘点日期': item.inventoryDate
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具盘点')
    XLSX.writeFile(wb, `刀具盘点_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows.map(row => row.key),
    onChange: (_, selected) => {
      setSelectedRows(selected)
    }
  }

  // 计算盘点完成率
  const completionRate = Math.round((animatedStats.matched + animatedStats.mismatched) / animatedStats.totalItems * 100) || 0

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
          刀具库存盘点
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          定期盘点刀具库存，确保账实相符，及时发现差异并处理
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

      {/* 盘点进度概览 */}
      <Card
        style={{
          background: theme.background.paper,
          borderRadius: '16px',
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow.sm,
          marginBottom: '24px'
        }}
        bodyStyle={{ padding: '20px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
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
            <ReconciliationFilled />
          </div>
          <div>
            <div style={{ fontSize: '16px', fontWeight: 600, color: theme.text.primary }}>
              盘点进度概览
            </div>
            <div style={{ fontSize: '13px', color: theme.text.secondary }}>
              本月盘点任务完成情况
            </div>
          </div>
        </div>
        <Row gutter={[24, 16]} align="middle">
          <Col xs={24} md={8}>
            <div style={{ textAlign: 'center' }}>
              <Progress
                type="circle"
                percent={completionRate}
                strokeColor={{
                  '0%': '#6366F1',
                  '100%': '#8B5CF6'
                }}
                strokeWidth={10}
                width={140}
                format={(percent) => (
                  <div>
                    <div style={{ fontSize: '28px', fontWeight: 700, color: theme.text.primary }}>
                      {percent}%
                    </div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary }}>完成率</div>
                  </div>
                )}
              />
            </div>
          </Col>
          <Col xs={24} md={16}>
            <Row gutter={[16, 16]}>
              <Col span={8}>
                <div style={{
                  background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
                  borderRadius: '12px',
                  padding: '16px',
                  textAlign: 'center'
                }}>
                  <CheckCircleFilled style={{ fontSize: '24px', color: '#10B981', marginBottom: '8px' }} />
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#10B981' }}>94.6%</div>
                  <div style={{ fontSize: '12px', color: theme.text.secondary }}>账实相符率</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{
                  background: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)',
                  borderRadius: '12px',
                  padding: '16px',
                  textAlign: 'center'
                }}>
                  <WarningFilled style={{ fontSize: '24px', color: '#EF4444', marginBottom: '8px' }} />
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#EF4444' }}>3.3%</div>
                  <div style={{ fontSize: '12px', color: theme.text.secondary }}>差异率</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{
                  background: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)',
                  borderRadius: '12px',
                  padding: '16px',
                  textAlign: 'center'
                }}>
                  <ClockCircleFilled style={{ fontSize: '24px', color: '#F59E0B', marginBottom: '8px' }} />
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#F59E0B' }}>2.1%</div>
                  <div style={{ fontSize: '12px', color: theme.text.secondary }}>待盘点率</div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>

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
                    盘点单号
                  </span>
                </div>
                <Input
                  placeholder="请输入盘点单号"
                  value={filters.inventoryNo}
                  onChange={(e) => setFilters({ ...filters, inventoryNo: e.target.value })}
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
                    <HomeFilled style={{ marginRight: '6px' }} />
                    所属仓库
                  </span>
                </div>
                <Select
                  placeholder="请选择所属仓库"
                  value={filters.warehouse}
                  onChange={(value) => setFilters({ ...filters, warehouse: value })}
                  options={warehouseOptions}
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
                    盘点状态
                  </span>
                </div>
                <Select
                  placeholder="请选择盘点状态"
                  value={filters.status}
                  onChange={(value) => setFilters({ ...filters, status: value })}
                  options={[
                    { label: '账实相符', value: 'matched' },
                    { label: '账实不符', value: 'mismatched' },
                    { label: '待盘点', value: 'pending' },
                    { label: '盘点中', value: 'processing' }
                  ]}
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
            新增盘点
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
              <ReconciliationFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑盘点' : '新增盘点'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改盘点记录信息' : '创建新的盘点记录'}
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
                label="盘点单号"
                name="inventoryNo"
                rules={[{ required: true, message: '请输入盘点单号' }]}
              >
                <Input placeholder="请输入盘点单号" />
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
                label="刀具编号"
                name="toolCode"
                rules={[{ required: true, message: '请输入刀具编号' }]}
              >
                <Input placeholder="请输入刀具编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="所属仓库"
                name="warehouse"
                rules={[{ required: true, message: '请选择所属仓库' }]}
              >
                <Select placeholder="请选择所属仓库" options={warehouseOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="系统数量"
                name="systemQty"
                rules={[{ required: true, message: '请输入系统数量' }]}
              >
                <Input type="number" placeholder="请输入系统数量" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="实际数量"
                name="actualQty"
                rules={[{ required: true, message: '请输入实际数量' }]}
              >
                <Input type="number" placeholder="请输入实际数量" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="盘点状态"
                name="status"
                rules={[{ required: true, message: '请选择盘点状态' }]}
              >
                <Select
                  placeholder="请选择盘点状态"
                  options={[
                    { label: '账实相符', value: 'matched' },
                    { label: '账实不符', value: 'mismatched' },
                    { label: '待盘点', value: 'pending' },
                    { label: '盘点中', value: 'processing' }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="盘点人"
                name="inventoryBy"
                rules={[{ required: true, message: '请输入盘点人' }]}
              >
                <Input placeholder="请输入盘点人" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            label="备注"
            name="notes"
          >
            <TextArea rows={3} placeholder="请输入备注信息" />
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
                盘点详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看盘点记录详细信息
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
            {/* 基本信息 */}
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
                    {currentRecord.inventoryNo} | {currentRecord.toolCode}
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

              <Row gutter={[24, 16]}>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      所属仓库
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      <HomeFilled style={{ color: theme.primary, marginRight: '6px' }} />
                      {warehouseOptions.find(opt => opt.value === currentRecord.warehouse)?.label}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      盘点人
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: '6px' }} />
                      {currentRecord.inventoryBy}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      盘点日期
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      <CalendarFilled style={{ color: theme.primary, marginRight: '6px' }} />
                      {currentRecord.inventoryDate}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      差异数量
                    </div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: parseInt(currentRecord.difference) === 0 ? '#10B981' : parseInt(currentRecord.difference) > 0 ? '#3B82F6' : '#EF4444'
                    }}>
                      {parseInt(currentRecord.difference) === 0 ? '无差异' : `${parseInt(currentRecord.difference) > 0 ? '+' : ''}${currentRecord.difference}`}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 数量对比 */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <ContainerFilled style={{ color: theme.primary }} />
                数量对比
              </h4>
              <Row gutter={16}>
                <Col span={12}>
                  <div style={{
                    background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
                    borderRadius: '12px',
                    padding: '20px',
                    textAlign: 'center',
                    border: `1px solid ${isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`
                  }}>
                    <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px' }}>
                      系统数量
                    </div>
                    <div style={{ fontSize: '32px', fontWeight: 700, color: '#3B82F6' }}>
                      {currentRecord.systemQty}
                    </div>
                  </div>
                </Col>
                <Col span={12}>
                  <div style={{
                    background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
                    borderRadius: '12px',
                    padding: '20px',
                    textAlign: 'center',
                    border: `1px solid ${isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`
                  }}>
                    <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px' }}>
                      实际数量
                    </div>
                    <div style={{
                      fontSize: '32px',
                      fontWeight: 700,
                      color: parseInt(currentRecord.difference) === 0 ? '#10B981' : parseInt(currentRecord.difference) > 0 ? '#3B82F6' : '#EF4444'
                    }}>
                      {currentRecord.actualQty}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 备注 */}
            {currentRecord.notes && (
              <div>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <FileTextFilled style={{ color: theme.primary }} />
                  备注说明
                </h4>
                <div style={{
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                  borderRadius: '8px',
                  padding: '16px',
                  color: theme.text.primary,
                  fontSize: '14px',
                  lineHeight: 1.6
                }}>
                  {currentRecord.notes}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ToolInventory
