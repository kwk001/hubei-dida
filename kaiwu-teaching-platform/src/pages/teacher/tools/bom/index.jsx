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
  Tree,
  Divider,
  Statistic,
  Progress,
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
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ClusterOutlined,
  BranchesOutlined,
  CheckCircleFilled,
  WarningFilled,
  ContainerOutlined,
  FolderFilled,
  FileFilled,
  CalculatorOutlined,
  ReloadOutlined,
  ExpandOutlined,
  CompressOutlined,
  ApartmentOutlined,
  SubnodeOutlined,
  ToolFilled,
  AppstoreFilled,
  CopyFilled,
  BarcodeOutlined,
  FileTextFilled,
  TagsFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { TextArea } = Input

const ToolBOM = () => {
  const { theme, isDark } = useTheme()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [selectedRows, setSelectedRows] = useState([])
  const [form] = Form.useForm()
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [expandedKeys, setExpandedKeys] = useState(['1', '2'])

  // 筛选条件状态
  const [filters, setFilters] = useState({
    bomCode: '',
    productName: '',
    version: undefined,
    status: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalBOM = useAnimatedNumber(48)
  const animatedActiveBOM = useAnimatedNumber(42)
  const animatedTotalTools = useAnimatedNumber(1256)
  const animatedPendingReview = useAnimatedNumber(6)

  // 目标数值
  

  

  // 版本选项
  const versionOptions = [
    { label: 'V1.0', value: '1.0' },
    { label: 'V1.1', value: '1.1' },
    { label: 'V1.2', value: '1.2' },
    { label: 'V2.0', value: '2.0' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '已发布', value: 'published' },
    { label: '审核中', value: 'reviewing' },
    { label: '草稿', value: 'draft' },
    { label: '已停用', value: 'deprecated' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: 'BOM总数',
      value: animatedTotalBOM,
      suffix: '个',
      icon: <ClusterOutlined />,
      color: '#6366F1',
      trend: '+3',
      trendUp: true
    },
    {
      title: '已发布',
      value: animatedActiveBOM,
      suffix: '个',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+2',
      trendUp: true
    },
    {
      title: '刀具总数',
      value: animatedTotalTools,
      suffix: '件',
      icon: <ToolFilled />,
      color: '#3B82F6',
      trend: '+12',
      trendUp: true
    },
    {
      title: '待审核',
      value: animatedPendingReview,
      suffix: '个',
      icon: <WarningFilled />,
      color: '#F59E0B',
      trend: '-1',
      trendUp: false
    }
  ]

  // BOM树形数据
  const treeData = [
    {
      title: '加工中心-主轴组件',
      key: '1',
      icon: <AppstoreFilled style={{ color: '#6366F1' }} />,
      children: [
        {
          title: 'BT40刀柄',
          key: '1-1',
          icon: <ToolFilled style={{ color: '#3B82F6' }} />,
          toolCode: 'TOOL-H01',
          quantity: 1,
          unit: '件'
        },
        {
          title: '拉钉',
          key: '1-2',
          icon: <ToolFilled style={{ color: '#3B82F6' }} />,
          toolCode: 'TOOL-H02',
          quantity: 1,
          unit: '件'
        },
        {
          title: '弹簧夹头',
          key: '1-3',
          icon: <ToolFilled style={{ color: '#3B82F6' }} />,
          toolCode: 'TOOL-H03',
          quantity: 1,
          unit: '件'
        }
      ]
    },
    {
      title: '铣削刀具组',
      key: '2',
      icon: <AppstoreFilled style={{ color: '#6366F1' }} />,
      children: [
        {
          title: '立铣刀 Φ10',
          key: '2-1',
          icon: <ToolFilled style={{ color: '#3B82F6' }} />,
          toolCode: 'TOOL-M01',
          quantity: 2,
          unit: '件'
        },
        {
          title: '球头铣刀 R5',
          key: '2-2',
          icon: <ToolFilled style={{ color: '#3B82F6' }} />,
          toolCode: 'TOOL-M02',
          quantity: 1,
          unit: '件'
        },
        {
          title: '面铣刀 Φ50',
          key: '2-3',
          icon: <ToolFilled style={{ color: '#3B82F6' }} />,
          toolCode: 'TOOL-M03',
          quantity: 1,
          unit: '件'
        }
      ]
    },
    {
      title: '钻孔刀具组',
      key: '3',
      icon: <AppstoreFilled style={{ color: '#6366F1' }} />,
      children: [
        {
          title: '中心钻 Φ3',
          key: '3-1',
          icon: <ToolFilled style={{ color: '#3B82F6' }} />,
          toolCode: 'TOOL-D01',
          quantity: 2,
          unit: '件'
        },
        {
          title: '麻花钻 Φ8',
          key: '3-2',
          icon: <ToolFilled style={{ color: '#3B82F6' }} />,
          toolCode: 'TOOL-D02',
          quantity: 3,
          unit: '件'
        }
      ]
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
      title: 'BOM编号',
      dataIndex: 'bomCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '产品名称',
      dataIndex: 'productName',
      width: 200,
      render: (text) => (
        <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '版本',
      dataIndex: 'version',
      width: 80,
      render: (text) => (
        <Tag color="blue" style={{ borderRadius: '4px' }}>
          V{text}
        </Tag>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'published': { text: '已发布', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'reviewing': { text: '审核中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'draft': { text: '草稿', color: '#6B7280', bg: isDark ? 'rgba(107, 114, 128, 0.2)' : 'rgba(107, 114, 128, 0.1)' },
          'deprecated': { text: '已停用', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
        }
        const config = statusMap[status] || statusMap['draft']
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
      title: '刀具数量',
      dataIndex: 'toolCount',
      width: 100,
      render: (text) => (
        <span style={{ color: theme.text.secondary }}>{text} 件</span>
      )
    },
    {
      title: '创建人',
      dataIndex: 'creator',
      width: 100,
      render: (text) => (
        <span style={{ color: theme.text.secondary }}>{text}</span>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 150
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      width: 150
    },
    {
      title: '操作',
      key: 'action',
      width: 240,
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
          <Button
            type="text"
            size="small"
            icon={<CopyFilled />}
            onClick={() => handleCopy(record)}
            style={{ color: '#6366F1' }}
          >
            复制
          </Button>
          <Popconfirm
            title="确认删除"
            description="确定要删除这个BOM吗？"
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
      bomCode: 'BOM-2026-001',
      productName: '精密零件A-加工方案',
      version: '2.0',
      status: 'published',
      toolCount: 12,
      creator: '张工程师',
      createTime: '2026-01-15',
      updateTime: '2026-03-10',
      description: '精密零件A的完整加工刀具清单',
      tools: treeData
    },
    {
      key: '2',
      bomCode: 'BOM-2026-002',
      productName: '模具B-粗加工方案',
      version: '1.1',
      status: 'reviewing',
      toolCount: 8,
      creator: '李工程师',
      createTime: '2026-02-20',
      updateTime: '2026-03-14',
      description: '模具B粗加工阶段刀具配置',
      tools: treeData.slice(0, 2)
    },
    {
      key: '3',
      bomCode: 'BOM-2026-003',
      productName: '壳体C-精加工方案',
      version: '1.0',
      status: 'draft',
      toolCount: 15,
      creator: '王工程师',
      createTime: '2026-03-01',
      updateTime: '2026-03-01',
      description: '壳体C精加工刀具方案（待完善）',
      tools: treeData
    },
    {
      key: '4',
      bomCode: 'BOM-2025-089',
      productName: '轴类零件D-车削方案',
      version: '1.2',
      status: 'deprecated',
      toolCount: 6,
      creator: '赵工程师',
      createTime: '2025-08-10',
      updateTime: '2025-12-20',
      description: '旧版车削方案（已停用）',
      tools: treeData.slice(0, 1)
    },
    {
      key: '5',
      bomCode: 'BOM-2026-004',
      productName: '齿轮E-铣齿方案',
      version: '1.0',
      status: 'published',
      toolCount: 10,
      creator: '刘工程师',
      createTime: '2026-03-05',
      updateTime: '2026-03-12',
      description: '齿轮E专用铣齿刀具配置',
      tools: treeData.slice(1, 3)
    },
    {
      key: '6',
      bomCode: 'BOM-2026-005',
      productName: '支架F-钻孔方案',
      version: '1.0',
      status: 'reviewing',
      toolCount: 5,
      creator: '陈工程师',
      createTime: '2026-03-10',
      updateTime: '2026-03-14',
      description: '支架F多孔加工钻头配置',
      tools: treeData.slice(2, 3)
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

  // 处理复制
  const handleCopy = (record) => {
    message.success(`已复制BOM：${record.bomCode}`)
  }

  // 处理删除
  const handleDelete = (record) => {
    message.success(`已删除BOM：${record.bomCode}`)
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
      bomCode: '',
      productName: '',
      version: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 个BOM吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 个BOM`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        BOM编号: 'BOM-XXXX-XXX',
        产品名称: '产品名称',
        版本: '1.0',
        状态: 'draft',
        刀具数量: 0,
        描述: 'BOM描述'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'BOM导入模板')
    XLSX.writeFile(wb, 'BOM导入模板.xlsx')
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
      'BOM编号': item.bomCode,
      '产品名称': item.productName,
      '版本': 'V' + item.version,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '刀具数量': item.toolCount,
      '创建人': item.creator,
      '创建时间': item.createTime,
      '更新时间': item.updateTime,
      '描述': item.description
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具BOM')
    XLSX.writeFile(wb, `刀具BOM_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows.map(row => row.key),
    onChange: (_, selected) => {
      setSelectedRows(selected)
    }
  }

  // 自定义树节点标题渲染
  const renderTreeTitle = (nodeData) => {
    if (nodeData.toolCode) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>{nodeData.title}</span>
          <Tag size="small" style={{ fontSize: '11px' }}>{nodeData.toolCode}</Tag>
          <span style={{ color: theme.text.secondary, fontSize: '12px' }}>
            ×{nodeData.quantity} {nodeData.unit}
          </span>
        </div>
      )
    }
    return <span style={{ fontWeight: 500 }}>{nodeData.title}</span>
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
          刀具BOM
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理产品加工所需的刀具清单，建立标准化的刀具配置方案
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
                    <BarcodeOutlined style={{ marginRight: '6px' }} />
                    BOM编号
                  </span>
                </div>
                <Input
                  placeholder="请输入BOM编号"
                  value={filters.bomCode}
                  onChange={(e) => setFilters({ ...filters, bomCode: e.target.value })}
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
                    <FileTextFilled style={{ marginRight: '6px' }} />
                    产品名称
                  </span>
                </div>
                <Input
                  placeholder="请输入产品名称"
                  value={filters.productName}
                  onChange={(e) => setFilters({ ...filters, productName: e.target.value })}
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
                    <TagsFilled style={{ marginRight: '6px' }} />
                    版本
                  </span>
                </div>
                <Select
                  placeholder="请选择版本"
                  value={filters.version}
                  onChange={(value) => setFilters({ ...filters, version: value })}
                  options={versionOptions}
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
            新增BOM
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
              <ClusterOutlined />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑BOM' : '新增BOM'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改BOM配置信息' : '创建新的刀具BOM'}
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
                label="BOM编号"
                name="bomCode"
                rules={[{ required: true, message: '请输入BOM编号' }]}
              >
                <Input placeholder="请输入BOM编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="产品名称"
                name="productName"
                rules={[{ required: true, message: '请输入产品名称' }]}
              >
                <Input placeholder="请输入产品名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="版本"
                name="version"
                rules={[{ required: true, message: '请选择版本' }]}
              >
                <Select placeholder="请选择版本" options={versionOptions} />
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
            <TextArea rows={3} placeholder="请输入BOM描述（可选）" />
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
                BOM详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看刀具BOM完整配置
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
            {/* BOM基本信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      BOM编号
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500, fontFamily: 'monospace' }}>
                      {currentRecord.bomCode}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      产品名称
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.productName}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      版本
                    </div>
                    <Tag color="blue">V{currentRecord.version}</Tag>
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
                          'published': { text: '已发布', color: '#10B981' },
                          'reviewing': { text: '审核中', color: '#F59E0B' },
                          'draft': { text: '草稿', color: '#6B7280' },
                          'deprecated': { text: '已停用', color: '#EF4444' }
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
                      创建人
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.creator}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      更新时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.updateTime}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 刀具清单树 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <ToolFilled style={{ color: theme.primary }} />
                  刀具清单
                  <Badge count={currentRecord.toolCount} style={{ backgroundColor: theme.primary }} />
                </h4>
                <Space>
                  <Button
                    type="text"
                    size="small"
                    icon={<ExpandOutlined />}
                    onClick={() => setExpandedKeys(['1', '2', '3'])}
                  >
                    展开全部
                  </Button>
                  <Button
                    type="text"
                    size="small"
                    icon={<CompressOutlined />}
                    onClick={() => setExpandedKeys([])}
                  >
                    收起全部
                  </Button>
                </Space>
              </div>
              <div style={{
                background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                borderRadius: '8px',
                padding: '16px'
              }}>
                <Tree
                  showIcon
                  defaultExpandAll
                  expandedKeys={expandedKeys}
                  onExpand={setExpandedKeys}
                  treeData={currentRecord.tools || treeData}
                  titleRender={renderTreeTitle}
                  style={{ color: theme.text.primary }}
                />
              </div>
            </div>

            {/* BOM统计 */}
            <Row gutter={16}>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)', border: 'none' }}>
                  <Statistic
                    title="组件数量"
                    value={currentRecord.tools?.length || 0}
                    suffix="组"
                    valueStyle={{ color: '#6366F1' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)', border: 'none' }}>
                  <Statistic
                    title="刀具总数"
                    value={currentRecord.toolCount}
                    suffix="件"
                    valueStyle={{ color: '#3B82F6' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)', border: 'none' }}>
                  <Statistic
                    title="版本"
                    value={`V${currentRecord.version}`}
                    valueStyle={{ color: '#10B981' }}
                  />
                </Card>
              </Col>
            </Row>

            {currentRecord.description && (
              <div style={{ marginTop: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  描述
                </h4>
                <p style={{ color: theme.text.secondary, margin: 0 }}>
                  {currentRecord.description}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ToolBOM
