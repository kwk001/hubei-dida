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
  PlayCircleFilled,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  ClockCircleFilled,
  EyeFilled,
  FileFilled,
  CheckCircleFilled,
  WarningFilled,
  CustomerServiceFilled,
  TeamOutlined,
  StarFilled,
  CheckOutlined,
  ExclamationCircleFilled,
  VideoCameraFilled,
  FileTextFilled,
  SettingFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'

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
const StatCard = ({ title, value, suffix, icon, color, trend, trendUp, isDark, theme, index }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className="stat-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderRadius: '16px',
        border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.15)' : theme?.border?.light || '#e5e7eb'}`,
        background: isDark
          ? 'linear-gradient(135deg, rgba(30, 37, 56, 0.8) 0%, rgba(21, 27, 43, 0.9) 100%)'
          : 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        boxShadow: isDark
          ? `0 4px 20px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 0 30px ${color}10`
          : `0 0 0 1px rgba(255,255,255,0.9) inset, 0 1px 3px rgba(0,0,0,0.05), 0 16px 32px -10px rgba(0,0,0,0.08), 0 0 0 1px ${color}08`,
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        cursor: 'pointer'
      }}
      bodyStyle={{ padding: '20px' }}
    >
      {/* 顶部发光边框 */}
      <div
        className="stat-glow-border"
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '1px',
          background: isDark
            ? `linear-gradient(90deg, transparent 0%, ${color} 30%, ${color} 70%, transparent 100%)`
            : `linear-gradient(90deg, transparent 0%, ${color}60 50%, transparent 100%)`,
          opacity: isDark ? 0.6 : 0.8,
          transition: 'opacity 0.3s ease',
          boxShadow: isDark ? `0 0 10px ${color}` : 'none'
        }}
      />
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
          border: `1px solid ${color}30`,
          transition: 'all 0.3s ease',
          transform: isHovered ? 'scale(1.1)' : 'scale(1)'
        }}>
          {icon}
        </div>
      </div>
    </Card>
  )
}

