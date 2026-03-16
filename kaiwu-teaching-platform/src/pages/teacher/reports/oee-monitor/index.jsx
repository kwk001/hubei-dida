import { useState, useEffect } from 'react'
import { Table, Button, Tag, Space, Input, Modal, message, Card, Tooltip, Select, DatePicker, Progress } from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  DownOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  CalendarFilled,
  LoadingOutlined,
  RiseOutlined,
  FallOutlined,
  CheckCircleFilled,
  ClockCircleFilled,
  WarningFilled,
  AreaChartOutlined,
  BarChartOutlined,
  PieChartOutlined,
  LineChartOutlined,
  DashboardFilled,
  SettingFilled,
  FileTextFilled,
  TagsFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const { Option } = Select
const { RangePicker } = DatePicker

const OEEMonitor = () => {
  const { theme, isDark } = useTheme()
  const [searchText, setSearchText] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [hoveredRow, setHoveredRow] = useState(null)
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false)
  const [deviceFilter, setDeviceFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [timeFilter, setTimeFilter] = useState('all')
  const [customDateRange, setCustomDateRange] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const [filteredData, setFilteredData] = useState(null)
  const [selectedRowKeys, setSelectedRowKeys] = useState([])

  // 表单状态
  const [oeeTitle, setOeeTitle] = useState('')
  const [oeeDevice, setOeeDevice] = useState(undefined)
  const [oeeTarget, setOeeTarget] = useState('')
  const [oeeDesc, setOeeDesc] = useState('')

  // 数字动画状态
  const [animatedValues, setAnimatedValues] = useState([0, 0, 0])
  const [progressValues, setProgressValues] = useState([0, 0, 0])

  // 查询处理函数
  const handleSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      let result = [...data]
      if (searchText.trim()) {
        result = result.filter(item =>
          item.name.toLowerCase().includes(searchText.toLowerCase()) ||
          item.device.toLowerCase().includes(searchText.toLowerCase())
        )
      }
      if (deviceFilter !== 'all') {
        result = result.filter(item => item.deviceType === deviceFilter)
      }
      if (statusFilter !== 'all') {
        result = result.filter(item => item.status === statusFilter)
      }
      setFilteredData(result)
      setIsSearching(false)
      message.success(`查询完成，共找到 ${result.length} 条记录`)
    }, 800)
  }

  // 统计数据
  const stats = [
    {
      label: '平均OEE',
      value: 85,
      icon: <DashboardFilled />,
      color: isDark ? '#0A84FF' : '#6366F1',
      trend: '+3.2%',
      trendUp: true,
      progress: 85,
      unit: '%'
    },
    {
      label: '设备可用率',
      value: 92,
      icon: <CheckCircleFilled />,
      color: isDark ? '#34C759' : '#10B981',
      trend: '+1.8%',
      trendUp: true,
      progress: 92,
      unit: '%'
    },
    {
      label: '性能效率',
      value: 88,
      icon: <RiseOutlined />,
      color: isDark ? '#F59E0B' : '#F59E0B',
      trend: '-0.5%',
      trendUp: false,
      progress: 88,
      unit: '%'
    },
  ]

  // 数字动画效果
  useEffect(() => {
    const duration = 1500
    const steps = 60
    const interval = duration / steps

    stats.forEach((stat, index) => {
      let current = 0
      const increment = stat.value / steps
      const timer = setInterval(() => {
        current += increment
        if (current >= stat.value) {
          current = stat.value
          clearInterval(timer)
        }
        setAnimatedValues(prev => {
          const newValues = [...prev]
          newValues[index] = Math.floor(current)
          return newValues
        })
      }, interval)
    })

    setTimeout(() => {
      setProgressValues(stats.map(s => s.progress))
    }, 300)
  }, [])

  // 获取OEE状态颜色
  const getOEEColor = (oee) => {
    if (oee >= 85) return '#10B981'
    if (oee >= 70) return '#F59E0B'
    return '#EF4444'
  }

  // 获取OEE状态
  const getOEEStatus = (oee) => {
    if (oee >= 85) return { text: '优秀', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' }
    if (oee >= 70) return { text: '良好', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' }
    return { text: '需改善', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
  }

  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (_, __, index) => (
        <span style={{
          fontWeight: 600,
          color: theme.text.secondary,
          fontSize: '14px'
        }}>
          {index + 1}
        </span>
      )
    },
    {
      title: '设备编号',
      dataIndex: 'code',
      width: 130,
      render: (code) => (
        <Tag style={{
          background: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.08)',
          color: '#6366F1',
          border: `1px solid rgba(99, 102, 241, 0.3)`,
          borderRadius: '6px',
          fontWeight: 600,
          fontSize: '13px',
          padding: '4px 12px'
        }}>
          {code}
        </Tag>
      )
    },
    {
      title: '设备名称',
      dataIndex: 'name',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            color: '#6366F1'
          }}>
            <SettingFilled />
          </div>
          <div>
            <div style={{
              fontWeight: 600,
              color: theme.text.primary,
              fontSize: '14px',
              marginBottom: '4px'
            }}>
              {text}
            </div>
            <div style={{
              fontSize: '12px',
              color: theme.text.secondary
            }}>
              {record.deviceTypeName}
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'OEE值',
      dataIndex: 'oee',
      width: 140,
      render: (oee) => {
        const color = getOEEColor(oee)
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Progress
              type="circle"
              percent={oee}
              width={44}
              strokeWidth={8}
              strokeColor={color}
              trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}
              format={() => null}
            />
            <div>
              <div style={{
                fontSize: '20px',
                fontWeight: 700,
                color: color
              }}>
                {oee}%
              </div>
              <div style={{
                fontSize: '12px',
                color: theme.text.secondary
              }}>
                综合效率
              </div>
            </div>
          </div>
        )
      }
    },
    {
      title: '可用率',
      dataIndex: 'availability',
      width: 100,
      render: (value) => (
        <div style={{
          fontWeight: 600,
          color: value >= 90 ? '#10B981' : value >= 75 ? '#F59E0B' : '#EF4444',
          fontSize: '14px'
        }}>
          {value}%
        </div>
      )
    },
    {
      title: '性能率',
      dataIndex: 'performance',
      width: 100,
      render: (value) => (
        <div style={{
          fontWeight: 600,
          color: value >= 90 ? '#10B981' : value >= 75 ? '#F59E0B' : '#EF4444',
          fontSize: '14px'
        }}>
          {value}%
        </div>
      )
    },
    {
      title: '质量率',
      dataIndex: 'quality',
      width: 100,
      render: (value) => (
        <div style={{
          fontWeight: 600,
          color: value >= 95 ? '#10B981' : value >= 85 ? '#F59E0B' : '#EF4444',
          fontSize: '14px'
        }}>
          {value}%
        </div>
      )
    },
    {
      title: '运行时间',
      dataIndex: 'runTime',
      width: 110,
      render: (time) => (
        <span style={{
          color: theme.text.secondary,
          fontSize: '13px'
        }}>
          {time}
        </span>
      )
    },
    {
      title: '停机时间',
      dataIndex: 'downTime',
      width: 110,
      render: (time) => (
        <span style={{
          color: time === '0分钟' ? '#10B981' : '#EF4444',
          fontSize: '13px',
          fontWeight: 500
        }}>
          {time}
        </span>
      )
    },
    {
      title: '状态',
      dataIndex: 'oee',
      width: 100,
      render: (oee) => {
        const config = getOEEStatus(oee)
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
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: config.color
            }} />
            {config.text}
          </Tag>
        )
      }
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: (_, record, index) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <Button
              type="text"
              icon={<EyeOutlined />}
              style={{
                color: '#6366F1',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                background: hoveredRow === index ? 'rgba(99, 102, 241, 0.1)' : 'transparent'
              }}
              onClick={() => message.info(`查看设备：${record.name}`)}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              style={{
                color: '#10B981',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                background: hoveredRow === index ? 'rgba(16, 185, 129, 0.1)' : 'transparent'
              }}
              onClick={() => {
                setIsEditMode(true)
                setCurrentRecord(record)
                setOeeTitle(record.name)
                setOeeDevice(record.deviceType)
                setOeeTarget(record.oee.toString())
                setOeeDesc(record.description || '')
                setIsModalOpen(true)
              }}
            />
          </Tooltip>
          <Tooltip title="删除">
            <Button
              type="text"
              icon={<DeleteOutlined />}
              style={{
                color: '#EF4444',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                background: hoveredRow === index ? 'rgba(239, 68, 68, 0.1)' : 'transparent'
              }}
              onClick={() => {
                Modal.confirm({
                  title: '确认删除',
                  content: `确定要删除设备OEE记录「${record.name}」吗？`,
                  okText: '确认',
                  cancelText: '取消',
                  okButtonProps: { danger: true },
                  onOk: () => message.success('删除成功')
                })
              }}
            />
          </Tooltip>
        </Space>
      ),
    },
  ]

  const data = [
    { key: '1', code: 'OEE-001', name: '数控车床-01', deviceType: 'cnc', deviceTypeName: '数控车床', oee: 92, availability: 95, performance: 94, quality: 98, runTime: '7小时30分', downTime: '30分钟', description: '设备运行良好' },
    { key: '2', code: 'OEE-002', name: '加工中心-03', deviceType: 'mc', deviceTypeName: '加工中心', oee: 88, availability: 92, performance: 90, quality: 96, runTime: '7小时15分', downTime: '45分钟', description: '刀具更换影响效率' },
    { key: '3', code: 'OEE-003', name: '数控车床-02', deviceType: 'cnc', deviceTypeName: '数控车床', oee: 95, availability: 98, performance: 96, quality: 99, runTime: '7小时50分', downTime: '10分钟', description: '优秀运行状态' },
    { key: '4', code: 'OEE-004', name: '铣床-05', deviceType: 'mill', deviceTypeName: '铣床', oee: 76, availability: 85, performance: 82, quality: 94, runTime: '6小时20分', downTime: '1小时40分钟', description: '切削液不足导致停机' },
    { key: '5', code: 'OEE-005', name: '加工中心-01', deviceType: 'mc', deviceTypeName: '加工中心', oee: 89, availability: 93, performance: 91, quality: 97, runTime: '7小时25分', downTime: '35分钟', description: '正常运行' },
    { key: '6', code: 'OEE-006', name: '数控车床-03', deviceType: 'cnc', deviceTypeName: '数控车床', oee: 83, availability: 88, performance: 87, quality: 95, runTime: '6小时55分', downTime: '1小时5分钟', description: '网络中断影响' },
    { key: '7', code: 'OEE-007', name: '磨床-02', deviceType: 'grind', deviceTypeName: '磨床', oee: 91, availability: 94, performance: 93, quality: 98, runTime: '7小时35分', downTime: '25分钟', description: '运行稳定' },
    { key: '8', code: 'OEE-008', name: '加工中心-02', deviceType: 'mc', deviceTypeName: '加工中心', oee: 87, availability: 91, performance: 89, quality: 96, runTime: '7小时10分', downTime: '50分钟', description: '程序调试时间' },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: (selectedKeys) => setSelectedRowKeys(selectedKeys),
  }

  

  return (
    <PageContainer>
      {/* 页面标题 */}
      <div style={{
        marginBottom: '28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 700,
            color: theme.text.primary,
            margin: '0 0 8px 0',
            letterSpacing: '-0.5px'
          }}>
            设备稼动率监控
          </h1>
          <p style={{
            fontSize: '14px',
            color: theme.text.secondary,
            margin: 0
          }}>
            实时监控设备OEE指标，分析设备综合效率，优化生产资源配置
          </p>
        </div>
      </div>

      {/* 数据统计卡片 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        marginBottom: '24px'
      }}>
        {stats.map((stat, index) => (
          <Card
            key={index}
            style={{
              borderRadius: '16px',
              background: isDark
                ? `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}05 100%)`
                : `linear-gradient(135deg, ${stat.color}08 0%, ${stat.color}02 100%)`,
              border: `1px solid ${isDark ? stat.color + '30' : stat.color + '20'}`,
              boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
              overflow: 'hidden'
            }}
            bodyStyle={{ padding: '24px' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <div style={{
                  fontSize: '14px',
                  color: theme.text.secondary,
                  marginBottom: '8px',
                  fontWeight: 500
                }}>
                  {stat.label}
                </div>
                <div style={{
                  fontSize: '36px',
                  fontWeight: 700,
                  color: stat.color,
                  lineHeight: 1,
                  marginBottom: '12px'
                }}>
                  {animatedValues[index]}{stat.unit}
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px',
                  color: stat.trendUp ? '#10B981' : '#EF4444',
                  fontWeight: 600
                }}>
                  <span>{stat.trendUp ? '↑' : '↓'}</span>
                  <span>{stat.trend}</span>
                </div>
              </div>
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: `${stat.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                color: stat.color
              }}>
                {stat.icon}
              </div>
            </div>
            <div style={{
              marginTop: '16px',
              height: '4px',
              background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              borderRadius: '2px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${progressValues[index]}%`,
                background: `linear-gradient(90deg, ${stat.color}80, ${stat.color})`,
                borderRadius: '2px',
                transition: 'width 1s ease-out'
              }} />
            </div>
          </Card>
        ))}
      </div>

      {/* 搜索筛选区域 */}
      <Card
        style={{
          marginBottom: '24px',
          borderRadius: '16px',
          background: theme.background.paper,
          boxShadow: isDark
            ? '0 4px 20px rgba(0, 0, 0, 0.3)'
            : '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: `1px solid ${theme.border.light}`,
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: 0 }}
      >
        {/* 标题栏 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 20px',
          borderBottom: showAdvancedFilter ? `1px solid ${theme.border.light}` : 'none'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '4px',
              height: '18px',
              borderRadius: '2px',
              background: 'linear-gradient(180deg, #6366F1 0%, #8B5CF6 100%)'
            }} />
            <span style={{
              fontSize: '16px',
              fontWeight: 600,
              color: theme.text.primary
            }}>
              筛选条件
            </span>
          </div>
          <Button
            type="text"
            onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
            style={{
              height: '32px',
              padding: '0 8px',
              color: theme.text.secondary,
              fontSize: '13px'
            }}
          >
            {showAdvancedFilter ? '收起' : '展开'}
            <DownOutlined
              style={{
                marginLeft: '4px',
                fontSize: '12px',
                transform: showAdvancedFilter ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease'
              }}
            />
          </Button>
        </div>

        {/* 筛选内容区域 */}
        {showAdvancedFilter && (
          <div className="filter-section" style={{
            padding: '28px',
            background: isDark
              ? 'linear-gradient(180deg, rgba(30, 37, 56, 0.6) 0%, rgba(21, 27, 43, 0.8) 100%)'
              : '#FAFAFA',
            animation: 'slideDown 0.3s ease-out',
            borderTop: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light}`
          }}>
            {/* 筛选条件网格 - 2x2 布局 */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '24px'
            }}>
              {/* 设备名称/编号 */}
              <div className="filter-item">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '10px'
                }}>
                  <FileTextFilled style={{
                    fontSize: '14px',
                    color: isDark ? '#8B5CF6' : '#6366F1'
                  }} />
                  <span style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: theme.text.primary
                  }}>
                    设备名称/编号
                  </span>
                </div>
                <Input
                  placeholder="请输入设备名称或编号"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="filter-input"
                  style={{
                    width: '100%',
                    height: '44px',
                    borderRadius: '12px',
                    background: isDark ? 'rgba(11, 15, 25, 0.6)' : '#FFFFFF',
                    border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.2)' : theme.border.light}`,
                    color: theme.text.primary,
                    fontSize: '14px',
                    padding: '0 16px',
                    transition: 'all 0.3s ease'
                  }}
                  allowClear
                />
              </div>

              {/* 设备类型 */}
              <div className="filter-item">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '10px'
                }}>
                  <TagsFilled style={{
                    fontSize: '14px',
                    color: isDark ? '#F59E0B' : '#F59E0B'
                  }} />
                  <span style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: theme.text.primary
                  }}>
                    设备类型
                  </span>
                </div>
                <Select
                  value={deviceFilter}
                  onChange={(value) => setDeviceFilter(value)}
                  placeholder="请选择设备类型"
                  className="filter-select"
                  style={{
                    width: '100%',
                    height: '44px'
                  }}
                  dropdownStyle={{
                    borderRadius: '12px',
                    background: isDark ? '#151B2B' : '#FFFFFF',
                    border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.3)' : '#E5E7EB'}`,
                    boxShadow: isDark ? '0 10px 40px rgba(0, 0, 0, 0.5)' : '0 10px 40px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <Option value="all">
                    <span style={{ color: theme.text.primary }}>全部设备</span>
                  </Option>
                  <Option value="cnc">
                    <span style={{ color: '#6366F1' }}>🔧 数控车床</span>
                  </Option>
                  <Option value="mc">
                    <span style={{ color: '#10B981' }}>⚙️ 加工中心</span>
                  </Option>
                  <Option value="mill">
                    <span style={{ color: '#F59E0B' }}>📐 铣床</span>
                  </Option>
                  <Option value="grind">
                    <span style={{ color: '#8B5CF6' }}>✨ 磨床</span>
                  </Option>
                </Select>
              </div>

              {/* OEE状态 */}
              <div className="filter-item">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '10px'
                }}>
                  <DashboardFilled style={{
                    fontSize: '14px',
                    color: isDark ? '#10B981' : '#10B981'
                  }} />
                  <span style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: theme.text.primary
                  }}>
                    OEE状态
                  </span>
                </div>
                <Select
                  value={statusFilter}
                  onChange={(value) => setStatusFilter(value)}
                  placeholder="请选择OEE状态"
                  className="filter-select"
                  style={{
                    width: '100%',
                    height: '44px'
                  }}
                  dropdownStyle={{
                    borderRadius: '12px',
                    background: isDark ? '#151B2B' : '#FFFFFF',
                    border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.3)' : '#E5E7EB'}`,
                    boxShadow: isDark ? '0 10px 40px rgba(0, 0, 0, 0.5)' : '0 10px 40px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <Option value="all">
                    <span style={{ color: theme.text.primary }}>全部状态</span>
                  </Option>
                  <Option value="excellent">
                    <span style={{ color: '#10B981' }}>🟢 优秀 (≥85%)</span>
                  </Option>
                  <Option value="good">
                    <span style={{ color: '#F59E0B' }}>🟡 良好 (70-85%)</span>
                  </Option>
                  <Option value="poor">
                    <span style={{ color: '#EF4444' }}>🔴 需改善 (&lt;70%)</span>
                  </Option>
                </Select>
              </div>

              {/* 时间范围 */}
              <div className="filter-item">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '10px'
                }}>
                  <CalendarFilled style={{
                    fontSize: '14px',
                    color: isDark ? '#EC4899' : '#EC4899'
                  }} />
                  <span style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: theme.text.primary
                  }}>
                    时间范围
                  </span>
                </div>
                <Select
                  value={timeFilter}
                  onChange={(value) => {
                    setTimeFilter(value)
                    if (value !== 'custom') {
                      setCustomDateRange(null)
                    }
                  }}
                  placeholder="请选择时间范围"
                  className="filter-select"
                  style={{
                    width: '100%',
                    height: '44px'
                  }}
                  dropdownStyle={{
                    borderRadius: '12px',
                    background: isDark ? '#151B2B' : '#FFFFFF',
                    border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.3)' : '#E5E7EB'}`,
                    boxShadow: isDark ? '0 10px 40px rgba(0, 0, 0, 0.5)' : '0 10px 40px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <Option value="all">
                    <span style={{ color: theme.text.primary }}>全部时间</span>
                  </Option>
                  <Option value="today">
                    <span style={{ color: theme.text.primary }}>📅 今天</span>
                  </Option>
                  <Option value="week">
                    <span style={{ color: theme.text.primary }}>📅 本周</span>
                  </Option>
                  <Option value="month">
                    <span style={{ color: theme.text.primary }}>📅 本月</span>
                  </Option>
                  <Option value="year">
                    <span style={{ color: theme.text.primary }}>📅 本年</span>
                  </Option>
                  <Option value="custom">
                    <span style={{ color: isDark ? '#8B5CF6' : '#6366F1', fontWeight: 600 }}>📆 自定义...</span>
                  </Option>
                </Select>

                {timeFilter === 'custom' && (
                  <div style={{
                    marginTop: '12px',
                    animation: 'slideDown 0.3s ease-out'
                  }}>
                    <RangePicker
                      value={customDateRange}
                      onChange={(dates) => setCustomDateRange(dates)}
                      placeholder={['开始日期', '结束日期']}
                      style={{
                        width: '100%',
                        height: '44px',
                        borderRadius: '12px',
                        background: isDark ? 'rgba(11, 15, 25, 0.6)' : '#FFFFFF',
                        border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.2)' : theme.border.light}`,
                        color: theme.text.primary
                      }}
                      dropdownClassName="custom-date-picker-dropdown"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* 操作按钮区域 */}
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '28px',
              paddingTop: '20px',
              borderTop: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light}`
            }}>
              <Button
                icon={<ReloadOutlined />}
                className="filter-reset-btn"
                style={{
                  height: '42px',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.3)' : theme.border.light}`,
                  background: isDark ? 'rgba(11, 15, 25, 0.5)' : '#FFFFFF',
                  color: theme.text.secondary,
                  fontSize: '14px',
                  fontWeight: 500,
                  padding: '0 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => {
                  setDeviceFilter('all')
                  setStatusFilter('all')
                  setSearchText('')
                  setTimeFilter('all')
                  setCustomDateRange(null)
                  setFilteredData(null)
                  message.info('已重置筛选条件')
                }}
              >
                重置条件
              </Button>
              <Button
                type="primary"
                icon={isSearching ? <LoadingOutlined /> : <SearchOutlined />}
                loading={isSearching}
                onClick={handleSearch}
                className="glow-button-primary filter-search-btn"
                style={{
                  height: '44px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #A855F7 100%)',
                  border: 'none',
                  fontSize: '15px',
                  fontWeight: 600,
                  padding: '0 32px',
                  boxShadow: isDark ? '0 8px 30px rgba(99, 102, 241, 0.4)' : '0 4px 14px rgba(99, 102, 241, 0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span style={{ position: 'relative', zIndex: 2 }}>
                  {isSearching ? '查询中...' : '查询筛选'}
                </span>
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* 数据表格 */}
      <Card
        style={{
          borderRadius: '16px',
          background: theme.background.paper,
          boxShadow: isDark
            ? '0 4px 20px rgba(0, 0, 0, 0.3)'
            : '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: `1px solid ${theme.border.light}`,
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: '20px' }}
        title={
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '4px 0'
          }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              {selectedRowKeys.length > 0 && (
                <span style={{
                  fontSize: '13px',
                  color: theme.text.secondary,
                  marginRight: '8px'
                }}>
                  已选择 <strong style={{ color: '#6366F1' }}>{selectedRowKeys.length}</strong> 项
                </span>
              )}
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => {
                  setIsEditMode(false)
                  setCurrentRecord(null)
                  setOeeTitle('')
                  setOeeDevice(undefined)
                  setOeeTarget('')
                  setOeeDesc('')
                  setIsModalOpen(true)
                }}
                className="glow-button-primary"
                style={{
                  height: '36px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #A855F7 100%)',
                  border: 'none',
                  boxShadow: isDark ? '0 8px 30px rgba(99, 102, 241, 0.4)' : '0 4px 14px rgba(99, 102, 241, 0.4)',
                  fontWeight: 600,
                  padding: '0 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                新增记录
              </Button>
              {selectedRowKeys.length > 0 && (
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  style={{
                    height: '36px',
                    borderRadius: '10px',
                    fontWeight: 500
                  }}
                  onClick={() => {
                    Modal.confirm({
                      title: '批量删除',
                      content: `确定要删除选中的 ${selectedRowKeys.length} 项吗？`,
                      okText: '确认删除',
                      cancelText: '取消',
                      okButtonProps: { danger: true },
                      onOk: () => {
                        setSelectedRowKeys([])
                        message.success('批量删除成功')
                      }
                    })
                  }}
                >
                  批量删除
                </Button>
              )}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Button
                icon={<DownloadOutlined />}
                style={{
                  height: '36px',
                  borderRadius: '10px',
                  border: `1px solid ${theme.border.light}`,
                  color: theme.text.secondary,
                  fontWeight: 500
                }}
                onClick={() => message.info('下载模板功能开发中')}
              >
                下载模版
              </Button>
              <Button
                icon={<UploadOutlined />}
                style={{
                  height: '36px',
                  borderRadius: '10px',
                  border: `1px solid ${theme.border.light}`,
                  color: theme.text.secondary,
                  fontWeight: 500
                }}
                onClick={() => message.info('批量导入功能开发中')}
              >
                批量导入
              </Button>
              <Button
                icon={<ExportOutlined />}
                style={{
                  height: '36px',
                  borderRadius: '10px',
                  border: `1px solid ${theme.border.light}`,
                  color: theme.text.secondary,
                  fontWeight: 500
                }}
                onClick={() => message.info('批量导出功能开发中')}
              >
                批量导出
              </Button>
            </div>
          </div>
        }
      >
        <Table
          columns={columns}
          dataSource={filteredData || data}
          onRow={(record, index) => ({
            onMouseEnter: () => setHoveredRow(index),
            onMouseLeave: () => setHoveredRow(null),
            style: {
              background: hoveredRow === index
                ? isDark
                  ? 'linear-gradient(90deg, rgba(99, 102, 241, 0.25) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 100%)'
                  : 'linear-gradient(90deg, rgba(99, 102, 241, 0.12) 0%, rgba(99, 102, 241, 0.03) 50%, transparent 100%)'
                : 'transparent',
              borderLeft: hoveredRow === index ? '3px solid #6366F1' : '3px solid transparent',
              transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
              cursor: 'pointer'
            }
          })}
          rowClassName={() => 'custom-hover-row'}
          rowSelection={rowSelection}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total, range) => (
              <span style={{
                color: theme.text.secondary,
                fontSize: '14px',
                marginRight: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <span>显示</span>
                <strong style={{ color: '#6366F1', fontWeight: 600 }}>{range[0]}-{range[1]}</strong>
                <span>条，共</span>
                <strong style={{ color: '#6366F1', fontWeight: 600 }}>{total}</strong>
                <span>条记录</span>
              </span>
            ),
            itemRender: (page, type, originalElement) => {
              if (type === 'page') {
                return (
                  <Button
                    type={page === 1 ? 'primary' : 'default'}
                    style={{
                      minWidth: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      margin: '0 4px',
                      fontWeight: page === 1 ? 600 : 400,
                      background: page === 1 ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)' : undefined,
                      border: page === 1 ? 'none' : `1px solid ${theme.border.light}`,
                      color: page === 1 ? '#fff' : theme.text.secondary
                    }}
                  >
                    {page}
                  </Button>
                )
              }
              return originalElement
            }
          }}
          scroll={{ x: 1200 }}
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
            fontWeight: 600,
            color: theme.text.primary,
            padding: '8px 0'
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
            <span>{isEditMode ? '编辑OEE记录' : '新增OEE记录'}</span>
          </div>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => {
          message.success(isEditMode ? '编辑成功' : '新增成功')
          setIsModalOpen(false)
        }}
        width={700}
        style={{
          borderRadius: '16px',
          overflow: 'hidden'
        }}
        bodyStyle={{
          padding: '24px',
          background: theme.background.paper
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: theme.text.primary
            }}>
              设备名称
            </label>
            <Input
              placeholder="请输入设备名称"
              value={oeeTitle}
              onChange={(e) => setOeeTitle(e.target.value)}
              style={{
                height: '44px',
                borderRadius: '10px',
                background: isDark ? 'rgba(11, 15, 25, 0.6)' : '#FFFFFF',
                border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.2)' : theme.border.light}`,
                color: theme.text.primary
              }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: 500,
                color: theme.text.primary
              }}>
                设备类型
              </label>
              <Select
                placeholder="请选择设备类型"
                value={oeeDevice}
                onChange={(value) => setOeeDevice(value)}
                style={{
                  width: '100%',
                  height: '44px'
                }}
                dropdownStyle={{
                  borderRadius: '10px'
                }}
              >
                <Option value="cnc">🔧 数控车床</Option>
                <Option value="mc">⚙️ 加工中心</Option>
                <Option value="mill">📐 铣床</Option>
                <Option value="grind">✨ 磨床</Option>
              </Select>
            </div>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: 500,
                color: theme.text.primary
              }}>
                OEE目标值 (%)
              </label>
              <Input
                placeholder="请输入OEE目标值"
                value={oeeTarget}
                onChange={(e) => setOeeTarget(e.target.value)}
                style={{
                  height: '44px',
                  borderRadius: '10px',
                  background: isDark ? 'rgba(11, 15, 25, 0.6)' : '#FFFFFF',
                  border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.2)' : theme.border.light}`,
                  color: theme.text.primary
                }}
              />
            </div>
          </div>
          <div>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: theme.text.primary
            }}>
              备注说明
            </label>
            <Input.TextArea
              placeholder="请输入备注说明"
              value={oeeDesc}
              onChange={(e) => setOeeDesc(e.target.value)}
              rows={3}
              style={{
                borderRadius: '10px',
                background: isDark ? 'rgba(11, 15, 25, 0.6)' : '#FFFFFF',
                border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.2)' : theme.border.light}`,
                color: theme.text.primary,
                resize: 'none'
              }}
            />
          </div>
        </div>
      </Modal>

      {/* 样式 */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%) skewX(-15deg);
          }
          100% {
            transform: translateX(200%) skewX(-15deg);
          }
        }

        .glow-button-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          animation: shimmer 3s infinite;
        }

        .filter-input:hover,
        .filter-input:focus {
          border-color: ${isDark ? 'rgba(139, 92, 246, 0.5)' : '#C4B5FD'} !important;
          box-shadow: 0 0 0 3px ${isDark ? 'rgba(139, 92, 246, 0.15)' : 'rgba(99, 102, 241, 0.1)'} !important;
        }

        .filter-select .ant-select-selector {
          height: 44px !important;
          border-radius: 12px !important;
          background: ${isDark ? 'rgba(11, 15, 25, 0.6)' : '#FFFFFF'} !important;
          border: 1px solid ${isDark ? 'rgba(139, 92, 246, 0.2)' : theme.border.light} !important;
          color: ${theme.text.primary} !important;
          font-size: 14px !important;
          padding: 0 16px !important;
          display: flex !important;
          alignItems: center !important;
          transition: all 0.3s ease !important;
        }

        .filter-select:hover .ant-select-selector {
          border-color: ${isDark ? 'rgba(139, 92, 246, 0.5)' : '#C4B5FD'} !important;
        }

        .filter-select.ant-select-focused .ant-select-selector {
          border-color: ${isDark ? '#8B5CF6' : '#6366F1'} !important;
          box-shadow: 0 0 0 3px ${isDark ? 'rgba(139, 92, 246, 0.15)' : 'rgba(99, 102, 241, 0.1)'} !important;
        }

        .filter-select .ant-select-arrow {
          color: ${theme.text.secondary} !important;
        }

        .filter-reset-btn:hover {
          border-color: ${isDark ? 'rgba(139, 92, 246, 0.5)' : '#C4B5FD'} !important;
          color: ${theme.primary.main} !important;
          background: ${isDark ? 'rgba(139, 92, 246, 0.1)' : '#F5F3FF'} !important;
        }

        /* 表格行悬停效果 */
        .ant-table-tbody > tr.custom-hover-row > td {
          background: transparent !important;
          border-bottom: 1px solid ${isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light} !important;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }

        .ant-table-tbody > tr.custom-hover-row:hover > td {
          background: transparent !important;
        }

        /* 日期选择器深色主题 */
        ${isDark ? `
        .custom-date-picker-dropdown .ant-picker-panel {
          background: #151B2B !important;
          border: 1px solid rgba(139, 92, 246, 0.3) !important;
          border-radius: 12px !important;
        }

        .custom-date-picker-dropdown .ant-picker-header {
          color: #F8FAFC !important;
          border-bottom: 1px solid rgba(139, 92, 246, 0.2) !important;
        }

        .custom-date-picker-dropdown .ant-picker-cell {
          color: #94A3B8 !important;
        }

        .custom-date-picker-dropdown .ant-picker-cell-in-view {
          color: #F8FAFC !important;
        }

        .custom-date-picker-dropdown .ant-picker-cell-selected .ant-picker-cell-inner,
        .custom-date-picker-dropdown .ant-picker-cell-range-start .ant-picker-cell-inner,
        .custom-date-picker-dropdown .ant-picker-cell-range-end .ant-picker-cell-inner {
          background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%) !important;
        }

        .custom-date-picker-dropdown .ant-picker-cell-in-range::before {
          background: rgba(139, 92, 246, 0.2) !important;
        }

        .ant-picker-range {
          background: rgba(11, 15, 25, 0.6) !important;
          border: 1px solid rgba(139, 92, 246, 0.2) !important;
        }

        .ant-picker-range .ant-picker-input > input {
          color: #F8FAFC !important;
        }
        ` : ''}
      `}</style>
    </PageContainer>
  )
}

export default OEEMonitor
