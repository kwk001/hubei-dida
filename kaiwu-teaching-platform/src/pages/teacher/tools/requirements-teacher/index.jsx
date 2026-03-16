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
  ShoppingCartOutlined, InboxOutlined, TeamOutlined,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { Option } = Select
const { Step } = Steps

const ToolReqTeacher = () => {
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
    reqNo: '',
    toolName: '',
    toolSpec: '',
    quantity: '',
    teacherName: '',
    department: '',
    reqDate: null,
    purpose: '',
    status: 'pending'
  })

  // 统计数据动画
  // 使用动画数字 hook
  const animatedTotalReq = useAnimatedNumber(89)
  const animatedApproved = useAnimatedNumber(0)
  const animatedPending = useAnimatedNumber(0)
  const animatedRejected = useAnimatedNumber(0)

  useEffect(() => {
    
    const duration = 1500
    const steps = 40
    const interval = duration / steps
    let step = 0

    const timer = setInterval(() => {
      step++
      const progress = step / steps
      setAnimatedStats({
        totalReq: Math.floor(targetStats.totalReq * progress),
        approved: Math.floor(targetStats.approved * progress),
        pending: Math.floor(targetStats.pending * progress),
        rejected: Math.floor(targetStats.rejected * progress)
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
      title: '需求总数',
      value: animatedTotalReq,
      suffix: '条',
      icon: <FileTextFilled />,
      color: '#6366F1',
      trend: '+8.5%',
      trendUp: true
    },
    {
      title: '已审批',
      value: animatedApproved,
      suffix: '条',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+12.3%',
      trendUp: true
    },
    {
      title: '待审批',
      value: animatedPending,
      suffix: '条',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '-3.2%',
      trendUp: true
    },
    {
      title: '已驳回',
      value: animatedRejected,
      suffix: '条',
      icon: <CloseOutlined />,
      color: '#EF4444',
      trend: '-1.5%',
      trendUp: true
    }
  ]

  // 获取状态配置
  const getStatusConfig = (status) => {
    const config = {
      'approved': { text: '已审批', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckOutlined /> },
      'pending': { text: '待审批', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ClockCircleFilled /> },
      'rejected': { text: '已驳回', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <CloseOutlined /> }
    }
    return config[status] || config['pending']
  }

  // 表格数据
  const data = [
    { key: '1', reqNo: 'TREQ20260315001', toolName: '数控铣刀套装', toolSpec: 'Φ6-Φ20mm', quantity: 20, teacherName: '李老师', department: '机械工程系', reqDate: '2026-03-15', purpose: '数控实训课程教学使用', status: 'approved', approver: '王主任' },
    { key: '2', reqNo: 'TREQ20260315002', toolName: '精密量具套装', toolSpec: '0-150mm', quantity: 15, teacherName: '张老师', department: '数控技术系', reqDate: '2026-03-15', purpose: '精密测量实训', status: 'pending', approver: '-' },
    { key: '3', reqNo: 'TREQ20260314001', toolName: '车刀套装', toolSpec: '16×16mm', quantity: 30, teacherName: '陈老师', department: '机械工程系', reqDate: '2026-03-14', purpose: '车工实训课程', status: 'approved', approver: '王主任' },
    { key: '4', reqNo: 'TREQ20260314002', toolName: '钻头套装', toolSpec: 'Φ1-Φ13mm', quantity: 25, teacherName: '刘老师', department: '模具设计系', reqDate: '2026-03-14', purpose: '模具加工实训', status: 'approved', approver: '赵主任' },
    { key: '5', reqNo: 'TREQ20260313001', toolName: '丝锥板牙套装', toolSpec: 'M3-M12', quantity: 10, teacherName: '赵老师', department: '机械工程系', reqDate: '2026-03-13', purpose: '螺纹加工实训', status: 'rejected', approver: '王主任' },
    { key: '6', reqNo: 'TREQ20260313002', toolName: '砂轮修整器', toolSpec: '金刚石', quantity: 5, teacherName: '孙老师', department: '数控技术系', reqDate: '2026-03-13', purpose: '磨床实训维护', status: 'pending', approver: '-' },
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
      title: '需求编号',
      dataIndex: 'reqNo',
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
      title: '申请教师',
      dataIndex: 'teacherName',
      width: 120,
      render: (text, record) => (
        <div>
          <div style={{
            fontWeight: 600,
            color: theme.text.primary
          }}>
            {text}
          </div>
          <div style={{
            fontSize: '12px',
            color: theme.text.secondary,
            marginTop: '2px'
          }}>
            {record.department}
          </div>
        </div>
      )
    },
    {
      title: '申请日期',
      dataIndex: 'reqDate',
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
      title: '审批人',
      dataIndex: 'approver',
      width: 100,
      render: (text) => (
        <span style={{
          color: text === '-' ? theme.text.secondary : theme.text.primary,
          fontSize: '13px'
        }}>
          {text}
        </span>
      )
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
          {record.status === 'pending' && (
            <Tooltip title="审批">
              <Button
                type="text"
                icon={<CheckCircleFilled />}
                style={{ color: '#10B981' }}
                onClick={() => handleApprove(record)}
              />
            </Tooltip>
          )}
          <Popconfirm
            title="确认删除"
            description="确定要删除这条需求记录吗？"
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
      reqNo: record.reqNo,
      toolName: record.toolName,
      toolSpec: record.toolSpec,
      quantity: record.quantity,
      teacherName: record.teacherName,
      department: record.department,
      reqDate: record.reqDate,
      purpose: record.purpose,
      status: record.status
    })
    setIsModalOpen(true)
  }

  const handleApprove = (record) => {
    message.success(`需求 ${record.reqNo} 审批通过`)
  }

  const handleDelete = (key) => {
    message.success('删除成功')
  }

  const handleAdd = () => {
    setIsEditMode(false)
    setCurrentRecord(null)
    setFormData({
      reqNo: '',
      toolName: '',
      toolSpec: '',
      quantity: '',
      teacherName: '',
      department: '',
      reqDate: null,
      purpose: '',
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

  const handleBatchApprove = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要审批的记录')
      return
    }
    message.success(`成功审批 ${selectedRowKeys.length} 条记录`)
    setSelectedRowKeys([])
  }

  const handleDownloadTemplate = () => {
    const headers = ['需求编号,刀具名称,规格型号,数量,申请教师,所属系部,申请日期,用途说明']
    const blob = new Blob(['\uFEFF' + headers.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = '教师刀具需求导入模板.csv'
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

  // 获取审批流程步骤
  const getApprovalSteps = (status) => {
    if (status === 'pending') {
      return 0
    } else if (status === 'approved') {
      return 2
    } else if (status === 'rejected') {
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
          刀具需求计划-教师
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理教师刀具需求申请，审批教学用具需求，保障实训教学质量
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
                需求编号
              </label>
              <Input
                placeholder="请输入需求编号"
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
                审批状态
              </label>
              <Select
                placeholder="请选择状态"
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="approved">已审批</Option>
                <Option value="pending">待审批</Option>
                <Option value="rejected">已驳回</Option>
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
                申请日期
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
              新增需求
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
              onClick={handleBatchApprove}
            >
              批量审批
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
            {isEditMode ? '编辑需求' : '新增需求'}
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
              <Form.Item label="需求编号" required>
                <Input
                  value={formData.reqNo}
                  onChange={(e) => setFormData({ ...formData, reqNo: e.target.value })}
                  placeholder="请输入需求编号"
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
              <Form.Item label="申请教师" required>
                <Input
                  value={formData.teacherName}
                  onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                  placeholder="请输入教师姓名"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="所属系部" required>
                <Input
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="请输入所属系部"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="申请日期" required>
                <DatePicker
                  style={{ width: '100%', borderRadius: '10px', height: '42px' }}
                  placeholder="选择日期"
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
            需求详情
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
            {/* 审批流程 */}
            <Steps
              current={getApprovalSteps(currentRecord.status)}
              status={currentRecord.status === 'rejected' ? 'error' : 'process'}
              style={{ marginBottom: '32px' }}
            >
              <Step title="提交申请" description={currentRecord.reqDate} icon={<FileTextFilled />} />
              <Step title="主任审批" description={currentRecord.status === 'pending' ? '待审批' : currentRecord.approver} icon={<UserOutlined />} />
              <Step title="审批完成" description={currentRecord.status === 'approved' ? '已通过' : currentRecord.status === 'rejected' ? '已驳回' : '-'} icon={<CheckCircleFilled />} />
            </Steps>

            <Divider style={{ borderColor: theme.border.light }} />

            {/* 需求信息 */}
            <Row gutter={[24, 16]}>
              <Col span={12}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>需求编号</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#6366F1', fontFamily: 'monospace' }}>
                    {currentRecord.reqNo}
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>申请教师</div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                    {currentRecord.teacherName} ({currentRecord.department})
                  </div>
                </div>
              </Col>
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

export default ToolReqTeacher
