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
  Timeline,
  Steps,
  Badge,
  Avatar,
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
  HomeFilled,
  SettingFilled,
  ToolFilled,
  DatabaseFilled,
  AppstoreFilled,
  EnvironmentFilled,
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
const { Step } = Steps

const ToolTracking = () => {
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
    trackNo: '',
    toolName: '',
    location: undefined,
    status: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalTools = useAnimatedNumber(328)
  const animatedInWarehouse = useAnimatedNumber(156)
  const animatedInUse = useAnimatedNumber(142)
  const animatedInTransit = useAnimatedNumber(30)

  // 目标数值
  

  

  // 位置选项
  const locationOptions = [
    { label: '中央仓库', value: 'central_warehouse' },
    { label: '机加工车间', value: 'machining_shop' },
    { label: '数控车间', value: 'cnc_shop' },
    { label: '实训中心', value: 'training_center' },
    { label: '维修车间', value: 'repair_shop' },
    { label: '在途', value: 'in_transit' }
  ]

  // 状态配置
  const getStatusConfig = (status) => {
    const config = {
      'in_warehouse': { text: '在库', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <HomeFilled /> },
      'in_use': { text: '使用中', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)', icon: <SettingFilled /> },
      'in_transit': { text: '运输中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <CarFilled /> },
      'in_repair': { text: '维修中', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <ToolFilled /> },
      'scrapped': { text: '已报废', color: '#6B7280', bg: isDark ? 'rgba(107, 114, 128, 0.2)' : 'rgba(107, 114, 128, 0.1)', icon: <DatabaseFilled /> }
    }
    return config[status] || config['in_warehouse']
  }

  // 获取位置图标
  const getLocationIcon = (location) => {
    const iconMap = {
      'central_warehouse': <HomeFilled />,
      'machining_shop': <SettingFilled />,
      'cnc_shop': <AppstoreFilled />,
      'training_center': <BankFilled />,
      'repair_shop': <ToolFilled />,
      'in_transit': <CarFilled />
    }
    return iconMap[location] || <EnvironmentFilled />
  }

  // 统计数据卡片
  const statsCards = [
    {
      title: '刀具总数',
      value: animatedTotalTools,
      suffix: '件',
      icon: <AppstoreFilled />,
      color: '#6366F1',
      trend: '+5.2%',
      trendUp: true
    },
    {
      title: '在库数量',
      value: animatedInWarehouse,
      suffix: '件',
      icon: <HomeFilled />,
      color: '#10B981',
      trend: '+3.1%',
      trendUp: true
    },
    {
      title: '使用中',
      value: animatedInUse,
      suffix: '件',
      icon: <SettingFilled />,
      color: '#3B82F6',
      trend: '+8.5%',
      trendUp: true
    },
    {
      title: '运输中',
      value: animatedInTransit,
      suffix: '件',
      icon: <CarFilled />,
      color: '#F59E0B',
      trend: '-2.1%',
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
      title: '跟踪编号',
      dataIndex: 'trackNo',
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
      title: '当前位置',
      dataIndex: 'currentLocation',
      width: 140,
      render: (text) => {
        const locationMap = {
          'central_warehouse': '中央仓库',
          'machining_shop': '机加工车间',
          'cnc_shop': '数控车间',
          'training_center': '实训中心',
          'repair_shop': '维修车间',
          'in_transit': '运输中'
        }
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: theme.primary }}>{getLocationIcon(text)}</span>
            <span>{locationMap[text] || text}</span>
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
      title: '持有人',
      dataIndex: 'holder',
      width: 100,
      render: (text) => text ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Avatar size="small" icon={<UserOutlined />} />
          <span>{text}</span>
        </div>
      ) : '-'
    },
    {
      title: '最后更新',
      dataIndex: 'lastUpdate',
      width: 150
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
            查看轨迹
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
            description="确定要删除这条跟踪记录吗？"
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
      trackNo: 'TRK-2026-001',
      toolName: '硬质合金铣刀 Φ10',
      toolCode: 'TOOL-001',
      currentLocation: 'machining_shop',
      status: 'in_use',
      holder: '张师傅',
      lastUpdate: '2026-03-15 14:30',
      route: [
        { location: 'central_warehouse', time: '2026-03-10 08:00', action: '入库', operator: '系统' },
        { location: 'central_warehouse', time: '2026-03-12 09:00', action: '出库', operator: '李管理员' },
        { location: 'in_transit', time: '2026-03-12 09:30', action: '运输中', operator: '物流' },
        { location: 'machining_shop', time: '2026-03-12 10:00', action: '到达', operator: '张师傅' },
        { location: 'machining_shop', time: '2026-03-12 10:30', action: '领用', operator: '张师傅' }
      ]
    },
    {
      key: '2',
      trackNo: 'TRK-2026-002',
      toolName: '钻头套装 HSS',
      toolCode: 'TOOL-015',
      currentLocation: 'cnc_shop',
      status: 'in_use',
      holder: '李师傅',
      lastUpdate: '2026-03-15 13:20',
      route: [
        { location: 'central_warehouse', time: '2026-03-08 08:00', action: '入库', operator: '系统' },
        { location: 'central_warehouse', time: '2026-03-14 14:00', action: '出库', operator: '王管理员' },
        { location: 'in_transit', time: '2026-03-14 14:30', action: '运输中', operator: '物流' },
        { location: 'cnc_shop', time: '2026-03-14 15:00', action: '到达', operator: '李师傅' },
        { location: 'cnc_shop', time: '2026-03-14 15:30', action: '领用', operator: '李师傅' }
      ]
    },
    {
      key: '3',
      trackNo: 'TRK-2026-003',
      toolName: '车刀杆 20×20',
      toolCode: 'TOOL-032',
      currentLocation: 'in_transit',
      status: 'in_transit',
      holder: null,
      lastUpdate: '2026-03-15 12:00',
      route: [
        { location: 'central_warehouse', time: '2026-03-15 08:00', action: '出库', operator: '赵管理员' },
        { location: 'in_transit', time: '2026-03-15 08:30', action: '运输中', operator: '物流' }
      ]
    },
    {
      key: '4',
      trackNo: 'TRK-2026-004',
      toolName: '丝锥 M8',
      toolCode: 'TOOL-058',
      currentLocation: 'repair_shop',
      status: 'in_repair',
      holder: '维修组',
      lastUpdate: '2026-03-14 16:45',
      route: [
        { location: 'machining_shop', time: '2026-03-13 10:00', action: '报修', operator: '王师傅' },
        { location: 'in_transit', time: '2026-03-13 10:30', action: '送修', operator: '物流' },
        { location: 'repair_shop', time: '2026-03-13 11:00', action: '到达', operator: '维修组' },
        { location: 'repair_shop', time: '2026-03-13 11:30', action: '开始维修', operator: '维修组' }
      ]
    },
    {
      key: '5',
      trackNo: 'TRK-2026-005',
      toolName: '铰刀 Φ12H7',
      toolCode: 'TOOL-067',
      currentLocation: 'central_warehouse',
      status: 'in_warehouse',
      holder: null,
      lastUpdate: '2026-03-15 09:00',
      route: [
        { location: 'training_center', time: '2026-03-10 16:00', action: '归还', operator: '陈同学' },
        { location: 'in_transit', time: '2026-03-10 16:30', action: '运输中', operator: '物流' },
        { location: 'central_warehouse', time: '2026-03-10 17:00', action: '入库', operator: '系统' }
      ]
    },
    {
      key: '6',
      trackNo: 'TRK-2026-006',
      toolName: '镗刀 BT40',
      toolCode: 'TOOL-089',
      currentLocation: 'training_center',
      status: 'in_use',
      holder: '刘同学',
      lastUpdate: '2026-03-15 10:15',
      route: [
        { location: 'central_warehouse', time: '2026-03-14 08:00', action: '出库', operator: '钱管理员' },
        { location: 'in_transit', time: '2026-03-14 08:30', action: '运输中', operator: '物流' },
        { location: 'training_center', time: '2026-03-14 09:00', action: '到达', operator: '刘同学' },
        { location: 'training_center', time: '2026-03-14 09:30', action: '领用', operator: '刘同学' }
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
    message.success(`已删除跟踪记录：${record.trackNo}`)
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
      trackNo: '',
      toolName: '',
      location: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 条跟踪记录吗？`,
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
        跟踪编号: 'TRK-2026-XXX',
        刀具编号: 'TOOL-XXX',
        刀具名称: '示例刀具',
        当前位置: 'central_warehouse',
        状态: 'in_warehouse',
        持有人: '张师傅',
        备注: '备注信息'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '跟踪导入模板')
    XLSX.writeFile(wb, '跟踪导入模板.xlsx')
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
      '跟踪编号': item.trackNo,
      '刀具名称': item.toolName,
      '刀具编号': item.toolCode,
      '当前位置': locationOptions.find(opt => opt.value === item.currentLocation)?.label || item.currentLocation,
      '状态': getStatusConfig(item.status).text,
      '持有人': item.holder || '-',
      '最后更新': item.lastUpdate
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具跟踪')
    XLSX.writeFile(wb, `刀具跟踪_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          刀具实时定位
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          实时追踪刀具位置，查看流转轨迹，管理刀具分布状态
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
                    跟踪编号
                  </span>
                </div>
                <Input
                  placeholder="请输入跟踪编号"
                  value={filters.trackNo}
                  onChange={(e) => setFilters({ ...filters, trackNo: e.target.value })}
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
                    <EnvironmentFilled style={{ marginRight: '6px' }} />
                    当前位置
                  </span>
                </div>
                <Select
                  placeholder="请选择当前位置"
                  value={filters.location}
                  onChange={(value) => setFilters({ ...filters, location: value })}
                  options={locationOptions}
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
                  options={[
                    { label: '在库', value: 'in_warehouse' },
                    { label: '使用中', value: 'in_use' },
                    { label: '运输中', value: 'in_transit' },
                    { label: '维修中', value: 'in_repair' },
                    { label: '已报废', value: 'scrapped' }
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
            新增跟踪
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
              <CompassFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑跟踪' : '新增跟踪'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改刀具跟踪信息' : '创建新的刀具跟踪记录'}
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
                label="跟踪编号"
                name="trackNo"
                rules={[{ required: true, message: '请输入跟踪编号' }]}
              >
                <Input placeholder="请输入跟踪编号" />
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
                label="当前位置"
                name="currentLocation"
                rules={[{ required: true, message: '请选择当前位置' }]}
              >
                <Select placeholder="请选择当前位置" options={locationOptions} />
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
                <Select
                  placeholder="请选择状态"
                  options={[
                    { label: '在库', value: 'in_warehouse' },
                    { label: '使用中', value: 'in_use' },
                    { label: '运输中', value: 'in_transit' },
                    { label: '维修中', value: 'in_repair' },
                    { label: '已报废', value: 'scrapped' }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="持有人"
                name="holder"
              >
                <Input placeholder="请输入持有人" />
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

      {/* 详情模态框 - 轨迹查看 */}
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
              <EnvironmentFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                流转轨迹
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看刀具完整流转历史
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
            {/* 刀具基本信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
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
                    {currentRecord.trackNo} | {currentRecord.toolCode}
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

              <Row gutter={[24, 12]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      当前位置
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {getLocationIcon(currentRecord.currentLocation)}
                      <span style={{ marginLeft: '6px' }}>
                        {locationOptions.find(opt => opt.value === currentRecord.currentLocation)?.label}
                      </span>
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      持有人
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.holder ? (
                        <>
                          <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: '6px' }} />
                          {currentRecord.holder}
                        </>
                      ) : '-'}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      最后更新
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.lastUpdate}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 流转轨迹 */}
            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <HistoryOutlined style={{ color: theme.primary }} />
                流转历史
              </h4>
              <Timeline mode="left">
                {currentRecord.route?.map((item, index) => (
                  <Timeline.Item
                    key={index}
                    color={index === currentRecord.route.length - 1 ? 'green' : 'blue'}
                    dot={index === currentRecord.route.length - 1 ? (
                      <div style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        background: '#10B981',
                        border: `2px solid ${theme.background.paper}`
                      }} />
                    ) : null}
                    label={
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: theme.text.primary, fontSize: '13px', fontWeight: 500 }}>
                          {item.time.split(' ')[0]}
                        </div>
                        <div style={{ color: theme.text.secondary, fontSize: '12px' }}>
                          {item.time.split(' ')[1]}
                        </div>
                      </div>
                    }
                  >
                    <div style={{
                      background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      marginLeft: '8px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <span style={{ color: theme.primary }}>
                          {getLocationIcon(item.location)}
                        </span>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>
                          {locationOptions.find(opt => opt.value === item.location)?.label || item.location}
                        </span>
                        <Tag size="small" color="blue">{item.action}</Tag>
                      </div>
                      <div style={{ fontSize: '12px', color: theme.text.secondary }}>
                        操作人：{item.operator}
                      </div>
                    </div>
                  </Timeline.Item>
                ))}
              </Timeline>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ToolTracking
