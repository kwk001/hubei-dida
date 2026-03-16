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
  DatePicker,
  Card,
  Row,
  Col,
  Popconfirm,
  Upload,
  Avatar,
  Progress,
  Statistic,
  Divider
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
  HistoryOutlined,
  UserOutlined,
  DeleteFilled,
  FileSearchOutlined,
  InboxOutlined,
  ContainerOutlined,
  ReconciliationFilled,
  AccountBookFilled,
  AlertFilled,
  SafetyCertificateFilled,
  CheckSquareFilled,
  CloseCircleFilled,
  MinusCircleFilled,
  FileDoneOutlined,
  FileProtectOutlined,
  TrophyFilled,
  StarFilled,
  DesktopOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
  PushpinOutlined,
  FlagOutlined,
  TagOutlined,
  QrcodeOutlined,
  PropertySafetyFilled,
  InsuranceFilled,
  SecurityScanFilled,
  SafetyOutlined,
  WarningOutlined,
  QuestionCircleFilled,
  CloseSquareFilled,
  CheckSquareOutlined,
  FileFilled,
  FolderFilled,
  CloudUploadOutlined,
  CloudDownloadOutlined,
  LoadingOutlined,
  ReloadOutlined,
  SyncOutlined,
  UndoOutlined,
  RedoOutlined,
  RotateLeftOutlined,
  RotateRightOutlined,
  SwapOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  LeftOutlined,
  RightOutlined,
  CaretUpFilled,
  CaretDownFilled,
  UpCircleFilled,
  DownCircleFilled,
  UpSquareFilled,
  DownSquareFilled,
  VerticalAlignTopOutlined,
  VerticalAlignMiddleOutlined,
  VerticalAlignBottomOutlined,
  BorderOutlined,
  BgColorsOutlined,
  FormatPainterFilled,
  BoldOutlined,
  ItalicOutlined,
  UnderlineOutlined,
  OrderedListOutlined,
  AlignLeftOutlined,
  AlignCenterOutlined,
  AlignRightOutlined,
  TableOutlined,
  EditFilled,
  ScissorOutlined,
  SnippetsOutlined,
  DiffFilled,
  FileAddOutlined,
  FileExcelOutlined,
  FileExclamationOutlined,
  FileImageOutlined,
  FileSyncOutlined,
  FileTextOutlined,
  FileUnknownOutlined,
  FileWordOutlined,
  FileZipOutlined,
  FileOutlined,
  FolderOutlined,
  FolderOpenOutlined,
  FolderAddOutlined,
  CloudOutlined,
  ImportOutlined,
  ShareAltOutlined,
  SendOutlined,
  MailTwoTone,
  CalculatorOutlined,
  WalletTwoTone,
  ShoppingTwoTone,
  ShoppingCartOutlined,
  StopFilled,
  PlusSquareFilled,
  MinusSquareFilled,
  PauseCircleFilled,
  PlayCircleFilled,
  FastForwardFilled,
  FastBackwardFilled,
  StepForwardFilled,
  StepBackwardFilled,
  ForwardFilled,
  BackwardFilled,
  CaretUpOutlined,
  CaretDownOutlined,
  CaretLeftOutlined,
  CaretRightOutlined,
  UpCircleOutlined,
  DownCircleOutlined,
  LeftCircleOutlined,
  RightCircleOutlined,
  UpSquareOutlined,
  DownSquareOutlined,
  LeftSquareOutlined,
  RightSquareOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  PlusCircleFilled,
  PlusCircleOutlined,
  MinusCircleOutlined,
  MinusOutlined,
  CloseOutlined,
  CheckOutlined,
  EnterOutlined,
  RollbackOutlined,
  RetweetOutlined,
  ShrinkOutlined,
  ArrowsAltOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  BorderlessTableOutlined,
  MenuOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  EllipsisOutlined,
  MoreOutlined,
  DashOutlined,
  SmallDashOutlined,
  LineOutlined,
  ApartmentOutlined,
  AppstoreAddOutlined,
  AppstoreOutlined,
  BarsOutlined,
  BlockOutlined,
  BranchesOutlined,
  CiOutlined,
  ClusterOutlined,
  CoffeeOutlined,
  CopyrightOutlined,
  CrownOutlined,
  CustomerServiceOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  DisconnectOutlined,
  DragOutlined,
  ExceptionOutlined,
  ExperimentOutlined,
  EyeInvisibleOutlined,
  FallOutlined,
  FileAddTwoTone,
  FileExcelTwoTone,
  FileExclamationTwoTone,
  FileImageTwoTone,
  FileTextTwoTone,
  FileTwoTone,
  FileUnknownTwoTone,
  FileWordTwoTone,
  FileZipTwoTone,
  FilterFilled,
  FireOutlined,
  FolderAddTwoTone,
  FolderOpenFilled,
  FolderTwoTone,
  FrownOutlined,
  FunctionOutlined,
  FundOutlined,
  GatewayOutlined,
  GiftTwoTone,
  GoldOutlined,
  GoldTwoTone,
  GroupOutlined,
  HddOutlined,
  HddTwoTone,
  HeartOutlined,
  HeartTwoTone,
  HighlightFilled,
  HighlightOutlined,
  HomeOutlined,
  HomeTwoTone,
  HourglassFilled,
  HourglassOutlined,
  HourglassTwoTone,
  IdcardFilled,
  IdcardOutlined,
  IdcardTwoTone,
  InsuranceOutlined,
  InsuranceTwoTone,
  InteractionFilled,
  InteractionOutlined,
  KeyOutlined,
  LaptopOutlined,
  LayoutFilled,
  LayoutOutlined,
  LikeOutlined,
  LikeTwoTone,
  LineChartOutlined,
  LineHeightOutlined,
  LinkOutlined,
  LockFilled,
  LockOutlined,
  MacCommandFilled,
  MacCommandOutlined,
  MailOutlined,
  ManOutlined,
  MedicineBoxOutlined,
  MedicineBoxTwoTone,
  MehOutlined,
  MehTwoTone,
  MergeCellsOutlined,
  MessageOutlined,
  MessageTwoTone,
  MinusSquareOutlined,
  MobileOutlined,
  MobileTwoTone,
  MoneyCollectFilled,
  MoneyCollectOutlined,
  MoneyCollectTwoTone,
  MonitorOutlined,
  NodeCollapseOutlined,
  NodeExpandOutlined,
  NodeIndexOutlined,
  NotificationFilled,
  NotificationOutlined,
  NotificationTwoTone,
  NumberOutlined,
  OneToOneOutlined,
  PaperClipOutlined,
  PartitionOutlined,
  PayCircleFilled,
  PayCircleOutlined,
  PercentageOutlined,
  PhoneOutlined,
  PictureFilled,
  PictureOutlined,
  PictureTwoTone,
  PieChartOutlined,
  PieChartTwoTone,
  PlaySquareFilled,
  PlaySquareOutlined,
  PlusSquareOutlined,
  PoundCircleFilled,
  PoundCircleOutlined,
  PoundOutlined,
  PoweroffOutlined,
  PrinterOutlined,
  ProfileOutlined,
  ProfileTwoTone,
  ProjectFilled,
  ProjectOutlined,
  ProjectTwoTone,
  PropertySafetyOutlined,
  PropertySafetyTwoTone,
  PullRequestOutlined,
  QuestionCircleOutlined,
  QuestionCircleTwoTone,
  QuestionOutlined,
  RadarChartOutlined,
  RadiusBottomleftOutlined,
  RadiusBottomrightOutlined,
  RadiusSettingOutlined,
  RadiusUpleftOutlined,
  RadiusUprightOutlined,
  ReadFilled,
  ReadOutlined,
  ReconciliationOutlined,
  ReconciliationTwoTone,
  RedEnvelopeOutlined,
  RedEnvelopeTwoTone,
  RedditCircleFilled,
  RedditOutlined,
  RedditSquareFilled,
  RestOutlined,
  RestTwoTone,
  RocketFilled,
  RocketOutlined,
  RocketTwoTone,
  SafetyCertificateOutlined,
  SafetyCertificateTwoTone,
  SaveOutlined,
  ScheduleFilled,
  ScheduleOutlined,
  ScheduleTwoTone,
  SecurityScanOutlined,
  SecurityScanTwoTone,
  SelectOutlined,
  SettingOutlined,
  SettingTwoTone,
  ShakeOutlined,
  ShopFilled,
  ShopOutlined,
  ShopTwoTone,
  ShoppingOutlined,
  SkinOutlined,
  SkinTwoTone,
  SkypeFilled,
  SkypeOutlined,
  SlackCircleFilled,
  SlackOutlined,
  SlackSquareFilled,
  SlidersOutlined,
  SmileOutlined,
  SmileTwoTone,
  SnippetsTwoTone,
  SolutionOutlined,
  SoundOutlined,
  SoundTwoTone,
  SplitCellsOutlined,
  StarOutlined,
  StarTwoTone,
  StopOutlined,
  StopTwoTone,
  StrikethroughOutlined,
  SubnodeOutlined,
  SwapLeftOutlined,
  SwapRightOutlined,
  SwitcherFilled,
  SwitcherOutlined,
  TabletOutlined,
  TagFilled,
  TagsOutlined,
  TaobaoCircleFilled,
  TaobaoCircleOutlined,
  TaobaoOutlined,
  TaobaoSquareFilled,
  TeamOutlined,
  ThunderboltOutlined,
  ThunderboltTwoTone,
  ToTopOutlined,
  ToolOutlined,
  ToolTwoTone,
  TrademarkCircleFilled,
  TrademarkCircleOutlined,
  TrademarkOutlined,
  TrophyOutlined,
  TrophyTwoTone,
  TwitterCircleFilled,
  TwitterOutlined,
  UngroupOutlined,
  UnlockFilled,
  UnlockOutlined,
  UsbOutlined,
  UsbTwoTone,
  UserAddOutlined,
  UserDeleteOutlined,
  UserSwitchOutlined,
  UsergroupAddOutlined,
  UsergroupDeleteOutlined,
  VerifiedOutlined,
  VerticalLeftOutlined,
  VerticalRightOutlined,
  VideoCameraAddOutlined,
  VideoCameraOutlined,
  VideoCameraTwoTone,
  WalletOutlined,
  WarningTwoTone,
  WechatFilled,
  WechatOutlined,
  WeiboCircleFilled,
  WeiboOutlined,
  WhatsAppOutlined,
  WifiOutlined,
  WindowsOutlined,
  WomanOutlined,
  YahooFilled,
  YahooOutlined,
  YoutubeFilled,
  YoutubeOutlined,
  YuqueFilled,
  YuqueOutlined,
  ZhihuCircleFilled,
  ZhihuOutlined,
  ZhihuSquareFilled,
  // 图表相关图标
  BarChartOutlined,
  AreaChartOutlined,
  DotChartOutlined,
  ColumnHeightOutlined,
  ColumnWidthOutlined,
  ToolFilled,
  SettingFilled,
  TagsFilled,
  CalendarFilled,
  PieChartFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { TextArea } = Input

