import { useState, useEffect, useRef } from 'react'
import {
  Table,
  Button,
  Tag,
  Space,
  Input,
  Modal,
  message,
  Card,
  Row,
  Col,
  Form,
  Select,
  Progress,
  Badge,
  Tooltip,
  Empty,
  Popconfirm,
  DatePicker,
  Upload,
  Statistic
} from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  DownOutlined,
  UpOutlined,
  FileFilled,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  ClockCircleFilled,
  EyeFilled,
  CheckCircleFilled,
  WarningFilled,
  TeamOutlined,
  StarFilled,
  CheckOutlined,
  ExclamationCircleFilled,
  FilePdfOutlined,
  FileWordOutlined,
  FilePptOutlined,
  FileExcelOutlined,
  FileZipOutlined,
  FileOutlined,
  FilePdfFilled,
  FileWordFilled,
  FileExcelFilled,
  FilePptFilled,
  FileImageFilled,
  FileZipFilled,
  FileUnknownFilled,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { Dragger } = Upload

// 使用自定义Hook实现数字动画
const useAnimatedNumber = (endValue, duration = 1500) => {
  const [displayValue, setDisplayValue] = useState(0)
  const startTimeRef = useRef(null)
  const startValueRef = useRef(0)

  useEffect(() => {
    const animate = (currentTime) => {
      if (!startTimeRef.current) {
        startTimeRef.current = currentTime
        startValueRef.current = displayValue
      }

      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = Math.floor(startValueRef.current + (endValue - startValueRef.current) * easeOutQuart)

      setDisplayValue(currentValue)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)

    return () => {
      startTimeRef.current = null
    }
  }, [endValue, duration])

  return displayValue
}

