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
  Avatar,
  Statistic,
  Badge,
  Tooltip,
  Progress,
  Switch
} from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  TeamOutlined,
  UserOutlined,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,IdcardFilled,
  CheckCircleFilled,
  ClockCircleFilled,
  BankFilled,
  TrophyFilled,
  SafetyCertificateFilled,
  CrownFilled,
  StarFilled,
  CalendarFilled,
  ApartmentOutlined,
  UsergroupAddOutlined,
  ManOutlined,
  WomanOutlined,
  BookFilled,
  ContactsFilled,
  ScheduleFilled,
  RiseOutlined,
  FallOutlined,
  DesktopOutlined,
  LayoutFilled,
  MonitorOutlined,
  HomeFilled,
  ProfileFilled,
  SettingFilled,
  ContainerFilled,
  ToolFilled,
  VideoCameraFilled,
  ExperimentFilled,
  EnvironmentFilled,
  BuildFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select

const ClassroomManagement = () => {
  const { theme, isDark } = useTheme()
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
    classroomCode: '',
    name: '',
    building: undefined,
    floor: undefined,
    type: undefined,
    status: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalClassrooms = useAnimatedNumber(86)
  const animatedAvailableClassrooms = useAnimatedNumber(32)
  const animatedInUseClassrooms = useAnimatedNumber(48)
  const animatedMaintenanceClassrooms = useAnimatedNumber(6)

  // 目标数值
  

  

  // 教学楼选项
  const buildingOptions = [
    { label: '第一教学楼', value: '第一教学楼' },
    { label: '第二教学楼', value: '第二教学楼' },
    { label: '实训楼A', value: '实训楼A' },
    { label: '实训楼B', value: '实训楼B' },
    { label: '图书馆', value: '图书馆' }
  ]

  // 楼层选项
  const floorOptions = [
    { label: '1层', value: '1' },
    { label: '2层', value: '2' },
    { label: '3层', value: '3' },
    { label: '4层', value: '4' },
    { label: '5层', value: '5' }
  ]

  // 教室类型选项
  const typeOptions = [
    { label: '普通教室', value: 'normal' },
    { label: '多媒体教室', value: 'multimedia' },
    { label: '实验室', value: 'lab' },
    { label: '机房', value: 'computer' },
    { label: '阶梯教室', value: 'lecture' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '空闲', value: 'available' },
    { label: '使用中', value: 'in_use' },
    { label: '维护中', value: 'maintenance' },
    { label: '已预约', value: 'reserved' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '教室总数',
      value: animatedTotalClassrooms,
      suffix: '间',
      icon: <HomeFilled />,
      color: '#6366F1',
      trend: '+3',
      trendUp: true
    },
    {
      title: '空闲教室',
      value: animatedAvailableClassrooms,
      suffix: '间',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '-2',
      trendUp: false
    },
    {
      title: '使用中',
      value: animatedInUseClassrooms,
      suffix: '间',
      icon: <TeamOutlined />,
      color: '#F59E0B',
      trend: '+5',
      trendUp: true
    },
    {
      title: '维护中',
      value: animatedMaintenanceClassrooms,
      suffix: '间',
      icon: <ToolFilled />,
      color: '#EF4444',
      trend: '+1',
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
      title: '教室编号',
      dataIndex: 'classroomCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '教室名称',
      dataIndex: 'name',
      width: 180,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: record.type === 'normal' ? '#6366F1' : 
                       record.type === 'multimedia' ? '#10B981' : 
                       record.type === 'lab' ? '#F59E0B' : 
                       record.type === 'computer' ? '#3B82F6' : '#EC4899',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: '#fff'
          }}>
            {record.type === 'normal' ? <HomeFilled /> : 
             record.type === 'multimedia' ? <VideoCameraFilled /> : 
             record.type === 'lab' ? <ExperimentFilled /> : 
             record.type === 'computer' ? <DesktopOutlined /> : <TeamOutlined />}
          </div>
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '类型',
      dataIndex: 'type',
      width: 120,
      render: (type) => {
        const config = {
          'normal': { text: '普通教室', color: '#6366F1', bg: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)' },
          'multimedia': { text: '多媒体', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'lab': { text: '实验室', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'computer': { text: '机房', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)' },
          'lecture': { text: '阶梯教室', color: '#EC4899', bg: isDark ? 'rgba(236, 72, 153, 0.2)' : 'rgba(236, 72, 153, 0.1)' }
        }
        const item = config[type] || config['normal']
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '20px',
            background: item.bg,
            color: item.color,
            fontSize: '13px',
            fontWeight: 500
          }}>
            {item.text}
          </div>
        )
      }
    },
    {
      title: '所在位置',
      dataIndex: 'location',
      width: 180,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <EnvironmentFilled style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.secondary }}>{record.building} {record.floor}层</span>
        </div>
      )
    },
    {
      title: '容量',
      dataIndex: 'capacity',
      width: 100,
      render: (capacity) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TeamOutlined style={{ color: '#10B981' }} />
          <span style={{ color: theme.text.primary, fontWeight: 500 }}>{capacity}人</span>
        </div>
      )
    },
    {
      title: '设备配置',
      dataIndex: 'equipment',
      width: 200,
      render: (equipment) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
          {equipment?.map((item, index) => (
            <Tag key={index} color="blue" style={{ borderRadius: '4px', fontSize: '12px' }}>
              {item}
            </Tag>
          ))}
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'available': { text: '空闲', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'in_use': { text: '使用中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'maintenance': { text: '维护中', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' },
          'reserved': { text: '已预约', color: '#6366F1', bg: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)' }
        }
        const config = statusMap[status] || statusMap['available']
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
      title: '使用率',
      dataIndex: 'usageRate',
      width: 120,
      render: (rate) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Progress
            percent={rate}
            size="small"
            strokeColor={rate > 80 ? '#EF4444' : rate > 50 ? '#F59E0B' : '#10B981'}
            style={{ flex: 1 }}
          />
          <span style={{ fontSize: '12px', color: theme.text.secondary, minWidth: '32px' }}>
            {rate}%
          </span>
        </div>
      )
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
            description="确定要删除这个教室吗？"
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
      classroomCode: 'A101',
      name: '第一多媒体教室',
      type: 'multimedia',
      building: '第一教学楼',
      floor: '1',
      location: '第一教学楼 1层',
      capacity: 120,
      equipment: ['投影仪', '音响系统', '空调', '电子白板'],
      status: 'in_use',
      usageRate: 85,
      area: 150,
      description: '配备先进多媒体设备的大型教室，适合大班授课。',
      maintenanceHistory: [
        { date: '2024-12-01', content: '投影仪灯泡更换', status: 'completed' },
        { date: '2024-10-15', content: '空调滤网清洗', status: 'completed' }
      ],
      schedule: [
        { time: '08:00-09:40', course: '高等数学', teacher: '王老师' },
        { time: '10:00-11:40', course: '大学英语', teacher: '李老师' }
      ]
    },
    {
      key: '2',
      classroomCode: 'B205',
      name: '数控实训室',
      type: 'lab',
      building: '实训楼A',
      floor: '2',
      location: '实训楼A 2层',
      capacity: 40,
      equipment: ['数控机床', '测量仪器', '安全防护设备'],
      status: 'available',
      usageRate: 65,
      area: 200,
      description: '配备多台数控机床的专业实训室，用于数控技术实践教学。',
      maintenanceHistory: [
        { date: '2024-11-20', content: '机床保养', status: 'completed' }
      ],
      schedule: []
    },
    {
      key: '3',
      classroomCode: 'C301',
      name: '计算机机房',
      type: 'computer',
      building: '第二教学楼',
      floor: '3',
      location: '第二教学楼 3层',
      capacity: 60,
      equipment: ['电脑60台', '投影仪', '网络设备', '空调'],
      status: 'in_use',
      usageRate: 90,
      area: 120,
      description: '配备60台高性能电脑的计算机机房，用于编程和软件教学。',
      maintenanceHistory: [
        { date: '2024-12-10', content: '系统升级', status: 'completed' },
        { date: '2024-09-01', content: '硬件检修', status: 'completed' }
      ],
      schedule: [
        { time: '08:00-09:40', course: 'C语言程序设计', teacher: '张老师' }
      ]
    },
    {
      key: '4',
      classroomCode: 'D102',
      name: '普通教室102',
      type: 'normal',
      building: '第一教学楼',
      floor: '1',
      location: '第一教学楼 1层',
      capacity: 50,
      equipment: ['黑板', '投影仪', '空调'],
      status: 'available',
      usageRate: 45,
      area: 80,
      description: '标准配置的普通教室，适合日常理论教学。',
      maintenanceHistory: [],
      schedule: []
    },
    {
      key: '5',
      classroomCode: 'E501',
      name: '阶梯大教室',
      type: 'lecture',
      building: '图书馆',
      floor: '5',
      location: '图书馆 5层',
      capacity: 200,
      equipment: ['大型投影仪', '音响系统', '空调', '无线麦克风'],
      status: 'maintenance',
      usageRate: 0,
      area: 300,
      description: '大型阶梯教室，可容纳200人，适合举办讲座和大型课程。',
      maintenanceHistory: [
        { date: '2024-12-20', content: '音响系统维修', status: 'in_progress' }
      ],
      schedule: []
    },
    {
      key: '6',
      classroomCode: 'A203',
      name: '电工实验室',
      type: 'lab',
      building: '实训楼B',
      floor: '2',
      location: '实训楼B 2层',
      capacity: 30,
      equipment: ['电工实验台', '测量仪表', '安全防护设备'],
      status: 'reserved',
      usageRate: 75,
      area: 100,
      description: '配备专业电工实验设备的实验室，用于电气工程实践教学。',
      maintenanceHistory: [
        { date: '2024-11-15', content: '设备校准', status: 'completed' }
      ],
      schedule: [
        { time: '14:00-15:40', course: '电路实验', teacher: '刘老师' }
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
    message.success(`已删除教室：${record.name}`)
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
      classroomCode: '',
      name: '',
      building: undefined,
      floor: undefined,
      type: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 个教室吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 个教室`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        教室编号: 'A101',
        教室名称: '第一多媒体教室',
        类型: '多媒体教室',
        教学楼: '第一教学楼',
        楼层: '1',
        容量: '120',
        面积: '150',
        状态: '使用中'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '教室导入模板')
    XLSX.writeFile(wb, '教室导入模板.xlsx')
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
      '教室编号': item.classroomCode,
      '教室名称': item.name,
      '类型': typeOptions.find(opt => opt.value === item.type)?.label || item.type,
      '教学楼': item.building,
      '楼层': item.floor,
      '容量': item.capacity,
      '面积': item.area,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '使用率': item.usageRate + '%'
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '教室列表')
    XLSX.writeFile(wb, `教室列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          教室管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理教室资源，查看使用情况，维护教室设施
        </p>
      </div>

      {/* 数据统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {statsCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <StatCard {...card} isDark={isDark} index={index} />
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
                    <IdcardFilled style={{ marginRight: '6px' }} />
                    教室编号
                  </span>
                </div>
                <Input
                  placeholder="请输入教室编号"
                  value={filters.classroomCode}
                  onChange={(e) => setFilters({ ...filters, classroomCode: e.target.value })}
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
                    <HomeFilled style={{ marginRight: '6px' }} />
                    教室名称
                  </span>
                </div>
                <Input
                  placeholder="请输入教室名称"
                  value={filters.name}
                  onChange={(e) => setFilters({ ...filters, name: e.target.value })}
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
                    <BuildFilled style={{ marginRight: '6px' }} />
                    教学楼
                  </span>
                </div>
                <Select
                  placeholder="请选择教学楼"
                  value={filters.building}
                  onChange={(value) => setFilters({ ...filters, building: value })}
                  options={buildingOptions}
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
                    <LayoutFilled style={{ marginRight: '6px' }} />
                    教室类型
                  </span>
                </div>
                <Select
                  placeholder="请选择类型"
                  value={filters.type}
                  onChange={(value) => setFilters({ ...filters, type: value })}
                  options={typeOptions}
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
            新增教室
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
              <HomeFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑教室' : '新增教室'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改教室信息' : '录入新教室信息'}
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
                label="教室编号"
                name="classroomCode"
                rules={[{ required: true, message: '请输入教室编号' }]}
              >
                <Input placeholder="请输入教室编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="教室名称"
                name="name"
                rules={[{ required: true, message: '请输入教室名称' }]}
              >
                <Input placeholder="请输入教室名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="教室类型"
                name="type"
                rules={[{ required: true, message: '请选择教室类型' }]}
              >
                <Select placeholder="请选择类型" options={typeOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="教学楼"
                name="building"
                rules={[{ required: true, message: '请选择教学楼' }]}
              >
                <Select placeholder="请选择教学楼" options={buildingOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="楼层"
                name="floor"
                rules={[{ required: true, message: '请选择楼层' }]}
              >
                <Select placeholder="请选择楼层" options={floorOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="容量"
                name="capacity"
                rules={[{ required: true, message: '请输入容量' }]}
              >
                <Input type="number" placeholder="请输入容量" suffix="人" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="面积"
                name="area"
                rules={[{ required: true, message: '请输入面积' }]}
              >
                <Input type="number" placeholder="请输入面积" suffix="㎡" />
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
                教室详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看教室完整信息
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
            {/* 教室基本信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '12px',
                  background: currentRecord.type === 'normal' ? '#6366F1' : 
                             currentRecord.type === 'multimedia' ? '#10B981' : 
                             currentRecord.type === 'lab' ? '#F59E0B' : 
                             currentRecord.type === 'computer' ? '#3B82F6' : '#EC4899',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  color: '#fff'
                }}>
                  {currentRecord.type === 'normal' ? <HomeFilled /> : 
                   currentRecord.type === 'multimedia' ? <VideoCameraFilled /> : 
                   currentRecord.type === 'lab' ? <ExperimentFilled /> : 
                   currentRecord.type === 'computer' ? <DesktopOutlined /> : <TeamOutlined />}
                </div>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.name}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary, fontFamily: 'monospace' }}>
                    {currentRecord.classroomCode}
                  </div>
                </div>
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      教室类型
                    </div>
                    <div>
                      {(() => {
                        const typeMap = {
                          'normal': { text: '普通教室', color: '#6366F1' },
                          'multimedia': { text: '多媒体教室', color: '#10B981' },
                          'lab': { text: '实验室', color: '#F59E0B' },
                          'computer': { text: '机房', color: '#3B82F6' },
                          'lecture': { text: '阶梯教室', color: '#EC4899' }
                        }
                        const config = typeMap[currentRecord.type]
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
                      所在位置
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.building} {currentRecord.floor}层
                    </div>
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
                          'available': { text: '空闲', color: '#10B981' },
                          'in_use': { text: '使用中', color: '#F59E0B' },
                          'maintenance': { text: '维护中', color: '#EF4444' },
                          'reserved': { text: '已预约', color: '#6366F1' }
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
                      容量
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.capacity} 人
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      面积
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.area} ㎡
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      使用率
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.usageRate}%
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 设备配置 */}
            {currentRecord.equipment && currentRecord.equipment.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <ToolFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                  设备配置
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {currentRecord.equipment.map((item, index) => (
                    <Tag key={index} color="blue" style={{ borderRadius: '4px', padding: '4px 12px' }}>
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {/* 教室描述 */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                <ProfileFilled style={{ marginRight: '8px', color: '#10B981' }} />
                教室简介
              </h4>
              <p style={{ color: theme.text.secondary, lineHeight: 1.8 }}>
                {currentRecord.description}
              </p>
            </div>

            {/* 今日课表 */}
            {currentRecord.schedule && currentRecord.schedule.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <ScheduleFilled style={{ marginRight: '8px', color: '#F59E0B' }} />
                  今日课表
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {currentRecord.schedule.map((item, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '12px 16px',
                      background: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)',
                      borderRadius: '8px'
                    }}>
                      <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#6366F1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        color: '#fff',
                        fontWeight: 600
                      }}>
                        {index + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500, color: theme.text.primary }}>{item.course}</div>
                        <div style={{ fontSize: '13px', color: theme.text.secondary }}>{item.teacher}</div>
                      </div>
                      <div style={{ fontSize: '13px', color: theme.text.secondary }}>{item.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 维护记录 */}
            {currentRecord.maintenanceHistory && currentRecord.maintenanceHistory.length > 0 && (
              <div>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  <ToolFilled style={{ marginRight: '8px', color: '#EF4444' }} />
                  维护记录
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {currentRecord.maintenanceHistory.map((record, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                      borderRadius: '8px'
                    }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: record.status === 'completed' ? '#10B981' : '#F59E0B'
                      }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500, color: theme.text.primary }}>{record.content}</div>
                        <div style={{ fontSize: '13px', color: theme.text.secondary }}>{record.date}</div>
                      </div>
                      <Tag color={record.status === 'completed' ? 'success' : 'warning'} style={{ borderRadius: '4px' }}>
                        {record.status === 'completed' ? '已完成' : '进行中'}
                      </Tag>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ClassroomManagement