import { useState, useEffect, useRef } from 'react'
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
  Statistic,
  Badge,
  Steps,
  Divider,
  Popconfirm,
  Upload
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
  SettingFilled,
  DatabaseFilled,
  ToolFilled,
  AppstoreFilled,
  TagsFilled,
  BuildFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { TextArea } = Input

const DeviceLibrary = () => {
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
    deviceCode: '',
    deviceName: '',
    deviceType: undefined,
    status: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalDevices = useAnimatedNumber(156)
  const animatedNormal = useAnimatedNumber(128)
  const animatedMaintenance = useAnimatedNumber(18)
  const animatedRetired = useAnimatedNumber(10)

  // 目标数值
  

  

  // 设备类型选项
  const deviceTypeOptions = [
    { label: '数控机床', value: 'cnc' },
    { label: '加工中心', value: 'machining_center' },
    { label: '车床', value: 'lathe' },
    { label: '铣床', value: 'milling' },
    { label: '磨床', value: 'grinding' },
    { label: '钻床', value: 'drilling' }
  ]

  // 状态配置
  const getStatusConfig = (status) => {
    const config = {
      'normal': { text: '正常', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> },
      'maintenance': { text: '维护中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <SettingFilled /> },
      'retired': { text: '已报废', color: '#6B7280', bg: isDark ? 'rgba(107, 114, 128, 0.2)' : 'rgba(107, 114, 128, 0.1)', icon: <DatabaseFilled /> },
      'repair': { text: '待维修', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <ToolFilled /> }
    }
    return config[status] || config['normal']
  }

  // 统计数据卡片
  const statsCards = [
    {
      title: '设备总数',
      value: animatedTotalDevices,
      suffix: '台',
      icon: <AppstoreFilled />,
      color: '#6366F1',
      trend: '+5.2%',
      trendUp: true
    },
    {
      title: '正常运行',
      value: animatedNormal,
      suffix: '台',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+8.1%',
      trendUp: true
    },
    {
      title: '维护中',
      value: animatedMaintenance,
      suffix: '台',
      icon: <SettingFilled />,
      color: '#F59E0B',
      trend: '-2.3%',
      trendUp: false
    },
    {
      title: '已报废',
      value: animatedRetired,
      suffix: '台',
      icon: <DatabaseFilled />,
      color: '#6B7280',
      trend: '+1.0%',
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
      title: '设备编号',
      dataIndex: 'deviceCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '设备名称',
      dataIndex: 'deviceName',
      width: 180,
      render: (text) => (
        <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '设备类型',
      dataIndex: 'deviceType',
      width: 120,
      render: (text) => {
        const typeMap = {
          'cnc': '数控机床',
          'machining_center': '加工中心',
          'lathe': '车床',
          'milling': '铣床',
          'grinding': '磨床',
          'drilling': '钻床'
        }
        return <Tag color="blue">{typeMap[text] || text}</Tag>
      }
    },
    {
      title: '规格型号',
      dataIndex: 'specification',
      width: 150
    },
    {
      title: '制造商',
      dataIndex: 'manufacturer',
      width: 140
    },
    {
      title: '购置日期',
      dataIndex: 'purchaseDate',
      width: 120
    },
    {
      title: '使用部门',
      dataIndex: 'department',
      width: 120
    },
    {
      title: '负责人',
      dataIndex: 'manager',
      width: 100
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
            description="确定要删除这条设备记录吗？"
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
      deviceCode: 'DEV-2024-001',
      deviceName: '数控车床 CK6140',
      deviceType: 'cnc',
      specification: 'CK6140×1000',
      manufacturer: '沈阳机床',
      purchaseDate: '2023-03-15',
      department: '机加工车间',
      manager: '张工',
      status: 'normal',
      location: 'A区-01号',
      warrantyDate: '2026-03-15',
      lastMaintenance: '2026-02-10',
      nextMaintenance: '2026-05-10',
      runtime: 2847,
      notes: '设备运行正常，定期保养'
    },
    {
      key: '2',
      deviceCode: 'DEV-2024-002',
      deviceName: '立式加工中心 VMC850',
      deviceType: 'machining_center',
      specification: 'VMC850',
      manufacturer: '大连机床',
      purchaseDate: '2023-06-20',
      department: '机加工车间',
      manager: '李工',
      status: 'normal',
      location: 'A区-02号',
      warrantyDate: '2026-06-20',
      lastMaintenance: '2026-03-01',
      nextMaintenance: '2026-06-01',
      runtime: 1923,
      notes: '精度良好，建议下次保养时更换润滑油'
    },
    {
      key: '3',
      deviceCode: 'DEV-2024-003',
      deviceName: '万能外圆磨床 M1432B',
      deviceType: 'grinding',
      specification: 'M1432B×1500',
      manufacturer: '上海机床',
      purchaseDate: '2022-11-08',
      department: '精加工车间',
      manager: '王工',
      status: 'maintenance',
      location: 'B区-01号',
      warrantyDate: '2025-11-08',
      lastMaintenance: '2026-03-10',
      nextMaintenance: '2026-03-20',
      runtime: 3156,
      notes: '正在进行例行维护保养'
    },
    {
      key: '4',
      deviceCode: 'DEV-2024-004',
      deviceName: '数控铣床 XK7132',
      deviceType: 'milling',
      specification: 'XK7132',
      manufacturer: '北京第一机床',
      purchaseDate: '2023-01-12',
      department: '机加工车间',
      manager: '赵工',
      status: 'repair',
      location: '维修区',
      warrantyDate: '2026-01-12',
      lastMaintenance: '2026-02-28',
      nextMaintenance: '待维修完成',
      runtime: 2456,
      notes: '主轴轴承异常，待更换配件'
    },
    {
      key: '5',
      deviceCode: 'DEV-2023-015',
      deviceName: '普通车床 CA6140',
      deviceType: 'lathe',
      specification: 'CA6140×1000',
      manufacturer: '沈阳机床',
      purchaseDate: '2019-05-20',
      department: '实训车间',
      manager: '陈工',
      status: 'retired',
      location: '报废区',
      warrantyDate: '已过期',
      lastMaintenance: '2025-12-01',
      nextMaintenance: 'N/A',
      runtime: 8567,
      notes: '设备老化严重，已申请报废'
    },
    {
      key: '6',
      deviceCode: 'DEV-2024-005',
      deviceName: '摇臂钻床 Z3050',
      deviceType: 'drilling',
      specification: 'Z3050×16',
      manufacturer: '中捷机床',
      purchaseDate: '2023-08-30',
      department: '机加工车间',
      manager: '刘工',
      status: 'normal',
      location: 'A区-03号',
      warrantyDate: '2026-08-30',
      lastMaintenance: '2026-03-05',
      nextMaintenance: '2026-06-05',
      runtime: 1234,
      notes: '新设备，运行良好'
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
      purchaseDate: record.purchaseDate ? dayjs(record.purchaseDate) : null,
      warrantyDate: record.warrantyDate && record.warrantyDate !== '已过期' ? dayjs(record.warrantyDate) : null
    })
    setIsModalOpen(true)
  }

  // 处理删除
  const handleDelete = (record) => {
    message.success(`已删除设备：${record.deviceName}`)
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
      deviceCode: '',
      deviceName: '',
      deviceType: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 条设备记录吗？`,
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
        设备编号: 'DEV-2024-XXX',
        设备名称: '示例设备',
        设备类型: 'cnc',
        规格型号: '规格型号',
        制造商: '制造商名称',
        购置日期: '2024-01-01',
        使用部门: '部门名称',
        负责人: '负责人姓名',
        状态: 'normal',
        存放位置: '位置描述',
        保修日期: '2027-01-01',
        备注: '备注信息'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '设备导入模板')
    XLSX.writeFile(wb, '设备导入模板.xlsx')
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
      '设备编号': item.deviceCode,
      '设备名称': item.deviceName,
      '设备类型': deviceTypeOptions.find(opt => opt.value === item.deviceType)?.label || item.deviceType,
      '规格型号': item.specification,
      '制造商': item.manufacturer,
      '购置日期': item.purchaseDate,
      '使用部门': item.department,
      '负责人': item.manager,
      '状态': getStatusConfig(item.status).text,
      '存放位置': item.location,
      '保修日期': item.warrantyDate,
      '运行时长': item.runtime,
      '备注': item.notes
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '设备清单')
    XLSX.writeFile(wb, `设备清单_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          设备刀具库
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理教学用设备刀具，包括设备档案、状态监控、维护保养等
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
                    设备编号
                  </span>
                </div>
                <Input
                  placeholder="请输入设备编号"
                  value={filters.deviceCode}
                  onChange={(e) => setFilters({ ...filters, deviceCode: e.target.value })}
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
                    设备名称
                  </span>
                </div>
                <Input
                  placeholder="请输入设备名称"
                  value={filters.deviceName}
                  onChange={(e) => setFilters({ ...filters, deviceName: e.target.value })}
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
                    <AppstoreFilled style={{ marginRight: '6px' }} />
                    设备类型
                  </span>
                </div>
                <Select
                  placeholder="请选择设备类型"
                  value={filters.deviceType}
                  onChange={(value) => setFilters({ ...filters, deviceType: value })}
                  options={deviceTypeOptions}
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
                    设备状态
                  </span>
                </div>
                <Select
                  placeholder="请选择设备状态"
                  value={filters.status}
                  onChange={(value) => setFilters({ ...filters, status: value })}
                  options={[
                    { label: '正常', value: 'normal' },
                    { label: '维护中', value: 'maintenance' },
                    { label: '待维修', value: 'repair' },
                    { label: '已报废', value: 'retired' }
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
                    <ClockCircleFilled style={{ marginRight: '6px' }} />
                    购置日期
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
            新增设备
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
              <BuildFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑设备' : '新增设备'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改设备档案信息' : '录入新设备档案信息'}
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
                label="设备编号"
                name="deviceCode"
                rules={[{ required: true, message: '请输入设备编号' }]}
              >
                <Input placeholder="请输入设备编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="设备名称"
                name="deviceName"
                rules={[{ required: true, message: '请输入设备名称' }]}
              >
                <Input placeholder="请输入设备名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="设备类型"
                name="deviceType"
                rules={[{ required: true, message: '请选择设备类型' }]}
              >
                <Select placeholder="请选择设备类型" options={deviceTypeOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="规格型号"
                name="specification"
                rules={[{ required: true, message: '请输入规格型号' }]}
              >
                <Input placeholder="请输入规格型号" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="制造商"
                name="manufacturer"
                rules={[{ required: true, message: '请输入制造商' }]}
              >
                <Input placeholder="请输入制造商" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="购置日期"
                name="purchaseDate"
                rules={[{ required: true, message: '请选择购置日期' }]}
              >
                <DatePicker style={{ width: '100%' }} placeholder="请选择购置日期" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="使用部门"
                name="department"
                rules={[{ required: true, message: '请输入使用部门' }]}
              >
                <Input placeholder="请输入使用部门" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="负责人"
                name="manager"
                rules={[{ required: true, message: '请输入负责人' }]}
              >
                <Input placeholder="请输入负责人" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="设备状态"
                name="status"
                rules={[{ required: true, message: '请选择设备状态' }]}
              >
                <Select
                  placeholder="请选择设备状态"
                  options={[
                    { label: '正常', value: 'normal' },
                    { label: '维护中', value: 'maintenance' },
                    { label: '待维修', value: 'repair' },
                    { label: '已报废', value: 'retired' }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="保修日期"
                name="warrantyDate"
              >
                <DatePicker style={{ width: '100%' }} placeholder="请选择保修日期" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            label="存放位置"
            name="location"
          >
            <Input placeholder="请输入存放位置" />
          </Form.Item>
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
                设备详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看设备档案和维护记录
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
            {/* 设备基本信息 */}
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
                    {currentRecord.deviceName}
                  </h3>
                  <p style={{
                    margin: '4px 0 0 0',
                    fontSize: '13px',
                    color: theme.text.secondary,
                    fontFamily: 'monospace'
                  }}>
                    {currentRecord.deviceCode}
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
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      设备类型
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {deviceTypeOptions.find(opt => opt.value === currentRecord.deviceType)?.label || currentRecord.deviceType}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      规格型号
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.specification}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      制造商
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.manufacturer}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      购置日期
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.purchaseDate}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      使用部门
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.department}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      负责人
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.manager}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      存放位置
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.location}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      保修日期
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.warrantyDate}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      累计运行时长
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.runtime} 小时
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 维护记录 */}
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
                <HistoryOutlined style={{ color: theme.primary }} />
                维护记录
              </h4>
              <div style={{
                background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                borderRadius: '12px',
                padding: '16px'
              }}>
                <Row gutter={[24, 12]}>
                  <Col span={12}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        background: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#10B981'
                      }}>
                        <CheckCircleFilled />
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary }}>上次保养</div>
                        <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                          {currentRecord.lastMaintenance}
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col span={12}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        background: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#F59E0B'
                      }}>
                        <ClockCircleFilled />
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', color: theme.text.secondary }}>下次保养</div>
                        <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                          {currentRecord.nextMaintenance}
                        </div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>

            {/* 备注 */}
            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                备注说明
              </h4>
              <p style={{
                fontSize: '14px',
                color: theme.text.secondary,
                lineHeight: 1.6,
                margin: 0,
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                borderRadius: '8px'
              }}>
                {currentRecord.notes || '暂无备注'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default DeviceLibrary