// 统计卡片组件
const StatCard = ({ title, value, suffix, icon, color, trend, trendUp, isDark }) => (
  <Card
    className="stat-card"
    style={{
      borderRadius: '16px',
      border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
      background: isDark
        ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%)'
        : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      boxShadow: isDark
        ? '0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
        : '0 4px 20px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)',
      height: '100%',
      position: 'relative',
      overflow: 'hidden'
    }}
    bodyStyle={{ padding: '20px' }}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '120px',
        height: '120px',
        background: `radial-gradient(circle at top right, ${color}15 0%, transparent 70%)`,
        pointerEvents: 'none'
      }}
    />
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b', marginBottom: '8px', fontWeight: 500 }}>
          {title}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
          <span style={{ fontSize: '32px', fontWeight: 700, color: isDark ? '#f1f5f9' : '#1e293b', lineHeight: 1 }}>
            {value}
          </span>
          {suffix && (
            <span style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b', fontWeight: 500 }}>
              {suffix}
            </span>
          )}
        </div>
        {trend && (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 8px',
            borderRadius: '12px',
            background: trendUp ? (isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.1)') : (isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.1)'),
            color: trendUp ? '#10b981' : '#ef4444',
            fontSize: '12px',
            fontWeight: 600
          }}>
            {trendUp ? '↑' : '↓'} {trend}
          </div>
        )}
      </div>
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        background: `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        color: color,
        border: `1px solid ${color}30`
      }}>
        {icon}
      </div>
    </div>
  </Card>
)

const MaterialLibrary = () => {
  const { theme, isDark } = useTheme()
  const [searchForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isFilterExpanded, setIsFilterExpanded] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [form] = Form.useForm()

  // 统计数据
  const stats = {
    totalMaterials: 328,
    totalSize: '15.8GB',
    totalDownloads: 5680,
    thisWeekUploads: 18
  }

  // 使用动画数字
  const animatedStats = {
    totalMaterials: useAnimatedNumber(stats.totalMaterials),
    totalDownloads: useAnimatedNumber(stats.totalDownloads),
    thisWeekUploads: useAnimatedNumber(stats.thisWeekUploads)
  }

  // 统计卡片配置
  const statsCards = [
    {
      title: '文档总数',
      value: animatedTotalMaterials,
      suffix: '个',
      icon: <FileTextFilled />,
      color: '#6366F1',
      trend: '+12',
      trendUp: true
    },
    {
      title: '总容量',
      value: stats.totalSize,
      suffix: '',
      icon: <FileFilled />,
      color: '#10B981',
      trend: '+2.3GB',
      trendUp: true
    },
    {
      title: '总下载量',
      value: animatedTotalDownloads,
      suffix: '次',
      icon: <DownloadOutlined />,
      color: '#F59E0B',
      trend: '+8%',
      trendUp: true
    },
    {
      title: '本周上传',
      value: animatedThisWeekUploads,
      suffix: '个',
      icon: <UploadOutlined />,
      color: '#EC4899',
      trend: '+5',
      trendUp: true
    }
  ]

  // 获取文件图标
  const getFileIcon = (type) => {
    const iconStyle = { fontSize: '20px' }
    switch (type) {
      case 'PDF': return <FilePdfFilled style={{ ...iconStyle, color: '#FF4D4F' }} />
      case 'DOC': return <FileWordFilled style={{ ...iconStyle, color: '#1890FF' }} />
      case 'PPT': return <FilePptFilled style={{ ...iconStyle, color: '#FA8C16' }} />
      case 'XLS': return <FileExcelFilled style={{ ...iconStyle, color: '#52C41A' }} />
      case 'ZIP': return <FileZipFilled style={{ ...iconStyle, color: '#722ED1' }} />
      default: return <FileFilled style={{ ...iconStyle, color: '#8C8C8C' }} />
    }
  }

  // 获取文件类型颜色
  const getFileTypeColor = (type) => {
    const colorMap = {
      'PDF': '#FF4D4F',
      'DOC': '#1890FF',
      'PPT': '#FA8C16',
      'XLS': '#52C41A',
      'ZIP': '#722ED1'
    }
    return colorMap[type] || '#8C8C8C'
  }

  // 模拟数据
  const mockData = [
    {
      key: '1',
      name: '数控加工技术教材.pdf',
      course: '数控加工技术',
      type: 'PDF',
      size: '15.2MB',
      pages: 286,
      downloads: 156,
      uploader: '王教授',
      updateTime: '2026-03-15 10:30',
      description: '数控加工技术课程配套教材，包含数控编程、加工工艺、机床操作等内容。',
      tags: ['教材', '数控', '必修'],
      previewUrl: 'https://example.com/preview1'
    },
    {
      key: '2',
      name: 'G代码编程手册.docx',
      course: '数控加工技术',
      type: 'DOC',
      size: '3.8MB',
      pages: 45,
      downloads: 234,
      uploader: '王教授',
      updateTime: '2026-03-14 14:20',
      description: 'G代码编程参考手册，涵盖常用G代码和M代码的详细说明。',
      tags: ['编程', '手册', '参考'],
      previewUrl: 'https://example.com/preview2'
    },
    {
      key: '3',
      name: '机械制图教学课件.pptx',
      course: '机械制图',
      type: 'PPT',
      size: '28.5MB',
      pages: 52,
      downloads: 89,
      uploader: '李老师',
      updateTime: '2026-03-13 09:15',
      description: '机械制图课程教学课件，包含投影原理、视图表达等内容。',
      tags: ['课件', '制图', '教学'],
      previewUrl: 'https://example.com/preview3'
    },
    {
      key: '4',
      name: 'CAD练习题库.xlsx',
      course: 'CAD/CAM技术',
      type: 'XLS',
      size: '1.2MB',
      pages: 120,
      downloads: 312,
      uploader: '张老师',
      updateTime: '2026-03-12 16:45',
      description: 'CAD软件练习题库，包含120道练习题及答案解析。',
      tags: ['练习', 'CAD', '题库'],
      previewUrl: 'https://example.com/preview4'
    },
    {
      key: '5',
      name: '实训资料合集.zip',
      course: '数控加工技术',
      type: 'ZIP',
      size: '156MB',
      pages: 0,
      downloads: 78,
      uploader: '陈老师',
      updateTime: '2026-03-11 11:20',
      description: '数控实训相关资料合集，包含图纸、程序、操作说明等。',
      tags: ['实训', '合集', '资料'],
      previewUrl: 'https://example.com/preview5'
    }
  ]

  useEffect(() => {
    setData(mockData)
  }, [])

  // 处理查询
  const handleSearch = async () => {
    setLoading(true)
    try {
      const values = await searchForm.validateFields()
      console.log('查询条件:', values)
      message.success('查询成功')
      setTimeout(() => {
        setLoading(false)
      }, 500)
    } catch (error) {
      setLoading(false)
    }
  }

  // 处理重置
  const handleReset = () => {
    searchForm.resetFields()
    message.success('已重置')
    handleSearch()
  }

  // 处理查看详情
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
  }

  // 处理编辑
  const handleEdit = (record, e) => {
    e.stopPropagation()
    setCurrentRecord(record)
    setIsEditMode(true)
    form.setFieldsValue({
      name: record.name,
      course: record.course,
      description: record.description,
      tags: record.tags
    })
    setIsModalOpen(true)
  }

  // 处理删除
  const handleDelete = (record, e) => {
    e.stopPropagation()
    message.success('删除成功')
  }

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的数据')
      return
    }
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 个文档吗？`,
      onOk: () => {
        message.success('批量删除成功')
        setSelectedRowKeys([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        文档名称: '示例文档',
        所属课程: '示例课程',
        类型: 'PDF',
        页数: 10,
        标签: '教材,必修'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '文档模板')
    XLSX.writeFile(wb, '文档导入模板.xlsx')
    message.success('模板下载成功')
  }

  // 处理批量导入
  const handleBatchImport = () => {
    message.info('批量导入功能开发中...')
  }

  // 处理批量导出
  const handleBatchExport = () => {
    const exportData = data.map(item => ({
      '文档名称': item.name,
      '所属课程': item.course,
      '类型': item.type,
      '大小': item.size,
      '页数': item.pages,
      '下载次数': item.downloads,
      '上传人': item.uploader,
      '更新时间': item.updateTime
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '文档数据')
    XLSX.writeFile(wb, `文档数据_${dayjs().format('YYYYMMDD')}.xlsx`)
    message.success('导出成功')
  }

  // 处理表单提交
  const handleFormSubmit = () => {
    form.validateFields().then(values => {
      console.log('表单数据:', values)
      message.success(isEditMode ? '编辑成功' : '新增成功')
      setIsModalOpen(false)
      form.resetFields()
      setIsEditMode(false)
    })
  }

  // 处理弹窗关闭
  const handleModalClose = () => {
    setIsModalOpen(false)
    form.resetFields()
    setIsEditMode(false)
    setCurrentRecord(null)
  }

  // 表格列定义
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 70,
      fixed: 'left',
      render: (_, __, index) => (
        <span style={{ fontWeight: 500, color: theme.text.secondary }}>{index + 1}</span>
      )
    },
    {
      title: '文档信息',
      dataIndex: 'name',
      width: 350,
      fixed: 'left',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)'}`
          }}>
            {getFileIcon(record.type)}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontWeight: 600,
              color: theme.text.primary,
              fontSize: '14px',
              lineHeight: 1.4,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>{text}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <Tag color="blue" style={{ fontSize: '11px', padding: '0 6px' }}>{record.course}</Tag>
              <span style={{ fontSize: '12px', color: theme.text.secondary }}>{record.size}</span>
              {record.pages > 0 && (
                <span style={{ fontSize: '12px', color: theme.text.secondary }}>{record.pages}页</span>
              )}
            </div>
          </div>
        </div>
      )
    },
    {
      title: '类型',
      dataIndex: 'type',
      width: 90,
      render: (type) => (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 10px',
          borderRadius: '6px',
          background: isDark ? `${getFileTypeColor(type)}20` : `${getFileTypeColor(type)}10`,
          color: getFileTypeColor(type),
          fontSize: '12px',
          fontWeight: 600
        }}>
          {type}
        </div>
      )
    },
    {
      title: '下载量',
      dataIndex: 'downloads',
      width: 120,
      render: (downloads) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <DownloadOutlined style={{ color: '#10B981', fontSize: '14px' }} />
          <span style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 600 }}>
            {downloads.toLocaleString()}
          </span>
        </div>
      )
    },
    {
      title: '标签',
      dataIndex: 'tags',
      width: 180,
      render: (tags) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
          {tags?.map((tag, index) => (
            <Tag key={index} color="purple" style={{ margin: 0, fontSize: '11px' }}>{tag}</Tag>
          ))}
        </div>
      )
    },
    {
      title: '上传人',
      dataIndex: 'uploader',
      width: 120,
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
            fontSize: '12px',
            color: '#fff'
          }}>
            {text.charAt(0)}
          </div>
          <span style={{ fontSize: '13px', color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      width: 160,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ClockCircleFilled style={{ color: theme.text.secondary, fontSize: '12px' }} />
          <span style={{ fontSize: '13px', color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      width: 180,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => handleView(record)}
              style={{
                color: '#6366F1',
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Tooltip>
          <Tooltip title="下载">
            <Button
              type="text"
              icon={<DownloadOutlined />}
              onClick={(e) => {
                e.stopPropagation()
                message.success('开始下载')
              }}
              style={{
                color: '#10B981',
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => handleEdit(record, e)}
              style={{
                color: '#F59E0B',
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Tooltip>
          <Popconfirm
            title="确认删除"
            description="确定要删除这个文档吗？"
            onConfirm={(e) => handleDelete(record, e)}
            okText="确认"
            cancelText="取消"
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={(e) => e.stopPropagation()}
              style={{
                borderRadius: '6px',
                padding: '4px 8px'
              }}
            />
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 行选择配置
  const rowSelection = {
    selectedRowKeys,
    onChange: (keys) => setSelectedRowKeys(keys)
  }

  // 上传配置
  const uploadProps = {
    name: 'file',
    multiple: true,
    action: 'https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload',
    onChange(info) {
      const { status } = info.file
      if (status === 'done') {
        message.success(`${info.file.name} 上传成功`)
      } else if (status === 'error') {
        message.error(`${info.file.name} 上传失败`)
      }
    }
  }

  const [hoveredRow, setHoveredRow] = useState(null)

  return (
    <PageContainer>
      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {statsCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <StatCard {...card} isDark={isDark} />
          </Col>
        ))}
      </Row>

      {/* 筛选模块 */}
      <Card
        style={{
          borderRadius: '16px',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          background: isDark
            ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          boxShadow: isDark
            ? '0 4px 20px rgba(0,0,0,0.3)'
            : '0 4px 20px rgba(0,0,0,0.05)',
          marginBottom: '24px',
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div
          onClick={() => setIsFilterExpanded(!isFilterExpanded)}
          style={{
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            borderBottom: isFilterExpanded ? `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}` : 'none',
            background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              color: '#fff'
            }}>
              <SearchOutlined />
            </div>
            <span style={{ fontSize: '16px', fontWeight: 600, color: theme.text.primary }}>筛选条件</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: theme.text.secondary }}>{isFilterExpanded ? '收起' : '展开'}</span>
            {isFilterExpanded ? <UpOutlined style={{ color: theme.text.secondary }} /> : <DownOutlined style={{ color: theme.text.secondary }} />}
          </div>
        </div>

        {isFilterExpanded && (
          <div style={{ padding: '20px' }}>
            <Form form={searchForm} layout="vertical">
              <Row gutter={[16, 0]}>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item name="name" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><FileTextFilled style={{ marginRight: '6px' }} />文档名称</span>}>
                    <Input
                      placeholder="请输入文档名称"
                      style={{
                        borderRadius: '10px',
                        background: isDark ? 'rgba(255,255,255,0.05)' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`,
                        color: theme.text.primary
                      }}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item name="course" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><FileFilled style={{ marginRight: '6px' }} />所属课程</span>}>
                    <Select
                      placeholder="请选择课程"
                      allowClear
                      style={{ borderRadius: '10px' }}
                      dropdownStyle={{
                        background: isDark ? '#1e293b' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                      }}
                    >
                      <Select.Option value="机械制图">机械制图</Select.Option>
                      <Select.Option value="数控加工技术">数控加工技术</Select.Option>
                      <Select.Option value="CAD/CAM技术">CAD/CAM技术</Select.Option>
                      <Select.Option value="机械制造工艺">机械制造工艺</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item name="type" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><CheckCircleFilled style={{ marginRight: '6px' }} />文档类型</span>}>
                    <Select
                      placeholder="请选择类型"
                      allowClear
                      style={{ borderRadius: '10px' }}
                      dropdownStyle={{
                        background: isDark ? '#1e293b' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                      }}
                    >
                      <Select.Option value="PDF">PDF</Select.Option>
                      <Select.Option value="DOC">DOC</Select.Option>
                      <Select.Option value="PPT">PPT</Select.Option>
                      <Select.Option value="XLS">XLS</Select.Option>
                      <Select.Option value="ZIP">ZIP</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12} lg={8} xl={6}>
                  <Form.Item name="uploader" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><TeamOutlined style={{ marginRight: '6px' }} />上传人</span>}>
                    <Select
                      placeholder="请选择上传人"
                      allowClear
                      style={{ borderRadius: '10px' }}
                      dropdownStyle={{
                        background: isDark ? '#1e293b' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                      }}
                    >
                      <Select.Option value="王教授">王教授</Select.Option>
                      <Select.Option value="李老师">李老师</Select.Option>
                      <Select.Option value="张老师">张老师</Select.Option>
                      <Select.Option value="陈老师">陈老师</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={24} style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  <Button
                    icon={<ReloadOutlined />}
                    onClick={handleReset}
                    style={{
                      borderRadius: '10px',
                      height: '40px',
                      padding: '0 24px',
                      border: `1px solid ${isDark ? 'rgba(255,255,255,0.15)' : '#e5e7eb'}`,
                      color: theme.text.primary,
                      background: isDark ? 'rgba(255,255,255,0.05)' : '#fff'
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
                      height: '40px',
                      padding: '0 24px',
                      background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                      border: 'none',
                      boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)'
                    }}
                  >
                    查询
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
        )}
      </Card>

      {/* 数据表格 */}
      <Card
        style={{
          borderRadius: '16px',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          background: isDark
            ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          boxShadow: isDark
            ? '0 4px 20px rgba(0,0,0,0.3)'
            : '0 4px 20px rgba(0,0,0,0.05)'
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 批量操作按钮 */}
        <div style={{ marginBottom: '16px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsModalOpen(true)}
            className="glow-button-primary"
            style={{
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none',
              boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)'
            }}
          >
            上传文档
          </Button>
          <Popconfirm
            title="确认删除"
            description={`确定要删除选中的 ${selectedRowKeys.length} 个文档吗？`}
            onConfirm={handleBatchDelete}
            okText="确认"
            cancelText="取消"
          >
            <Button
              danger
              icon={<DeleteOutlined />}
              disabled={selectedRowKeys.length === 0}
              style={{ borderRadius: '10px' }}
            >
              批量删除
            </Button>
          </Popconfirm>
          <Button
            icon={<DownloadOutlined />}
            onClick={handleDownloadTemplate}
            style={{
              borderRadius: '10px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.15)' : '#e5e7eb'}`,
              color: theme.text.primary,
              background: isDark ? 'rgba(255,255,255,0.05)' : '#fff'
            }}
          >
            下载模板
          </Button>
          <Button
            icon={<UploadOutlined />}
            onClick={handleBatchImport}
            style={{
              borderRadius: '10px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.15)' : '#e5e7eb'}`,
              color: theme.text.primary,
              background: isDark ? 'rgba(255,255,255,0.05)' : '#fff'
            }}
          >
            批量导入
          </Button>
          <Button
            icon={<ExportOutlined />}
            onClick={handleBatchExport}
            style={{
              borderRadius: '10px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.15)' : '#e5e7eb'}`,
              color: theme.text.primary,
              background: isDark ? 'rgba(255,255,255,0.05)' : '#fff'
            }}
          >
            批量导出
          </Button>
        </div>

        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={data}
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条记录`,
            style: { marginTop: '16px' }
          }}
          scroll={{ x: 1200 }}
          rowClassName={() => 'custom-table-row'}
          onRow={(record) => ({
            onClick: () => handleView(record),
            style: { cursor: 'pointer' }
          })}
        />
      </Card>

      {/* 上传/编辑弹窗 */}
      <Modal
        title={null}
        open={isModalOpen}
        onCancel={handleModalClose}
        footer={[
          <Button key="cancel" onClick={handleModalClose} style={{ borderRadius: '8px' }}>
            取消
          </Button>,
          <Button
            key="submit"
            type="primary"
            icon={isEditMode ? <CheckOutlined /> : <UploadOutlined />}
            onClick={handleFormSubmit}
            style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none'
            }}
          >
            {isEditMode ? '保存修改' : '确认上传'}
          </Button>
        ]}
        width={700}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
            color: '#fff',
            margin: '0 auto 12px'
          }}>
            {isEditMode ? <EditOutlined /> : <FileTextFilled />}
          </div>
          <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
            {isEditMode ? '编辑文档信息' : '上传新文档'}
          </h3>
        </div>

        <Form form={form} layout="vertical">
          {!isEditMode && (
            <Form.Item label="文档文件" required>
              <Dragger {...uploadProps} style={{ borderRadius: '10px' }}>
                <p className="ant-upload-drag-icon">
                  <FileTextFilled style={{ fontSize: '48px', color: '#6366F1' }} />
                </p>
                <p style={{ fontSize: '16px', color: theme.text.primary, fontWeight: 500 }}>点击或拖拽文档文件到此处上传</p>
                <p style={{ fontSize: '13px', color: theme.text.secondary }}>支持 PDF、DOC、PPT、XLS、ZIP 格式，单个文件最大 100MB</p>
              </Dragger>
            </Form.Item>
          )}

          <Row gutter={16}>
            <Col span={16}>
              <Form.Item
                name="name"
                label="文档名称"
                rules={[{ required: true, message: '请输入文档名称' }]}
              >
                <Input
                  placeholder="请输入文档名称"
                  style={{
                    borderRadius: '10px',
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#fff',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="course"
                label="所属课程"
                rules={[{ required: true, message: '请选择所属课程' }]}
              >
                <Select
                  placeholder="请选择课程"
                  style={{ borderRadius: '10px' }}
                  dropdownStyle={{
                    background: isDark ? '#1e293b' : '#fff',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                  }}
                >
                  <Select.Option value="机械制图">机械制图</Select.Option>
                  <Select.Option value="数控加工技术">数控加工技术</Select.Option>
                  <Select.Option value="CAD/CAM技术">CAD/CAM技术</Select.Option>
                  <Select.Option value="机械制造工艺">机械制造工艺</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="文档描述"
          >
            <Input.TextArea
              rows={3}
              placeholder="请输入文档描述"
              style={{
                borderRadius: '10px',
                background: isDark ? 'rgba(255,255,255,0.05)' : '#fff',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
              }}
            />
          </Form.Item>

          <Form.Item
            name="tags"
            label="标签"
          >
            <Select
              mode="tags"
              placeholder="请输入标签，按回车确认"
              style={{ borderRadius: '10px' }}
              dropdownStyle={{
                background: isDark ? '#1e293b' : '#fff',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
              }}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* 详情弹窗 */}
      <Modal
        title={null}
        open={isDetailModalOpen}
        onCancel={() => setIsDetailModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalOpen(false)} style={{ borderRadius: '8px' }}>
            关闭
          </Button>,
          <Button
            key="download"
            type="primary"
            icon={<DownloadOutlined />}
            style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
              border: 'none'
            }}
          >
            下载文档
          </Button>
        ]}
        width={700}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        {currentRecord && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '12px',
                background: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)'}`
              }}>
                {getFileIcon(currentRecord.type)}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                  {currentRecord.name}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Tag color="blue" style={{ fontSize: '12px', padding: '2px 10px' }}>{currentRecord.course}</Tag>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '2px 10px',
                    borderRadius: '6px',
                    background: isDark ? `${getFileTypeColor(currentRecord.type)}20` : `${getFileTypeColor(currentRecord.type)}10`,
                    color: getFileTypeColor(currentRecord.type),
                    fontSize: '12px',
                    fontWeight: 600
                  }}>
                    {currentRecord.type}
                  </div>
                </div>
              </div>
            </div>

            <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
              <Col span={8}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>文件大小</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: theme.text.primary }}>{currentRecord.size}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                    {currentRecord.type === 'ZIP' ? '文件数量' : '页数'}
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: theme.text.primary }}>
                    {currentRecord.pages > 0 ? `${currentRecord.pages}页` : '压缩包'}
                  </div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>下载次数</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#10B981' }}>
                    <DownloadOutlined style={{ marginRight: '6px' }} />
                    {currentRecord.downloads}
                  </div>
                </div>
              </Col>
            </Row>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '10px' }}>文档描述</div>
              <div style={{
                padding: '14px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                fontSize: '14px',
                color: theme.text.secondary,
                lineHeight: 1.6
              }}>
                {currentRecord.description}
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '10px' }}>标签</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {currentRecord.tags?.map((tag, index) => (
                  <Tag key={index} color="purple" style={{ fontSize: '13px', padding: '4px 12px' }}>{tag}</Tag>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: theme.text.secondary }}>
                <span>上传人: {currentRecord.uploader}</span>
                <span>更新时间: {currentRecord.updateTime}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default MaterialLibrary
