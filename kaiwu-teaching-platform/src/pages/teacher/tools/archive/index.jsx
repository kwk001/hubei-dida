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
  Divider,
  Tabs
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
  FileSearchOutlined,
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
  ReconciliationOutlined,
  AccountBookOutlined,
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
  BarChartOutlined,
  AreaChartOutlined,
  DotChartOutlined,
  ColumnHeightOutlined,
  ColumnWidthOutlined,
  ToolFilled,
  BarcodeOutlined,
  TagsFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { TextArea } = Input
const { TabPane } = Tabs

const ToolArchive = () => {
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
    toolCode: '',
    toolName: '',
    category: undefined,
    status: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalTools = useAnimatedNumber(0)
  const animatedInUse = useAnimatedNumber(0)
  const animatedInStock = useAnimatedNumber(0)
  const animatedScrapped = useAnimatedNumber(0)

  // 模拟数据
  const mockData = [
    {
      key: '1',
      toolCode: 'TOOL-001',
      toolName: '数控车刀-外圆刀',
      category: '车削刀具',
      specification: '20×20×150mm',
      material: '硬质合金',
      manufacturer: '山特维克',
      status: 'in_use',
      location: '数控车床-01',
      quantity: 5,
      minStock: 3,
      createTime: '2024-01-15',
      updateTime: '2024-03-15',
      updater: '张三',
      description: '用于外圆车削加工',
      image: 'https://via.placeholder.com/100',
      price: 280,
      unit: '把',
      lifespan: 120,
      usedHours: 45,
      maintenanceCount: 2,
      lastMaintenance: '2024-03-01',
      nextMaintenance: '2024-04-01',
      supplier: '山特维克刀具公司',
      contact: '13800138001',
      warranty: 12,
      purchaseDate: '2024-01-15',
      attachments: ['说明书.pdf', '合格证.pdf']
    },
    {
      key: '2',
      toolCode: 'TOOL-002',
      toolName: '立铣刀-4刃',
      category: '铣削刀具',
      specification: 'Φ12×75mm',
      material: '高速钢',
      manufacturer: 'OSG',
      status: 'in_stock',
      location: '刀具仓库-A区',
      quantity: 12,
      minStock: 5,
      createTime: '2024-02-01',
      updateTime: '2024-03-10',
      updater: '李四',
      description: '4刃立铣刀，用于精加工',
      image: 'https://via.placeholder.com/100',
      price: 156,
      unit: '把',
      lifespan: 80,
      usedHours: 0,
      maintenanceCount: 0,
      lastMaintenance: null,
      nextMaintenance: null,
      supplier: 'OSG中国',
      contact: '13800138002',
      warranty: 6,
      purchaseDate: '2024-02-01',
      attachments: ['说明书.pdf']
    },
    {
      key: '3',
      toolCode: 'TOOL-003',
      toolName: '钻头-麻花钻',
      category: '孔加工刀具',
      specification: 'Φ8×100mm',
      material: '高速钢',
      manufacturer: '博世',
      status: 'in_use',
      location: '钻床-02',
      quantity: 8,
      minStock: 5,
      createTime: '2024-01-20',
      updateTime: '2024-03-12',
      updater: '王五',
      description: '标准麻花钻',
      image: 'https://via.placeholder.com/100',
      price: 45,
      unit: '把',
      lifespan: 60,
      usedHours: 32,
      maintenanceCount: 1,
      lastMaintenance: '2024-02-20',
      nextMaintenance: '2024-03-20',
      supplier: '博世工具',
      contact: '13800138003',
      warranty: 3,
      purchaseDate: '2024-01-20',
      attachments: []
    },
    {
      key: '4',
      toolCode: 'TOOL-004',
      toolName: '丝锥-M12',
      category: '螺纹刀具',
      specification: 'M12×1.75',
      material: '高速钢',
      manufacturer: '瓦尔特',
      status: 'scrapped',
      location: '报废区',
      quantity: 0,
      minStock: 2,
      createTime: '2023-12-01',
      updateTime: '2024-03-01',
      updater: '赵六',
      description: '机用丝锥，已报废',
      image: 'https://via.placeholder.com/100',
      price: 89,
      unit: '把',
      lifespan: 50,
      usedHours: 52,
      maintenanceCount: 3,
      lastMaintenance: '2024-02-15',
      nextMaintenance: null,
      supplier: '瓦尔特刀具',
      contact: '13800138004',
      warranty: 6,
      purchaseDate: '2023-12-01',
      attachments: ['报废申请.pdf']
    },
    {
      key: '5',
      toolCode: 'TOOL-005',
      toolName: '镗刀-微调精镗',
      category: '镗削刀具',
      specification: 'Φ20-50mm',
      material: '硬质合金',
      manufacturer: '肯纳',
      status: 'in_stock',
      location: '刀具仓库-B区',
      quantity: 3,
      minStock: 2,
      createTime: '2024-02-15',
      updateTime: '2024-03-08',
      updater: '张三',
      description: '微调精镗刀头',
      image: 'https://via.placeholder.com/100',
      price: 1280,
      unit: '把',
      lifespan: 200,
      usedHours: 0,
      maintenanceCount: 0,
      lastMaintenance: null,
      nextMaintenance: null,
      supplier: '肯纳金属',
      contact: '13800138005',
      warranty: 12,
      purchaseDate: '2024-02-15',
      attachments: ['说明书.pdf', '合格证.pdf', '检测报告.pdf']
    }
  ]

  const [data, setData] = useState(mockData)

  // 动画效果
  useEffect(() => {
    const stats = {
      totalTools: data.length,
      inUse: data.filter(item => item.status === 'in_use').length,
      inStock: data.filter(item => item.status === 'in_stock').length,
      scrapped: data.filter(item => item.status === 'scrapped').length
    }

    const duration = 1500
    const steps = 30
    const interval = duration / steps
    let step = 0

    const timer = setInterval(() => {
      step++
      const progress = step / steps
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)

      setAnimatedStats({
        totalTools: Math.floor(stats.totalTools * easeOutQuart),
        inUse: Math.floor(stats.inUse * easeOutQuart),
        inStock: Math.floor(stats.inStock * easeOutQuart),
        scrapped: Math.floor(stats.scrapped * easeOutQuart)
      })

      if (step >= steps) {
        clearInterval(timer)
        setAnimatedStats(stats)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [data])

  // 状态选项
  const statusOptions = [
    { value: 'in_use', label: '使用中', color: '#1890ff' },
    { value: 'in_stock', label: '在库', color: '#52c41a' },
    { value: 'scrapped', label: '已报废', color: '#ff4d4f' }
  ]

  // 类别选项
  const categoryOptions = [
    { value: '车削刀具', label: '车削刀具' },
    { value: '铣削刀具', label: '铣削刀具' },
    { value: '孔加工刀具', label: '孔加工刀具' },
    { value: '螺纹刀具', label: '螺纹刀具' },
    { value: '镗削刀具', label: '镗削刀具' }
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
      key: 'toolCode',
      fixed: 'left',
      width: 120,
      render: (text) => (
        <span className="font-mono font-medium" style={{ color: '#1890ff' }}>
          {text}
        </span>
      )
    },
    {
      title: '刀具名称',
      dataIndex: 'toolName',
      key: 'toolName',
      fixed: 'left',
      width: 180
    },
    {
      title: '类别',
      dataIndex: 'category',
      key: 'category',
      width: 120,
      render: (text) => (
        <Tag icon={<ToolFilled />} color="blue">
          {text}
        </Tag>
      )
    },
    {
      title: '规格型号',
      dataIndex: 'specification',
      key: 'specification',
      width: 140
    },
    {
      title: '材质',
      dataIndex: 'material',
      key: 'material',
      width: 100
    },
    {
      title: '制造商',
      dataIndex: 'manufacturer',
      key: 'manufacturer',
      width: 120
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const option = statusOptions.find(opt => opt.value === status)
        return (
          <Tag
            icon={status === 'in_use' ? <CheckCircleFilled /> : status === 'in_stock' ? <InboxOutlined /> : <CloseCircleFilled />}
            color={option?.color}
          >
            {option?.label}
          </Tag>
        )
      }
    },
    {
      title: '存放位置',
      dataIndex: 'location',
      key: 'location',
      width: 140
    },
    {
      title: '库存数量',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
      render: (text, record) => (
        <span style={{ color: text <= record.minStock ? '#ff4d4f' : '#52c41a', fontWeight: 600 }}>
          {text}
        </span>
      )
    },
    {
      title: '安全库存',
      dataIndex: 'minStock',
      key: 'minStock',
      width: 100
    },
    {
      title: '更新人',
      dataIndex: 'updater',
      key: 'updater',
      width: 100
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 120
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      width: 180,
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            className="action-btn-view"
          >
            查看
          </Button>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            className="action-btn-edit"
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除"
            description="确定要删除这条刀具档案吗？"
            onConfirm={() => handleDelete(record.key)}
            okText="确认"
            cancelText="取消"
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              className="action-btn-delete"
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 筛选数据
  const filteredData = data.filter(item => {
    const matchSearch = !searchText ||
      item.toolName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.toolCode.toLowerCase().includes(searchText.toLowerCase())
    const matchCode = !filters.toolCode || item.toolCode.toLowerCase().includes(filters.toolCode.toLowerCase())
    const matchName = !filters.toolName || item.toolName.toLowerCase().includes(filters.toolName.toLowerCase())
    const matchCategory = !filters.category || item.category === filters.category
    const matchStatus = !filters.status || item.status === filters.status
    const matchDate = !filters.dateRange ||
      (dayjs(item.updateTime).isAfter(filters.dateRange[0]) &&
       dayjs(item.updateTime).isBefore(filters.dateRange[1]))

    return matchSearch && matchCode && matchName && matchCategory && matchStatus && matchDate
  })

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
      ...record,
      dateRange: record.purchaseDate ? [dayjs(record.purchaseDate), dayjs(record.purchaseDate)] : null
    })
    setIsModalOpen(true)
  }

  // 处理删除
  const handleDelete = (key) => {
    setData(data.filter(item => item.key !== key))
    message.success('删除成功')
  }

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedRows.length === 0) {
      message.warning('请先选择要删除的记录')
      return
    }
    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRows.length} 条记录吗？`,
      onOk: () => {
        setData(data.filter(item => !selectedRows.includes(item.key)))
        setSelectedRows([])
        message.success('批量删除成功')
      }
    })
  }

  // 处理新增
  const handleAdd = () => {
    setIsEditMode(false)
    setCurrentRecord(null)
    form.resetFields()
    setIsModalOpen(true)
  }

  // 处理表单提交
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      if (isEditMode) {
        setData(data.map(item =>
          item.key === currentRecord.key
            ? { ...item, ...values, updateTime: dayjs().format('YYYY-MM-DD') }
            : item
        ))
        message.success('编辑成功')
      } else {
        const newRecord = {
          key: Date.now().toString(),
          ...values,
          createTime: dayjs().format('YYYY-MM-DD'),
          updateTime: dayjs().format('YYYY-MM-DD'),
          updater: '当前用户'
        }
        setData([...data, newRecord])
        message.success('新增成功')
      }
      setIsModalOpen(false)
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const template = [
      {
        刀具编号: 'TOOL-XXX',
        刀具名称: '示例刀具',
        类别: '车削刀具',
        规格型号: '20×20×150mm',
        材质: '硬质合金',
        制造商: '山特维克',
        状态: 'in_stock',
        存放位置: '刀具仓库-A区',
        库存数量: 10,
        安全库存: 5,
        单价: 100,
        单位: '把',
        使用寿命: 100,
        供应商: '供应商名称',
        联系方式: '13800138000',
        保修期: 12,
        购买日期: '2024-01-01',
        描述: '刀具描述'
      }
    ]

    const ws = XLSX.utils.json_to_sheet(template)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具档案模板')
    XLSX.writeFile(wb, '刀具档案导入模板.xlsx')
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
    const exportData = filteredData.map(item => ({
      刀具编号: item.toolCode,
      刀具名称: item.toolName,
      类别: item.category,
      规格型号: item.specification,
      材质: item.material,
      制造商: item.manufacturer,
      状态: statusOptions.find(opt => opt.value === item.status)?.label,
      存放位置: item.location,
      库存数量: item.quantity,
      安全库存: item.minStock,
      更新人: item.updater,
      更新时间: item.updateTime,
      描述: item.description
    }))

    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具档案')
    XLSX.writeFile(wb, `刀具档案_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows,
    onChange: (selectedRowKeys) => {
      setSelectedRows(selectedRowKeys)
    }
  }

  // 统计卡片数据
  const statCards = [
    {
      title: '刀具总数',
      value: animatedStats.totalTools,
      icon: <ToolFilled style={{ fontSize: 32, color: '#1890ff' }} />,
      trend: 12,
      trendUp: true,
      gradient: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)'
    },
    {
      title: '使用中',
      value: animatedStats.inUse,
      icon: <CheckCircleFilled style={{ fontSize: 32, color: '#52c41a' }} />,
      trend: 8,
      trendUp: true,
      gradient: 'linear-gradient(135deg, #52c41a 0%, #95de64 100%)'
    },
    {
      title: '在库',
      value: animatedStats.inStock,
      icon: <InboxOutlined style={{ fontSize: 32, color: '#faad14' }} />,
      trend: -3,
      trendUp: false,
      gradient: 'linear-gradient(135deg, #faad14 0%, #ffc53d 100%)'
    },
    {
      title: '已报废',
      value: animatedStats.scrapped,
      icon: <CloseCircleFilled style={{ fontSize: 32, color: '#ff4d4f' }} />,
      trend: 2,
      trendUp: true,
      gradient: 'linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)'
    }
  ]

  return (
    <div className="page-container" style={{ padding: '24px' }}>
      {/* 页面标题 */}
      <div className="page-header" style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>刀具档案</h1>
        <p style={{ color: isDark ? '#999' : '#666' }}>管理所有刀具的基础信息、库存状态和生命周期</p>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {statCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card
              className="stat-card"
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                background: isDark ? 'rgba(255,255,255,0.05)' : '#fff',
                border: 'none',
                boxShadow: isDark
                  ? '0 4px 20px rgba(0,0,0,0.3)'
                  : '0 4px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease'
              }}
              bodyStyle={{ padding: 20 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ margin: 0, color: isDark ? '#999' : '#666', fontSize: 14 }}>{card.title}</p>
                  <p style={{
                    margin: '8px 0 0 0',
                    fontSize: 32,
                    fontWeight: 700,
                    background: card.gradient,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    {card.value}
                  </p>
                </div>
                <div style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(24,144,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {card.icon}
                </div>
              </div>
              <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{
                  color: card.trendUp ? '#52c41a' : '#ff4d4f',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  {card.trendUp ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                  {Math.abs(card.trend)}%
                </span>
                <span style={{ color: isDark ? '#666' : '#999', fontSize: 12 }}>较上月</span>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 筛选模块 */}
      <Card
        className="filter-card"
        style={{
          marginBottom: 24,
          borderRadius: 16,
          background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
          border: 'none',
          boxShadow: isDark
            ? '0 4px 20px rgba(0,0,0,0.2)'
            : '0 4px 20px rgba(0,0,0,0.06)'
        }}
        bodyStyle={{ padding: '20px 24px' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: filterExpanded ? 20 : 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FilterOutlined style={{ color: '#1890ff', fontSize: 18 }} />
            <span style={{ fontSize: 16, fontWeight: 600 }}>筛选条件</span>
          </div>
          <Button
            type="link"
            onClick={() => setFilterExpanded(!filterExpanded)}
            style={{ padding: 0 }}
          >
            {filterExpanded ? <><UpOutlined /> 收起</> : <><DownOutlined /> 展开</>}
          </Button>
        </div>

        {filterExpanded && (
          <div style={{ marginTop: 20 }}>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} lg={8} xl={6}>
                <div style={{ marginBottom: 8, color: isDark ? '#999' : '#666', fontSize: 13 }}>刀具编号</div>
                <Input
                  placeholder="请输入刀具编号"
                  value={filters.toolCode}
                  onChange={(e) => setFilters({ ...filters, toolCode: e.target.value })}
                  prefix={<BarcodeOutlined style={{ color: isDark ? '#666' : '#999' }} />}
                  style={{
                    borderRadius: 8,
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#f5f5f5',
                    border: 'none'
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={8} xl={6}>
                <div style={{ marginBottom: 8, color: isDark ? '#999' : '#666', fontSize: 13 }}>刀具名称</div>
                <Input
                  placeholder="请输入刀具名称"
                  value={filters.toolName}
                  onChange={(e) => setFilters({ ...filters, toolName: e.target.value })}
                  prefix={<ToolFilled style={{ color: isDark ? '#666' : '#999' }} />}
                  style={{
                    borderRadius: 8,
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#f5f5f5',
                    border: 'none'
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={8} xl={6}>
                <div style={{ marginBottom: 8, color: isDark ? '#999' : '#666', fontSize: 13 }}>类别</div>
                <Select
                  placeholder="请选择类别"
                  value={filters.category}
                  onChange={(value) => setFilters({ ...filters, category: value })}
                  options={categoryOptions}
                  allowClear
                  style={{ width: '100%' }}
                  suffixIcon={<TagsFilled style={{ color: isDark ? '#666' : '#999' }} />}
                />
              </Col>
              <Col xs={24} sm={12} lg={8} xl={6}>
                <div style={{ marginBottom: 8, color: isDark ? '#999' : '#666', fontSize: 13 }}>状态</div>
                <Select
                  placeholder="请选择状态"
                  value={filters.status}
                  onChange={(value) => setFilters({ ...filters, status: value })}
                  options={statusOptions}
                  allowClear
                  style={{ width: '100%' }}
                  suffixIcon={<CheckCircleFilled style={{ color: isDark ? '#666' : '#999' }} />}
                />
              </Col>
              <Col xs={24} sm={12} lg={8} xl={6}>
                <div style={{ marginBottom: 8, color: isDark ? '#999' : '#666', fontSize: 13 }}>更新时间</div>
                <RangePicker
                  value={filters.dateRange}
                  onChange={(dates) => setFilters({ ...filters, dateRange: dates })}
                  style={{ width: '100%' }}
                />
              </Col>
            </Row>
            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <Button
                type="primary"
                icon={<SearchOutlined />}
                onClick={() => {}}
                className="glow-button-primary"
                style={{
                  height: 40,
                  padding: '0 32px',
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 500
                }}
              >
                查询
              </Button>
              <Button
                style={{ marginLeft: 12, height: 40, padding: '0 24px', borderRadius: 8 }}
                onClick={() => setFilters({
                  toolCode: '',
                  toolName: '',
                  category: undefined,
                  status: undefined,
                  dateRange: null
                })}
              >
                重置
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* 数据表格 */}
      <Card
        className="table-card"
        style={{
          borderRadius: 16,
          background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
          border: 'none',
          boxShadow: isDark
            ? '0 4px 20px rgba(0,0,0,0.2)'
            : '0 4px 20px rgba(0,0,0,0.06)'
        }}
        bodyStyle={{ padding: 0 }}
      >
        {/* 表格操作栏 */}
        <div style={{
          padding: '16px 24px',
          borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#f0f0f0'}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12
        }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAdd}
              className="glow-button-primary"
              style={{ borderRadius: 8 }}
            >
              新增刀具
            </Button>
            {selectedRows.length > 0 && (
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={handleBatchDelete}
                style={{ borderRadius: 8 }}
              >
                批量删除 ({selectedRows.length})
              </Button>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button
              icon={<DownloadOutlined />}
              onClick={handleDownloadTemplate}
              style={{ borderRadius: 8 }}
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
                style={{ borderRadius: 8 }}
              >
                批量导入
              </Button>
            </Upload>
            <Button
              icon={<ExportOutlined />}
              onClick={handleExport}
              style={{ borderRadius: 8 }}
            >
              批量导出
            </Button>
            <Input.Search
              placeholder="搜索刀具名称/编号"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 220 }}
              allowClear
            />
          </div>
        </div>

        {/* 表格 */}
        <div style={{ padding: 20 }}>
          <Table
            rowSelection={rowSelection}
            columns={columns}
            dataSource={filteredData}
            rowKey="key"
            scroll={{ x: 1500 }}
            pagination={{
              total: filteredData.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total) => `共 ${total} 条记录`
            }}
            loading={loading}
          />
        </div>
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={isEditMode ? '编辑刀具' : '新增刀具'}
        open={isModalOpen}
        onOk={handleSubmit}
        onCancel={() => setIsModalOpen(false)}
        width={800}
        bodyStyle={{ maxHeight: '60vh', overflow: 'auto' }}
      >
        <Form
          form={form}
          layout="vertical"
          style={{ marginTop: 20 }}
        >
          <Tabs defaultActiveKey="1">
            <TabPane tab="基本信息" key="1">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="toolCode"
                    label="刀具编号"
                    rules={[{ required: true, message: '请输入刀具编号' }]}
                  >
                    <Input prefix={<BarcodeOutlined />} placeholder="请输入刀具编号" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="toolName"
                    label="刀具名称"
                    rules={[{ required: true, message: '请输入刀具名称' }]}
                  >
                    <Input prefix={<ToolFilled />} placeholder="请输入刀具名称" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="category"
                    label="类别"
                    rules={[{ required: true, message: '请选择类别' }]}
                  >
                    <Select
                      placeholder="请选择类别"
                      options={categoryOptions}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="specification"
                    label="规格型号"
                    rules={[{ required: true, message: '请输入规格型号' }]}
                  >
                    <Input placeholder="请输入规格型号" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="material"
                    label="材质"
                    rules={[{ required: true, message: '请输入材质' }]}
                  >
                    <Input placeholder="请输入材质" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="manufacturer"
                    label="制造商"
                    rules={[{ required: true, message: '请输入制造商' }]}
                  >
                    <Input placeholder="请输入制造商" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="status"
                    label="状态"
                    rules={[{ required: true, message: '请选择状态' }]}
                  >
                    <Select
                      placeholder="请选择状态"
                      options={statusOptions}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="location"
                    label="存放位置"
                    rules={[{ required: true, message: '请输入存放位置' }]}
                  >
                    <Input placeholder="请输入存放位置" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="quantity"
                    label="库存数量"
                    rules={[{ required: true, message: '请输入库存数量' }]}
                  >
                    <Input type="number" placeholder="请输入库存数量" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="minStock"
                    label="安全库存"
                    rules={[{ required: true, message: '请输入安全库存' }]}
                  >
                    <Input type="number" placeholder="请输入安全库存" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    name="description"
                    label="描述"
                  >
                    <TextArea rows={3} placeholder="请输入描述" />
                  </Form.Item>
                </Col>
              </Row>
            </TabPane>
            <TabPane tab="采购信息" key="2">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="price"
                    label="单价"
                    rules={[{ required: true, message: '请输入单价' }]}
                  >
                    <Input type="number" prefix="¥" placeholder="请输入单价" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="unit"
                    label="单位"
                    rules={[{ required: true, message: '请输入单位' }]}
                  >
                    <Input placeholder="请输入单位" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="supplier"
                    label="供应商"
                  >
                    <Input placeholder="请输入供应商" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="contact"
                    label="联系方式"
                  >
                    <Input placeholder="请输入联系方式" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="warranty"
                    label="保修期(月)"
                  >
                    <Input type="number" placeholder="请输入保修期" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="purchaseDate"
                    label="购买日期"
                  >
                    <DatePicker style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
              </Row>
            </TabPane>
            <TabPane tab="使用信息" key="3">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="lifespan"
                    label="使用寿命(小时)"
                  >
                    <Input type="number" placeholder="请输入使用寿命" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="usedHours"
                    label="已使用时长(小时)"
                  >
                    <Input type="number" placeholder="请输入已使用时长" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="maintenanceCount"
                    label="维护次数"
                  >
                    <Input type="number" placeholder="请输入维护次数" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="lastMaintenance"
                    label="上次维护"
                  >
                    <DatePicker style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="nextMaintenance"
                    label="下次维护"
                  >
                    <DatePicker style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
              </Row>
            </TabPane>
          </Tabs>
        </Form>
      </Modal>

      {/* 详情弹窗 */}
      <Modal
        title="刀具详情"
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
          <div style={{ marginTop: 20 }}>
            <Tabs defaultActiveKey="1">
              <TabPane tab="基本信息" key="1">
                <Row gutter={[24, 16]}>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>刀具编号</div>
                      <div style={{ fontSize: 16, fontWeight: 600, color: '#1890ff' }}>{currentRecord.toolCode}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>刀具名称</div>
                      <div style={{ fontSize: 16, fontWeight: 500 }}>{currentRecord.toolName}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>类别</div>
                      <Tag icon={<ToolFilled />} color="blue">{currentRecord.category}</Tag>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>规格型号</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.specification}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>材质</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.material}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>制造商</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.manufacturer}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>状态</div>
                      <Tag
                        icon={currentRecord.status === 'in_use' ? <CheckCircleFilled /> : currentRecord.status === 'in_stock' ? <InboxOutlined /> : <CloseCircleFilled />}
                        color={statusOptions.find(opt => opt.value === currentRecord.status)?.color}
                      >
                        {statusOptions.find(opt => opt.value === currentRecord.status)?.label}
                      </Tag>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>存放位置</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.location}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>库存数量</div>
                      <div style={{ fontSize: 14, color: currentRecord.quantity <= currentRecord.minStock ? '#ff4d4f' : '#52c41a', fontWeight: 600 }}>
                        {currentRecord.quantity}
                      </div>
                    </div>
                  </Col>
                  <Col span={24}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>描述</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.description || '暂无描述'}</div>
                    </div>
                  </Col>
                </Row>
              </TabPane>
              <TabPane tab="采购信息" key="2">
                <Row gutter={[24, 16]}>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>单价</div>
                      <div style={{ fontSize: 16, fontWeight: 600, color: '#52c41a' }}>¥{currentRecord.price}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>单位</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.unit}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>供应商</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.supplier || '-'}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>联系方式</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.contact || '-'}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>保修期</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.warranty ? `${currentRecord.warranty}个月` : '-'}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>购买日期</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.purchaseDate || '-'}</div>
                    </div>
                  </Col>
                </Row>
              </TabPane>
              <TabPane tab="使用信息" key="3">
                <Row gutter={[24, 16]}>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>使用寿命</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.lifespan ? `${currentRecord.lifespan}小时` : '-'}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>已使用时长</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.usedHours ? `${currentRecord.usedHours}小时` : '-'}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>剩余寿命</div>
                      <div style={{ fontSize: 14, color: (currentRecord.lifespan - currentRecord.usedHours) < 20 ? '#ff4d4f' : '#52c41a' }}>
                        {currentRecord.lifespan ? `${currentRecord.lifespan - currentRecord.usedHours}小时` : '-'}
                      </div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>维护次数</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.maintenanceCount || 0}次</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>上次维护</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.lastMaintenance || '-'}</div>
                    </div>
                  </Col>
                  <Col span={8}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>下次维护</div>
                      <div style={{ fontSize: 14 }}>{currentRecord.nextMaintenance || '-'}</div>
                    </div>
                  </Col>
                  <Col span={24}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>使用寿命进度</div>
                      <Progress
                        percent={currentRecord.lifespan ? Math.round((currentRecord.usedHours / currentRecord.lifespan) * 100) : 0}
                        status={currentRecord.usedHours / currentRecord.lifespan > 0.8 ? 'exception' : 'active'}
                        strokeColor={currentRecord.usedHours / currentRecord.lifespan > 0.8 ? '#ff4d4f' : '#1890ff'}
                      />
                    </div>
                  </Col>
                </Row>
              </TabPane>
            </Tabs>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ToolArchive