const VideoLibrary = () => {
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
  const [hoveredRow, setHoveredRow] = useState(null)

  // 统计数据
  const stats = {
    totalVideos: 156,
    totalDuration: 3280,
    totalViews: 12580,
    thisWeekUploads: 12
  }

  // 使用动画数字
  const animatedStats = {
    totalVideos: useAnimatedNumber(stats.totalVideos),
    totalDuration: useAnimatedNumber(stats.totalDuration),
    totalViews: useAnimatedNumber(stats.totalViews),
    thisWeekUploads: useAnimatedNumber(stats.thisWeekUploads)
  }

  // 统计卡片配置
  const statsCards = [
    {
      title: '视频总数',
      value: animatedStats.totalVideos,
      suffix: '个',
      icon: <VideoCameraFilled />,
      color: '#6366F1',
      trend: '+8',
      trendUp: true
    },
    {
      title: '总时长',
      value: animatedStats.totalDuration,
      suffix: '分钟',
      icon: <ClockCircleFilled />,
      color: '#10B981',
      trend: '+120',
      trendUp: true
    },
    {
      title: '总播放量',
      value: animatedStats.totalViews,
      suffix: '次',
      icon: <EyeFilled />,
      color: '#F59E0B',
      trend: '+15%',
      trendUp: true
    },
    {
      title: '本周上传',
      value: animatedStats.thisWeekUploads,
      suffix: '个',
      icon: <UploadOutlined />,
      color: '#EC4899',
      trend: '+3',
      trendUp: true
    }
  ]

  // 模拟数据
  const mockData = [
    {
      key: '1',
      name: '第1章 制图基本知识与技能',
      course: '机械制图',
      format: 'MP4',
      size: '256MB',
      duration: '15:30',
      durationMinutes: 15.5,
      views: 1256,
      status: 'published',
      uploader: '张老师',
      updateTime: '2026-03-10 14:30',
      description: '本章介绍机械制图的基本知识与技能，包括制图标准、几何作图等内容。',
      tags: ['基础', '制图', '必修'],
      thumbnail: 'https://via.placeholder.com/300x200/6366F1/ffffff?text=机械制图',
      chapters: [
        { time: '00:00', title: '课程导入' },
        { time: '02:30', title: '制图标准介绍' },
        { time: '08:00', title: '几何作图方法' },
        { time: '12:00', title: '实践练习' }
      ]
    },
    {
      key: '2',
      name: '数控车床操作基础',
      course: '数控加工技术',
      format: 'MP4',
      size: '312MB',
      duration: '22:15',
      durationMinutes: 22.25,
      views: 2341,
      status: 'published',
      uploader: '王老师',
      updateTime: '2026-03-09 10:20',
      description: '详细介绍数控车床的基本操作方法，包括开机、回零、手动操作等。',
      tags: ['数控', '车床', '实操'],
      thumbnail: 'https://via.placeholder.com/300x200/10B981/ffffff?text=数控车床',
      chapters: [
        { time: '00:00', title: '安全须知' },
        { time: '03:00', title: '机床结构介绍' },
        { time: '08:00', title: '开机与回零操作' },
        { time: '15:00', title: '手动操作演示' }
      ]
    },
    {
      key: '3',
      name: 'G代码编程入门',
      course: '数控加工技术',
      format: 'MP4',
      size: '189MB',
      duration: '18:45',
      durationMinutes: 18.75,
      views: 1890,
      status: 'published',
      uploader: '李老师',
      updateTime: '2026-03-08 16:00',
      description: 'G代码编程基础入门，讲解常用G代码和M代码的含义及用法。',
      tags: ['编程', 'G代码', '入门'],
      thumbnail: 'https://via.placeholder.com/300x200/F59E0B/ffffff?text=G代码',
      chapters: [
        { time: '00:00', title: 'G代码概述' },
        { time: '05:00', title: '常用G代码' },
        { time: '10:00', title: 'M代码介绍' },
        { time: '14:00', title: '编程实例' }
      ]
    },
    {
      key: '4',
      name: 'CAD软件基础操作',
      course: 'CAD/CAM技术',
      format: 'MP4',
      size: '425MB',
      duration: '35:00',
      durationMinutes: 35,
      views: 856,
      status: 'draft',
      uploader: '赵老师',
      updateTime: '2026-03-07 09:30',
      description: 'AutoCAD软件的基础操作教程，包括界面介绍、基本绘图命令等。',
      tags: ['CAD', '软件', '设计'],
      thumbnail: 'https://via.placeholder.com/300x200/EC4899/ffffff?text=CAD',
      chapters: [
        { time: '00:00', title: '软件界面介绍' },
        { time: '08:00', title: '基本绘图命令' },
        { time: '18:00', title: '编辑命令' },
        { time: '28:00', title: '综合练习' }
      ]
    },
    {
      key: '5',
      name: '机械加工工艺分析',
      course: '机械制造工艺',
      format: 'MP4',
      size: '298MB',
      duration: '28:30',
      durationMinutes: 28.5,
      views: 678,
      status: 'published',
      uploader: '陈老师',
      updateTime: '2026-03-06 14:00',
      description: '机械加工工艺的分析方法，包括工艺路线制定、工序设计等内容。',
      tags: ['工艺', '制造', '分析'],
      thumbnail: 'https://via.placeholder.com/300x200/8B5CF6/ffffff?text=工艺分析',
      chapters: [
        { time: '00:00', title: '工艺概述' },
        { time: '06:00', title: '工艺路线制定' },
        { time: '15:00', title: '工序设计' },
        { time: '23:00', title: '案例分析' }
      ]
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
      content: `确定要删除选中的 ${selectedRowKeys.length} 个视频吗？`,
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
        视频名称: '示例视频',
        所属课程: '示例课程',
        格式: 'MP4',
        时长: '15:30',
        标签: '基础,入门'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '视频模板')
    XLSX.writeFile(wb, '视频导入模板.xlsx')
    message.success('模板下载成功')
  }

  // 处理批量导入
  const handleBatchImport = () => {
    message.info('批量导入功能开发中...')
  }

  // 处理批量导出
  const handleBatchExport = () => {
    const exportData = data.map(item => ({
      '视频名称': item.name,
      '所属课程': item.course,
      '格式': item.format,
      '大小': item.size,
      '时长': item.duration,
      '播放量': item.views,
      '状态': item.status === 'published' ? '已发布' : '草稿',
      '上传人': item.uploader,
      '更新时间': item.updateTime
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '视频数据')
    XLSX.writeFile(wb, `视频数据_${dayjs().format('YYYYMMDD')}.xlsx`)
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
      title: '视频信息',
      dataIndex: 'name',
      width: 350,
      fixed: 'left',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '80px',
            height: '50px',
            borderRadius: '8px',
            background: `url(${record.thumbnail}) center/cover`,
            position: 'relative',
            flexShrink: 0
          }}>
            <div style={{
              position: 'absolute',
              bottom: '4px',
              right: '4px',
              background: 'rgba(0,0,0,0.7)',
              color: '#fff',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '11px'
            }}>
              {record.duration}
            </div>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: 'rgba(99, 102, 241, 0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              color: '#fff'
            }}>
              <PlayCircleFilled />
            </div>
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
              <span style={{ fontSize: '12px', color: theme.text.secondary }}>{record.format}</span>
              <span style={{ fontSize: '12px', color: theme.text.secondary }}>{record.size}</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '播放量',
      dataIndex: 'views',
      width: 120,
      render: (views) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <EyeFilled style={{ color: '#6366F1', fontSize: '14px' }} />
          <span style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 600 }}>
            {views.toLocaleString()}
          </span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          published: { text: '已发布', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> },
          draft: { text: '草稿', color: '#9CA3AF', bg: isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)', icon: <FileTextFilled /> }
        }
        const config = statusMap[status]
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
            fontWeight: 600
          }}>
            {config.icon}
            {config.text}
          </div>
        )
      }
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
      render: (_, record, index) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => handleView(record)}
              onMouseEnter={() => setHoveredRow(index)}
              onMouseLeave={() => setHoveredRow(null)}
              style={{
                color: '#6366F1',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                background: hoveredRow === index ? 'rgba(99, 102, 241, 0.1)' : 'transparent'
              }}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => handleEdit(record, e)}
              onMouseEnter={() => setHoveredRow(index)}
              onMouseLeave={() => setHoveredRow(null)}
              style={{
                color: '#F59E0B',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                background: hoveredRow === index ? 'rgba(245, 158, 11, 0.1)' : 'transparent'
              }}
            />
          </Tooltip>
          <Popconfirm
            title="确认删除"
            description="确定要删除这个视频吗？"
            onConfirm={(e) => handleDelete(record, e)}
            okText="确认"
            cancelText="取消"
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={(e) => e.stopPropagation()}
              onMouseEnter={() => setHoveredRow(index)}
              onMouseLeave={() => setHoveredRow(null)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                background: hoveredRow === index ? 'rgba(239, 68, 68, 0.1)' : 'transparent'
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
    onChange: (keys) => setSelectedRowKeys(keys),
    columnWidth: 50,
    selections: [
      {
        key: 'all',
        text: '全选所有',
        onSelect: () => {
          setSelectedRowKeys(data.map(item => item.key))
        }
      },
      {
        key: 'invert',
        text: '反选',
        onSelect: () => {
          setSelectedRowKeys(
            data.map(item => item.key).filter(key => !selectedRowKeys.includes(key))
          )
        }
      },
      {
        key: 'none',
        text: '清空选择',
        onSelect: () => {
          setSelectedRowKeys([])
        }
      }
    ]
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

  return (
    <div style={{ padding: '24px', animation: 'fadeIn 0.5s ease-out' }}>
      {/* 页面头部 - 极致精致数据展示 */}
      <div style={{ marginBottom: '24px', position: 'relative' }}>
        {/* 背景装饰 - 网格纹理 */}
        <div style={{
          position: 'absolute',
          top: -20,
          left: -20,
          right: -20,
          bottom: -20,
          background: isDark
            ? 'radial-gradient(circle at 20% 50%, rgba(10, 132, 255, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(90, 200, 250, 0.05) 0%, transparent 50%)'
            : 'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        {/* 浮动光球装饰 */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(10, 132, 255, 0.12) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'float 8s ease-in-out infinite',
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(52, 199, 89, 0.1) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%)',
          filter: 'blur(35px)',
          animation: 'float 10s ease-in-out infinite reverse',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        {/* 统计卡片 */}
        <Row gutter={[16, 16]} style={{ position: 'relative', zIndex: 1 }}>
          {statsCards.map((card, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <StatCard {...card} isDark={isDark} theme={theme} index={index} />
            </Col>
          ))}
        </Row>
      </div>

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
                  <Form.Item name="name" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><VideoCameraFilled style={{ marginRight: '6px' }} />视频名称</span>}>
                    <Input
                      placeholder="请输入视频名称"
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
                  <Form.Item name="course" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><FileTextFilled style={{ marginRight: '6px' }} />所属课程</span>}>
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
                  <Form.Item name="status" label={<span style={{ color: theme.text.secondary, fontSize: '13px' }}><CheckCircleFilled style={{ marginRight: '6px' }} />发布状态</span>}>
                    <Select
                      placeholder="请选择状态"
                      allowClear
                      style={{ borderRadius: '10px' }}
                      dropdownStyle={{
                        background: isDark ? '#1e293b' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`
                      }}
                    >
                      <Select.Option value="published">已发布</Select.Option>
                      <Select.Option value="draft">草稿</Select.Option>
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
                      <Select.Option value="张老师">张老师</Select.Option>
                      <Select.Option value="王老师">王老师</Select.Option>
                      <Select.Option value="李老师">李老师</Select.Option>
                      <Select.Option value="赵老师">赵老师</Select.Option>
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
            上传视频
          </Button>
          <Popconfirm
            title="确认删除"
            description={`确定要删除选中的 ${selectedRowKeys.length} 个视频吗？`}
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
                  <div style={{
                    minWidth: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '8px',
                    background: page === 1 ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)' : 'transparent',
                    color: page === 1 ? '#fff' : theme.text.primary,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: page === 1 ? 'none' : `1px solid ${theme.border.light}`
                  }}>
                    {page}
                  </div>
                )
              }
              return originalElement
            },
            style: { padding: '16px 24px', margin: 0 }
          }}
          scroll={{ x: 1200 }}
          rowClassName={() => 'custom-table-row'}
          onRow={(record, index) => ({
            onClick: () => handleView(record),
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
          style={{
            '--table-header-bg': isDark ? 'rgba(99, 102, 241, 0.1)' : '#F9FAFB',
          }}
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
            {isEditMode ? <EditOutlined /> : <VideoCameraFilled />}
          </div>
          <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
            {isEditMode ? '编辑视频信息' : '上传新视频'}
          </h3>
        </div>

        <Form form={form} layout="vertical">
          {!isEditMode && (
            <Form.Item label="视频文件" required>
              <Dragger {...uploadProps} style={{ borderRadius: '10px' }}>
                <p className="ant-upload-drag-icon">
                  <VideoCameraFilled style={{ fontSize: '48px', color: '#6366F1' }} />
                </p>
                <p style={{ fontSize: '16px', color: theme.text.primary, fontWeight: 500 }}>点击或拖拽视频文件到此处上传</p>
                <p style={{ fontSize: '13px', color: theme.text.secondary }}>支持 MP4、AVI、MOV 格式，单个文件最大 2GB</p>
              </Dragger>
            </Form.Item>
          )}

          <Row gutter={16}>
            <Col span={16}>
              <Form.Item
                name="name"
                label="视频名称"
                rules={[{ required: true, message: '请输入视频名称' }]}
              >
                <Input
                  placeholder="请输入视频名称"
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
            label="视频描述"
          >
            <Input.TextArea
              rows={3}
              placeholder="请输入视频描述"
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
            key="play"
            type="primary"
            icon={<PlayCircleFilled />}
            style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none'
            }}
          >
            播放视频
          </Button>
        ]}
        width={800}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        {currentRecord && (
          <div>
            <div style={{
              width: '100%',
              height: '200px',
              borderRadius: '12px',
              background: `url(${currentRecord.thumbnail}) center/cover`,
              position: 'relative',
              marginBottom: '24px'
            }}>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                background: 'rgba(99, 102, 241, 0.95)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
                color: '#fff',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(99, 102, 241, 0.5)'
              }}>
                <PlayCircleFilled />
              </div>
              <div style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                background: 'rgba(0,0,0,0.7)',
                color: '#fff',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: 500
              }}>
                {currentRecord.duration}
              </div>
            </div>

            <h3 style={{ margin: '0 0 12px 0', fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
              {currentRecord.name}
            </h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <Tag color="blue" style={{ fontSize: '13px', padding: '4px 12px' }}>{currentRecord.course}</Tag>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: '20px',
                background: currentRecord.status === 'published' ? (isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)') : (isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)'),
                color: currentRecord.status === 'published' ? '#10B981' : '#9CA3AF',
                fontSize: '13px',
                fontWeight: 600
              }}>
                {currentRecord.status === 'published' ? <CheckCircleFilled /> : <FileTextFilled />}
                {currentRecord.status === 'published' ? '已发布' : '草稿'}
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>播放量</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#6366F1' }}>
                    <EyeFilled style={{ marginRight: '6px' }} />
                    {currentRecord.views.toLocaleString()}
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
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>上传人</div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: theme.text.primary }}>{currentRecord.uploader}</div>
                </div>
              </Col>
            </Row>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '10px' }}>视频描述</div>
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

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '10px' }}>视频章节</div>
              <div style={{
                padding: '12px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
              }}>
                {currentRecord.chapters?.map((chapter, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 12px',
                      borderBottom: index < currentRecord.chapters.length - 1 ? `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}` : 'none',
                      cursor: 'pointer',
                      borderRadius: '6px',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <span style={{ fontSize: '13px', color: '#6366F1', fontWeight: 600, minWidth: '45px' }}>{chapter.time}</span>
                    <span style={{ fontSize: '14px', color: theme.text.primary }}>{chapter.title}</span>
                    <PlayCircleFilled style={{ marginLeft: 'auto', color: '#6366F1', fontSize: '16px' }} />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: theme.text.secondary }}>
                <span>更新时间: {currentRecord.updateTime}</span>
                <span>格式: {currentRecord.format}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default VideoLibrary
