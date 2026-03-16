import { useState, useEffect } from 'react'
import {
  Table, Button, Tag, Space, Input, Modal, message,
  Card, Row, Col, DatePicker, Select, Form, Tooltip,
  Badge, Popconfirm, Steps, Divider, Progress
} from 'antd'
import {SearchOutlined, PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined,
  ReloadOutlined, DownloadOutlined, UploadOutlined, ExportOutlined,
  CheckCircleFilled, WarningFilled, ClockCircleFilled,
  RiseOutlined, FallOutlined, FilterOutlined, DownOutlined, UpOutlined,
  ToolFilled, UserOutlined, CalendarFilled, CheckOutlined, CloseOutlined,
  ShoppingCartOutlined, InboxOutlined, TeamOutlined,
  ContainerFilled,
  SettingFilled,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { Option } = Select
const { Step } = Steps

const ToolPreparation = () => {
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
    taskNo: '',
    toolName: '',
    toolSpec: '',
    quantity: '',
    preparedQty: '',
    requester: '',
    reqDate: null,
    deadline: null,
    priority: 'normal',
    status: 'pending'
  })

  // 统计数据动画
  // 使用动画数字 hook
  const animatedTotalTasks = useAnimatedNumber(156)
  const animatedCompleted = useAnimatedNumber(0)
  const animatedInProgress = useAnimatedNumber(0)
  const animatedPending = useAnimatedNumber(0)

  useEffect(() => {
    
    const duration = 1500
    const steps = 40
    const interval = duration / steps
    let step = 0

    const timer = setInterval(() => {
      step++
      const progress = step / steps
      setAnimatedStats({
        totalTasks: Math.floor(targetStats.totalTasks * progress),
        completed: Math.floor(targetStats.completed * progress),
        inProgress: Math.floor(targetStats.inProgress * progress),
        pending: Math.floor(targetStats.pending * progress)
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
      title: '备刀任务总数',
      value: animatedTotalTasks,
      suffix: '个',
      icon: <ContainerFilled />,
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
      title: '备刀中',
      value: animatedInProgress,
      suffix: '个',
      icon: <SettingFilled />,
      color: '#3B82F6',
      trend: '+5.8%',
      trendUp: true
    },
    {
      title: '待备刀',
      value: animatedPending,
      suffix: '个',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '-8.3%',
      trendUp: true
    }
  ]

  // 获取状态配置
  const getStatusConfig = (status) => {
    const config = {
      'completed': { text: '已完成', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckOutlined /> },
      'inProgress': { text: '备刀中', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)', icon: <SettingFilled /> },
      'pending': { text: '待备刀', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ClockCircleFilled /> },
      'urgent': { text: '紧急', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <WarningFilled /> }
    }
    return config[status] || config['pending']
  }

  // 获取优先级配置
  const getPriorityConfig = (priority) => {
    const config = {
      'high': { text: '高', color: '#EF4444' },
      'normal': { text: '中', color: '#F59E0B' },
      'low': { text: '低', color: '#10B981' }
    }
    return config[priority] || config['normal']
  }

  // 表格数据
  const data = [
    { key: '1', taskNo: 'PREP20260315001', toolName: '数控铣刀套装', toolSpec: 'Φ6-Φ20mm', quantity: 20, preparedQty: 20, requester: '李老师', reqDate: '2026-03-15', deadline: '2026-03-18', priority: 'high', status: 'completed' },
    { key: '2', taskNo: 'PREP20260315002', toolName: '精密量具套装', toolSpec: '0-150mm', quantity: 15, preparedQty: 10, requester: '张老师', reqDate: '2026-03-15', deadline: '2026-03-17', priority: 'normal', status: 'inProgress' },
    { key: '3', taskNo: 'PREP20260314001', toolName: '车刀套装', toolSpec: '16×16mm', quantity: 30, preparedQty: 0, requester: '陈老师', reqDate: '2026-03-14', deadline: '2026-03-20', priority: 'normal', status: 'pending' },
    { key: '4', taskNo: 'PREP20260314002', toolName: '钻头套装', toolSpec: 'Φ1-Φ13mm', quantity: 25, preparedQty: 25, requester: '刘老师', reqDate: '2026-03-14', deadline: '2026-03-16', priority: 'high', status: 'completed' },
    { key: '5', taskNo: 'PREP20260313001', toolName: '丝锥板牙套装', toolSpec: 'M3-M12', quantity: 10, preparedQty: 5, requester: '赵老师', reqDate: '2026-03-13', deadline: '2026-03-15', priority: 'high', status: 'urgent' },
    { key: '6', taskNo: 'PREP20260313002', toolName: '砂轮修整器', toolSpec: '金刚石', quantity: 5, preparedQty: 0, requester: '孙老师', reqDate: '2026-03-13', deadline: '2026-03-19', priority: 'low', status: 'pending' },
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
      title: '任务编号',
      dataIndex: 'taskNo',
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
      title: '需求数量',
      dataIndex: 'quantity',
      width: 100,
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
      title: '已备数量',
      dataIndex: 'preparedQty',
      width: 100,
      align: 'center',
      render: (value, record) => {
        const percentage = Math.round((value / record.quantity) * 100)
        return (
          <div style={{ textAlign: 'center' }}>
            <span style={{
              fontWeight: 700,
              color: percentage === 100 ? '#10B981' : '#3B82F6',
              fontSize: '16px'
            }}>
              {value}
            </span>
            <div style={{ marginTop: '4px' }}>
              <Progress
                percent={percentage}
                size="small"
                strokeColor={percentage === 100 ? '#10B981' : '#3B82F6'}
                showInfo={false}
                style={{ width: '60px', margin: 0 }}
              />
            </div>
          </div>
        )
      }
    },
    {
      title: '申请人',
      dataIndex: 'requester',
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
      title: '截止日期',
      dataIndex: 'deadline',
      width: 120,
      render: (text, record) => {
        const isOverdue = new Date(text) < new Date() && record.status !== 'completed'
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
      title: '优先级',
      dataIndex: 'priority',
      width: 90,
      render: (priority) => {
        const config = getPriorityConfig(priority)
        return (
          <Tag style={{
            background: config.color + '20',
            color: config.color,
            border: `1px solid ${config.color}40`,
            borderRadius: '6px',
            fontWeight: 600,
            padding: '2px 10px',
            fontSize: '12px'
          }}>
            {config.text}
          </Tag>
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
          {record.status !== 'completed' && (
            <Tooltip title="完成备刀">
              <Button
                type="text"
                icon={<CheckCircleFilled />}
                style={{ color: '#10B981' }}
                onClick={() => handleComplete(record)}
              />
            </Tooltip>
          )}
          <Popconfirm
            title="确认删除"
            description="确定要删除这条备刀任务吗？"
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
      taskNo: record.taskNo,
      toolName: record.toolName,
      toolSpec: record.toolSpec,
      quantity: record.quantity,
      preparedQty: record.preparedQty,
      requester: record.requester,
      reqDate: record.reqDate,
      deadline: record.deadline,
      priority: record.priority,
      status: record.status
    })
    setIsModalOpen(true)
  }

  const handleComplete = (record) => {
    message.success(`任务 ${record.taskNo} 已完成备刀`)
  }

  const handleDelete = (key) => {
    message.success('删除成功')
  }

  const handleAdd = () => {
    setIsEditMode(false)
    setCurrentRecord(null)
    setFormData({
      taskNo: '',
      toolName: '',
      toolSpec: '',
      quantity: '',
      preparedQty: '',
      requester: '',
      reqDate: null,
      deadline: null,
      priority: 'normal',
      status: 'pending'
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

  const handleBatchComplete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要完成的任务')
      return
    }
    message.success(`成功完成 ${selectedRowKeys.length} 个备刀任务`)
    setSelectedRowKeys([])
  }

  const handleDownloadTemplate = () => {
    const headers = ['任务编号,刀具名称,规格型号,需求数量,申请人,申请日期,截止日期,优先级']
    const blob = new Blob(['\uFEFF' + headers.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = '备刀任务导入模板.csv'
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

  // 获取备刀流程步骤
  const getPreparationSteps = (status, preparedQty, quantity) => {
    if (status === 'completed') {
      return 2
    } else if (preparedQty > 0) {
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
          备刀任务单
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理刀具准备任务，跟踪备刀进度，确保教学用具及时到位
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
                任务编号
              </label>
              <Input
                placeholder="请输入任务编号"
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
                任务状态
              </label>
              <Select
                placeholder="请选择状态"
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="completed">已完成</Option>
                <Option value="inProgress">备刀中</Option>
                <Option value="pending">待备刀</Option>
                <Option value="urgent">紧急</Option>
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
                截止日期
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
              新增任务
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
              icon={<CheckCircleFilled />}
              type="primary"
              disabled={selectedRowKeys.length === 0}
              style={{
                borderRadius: '10px',
                height: '40px',
                padding: '0 20px',
                background: '#10B981',
                border: 'none'
              }}
              onClick={handleBatchComplete}
            >
              批量完成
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
            {isEditMode ? '编辑备刀任务' : '新增备刀任务'}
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
              <Form.Item label="任务编号" required>
                <Input
                  value={formData.taskNo}
                  onChange={(e) => setFormData({ ...formData, taskNo: e.target.value })}
                  placeholder="请输入任务编号"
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
              <Form.Item label="需求数量" required>
                <Input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  placeholder="请输入需求数量"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="已备数量">
                <Input
                  type="number"
                  value={formData.preparedQty}
                  onChange={(e) => setFormData({ ...formData, preparedQty: e.target.value })}
                  placeholder="请输入已备数量"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="申请人" required>
                <Input
                  value={formData.requester}
                  onChange={(e) => setFormData({ ...formData, requester: e.target.value })}
                  placeholder="请输入申请人"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="截止日期" required>
                <DatePicker
                  style={{ width: '100%', borderRadius: '10px', height: '42px' }}
                  placeholder="选择截止日期"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="优先级" required>
                <Select
                  value={formData.priority}
                  onChange={(value) => setFormData({ ...formData, priority: value })}
                  style={{ width: '100%' }}
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="high">高</Option>
                  <Option value="normal">中</Option>
                  <Option value="low">低</Option>
                </Select>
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
            备刀任务详情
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
            {/* 备刀流程 */}
            <Steps
              current={getPreparationSteps(currentRecord.status, currentRecord.preparedQty, currentRecord.quantity)}
              status={currentRecord.status === 'urgent' ? 'error' : 'process'}
              style={{ marginBottom: '32px' }}
            >
              <Step title="任务创建" description={currentRecord.reqDate} icon={<FileTextFilled />} />
              <Step title="备刀中" description={`${currentRecord.preparedQty}/${currentRecord.quantity}`} icon={<SettingFilled />} />
              <Step title="备刀完成" description={currentRecord.status === 'completed' ? '已完成' : '待完成'} icon={<CheckCircleFilled />} />
            </Steps>

            <Divider style={{ borderColor: theme.border.light }} />

            {/* 备刀进度 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px'
              }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>
                  备刀进度
                </span>
                <span style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  color: currentRecord.preparedQty === currentRecord.quantity ? '#10B981' : '#3B82F6'
                }}>
                  {Math.round((currentRecord.preparedQty / currentRecord.quantity) * 100)}%
                </span>
              </div>
              <Progress
                percent={Math.round((currentRecord.preparedQty / currentRecord.quantity) * 100)}
                strokeColor={currentRecord.preparedQty === currentRecord.quantity ? '#10B981' : '#3B82F6'}
                trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
                strokeWidth={12}
                showInfo={false}
              />
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '8px',
                fontSize: '13px',
                color: theme.text.secondary
              }}>
                <span>已备: {currentRecord.preparedQty} 个</span>
                <span>需求: {currentRecord.quantity} 个</span>
              </div>
            </div>

            <Divider style={{ borderColor: theme.border.light }} />

            {/* 任务信息 */}
            <Row gutter={[24, 16]}>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>任务编号</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#6366F1', fontFamily: 'monospace' }}>
                    {currentRecord.taskNo}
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>申请人</div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                    {currentRecord.requester}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>截止日期</div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: new Date(currentRecord.deadline) < new Date() && currentRecord.status !== 'completed' ? '#EF4444' : theme.text.primary
                  }}>
                    {new Date(currentRecord.deadline) < new Date() && currentRecord.status !== 'completed' && <WarningFilled style={{ marginRight: '4px' }} />}
                    {currentRecord.deadline}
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

export default ToolPreparation