const ToolStatistics = () => {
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
    toolName: '',
    category: undefined,
    status: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalTools = useAnimatedNumber(1256)
  const animatedInUse = useAnimatedNumber(486)
  const animatedInStock = useAnimatedNumber(680)
  const animatedScrapRate = useAnimatedNumber(7)

  // 目标数值
  

  

  // 刀具类别选项
  const categoryOptions = [
    { label: '铣刀', value: 'milling' },
    { label: '钻头', value: 'drill' },
    { label: '车刀', value: 'turning' },
    { label: '镗刀', value: 'boring' },
    { label: '丝锥', value: 'tap' },
    { label: '铰刀', value: 'reamer' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '使用中', value: 'in_use' },
    { label: '库存中', value: 'in_stock' },
    { label: '维修中', value: 'repairing' },
    { label: '已报废', value: 'scrapped' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '刀具总数',
      value: animatedTotalTools,
      suffix: '件',
      icon: <ToolFilled />,
      color: '#6366F1',
      trend: '+5.2%',
      trendUp: true
    },
    {
      title: '使用中',
      value: animatedInUse,
      suffix: '件',
      icon: <SettingFilled />,
      color: '#3B82F6',
      trend: '+8.1%',
      trendUp: true
    },
    {
      title: '库存中',
      value: animatedInStock,
      suffix: '件',
      icon: <InboxOutlined />,
      color: '#10B981',
      trend: '+3.5%',
      trendUp: true
    },
    {
      title: '报废率',
      value: animatedScrapRate,
      suffix: '%',
      icon: <DeleteFilled />,
      color: '#EF4444',
      trend: '-1.2%',
      trendUp: false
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
      title: '刀具编号',
      dataIndex: 'toolCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '刀具名称',
      dataIndex: 'toolName',
      width: 180,
      render: (text) => (
        <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '类别',
      dataIndex: 'category',
      width: 100,
      render: (text) => {
        const categoryMap = {
          'milling': { text: '铣刀', color: '#6366F1' },
          'drill': { text: '钻头', color: '#3B82F6' },
          'turning': { text: '车刀', color: '#10B981' },
          'boring': { text: '镗刀', color: '#F59E0B' },
          'tap': { text: '丝锥', color: '#EF4444' },
          'reamer': { text: '铰刀', color: '#8B5CF6' }
        }
        const config = categoryMap[text] || { text: '其他', color: '#6B7280' }
        return (
          <Tag color={config.color} style={{ borderRadius: '4px' }}>
            {config.text}
          </Tag>
        )
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'in_use': { text: '使用中', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)' },
          'in_stock': { text: '库存中', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'repairing': { text: '维修中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          'scrapped': { text: '已报废', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
        }
        const config = statusMap[status] || statusMap['in_stock']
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
      title: '使用次数',
      dataIndex: 'usageCount',
      width: 100,
      align: 'center',
      render: (text) => (
        <span style={{ fontWeight: 600, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '累计工时',
      dataIndex: 'totalHours',
      width: 100,
      render: (text) => (
        <span style={{ color: theme.text.secondary }}>{text}h</span>
      )
    },
    {
      title: '使用寿命',
      dataIndex: 'lifeProgress',
      width: 140,
      render: (progress) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Progress
            percent={progress}
            size="small"
            strokeColor={progress > 80 ? '#EF4444' : progress > 50 ? '#F59E0B' : '#10B981'}
            style={{ flex: 1 }}
          />
          <span style={{ fontSize: '12px', color: theme.text.secondary, minWidth: '32px' }}>
            {progress}%
          </span>
        </div>
      )
    },
    {
      title: '最后使用',
      dataIndex: 'lastUsed',
      width: 120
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
            description="确定要删除这条统计记录吗？"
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
      toolCode: 'TOOL-001',
      toolName: '硬质合金铣刀 Φ10',
      category: 'milling',
      status: 'in_use',
      usageCount: 156,
      totalHours: 312,
      lifeProgress: 65,
      lastUsed: '2026-03-15',
      location: '加工中心-A1',
      operator: '张三',
      maintenanceCount: 3,
      scrapDate: null
    },
    {
      key: '2',
      toolCode: 'TOOL-015',
      toolName: '钻头套装 HSS',
      category: 'drill',
      status: 'in_stock',
      usageCount: 89,
      totalHours: 178,
      lifeProgress: 45,
      lastUsed: '2026-03-10',
      location: '刀具库-B区',
      operator: null,
      maintenanceCount: 1,
      scrapDate: null
    },
    {
      key: '3',
      toolCode: 'TOOL-032',
      toolName: '车刀杆 20×20',
      category: 'turning',
      status: 'repairing',
      usageCount: 234,
      totalHours: 468,
      lifeProgress: 85,
      lastUsed: '2026-03-14',
      location: '维修室',
      operator: null,
      maintenanceCount: 5,
      scrapDate: null
    },
    {
      key: '4',
      toolCode: 'TOOL-058',
      toolName: '丝锥 M8',
      category: 'tap',
      status: 'in_use',
      usageCount: 67,
      totalHours: 134,
      lifeProgress: 35,
      lastUsed: '2026-03-15',
      location: '加工中心-A2',
      operator: '李四',
      maintenanceCount: 0,
      scrapDate: null
    },
    {
      key: '5',
      toolCode: 'TOOL-067',
      toolName: '铰刀 Φ12H7',
      category: 'reamer',
      status: 'scrapped',
      usageCount: 198,
      totalHours: 396,
      lifeProgress: 100,
      lastUsed: '2026-03-08',
      location: null,
      operator: null,
      maintenanceCount: 4,
      scrapDate: '2026-03-10'
    },
    {
      key: '6',
      toolCode: 'TOOL-089',
      toolName: '镗刀 BT40',
      category: 'boring',
      status: 'in_use',
      usageCount: 112,
      totalHours: 224,
      lifeProgress: 55,
      lastUsed: '2026-03-15',
      location: '加工中心-A3',
      operator: '王五',
      maintenanceCount: 2,
      scrapDate: null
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
    message.success(`已删除统计记录：${record.toolCode}`)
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
      toolName: '',
      category: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 条统计记录吗？`,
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
        刀具编号: 'TOOL-XXX',
        刀具名称: '示例刀具',
        类别: 'milling',
        状态: 'in_stock',
        使用次数: 0,
        累计工时: 0,
        使用寿命: 0
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '统计导入模板')
    XLSX.writeFile(wb, '统计导入模板.xlsx')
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
      '刀具编号': item.toolCode,
      '刀具名称': item.toolName,
      '类别': categoryOptions.find(opt => opt.value === item.category)?.label || item.category,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '使用次数': item.usageCount,
      '累计工时': item.totalHours,
      '使用寿命': item.lifeProgress + '%',
      '最后使用': item.lastUsed
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具统计')
    XLSX.writeFile(wb, `刀具统计_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          刀具统计分析
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          全面分析刀具使用情况，优化刀具管理策略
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
                    <ToolFilled style={{ marginRight: '6px' }} />
                    刀具名称
                  </span>
                </div>
                <Input
                  placeholder="请输入刀具名称"
                  value={filters.toolName}
                  onChange={(e) => setFilters({ ...filters, toolName: e.target.value })}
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
                    刀具类别
                  </span>
                </div>
                <Select
                  placeholder="请选择刀具类别"
                  value={filters.category}
                  onChange={(value) => setFilters({ ...filters, category: value })}
                  options={categoryOptions}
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
                    使用状态
                  </span>
                </div>
                <Select
                  placeholder="请选择使用状态"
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
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <CalendarFilled style={{ marginRight: '6px' }} />
                    最后使用日期
                  </span>
                </div>
                <RangePicker
                  value={filters.dateRange}
                  onChange={(dates) => setFilters({ ...filters, dateRange: dates })}
                  style={{ width: '100%' }}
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
            新增统计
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
          scroll={{ x: 1200 }}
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
              <PieChartFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑统计' : '新增统计'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改刀具统计信息' : '创建新的刀具统计'}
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
                label="刀具编号"
                name="toolCode"
                rules={[{ required: true, message: '请输入刀具编号' }]}
              >
                <Input placeholder="请输入刀具编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="刀具名称"
                name="toolName"
                rules={[{ required: true, message: '请输入刀具名称' }]}
              >
                <Input placeholder="请输入刀具名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="刀具类别"
                name="category"
                rules={[{ required: true, message: '请选择刀具类别' }]}
              >
                <Select placeholder="请选择刀具类别" options={categoryOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="使用状态"
                name="status"
                rules={[{ required: true, message: '请选择使用状态' }]}
              >
                <Select placeholder="请选择使用状态" options={statusOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="使用次数"
                name="usageCount"
                rules={[{ required: true, message: '请输入使用次数' }]}
              >
                <Input type="number" placeholder="请输入使用次数" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="累计工时"
                name="totalHours"
                rules={[{ required: true, message: '请输入累计工时' }]}
              >
                <Input type="number" placeholder="请输入累计工时" suffix="小时" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="使用寿命"
                name="lifeProgress"
                rules={[{ required: true, message: '请输入使用寿命' }]}
              >
                <Input type="number" placeholder="请输入使用寿命" suffix="%" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="最后使用日期"
                name="lastUsed"
                rules={[{ required: true, message: '请选择最后使用日期' }]}
              >
                <DatePicker style={{ width: '100%' }} />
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
                统计详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看刀具使用统计完整信息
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
            {/* 基本信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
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
                    {currentRecord.toolName}
                  </h3>
                  <p style={{
                    margin: '4px 0 0 0',
                    fontSize: '13px',
                    color: theme.text.secondary,
                    fontFamily: 'monospace'
                  }}>
                    {currentRecord.toolCode}
                  </p>
                </div>
                <Tag color={categoryOptions.find(opt => opt.value === currentRecord.category)?.color || '#6B7280'}>
                  {categoryOptions.find(opt => opt.value === currentRecord.category)?.label}
                </Tag>
              </div>

              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      使用状态
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {statusOptions.find(opt => opt.value === currentRecord.status)?.label}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      使用次数
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.usageCount} 次
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      累计工时
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.totalHours} 小时
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      最后使用
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.lastUsed}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      当前位置
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.location || '-'}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      维修次数
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.maintenanceCount} 次
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 使用寿命进度 */}
            <div style={{ marginBottom: '24px' }}>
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
                使用寿命
              </h4>
              <div style={{
                background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                borderRadius: '8px',
                padding: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: theme.text.secondary }}>已使用</span>
                  <span style={{ fontSize: '18px', fontWeight: 600, color: currentRecord.lifeProgress > 80 ? '#EF4444' : currentRecord.lifeProgress > 50 ? '#F59E0B' : '#10B981' }}>
                    {currentRecord.lifeProgress}%
                  </span>
                </div>
                <Progress
                  percent={currentRecord.lifeProgress}
                  strokeColor={currentRecord.lifeProgress > 80 ? '#EF4444' : currentRecord.lifeProgress > 50 ? '#F59E0B' : '#10B981'}
                  trailColor={isDark ? 'rgba(255,255,255,0.1)' : '#E5E7EB'}
                  strokeWidth={12}
                  showInfo={false}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px', color: theme.text.secondary }}>
                  <span>全新</span>
                  <span>报废</span>
                </div>
              </div>
            </div>

            {/* 使用统计 */}
            <Row gutter={16}>
              <Col span={12}>
                <Card style={{ background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)', border: 'none' }}>
                  <Statistic
                    title="平均每次使用时长"
                    value={Math.round(currentRecord.totalHours / currentRecord.usageCount * 10) / 10}
                    suffix="小时"
                    valueStyle={{ color: '#3B82F6' }}
                  />
                </Card>
              </Col>
              <Col span={12}>
                <Card style={{ background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)', border: 'none' }}>
                  <Statistic
                    title="使用效率"
                    value={currentRecord.lifeProgress > 0 ? Math.round(currentRecord.usageCount / currentRecord.lifeProgress * 100) : 0}
                    suffix="%"
                    valueStyle={{ color: '#10B981' }}
                  />
                </Card>
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ToolStatistics
