import { useState, useEffect } from 'react'
import {
  Table, Button, Tag, Space, Input, Modal, message,
  Card, Row, Col, Statistic, DatePicker, Select, Form, Tooltip,
  Progress, Badge, Popconfirm
} from 'antd'
import {
  SearchOutlined, PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined,
  ReloadOutlined, DownloadOutlined, UploadOutlined, ExportOutlined,
  CheckCircleFilled, WarningFilled, CloseCircleFilled, ClockCircleFilled,
  FileTextFilled, BarChartOutlined, RiseOutlined, FallOutlined,
  CheckOutlined, CloseOutlined, FilterOutlined, DownOutlined, UpOutlined
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { Option } = Select

const WorkData = () => {
  const { theme, isDark } = useTheme()
  const [searchText, setSearchText] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()

  // 表单字段
  const [formData, setFormData] = useState({
    workOrderNo: '',
    productName: '',
    planQty: '',
    actualQty: '',
    qualifiedQty: '',
    worker: '',
    workDate: null,
    status: 'pending'
  })

  // 统计数据动画
  // 使用动画数字 hook
  const animatedTotalRecords = useAnimatedNumber(1286)
  const animatedVerified = useAnimatedNumber(0)
  const animatedPending = useAnimatedNumber(0)
  const animatedError = useAnimatedNumber(0)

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
        verified: Math.floor(targetStats.verified * progress),
        pending: Math.floor(targetStats.pending * progress),
        error: Math.floor(targetStats.error * progress)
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
      title: '报工总数',
      value: animatedTotalRecords,
      suffix: '条',
      icon: <FileTextFilled />,
      color: '#6366F1',
      trend: '+5.2%',
      trendUp: true
    },
    {
      title: '已校验',
      value: animatedVerified,
      suffix: '条',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+8.1%',
      trendUp: true
    },
    {
      title: '待校验',
      value: animatedPending,
      suffix: '条',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '-2.3%',
      trendUp: false
    },
    {
      title: '异常数据',
      value: animatedError,
      suffix: '条',
      icon: <WarningFilled />,
      color: '#EF4444',
      trend: '-12.5%',
      trendUp: true
    }
  ]

  // 获取状态配置
  const getStatusConfig = (status) => {
    const config = {
      'verified': { text: '已校验', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckOutlined /> },
      'pending': { text: '待校验', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ClockCircleFilled /> },
      'error': { text: '异常', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <CloseOutlined /> }
    }
    return config[status] || config['pending']
  }

  // 表格数据
  const data = [
    { key: '1', workOrderNo: 'WO20260315001', productName: '零件A-001', planQty: 1000, actualQty: 985, qualifiedQty: 980, worker: '张三', workDate: '2026-03-15', status: 'verified', efficiency: 98.5 },
    { key: '2', workOrderNo: 'WO20260315002', productName: '零件B-002', planQty: 500, actualQty: 495, qualifiedQty: 490, worker: '李四', workDate: '2026-03-15', status: 'verified', efficiency: 99.0 },
    { key: '3', workOrderNo: 'WO20260314001', productName: '零件C-003', planQty: 800, actualQty: 750, qualifiedQty: 745, worker: '王五', workDate: '2026-03-14', status: 'pending', efficiency: 93.8 },
    { key: '4', workOrderNo: 'WO20260314002', productName: '零件D-004', planQty: 1200, actualQty: 1150, qualifiedQty: 1140, worker: '赵六', workDate: '2026-03-14', status: 'verified', efficiency: 95.8 },
    { key: '5', workOrderNo: 'WO20260313001', productName: '零件E-005', planQty: 600, actualQty: 580, qualifiedQty: 575, worker: '钱七', workDate: '2026-03-13', status: 'error', efficiency: 96.7 },
    { key: '6', workOrderNo: 'WO20260313002', productName: '零件F-006', planQty: 900, actualQty: 890, qualifiedQty: 885, worker: '孙八', workDate: '2026-03-13', status: 'verified', efficiency: 98.9 },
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
      title: '工单编号',
      dataIndex: 'workOrderNo',
      width: 160,
      render: (text) => (
        <span style={{
          fontWeight: 600,
          color: theme.text.primary,
          fontFamily: 'monospace',
          fontSize: '13px'
        }}>
          {text}
        </span>
      )
    },
    {
      title: '产品名称',
      dataIndex: 'productName',
      render: (text) => (
        <span style={{
          fontWeight: 500,
          color: theme.text.primary
        }}>
          {text}
        </span>
      )
    },
    {
      title: '计划数量',
      dataIndex: 'planQty',
      width: 110,
      align: 'right',
      render: (value) => (
        <span style={{
          fontWeight: 600,
          color: theme.text.secondary,
          fontSize: '14px'
        }}>
          {value.toLocaleString()}
        </span>
      )
    },
    {
      title: '实际数量',
      dataIndex: 'actualQty',
      width: 110,
      align: 'right',
      render: (value, record) => {
        const ratio = (value / record.planQty) * 100
        return (
          <div style={{ textAlign: 'right' }}>
            <span style={{
              fontWeight: 600,
              color: ratio >= 100 ? '#10B981' : ratio >= 90 ? '#6366F1' : '#F59E0B',
              fontSize: '14px'
            }}>
              {value.toLocaleString()}
            </span>
            <div style={{
              fontSize: '11px',
              color: theme.text.secondary,
              marginTop: '2px'
            }}>
              {ratio.toFixed(1)}%
            </div>
          </div>
        )
      }
    },
    {
      title: '合格数量',
      dataIndex: 'qualifiedQty',
      width: 110,
      align: 'right',
      render: (value, record) => {
        const rate = (value / record.actualQty) * 100
        return (
          <div style={{ textAlign: 'right' }}>
            <span style={{
              fontWeight: 600,
              color: rate >= 98 ? '#10B981' : rate >= 95 ? '#6366F1' : '#F59E0B',
              fontSize: '14px'
            }}>
              {value.toLocaleString()}
            </span>
            <div style={{
              fontSize: '11px',
              color: theme.text.secondary,
              marginTop: '2px'
            }}>
              合格率 {rate.toFixed(1)}%
            </div>
          </div>
        )
      }
    },
    {
      title: '生产效率',
      dataIndex: 'efficiency',
      width: 140,
      render: (value) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Progress
            percent={value}
            size="small"
            strokeColor={value >= 98 ? '#10B981' : value >= 95 ? '#6366F1' : '#F59E0B'}
            trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}
            style={{ flex: 1 }}
          />
          <span style={{
            fontWeight: 600,
            color: value >= 98 ? '#10B981' : value >= 95 ? '#6366F1' : '#F59E0B',
            fontSize: '13px',
            minWidth: '40px'
          }}>
            {value}%
          </span>
        </div>
      )
    },
    {
      title: '报工人',
      dataIndex: 'worker',
      width: 100,
      render: (text) => (
        <Tag style={{
          background: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.08)',
          color: '#6366F1',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 500
        }}>
          {text}
        </Tag>
      )
    },
    {
      title: '报工日期',
      dataIndex: 'workDate',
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
          <Tooltip title="校验">
            <Button
              type="text"
              icon={<CheckCircleFilled />}
              style={{ color: '#10B981' }}
              onClick={() => handleVerify(record)}
            />
          </Tooltip>
          <Popconfirm
            title="确认删除"
            description="确定要删除这条报工记录吗？"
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
    message.info(`查看工单: ${record.workOrderNo}`)
  }

  const handleEdit = (record) => {
    setIsEditMode(true)
    setCurrentRecord(record)
    setFormData({
      workOrderNo: record.workOrderNo,
      productName: record.productName,
      planQty: record.planQty,
      actualQty: record.actualQty,
      qualifiedQty: record.qualifiedQty,
      worker: record.worker,
      workDate: record.workDate,
      status: record.status
    })
    setIsModalOpen(true)
  }

  const handleVerify = (record) => {
    message.success(`工单 ${record.workOrderNo} 校验通过`)
  }

  const handleDelete = (key) => {
    message.success('删除成功')
  }

  const handleAdd = () => {
    setIsEditMode(false)
    setCurrentRecord(null)
    setFormData({
      workOrderNo: '',
      productName: '',
      planQty: '',
      actualQty: '',
      qualifiedQty: '',
      worker: '',
      workDate: null,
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

  const handleDownloadTemplate = () => {
    const headers = ['工单编号,产品名称,计划数量,实际数量,合格数量,报工人,报工日期']
    const blob = new Blob(['\uFEFF' + headers.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = '报工数据导入模板.csv'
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
          报工数据校验
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理生产报工数据，校验数据准确性，确保生产数据真实可靠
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
                工单编号
              </label>
              <Input
                placeholder="请输入工单编号"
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
                <BarChartOutlined style={{ marginRight: '6px', color: '#6366F1' }} />
                产品名称
              </label>
              <Input
                placeholder="请输入产品名称"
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
                校验状态
              </label>
              <Select
                placeholder="请选择状态"
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="verified">已校验</Option>
                <Option value="pending">待校验</Option>
                <Option value="error">异常</Option>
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
                <ClockCircleFilled style={{ marginRight: '6px', color: '#6366F1' }} />
                报工日期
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
              新增报工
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
            {isEditMode ? '编辑报工' : '新增报工'}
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
              <Form.Item label="工单编号" required>
                <Input
                  value={formData.workOrderNo}
                  onChange={(e) => setFormData({ ...formData, workOrderNo: e.target.value })}
                  placeholder="请输入工单编号"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="产品名称" required>
                <Input
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  placeholder="请输入产品名称"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="计划数量" required>
                <Input
                  type="number"
                  value={formData.planQty}
                  onChange={(e) => setFormData({ ...formData, planQty: e.target.value })}
                  placeholder="计划数量"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="实际数量" required>
                <Input
                  type="number"
                  value={formData.actualQty}
                  onChange={(e) => setFormData({ ...formData, actualQty: e.target.value })}
                  placeholder="实际数量"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="合格数量" required>
                <Input
                  type="number"
                  value={formData.qualifiedQty}
                  onChange={(e) => setFormData({ ...formData, qualifiedQty: e.target.value })}
                  placeholder="合格数量"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="报工人" required>
                <Input
                  value={formData.worker}
                  onChange={(e) => setFormData({ ...formData, worker: e.target.value })}
                  placeholder="请输入报工人"
                  style={{ borderRadius: '10px', height: '42px' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="报工日期" required>
                <DatePicker
                  style={{ width: '100%', borderRadius: '10px', height: '42px' }}
                  placeholder="选择日期"
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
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

export default WorkData
