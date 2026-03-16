import { useState, useEffect } from 'react'
import {
  Table, Button, Tag, Space, Input, Modal, message,
  Card, Row, Col, DatePicker, Select, Form, Tooltip,
  Badge, Popconfirm, Steps, Divider
} from 'antd'
import {SearchOutlined, PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined,
  ReloadOutlined, DownloadOutlined, UploadOutlined, ExportOutlined,
  CheckCircleFilled, WarningFilled, ClockCircleFilled,
  RiseOutlined, FallOutlined, FilterOutlined, DownOutlined, UpOutlined,
  ToolFilled, UserOutlined, CalendarFilled, CheckOutlined, CloseOutlined,
  SwapOutlined, LogoutOutlined, LoginOutlined, HistoryOutlined,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { Option } = Select
const { Step } = Steps

const ToolCheckout = () => {
  const { theme, isDark } = useTheme()
  const [searchText, setSearchText] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [loading, setLoading] = useState(false)

  // 表单字段
  const [formData, setFormData] = useState({
    recordNo: '',
    toolName: '',
    toolSpec: '',
    quantity: '',
    borrower: '',
    borrowDate: null,
    returnDate: null,
    purpose: '',
    status: 'borrowed'
  })

  // 统计数据动画
  // 使用动画数字 hook
  const animatedTotalRecords = useAnimatedNumber(328)
  const animatedBorrowed = useAnimatedNumber(0)
  const animatedReturned = useAnimatedNumber(0)
  const animatedOverdue = useAnimatedNumber(0)

  useEffect(() => {
    
    const duration = 1500
    const steps = 40
    const interval = duration / steps
    let step = 0

    const timer = setInterval(() => {
      step++
      const progress = step / steps
      setAnimatedStats({
        totalRecords: Math.floor(targetStats.totalRecords * progress),
        borrowed: Math.floor(targetStats.borrowed * progress),
        returned: Math.floor(targetStats.returned * progress),
        overdue: Math.floor(targetStats.overdue * progress)
      })

      if (step >= steps) {
        clearInterval(timer)
        setAnimatedStats(targetStats)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [])

  // 统计卡片数据
  const statsCards = [
    {
      title: '签还记录总数',
      value: animatedTotalRecords,
      suffix: '条',
      icon: <FileTextFilled />,
      color: '#6366F1',
      trend: '+15.2%',
      trendUp: true
    },
    {
      title: '借出中',
      value: animatedBorrowed,
      suffix: '件',
      icon: <LogoutOutlined />,
      color: '#3B82F6',
      trend: '+8.5%',
      trendUp: true
    },
    {
      title: '已归还',
      value: animatedReturned,
      suffix: '件',
      icon: <LoginOutlined />,
      color: '#10B981',
      trend: '+22.1%',
      trendUp: true
    },
    {
      title: '逾期未还',
      value: animatedOverdue,
      suffix: '件',
      icon: <WarningFilled />,
      color: '#EF4444',
      trend: '-3.2%',
      trendUp: true
    }
  ]

  // 获取状态配置
  const getStatusConfig = (status) => {
    const config = {
      'borrowed': { text: '借出中', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)', icon: <LogoutOutlined /> },
      'returned': { text: '已归还', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <LoginOutlined /> },
      'overdue': { text: '逾期未还', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <WarningFilled /> }
    }
    return config[status] || config['borrowed']
  }

  // 表格数据
  const data = [
    { key: '1', recordNo: 'CHK20260315001', toolName: '数控铣刀套装', toolSpec: 'Φ6-Φ20mm', quantity: 2, borrower: '张三', borrowDate: '2026-03-15', returnDate: null, expectedReturn: '2026-03-18', purpose: '数控实训课程', status: 'borrowed' },
    { key: '2', recordNo: 'CHK20260314001', toolName: '精密量具套装', toolSpec: '0-150mm', quantity: 1, borrower: '李四', borrowDate: '2026-03-14', returnDate: '2026-03-15', expectedReturn: '2026-03-17', purpose: '精密测量实训', status: 'returned' },
    { key: '3', recordNo: 'CHK20260313001', toolName: '车刀套装', toolSpec: '16×16mm', quantity: 3, borrower: '王五', borrowDate: '2026-03-13', returnDate: null, expectedReturn: '2026-03-15', purpose: '车工实训课程', status: 'overdue' },
    { key: '4', recordNo: 'CHK20260313002', toolName: '钻头套装', toolSpec: 'Φ1-Φ13mm', quantity: 1, borrower: '赵六', borrowDate: '2026-03-13', returnDate: '2026-03-14', expectedReturn: '2026-03-16', purpose: '模具加工实训', status: 'returned' },
    { key: '5', recordNo: 'CHK20260312001', toolName: '丝锥板牙套装', toolSpec: 'M3-M12', quantity: 2, borrower: '钱七', borrowDate: '2026-03-12', returnDate: null, expectedReturn: '2026-03-19', purpose: '螺纹加工实训', status: 'borrowed' },
    { key: '6', recordNo: 'CHK20260311001', toolName: '砂轮修整器', toolSpec: '金刚石', quantity: 1, borrower: '孙八', borrowDate: '2026-03-11', returnDate: null, expectedReturn: '2026-03-14', purpose: '磨床实训维护', status: 'overdue' },
  ]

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
      title: '记录编号',
      dataIndex: 'recordNo',
      width: 170,
      render: (text) => (
        <span style={{
          fontWeight: 600,
          color: '#6366F1',
          fontFamily: 'monospace',
          fontSize: '13px'
        }}>
          {text}
        </span>
      )
    },
    {
      title: '刀具名称',
      dataIndex: 'toolName',
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#6366F1'
          }}>
            <ToolFilled />
          </div>
          <span style={{
            fontWeight: 600,
            color: theme.text.primary
          }}>
            {text}
          </span>
        </div>
      )
    },
    {
      title: '规格型号',
      dataIndex: 'toolSpec',
      width: 130,
      render: (text) => (
        <Tag style={{
          background: isDark ? 'rgba(139, 92, 246, 0.15)' : 'rgba(139, 92, 246, 0.08)',
          color: '#8B5CF6',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 500,
          fontFamily: 'monospace'
        }}>
          {text}
        </Tag>
      )
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      width: 80,
      align: 'center',
      render: (value) => (
        <span style={{
          fontWeight: 700,
          color: theme.text.primary,
          fontSize: '16px'
        }}>
          {value}
        </span>
      )
    },
    {
      title: '借用人',
      dataIndex: 'borrower',
      width: 100,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: '12px'
          }}>
            <UserOutlined />
          </div>
          <span style={{
            fontWeight: 500,
            color: theme.text.primary,
            fontSize: '13px'
          }}>
            {text}
          </span>
        </div>
      )
    },
    {
      title: '借用日期',
      dataIndex: 'borrowDate',
      width: 120,
      render: (text) => (
        <span style={{
          color: theme.text.secondary,
          fontSize: '13px'
        }}>
          {text}
        </span>
      )
    },
    {
      title: '应还日期',
      dataIndex: 'expectedReturn',
      width: 120,
      render: (text, record) => {
        const isOverdue = new Date(text) < new Date() && record.status !== 'returned'
        return (
          <span style={{
            color: isOverdue ? '#EF4444' : theme.text.secondary,
            fontSize: '13px',
            fontWeight: isOverdue ? 600 : 400
          }}>
            {isOverdue && <WarningFilled style={{ marginRight: '4px' }} />}
            {text}
          </span>
        )
      }
    },
    {
      title: '用途说明',
      dataIndex: 'purpose',
      render: (text) => (
        <span style={{
          color: theme.text.secondary,
          fontSize: '13px'
        }}>
          {text}
        </span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (status) => {
        const config = getStatusConfig(status)
        return (
          <Tag style={{
            background: config.bg,
            color: config.color,
            border: `1px solid ${config.color}40`,
            borderRadius: '6px',
            fontWeight: 600,
            padding: '4px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            width: 'fit-content'
          }}>
            {config.icon}
            {config.text}
          </Tag>
        )
      }
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="查看">
            <Button
              type="text"
              icon={<EyeOutlined />}
              style={{ color: theme.text.secondary }}
              onClick={() => handleView(record)}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              style={{ color: '#6366F1' }}
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          {record.status === 'borrowed' || record.status === 'overdue' ? (
            <Tooltip title="归还">
              <Button
                type="text"
                icon={<LoginOutlined />}
                style={{ color: '#10B981' }}
                onClick={() => handleReturn(record)}
              />
            </Tooltip>
          ) : null}
          <Popconfirm
            title="确认删除"
            description="确定要删除这条签还记录吗？"
            onConfirm={() => handleDelete(record.key)}
            okText="确认"
            cancelText="取消"
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  // 处理函数
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
  }

  const handleEdit = (record) => {
    setIsEditMode(true)
    setCurrentRecord(record)
    setFormData({
      recordNo: record.recordNo,
      toolName: record.toolName,
      toolSpec: record.toolSpec,
      quantity: record.quantity,
      borrower: record.borrower,
      borrowDate: record.borrowDate,
      returnDate: record.returnDate,
      purpose: record.purpose,
      status: record.status
    })
    setIsModalOpen(true)
  }

  const handleReturn = (record) => {
    message.success(`刀具 ${record.toolName} 归还成功`)
  }

  const handleDelete = (key) => {
    message.success('删除成功')
  }

  const handleAdd = () => {
    setIsEditMode(false)
    setCurrentRecord(null)
    setFormData({
      recordNo: '',
      toolName: '',
      toolSpec: '',
      quantity: '',
      borrower: '',
      borrowDate: null,
      returnDate: null,
      purpose: '',
      status: 'borrowed'
    })
    setIsModalOpen(true)
  }

  const handleModalOk = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setIsModalOpen(false)
      message.success(isEditMode ? '编辑成功' : '新增成功')
    }, 500)
  }

  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的记录')
      return
    }
    message.success(`成功删除 ${selectedRowKeys.length} 条记录`)
    setSelectedRowKeys([])
  }

  const handleBatchReturn = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要归还的记录')
      return
    }
    message.success(`成功归还 ${selectedRowKeys.length} 件刀具`)
    setSelectedRowKeys([])
  }

  const handleDownloadTemplate = () => {
    const headers = ['记录编号,刀具名称,规格型号,数量,借用人,借用日期,应还日期,用途说明']
    const blob = new Blob(['\uFEFF' + headers.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = '刀具签还导入模板.csv'
    link.click()
    message.success('模板下载成功')
  }

  const handleBatchImport = () => {
    message.info('批量导入功能开发中...')
  }

  const handleBatchExport = () => {
    message.success('数据导出成功')
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  }

  // 获取签还流程步骤
  const getCheckoutSteps = (status) => {
    if (status === 'returned') {
      return 2
    } else if (status === 'borrowed' || status === 'overdue') {
      return 1
    }
    return 0
  }

  const [hoveredRow, setHoveredRow] = useState(null)

  return (
    <PageContainer>
      {/* 页面标题 */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: 700,
          color: theme.text.primary,
          margin: '0 0 8px 0',
          letterSpacing: '-0.5px'
        }}>
          刀具签还
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理刀具借用与归还，跟踪签还状态，确保刀具流转可追溯
        </p>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[20, 20]} style={{ marginBottom: '24px' }}>
        {statsCards.map((stat, index) => (
          <Col span={6} key={index}>
            <Card
              style={{
                borderRadius: '16px',
                background: isDark
                  ? `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}05 100%)`
                  : `linear-gradient(135deg, ${stat.color}08 0%, ${stat.color}02 100%)`,
                border: `1px solid ${isDark ? stat.color + '30' : stat.color + '20'}`,
                boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
                height: '100%'
              }}
              bodyStyle={{ padding: '20px' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{
                  fontSize: '14px',
                  color: theme.text.secondary,
                  fontWeight: 500
                }}>
                  {stat.title}
                </div>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: `${stat.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  color: stat.color
                }}>
                  {stat.icon}
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '4px',
                marginBottom: '8px'
              }}>
                <span style={{
                  fontSize: '32px',
                  fontWeight: 700,
                  color: stat.color,
                  lineHeight: 1
                }}>
                  {stat.value}
                </span>
                <span style={{
                  fontSize: '14px',
                  fontWeight: 500,
                  color: stat.color,
                  opacity: 0.8
                }}>
                  {stat.suffix}
                </span>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <Tag style={{
                  background: stat.trendUp ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: stat.trendUp ? '#10B981' : '#EF4444',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '2px 6px'
                }}>
                  {stat.trendUp ? <RiseOutlined /> : <FallOutlined />}
                  {stat.trend}
                </Tag>
                <span style={{
                  fontSize: '11px',
                  color: theme.text.secondary
                }}>
                  较上月
                </span>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 筛选模块 */}
      <Card
        style={{
          borderRadius: '16px 16px 0 0',
          background: theme.background.paper,
          boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: `1px solid ${theme.border.light}`,
          borderBottom: 'none'
        }}
        bodyStyle={{ padding: '16px 20px' }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }} onClick={() => setFilterExpanded(!filterExpanded)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <FilterOutlined style={{ color: '#6366F1', fontSize: '18px' }} />
            <span style={{
              fontSize: '16px',
              fontWeight: 600,
              color: theme.text.primary
            }}>
              筛选条件
            </span>
            <Badge
              count={3}
              style={{
                backgroundColor: '#6366F1',
                fontSize: '11px',
                fontWeight: 600
              }}
            />
          </div>
          <Button type="text" icon={filterExpanded ? <UpOutlined /> : <DownOutlined />}>
            {filterExpanded ? '收起' : '展开'}
          </Button>
        </div>

        {filterExpanded && (
          <div style={{
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: `1px solid ${theme.border.light}`,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px'
          }}>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '13px',
                fontWeight: 500,
                color: theme.text.secondary
              }}>
                <SearchOutlined style={{ marginRight: '6px', color: '#6366F1' }} />
                记录编号
              </label>
              <Input
                placeholder="请输入记录编号"
                style={{
                  borderRadius: '10px',
                  background: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB',
                  border: `1px solid ${theme.border.light}`
                }}
              />
            </div>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '13px',
                fontWeight: 500,
                color: theme.text.secondary
              }}>
                <ToolFilled style={{ marginRight: '6px', color: '#6366F1' }} />
                刀具名称
              </label>
              <Input
                placeholder="请输入刀具名称"
                style={{
                  borderRadius: '10px',
                  background: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB',
                  border: `1px solid ${theme.border.light}`
                }}
              />
            </div>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '13px',
                fontWeight: 500,
                color: theme.text.secondary
              }}>
                <CheckCircleFilled style={{ marginRight: '6px', color: '#6366F1' }} />
                签还状态
              </label>
              <Select
                placeholder="请选择状态"
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="borrowed">借出中</Option>
                <Option value="returned">已归还</Option>
                <Option value="overdue">逾期未还</Option>
              </Select>
            </div>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '13px',
                fontWeight: 500,
                color: theme.text.secondary
              }}>
                <CalendarFilled style={{ marginRight: '6px', color: '#6366F1' }} />
                借用日期
              </label>
              <RangePicker
                style={{ width: '100%' }}
                placeholder={['开始日期', '结束日期']}
              />
            </div>
          </div>
        )}

        {filterExpanded && (
          <div style={{
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: `1px solid ${theme.border.light}`,
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '12px'
          }}>
            <Button
              icon={<ReloadOutlined />}
              style={{
                borderRadius: '10px',
                height: '40px',
                padding: '0 24px'
              }}
            >
              重置
            </Button>
            <Button
              type="primary"
              icon={<SearchOutlined />}
              className="glow-button-primary"
              style={{
                borderRadius: '10px',
                height: '40px',
                padding: '0 24px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                border: 'none',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              查询
            </Button>
          </div>
        )}
      </Card>

      {/* 表格区域 */}
      <Card
        style={{
          borderRadius: filterExpanded ? '0 0 16px 16px' : '16px',
          background: theme.background.paper,
          boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: `1px solid ${theme.border.light}`,
          borderTop: filterExpanded ? 'none' : undefined,
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 批量操作按钮 */}
        <div style={{
          marginBottom: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button
              icon={<PlusOutlined />}
              type="primary"
              className="glow-button-primary"
              style={{
                borderRadius: '10px',
                height: '40px',
                padding: '0 20px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                border: 'none',
                fontWeight: 500,
                position: 'relative',
                overflow: 'hidden'
              }}
              onClick={handleAdd}
            >
              新增借用
            </Button>
            <Button
              icon={<DeleteOutlined />}
              danger
              disabled={selectedRowKeys.length === 0}
              style={{
                borderRadius: '10px',
                height: '40px',
                padding: '0 20px'
              }}
              onClick={handleBatchDelete}
            >
              批量删除
              {selectedRowKeys.length > 0 && ` (${selectedRowKeys.length})`}
            </Button>
            <Button
              icon={<LoginOutlined />}
              type="primary"
              disabled={selectedRowKeys.length === 0}
              style={{
                borderRadius: '10px',
                height: '40px',
                padding: '0 20px',
                background: '#10B981',
                border: 'none'
              }}
              onClick={handleBatchReturn}
            >
              批量归还
              {selectedRowKeys.length > 0 && ` (${selectedRowKeys.length})`}
            </Button>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button
              icon={<DownloadOutlined />}
              style={{
                borderRadius: '10px',
                height: '40px'
              }}
              onClick={handleDownloadTemplate}
            >
              下载模板
            </Button>
            <Button
              icon={<UploadOutlined />}
              style={{
                borderRadius: '10px',
                height: '40px'
              }}
              onClick={handleBatchImport}
            >
              批量导入
            </Button>
            <Button
              icon={<ExportOutlined />}
              style={{
                borderRadius: '10px',
                height: '40px'
              }}
              onClick={handleBatchExport}
            >
              批量导出
            </Button>
          </div>
        </div>

        {/* 表格 */}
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
            showTotal: (total) => (
              <span style={{ color: theme.text.secondary }}>
                共 <span style={{ color: '#6366F1', fontWeight: 600 }}>{total}</span> 条记录
              </span>
            )
          }}
          scroll={{ x: 1400 }}
          style={{
            '--table-header-bg': isDark ? 'rgba(99, 102, 241, 0.1)' : '#F9FAFB',
            '--table-header-color': theme.text.primary,
            '--table-border-color': isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light
          }}
        />
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '18px',
            fontWeight: 600
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '18px'
            }}>
              {isEditMode ? <EditOutlined /> : <PlusOutlined />}
            </div>
            {isEditMode ? '编辑签还记录' : '新增借用'}
          </div>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={handleModalOk}
        confirmLoading={loading}
        width={700}
        bodyStyle={{ padding: '24px' }}
      >
        <Form layout="vertical" style={{ marginTop: '16px' }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="记录编号" required>
                <Input
                  value={formData.recordNo}
                  onChange={(e) => setFormData({ ...formData, recordNo: e.target.value })}
                  placeholder="请输入记录编号"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="刀具名称" required>
                <Input
                  value={formData.toolName}
                  onChange={(e) => setFormData({ ...formData, toolName: e.target.value })}
                  placeholder="请输入刀具名称"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="规格型号" required>
                <Input
                  value={formData.toolSpec}
                  onChange={(e) => setFormData({ ...formData, toolSpec: e.target.value })}
                  placeholder="请输入规格型号"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="数量" required>
                <Input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  placeholder="请输入数量"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="借用人" required>
                <Input
                  value={formData.borrower}
                  onChange={(e) => setFormData({ ...formData, borrower: e.target.value })}
                  placeholder="请输入借用人姓名"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="借用日期" required>
                <DatePicker
                  style={{ width: '100%', borderRadius: '10px', height: '42px' }}
                  placeholder="选择借用日期"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="应还日期" required>
                <DatePicker
                  style={{ width: '100%', borderRadius: '10px', height: '42px' }}
                  placeholder="选择应还日期"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="用途说明" required>
                <Input
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  placeholder="请输入用途说明"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* 详情弹窗 */}
      <Modal
        title={
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '18px',
            fontWeight: 600
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '18px'
            }}>
              <EyeOutlined />
            </div>
            签还详情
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
        bodyStyle={{ padding: '24px' }}
      >
        {currentRecord && (
          <div style={{ marginTop: '16px' }}>
            {/* 签还流程 */}
            <Steps
              current={getCheckoutSteps(currentRecord.status)}
              status={currentRecord.status === 'overdue' ? 'error' : 'process'}
              style={{ marginBottom: '32px' }}
            >
              <Step title="借用申请" description={currentRecord.borrowDate} icon={<FileTextFilled />} />
              <Step title="借出确认" description="管理员确认" icon={<LogoutOutlined />} />
              <Step title="归还确认" description={currentRecord.returnDate || (currentRecord.status === 'overdue' ? '逾期未还' : '待归还')} icon={<LoginOutlined />} />
            </Steps>

            <Divider style={{ borderColor: theme.border.light }} />

            {/* 记录信息 */}
            <Row gutter={[24, 16]}>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>记录编号</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#6366F1', fontFamily: 'monospace' }}>
                    {currentRecord.recordNo}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>状态</div>
                  <div>
                    {(() => {
                      const config = getStatusConfig(currentRecord.status)
                      return (
                        <Tag style={{
                          background: config.bg,
                          color: config.color,
                          border: `1px solid ${config.color}40`,
                          borderRadius: '6px',
                          fontWeight: 600,
                          padding: '4px 12px'
                        }}>
                          {config.icon}
                          {config.text}
                        </Tag>
                      )
                    })()}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>刀具名称</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>
                    {currentRecord.toolName}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>规格型号</div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                    {currentRecord.toolSpec}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>数量</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#6366F1' }}>
                    {currentRecord.quantity}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>借用人</div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                    {currentRecord.borrower}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>借用日期</div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                    {currentRecord.borrowDate}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>应还日期</div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: new Date(currentRecord.expectedReturn) < new Date() && currentRecord.status !== 'returned' ? '#EF4444' : theme.text.primary
                  }}>
                    {new Date(currentRecord.expectedReturn) < new Date() && currentRecord.status !== 'returned' && <WarningFilled style={{ marginRight: '4px' }} />}
                    {currentRecord.expectedReturn}
                  </div>
                </div>
              </Col>
              {currentRecord.returnDate && (
                <Col span={12}>
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>实际归还日期</div>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: '#10B981' }}>
                      {currentRecord.returnDate}
                    </div>
                  </div>
                </Col>
              )}
              <Col span={24}>
                <div>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>用途说明</div>
                  <div style={{ fontSize: '14px', color: theme.text.primary, padding: '12px', background: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB', borderRadius: '8px' }}>
                    {currentRecord.purpose}
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        )}
      </Modal>

      {/* 样式 */}
      <style>{`
        .ant-table-thead > tr > th {
          background: ${isDark ? 'rgba(99, 102, 241, 0.1)' : '#F9FAFB'} !important;
          color: ${theme.text.primary} !important;
          font-weight: 600 !important;
          border-bottom: 1px solid ${isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light} !important;
        }

        .ant-table-tbody > tr > td {
          border-bottom: 1px solid ${isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light} !important;
        }

        .ant-table-tbody > tr:hover > td {
          background: ${isDark ? 'rgba(99, 102, 241, 0.05)' : 'rgba(99, 102, 241, 0.02)'} !important;
        }

        .glow-button-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: shimmer 2s infinite;
        }

        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
      `}</style>
    </PageContainer>
  )
}

export default ToolCheckout
