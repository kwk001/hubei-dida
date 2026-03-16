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
  Steps,
  Avatar,
  Divider,
  Timeline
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
  CalendarFilled,
  UserOutlined,
  ScheduleFilled,
  CompassFilled,
  AimOutlined,
  GlobalOutlined,
  RocketFilled,
  CarFilled,
  ShopFilled,
  BankFilled,
  BoxPlotFilled,
  CalculatorFilled,
  ReconciliationFilled,
  AccountBookFilled,
  AlertFilled,
  ExclamationCircleFilled,
  MinusCircleFilled,
  PlusCircleFilled,
  CheckSquareFilled,
  DeleteFilled,
  FileDoneOutlined,
  FileProtectOutlined,
  SafetyCertificateFilled,
  SecurityScanFilled,
  StopFilled,
  CloseCircleFilled,
  MinusSquareFilled,
  PlusSquareFilled,
  SwitcherFilled,
  PropertySafetyFilled,
  InsuranceFilled,
  SecurityScanOutlined,
  SafetyOutlined,
  AlertOutlined,
  WarningOutlined,
  QuestionCircleFilled,
  CloseSquareFilled,
  CheckSquareOutlined,
  FileFilled,
  FolderFilled,
  FolderOpenFilled,
  FolderAddFilled,
  CloudUploadOutlined,
  CloudDownloadOutlined,
  BugFilled,
  CodeFilled,
  WechatFilled,
  SkypeFilled,
  YoutubeFilled,
  FacebookFilled,
  LinkedinFilled,
  YahooFilled,
  CrownFilled,
  TrophyFilled,
  GiftOutlined,
  FireOutlined,
  RocketOutlined,
  ThunderboltOutlined,
  CrownOutlined,
  TrophyOutlined,
  StarFilled,
  StarOutlined,
  HeartOutlined,
  LikeOutlined,
  DislikeFilled,
  DislikeOutlined,
  MessageOutlined,
  MailOutlined,
  PhoneOutlined,
  DesktopOutlined,
  LaptopOutlined,
  PrinterOutlined,
  WifiOutlined,
  CompassOutlined,
  EnvironmentOutlined,
  PushpinOutlined,
  FlagOutlined,
  TagOutlined,
  TagsOutlined,
  QrcodeOutlined,
  CreditCardOutlined,
  WalletOutlined,
  ShoppingOutlined,
  ShoppingCartOutlined,
  GiftTwoTone,
  PropertySafetyOutlined,
  InsuranceOutlined,
  SecurityScanTwoTone,
  SafetyCertificateTwoTone,
  AlertTwoTone,
  WarningTwoTone,
  InfoCircleTwoTone,
  QuestionCircleTwoTone,
  CloseCircleTwoTone,
  CheckCircleTwoTone,
  StopTwoTone,
  PlusSquareTwoTone,
  MinusSquareTwoTone,
  CheckSquareTwoTone,
  CloseSquareTwoTone,
  ClockCircleTwoTone,
  PauseCircleTwoTone,
  PlayCircleTwoTone,
  SmileOutlined,
  FrownOutlined,
  MehOutlined,
  SmileTwoTone,
  FrownTwoTone,
  MehTwoTone,
  LoadingOutlined,
  ReloadOutlined,
  SyncOutlined,
  UndoOutlined,
  RedoOutlined,
  RotateLeftOutlined,
  RotateRightOutlined,
  SwapOutlined,
  SwapLeftOutlined,
  SwapRightOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  LeftOutlined,
  RightOutlined,
  CaretUpFilled,
  CaretDownFilled,
  CaretLeftFilled,
  CaretRightFilled,
  UpCircleFilled,
  DownCircleFilled,
  LeftCircleFilled,
  RightCircleFilled,
  UpSquareFilled,
  DownSquareFilled,
  LeftSquareFilled,
  RightSquareFilled,
  VerticalAlignTopOutlined,
  VerticalAlignMiddleOutlined,
  VerticalAlignBottomOutlined,
  ColumnWidthOutlined,
  ColumnHeightOutlined,
  LineHeightOutlined,
  BorderOutlined,
  BorderTopOutlined,
  BorderBottomOutlined,
  BorderLeftOutlined,
  BorderRightOutlined,
  BorderHorizontalOutlined,
  BorderInnerOutlined,
  BorderOuterOutlined,
  RadiusBottomleftOutlined,
  RadiusBottomrightOutlined,
  RadiusUpleftOutlined,
  RadiusUprightOutlined,
  RadiusSettingOutlined,
  BgColorsOutlined,
  FormatPainterFilled,
  FormatPainterOutlined,
  HighlightFilled,
  HighlightOutlined,
  BoldOutlined,
  ItalicOutlined,
  UnderlineOutlined,
  StrikethroughOutlined,
  OrderedListOutlined,
  AlignLeftOutlined,
  AlignCenterOutlined,
  AlignRightOutlined,
  TableOutlined,
  InsertRowAboveOutlined,
  InsertRowBelowOutlined,
  InsertRowLeftOutlined,
  InsertRowRightOutlined,
  DeleteRowOutlined,
  DeleteColumnOutlined,
  MergeCellsOutlined,
  SplitCellsOutlined,
  EditFilled,
  CopyOutlined,
  ScissorOutlined,
  SnippetsOutlined,
  DiffFilled,
  DiffOutlined,
  FileAddOutlined,
  FileExcelOutlined,
  FileExclamationOutlined,
  FileImageOutlined,
  FileMarkdownOutlined,
  FilePdfOutlined,
  FilePptOutlined,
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
  CloudSyncOutlined,
  ImportOutlined,
  ShareAltOutlined,
  SendOutlined,
  MailTwoTone,
  InboxOutlined,
  ContainerOutlined,
  ReconciliationOutlined,
  AccountBookOutlined,
  CalculatorOutlined,
  WalletTwoTone,
  ShoppingTwoTone,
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
  FileMarkdownTwoTone,
  FilePdfTwoTone,
  FilePptTwoTone,
  FileTextTwoTone,
  FileTwoTone,
  FileUnknownTwoTone,
  FileWordTwoTone,
  FileZipTwoTone,
  FilterFilled,
  FolderAddTwoTone,
  FolderTwoTone,
  FunctionOutlined,
  FundOutlined,
  FundProjectionScreenOutlined,
  FundTwoTone,
  FundViewOutlined,
  FunnelPlotFilled,
  FunnelPlotOutlined,
  GatewayOutlined,
  GifOutlined,
  GoldOutlined,
  GoldTwoTone,
  GroupOutlined,
  HddOutlined,
  HddTwoTone,
  HeartTwoTone,
  HomeOutlined,
  HomeTwoTone,
  HourglassFilled,
  HourglassOutlined,
  HourglassTwoTone,
  IdcardFilled,
  IdcardOutlined,
  IdcardTwoTone,
  InsuranceTwoTone,
  InteractionFilled,
  InteractionOutlined,
  KeyOutlined,
  LayoutFilled,
  LayoutOutlined,
  LikeTwoTone,
  LineChartOutlined,
  LinkOutlined,
  LockFilled,
  LockOutlined,
  MacCommandFilled,
  MacCommandOutlined,
  ManOutlined,
  MedicineBoxOutlined,
  MedicineBoxTwoTone,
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
  ProfileOutlined,
  ProfileTwoTone,
  ProjectFilled,
  ProjectOutlined,
  ProjectTwoTone,
  PropertySafetyTwoTone,
  PullRequestOutlined,
  QuestionCircleOutlined,
  QuestionOutlined,
  RadarChartOutlined,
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
  RocketTwoTone,
  SafetyCertificateOutlined,
  SaveOutlined,
  ScheduleOutlined,
  ScheduleTwoTone,
  SelectOutlined,
  SettingOutlined,
  SettingTwoTone,
  ShakeOutlined,
  ShopOutlined,
  ShopTwoTone,
  SkinOutlined,
  SkinTwoTone,
  SkypeOutlined,
  SlackCircleFilled,
  SlackOutlined,
  SlackSquareFilled,
  SlidersOutlined,
  SnippetsTwoTone,
  SolutionOutlined,
  SoundOutlined,
  SoundTwoTone,
  StarTwoTone,
  StopOutlined,
  SubnodeOutlined,
  SwitcherOutlined,
  TabletOutlined,
  TagFilled,
  TaobaoCircleFilled,
  TaobaoCircleOutlined,
  TaobaoOutlined,
  TaobaoSquareFilled,
  TeamOutlined,
  ThunderboltTwoTone,
  ToTopOutlined,
  ToolOutlined,
  ToolTwoTone,
  TrademarkCircleFilled,
  TrademarkCircleOutlined,
  TrademarkOutlined,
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
  WechatOutlined,
  WeiboCircleFilled,
  WeiboOutlined,
  WhatsAppOutlined,
  WindowsOutlined,
  WomanOutlined,
  YahooOutlined,
  YoutubeOutlined,
  YuqueFilled,
  YuqueOutlined,
  ZhihuCircleFilled,
  ZhihuOutlined,
  ZhihuSquareFilled,
  SettingFilled,
  ToolFilled,
  TagsFilled,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { RangePicker } = DatePicker
const { TextArea } = Input
const { Step } = Steps

const ToolScrap = () => {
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
    scrapNo: '',
    toolName: '',
    type: undefined,
    status: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalScrap = useAnimatedNumber(86)
  const animatedPending = useAnimatedNumber(12)
  const animatedApproved = useAnimatedNumber(8)
  const animatedCompleted = useAnimatedNumber(66)

  // 目标数值
  

  

  // 类型选项
  const typeOptions = [
    { label: '正常报废', value: 'normal' },
    { label: '损坏报废', value: 'damaged' },
    { label: '过期报废', value: 'expired' },
    { label: '技术淘汰', value: 'obsolete' }
  ]

  // 状态配置
  const getStatusConfig = (status) => {
    const config = {
      'pending': { text: '待审批', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ClockCircleFilled /> },
      'approved': { text: '已批准', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)', icon: <CheckCircleFilled /> },
      'rejected': { text: '已驳回', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <CloseCircleFilled /> },
      'completed': { text: '已完成', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckSquareFilled /> },
      'processing': { text: '处理中', color: '#6366F1', bg: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)', icon: <SettingFilled /> }
    }
    return config[status] || config['pending']
  }

  // 统计数据卡片
  const statsCards = [
    {
      title: '报废总数',
      value: animatedTotalScrap,
      suffix: '件',
      icon: <DeleteFilled />,
      color: '#6366F1',
      trend: '+8.2%',
      trendUp: false
    },
    {
      title: '待审批',
      value: animatedPending,
      suffix: '件',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '+15.3%',
      trendUp: true
    },
    {
      title: '已批准',
      value: animatedApproved,
      suffix: '件',
      icon: <CheckCircleFilled />,
      color: '#3B82F6',
      trend: '+5.1%',
      trendUp: true
    },
    {
      title: '已完成',
      value: animatedCompleted,
      suffix: '件',
      icon: <CheckSquareFilled />,
      color: '#10B981',
      trend: '+12.7%',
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
      title: '报废单号',
      dataIndex: 'scrapNo',
      width: 150,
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
      title: '刀具编号',
      dataIndex: 'toolCode',
      width: 140,
      render: (text) => (
        <span style={{ fontFamily: 'monospace', color: theme.text.secondary }}>{text}</span>
      )
    },
    {
      title: '报废类型',
      dataIndex: 'type',
      width: 120,
      render: (text) => {
        const typeMap = {
          'normal': { text: '正常报废', color: '#6B7280', icon: <DeleteFilled /> },
          'damaged': { text: '损坏报废', color: '#EF4444', icon: <WarningFilled /> },
          'expired': { text: '过期报废', color: '#F59E0B', icon: <ClockCircleFilled /> },
          'obsolete': { text: '技术淘汰', color: '#6366F1', icon: <ToolFilled /> }
        }
        const config = typeMap[text] || typeMap['normal']
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: config.color }}>
            {config.icon}
            <span>{config.text}</span>
          </div>
        )
      }
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      width: 80,
      align: 'center',
      render: (text) => (
        <span style={{ fontWeight: 600, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (status) => {
        const config = getStatusConfig(status)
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
            {config.icon}
            {config.text}
          </div>
        )
      }
    },
    {
      title: '申请人',
      dataIndex: 'applicant',
      width: 100,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Avatar size="small" icon={<UserOutlined />} />
          <span>{text}</span>
        </div>
      )
    },
    {
      title: '申请日期',
      dataIndex: 'applyDate',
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
            description="确定要删除这条报废记录吗？"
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
      scrapNo: 'SCR-2026-001',
      toolName: '硬质合金铣刀 Φ10',
      toolCode: 'TOOL-001',
      type: 'damaged',
      quantity: 5,
      status: 'completed',
      applicant: '张三',
      applyDate: '2026-03-15',
      reason: '刀具磨损严重，刃口崩缺，无法继续使用',
      approver: '李主管',
      approveDate: '2026-03-16',
      approveComment: '同意报废，请按规定流程处理',
      processDate: '2026-03-17',
      processBy: '王管理员'
    },
    {
      key: '2',
      scrapNo: 'SCR-2026-002',
      toolName: '钻头套装 HSS',
      toolCode: 'TOOL-015',
      type: 'expired',
      quantity: 10,
      status: 'approved',
      applicant: '李四',
      applyDate: '2026-03-14',
      reason: '存放时间过长，表面生锈，影响加工质量',
      approver: '李主管',
      approveDate: '2026-03-15',
      approveComment: '同意报废',
      processDate: null,
      processBy: null
    },
    {
      key: '3',
      scrapNo: 'SCR-2026-003',
      toolName: '车刀杆 20×20',
      toolCode: 'TOOL-032',
      type: 'obsolete',
      quantity: 3,
      status: 'pending',
      applicant: '王五',
      applyDate: '2026-03-15',
      reason: '该型号已停产，新设备无法适配',
      approver: null,
      approveDate: null,
      approveComment: null,
      processDate: null,
      processBy: null
    },
    {
      key: '4',
      scrapNo: 'SCR-2026-004',
      toolName: '丝锥 M8',
      toolCode: 'TOOL-058',
      type: 'normal',
      quantity: 20,
      status: 'processing',
      applicant: '赵六',
      applyDate: '2026-03-13',
      reason: '达到使用寿命，正常报废',
      approver: '李主管',
      approveDate: '2026-03-14',
      approveComment: '同意',
      processDate: null,
      processBy: null
    },
    {
      key: '5',
      scrapNo: 'SCR-2026-005',
      toolName: '铰刀 Φ12H7',
      toolCode: 'TOOL-067',
      type: 'damaged',
      quantity: 2,
      status: 'rejected',
      applicant: '张三',
      applyDate: '2026-03-12',
      reason: '操作不当导致损坏',
      approver: '李主管',
      approveDate: '2026-03-13',
      approveComment: '驳回，损坏原因需进一步调查',
      processDate: null,
      processBy: null
    },
    {
      key: '6',
      scrapNo: 'SCR-2026-006',
      toolName: '镗刀 BT40',
      toolCode: 'TOOL-089',
      type: 'normal',
      quantity: 1,
      status: 'completed',
      applicant: '李四',
      applyDate: '2026-03-10',
      reason: '正常磨损报废',
      approver: '李主管',
      approveDate: '2026-03-11',
      approveComment: '同意',
      processDate: '2026-03-12',
      processBy: '王管理员'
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
    message.success(`已删除报废记录：${record.scrapNo}`)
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
      scrapNo: '',
      toolName: '',
      type: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 条报废记录吗？`,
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
        报废单号: 'SCR-2026-XXX',
        刀具编号: 'TOOL-XXX',
        刀具名称: '示例刀具',
        报废类型: 'normal',
        数量: 1,
        申请人: '张三',
        报废原因: '报废原因说明'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '报废导入模板')
    XLSX.writeFile(wb, '报废导入模板.xlsx')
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
      '报废单号': item.scrapNo,
      '刀具名称': item.toolName,
      '刀具编号': item.toolCode,
      '报废类型': typeOptions.find(opt => opt.value === item.type)?.label || item.type,
      '数量': item.quantity,
      '状态': getStatusConfig(item.status).text,
      '申请人': item.applicant,
      '申请日期': item.applyDate
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具报废')
    XLSX.writeFile(wb, `刀具报废_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows.map(row => row.key),
    onChange: (_, selected) => {
      setSelectedRows(selected)
    }
  }

  // 获取审批流程步骤
  const getApprovalSteps = (record) => {
    if (!record) return []
    
    const steps = []
    
    // 申请步骤
    steps.push({
      title: '提交申请',
      description: `${record.applicant} 于 ${record.applyDate} 提交报废申请`,
      status: 'finish'
    })
    
    // 审批步骤
    if (record.status === 'pending') {
      steps.push({
        title: '等待审批',
        description: '等待主管审批',
        status: 'process'
      })
    } else if (record.status === 'rejected') {
      steps.push({
        title: '审批驳回',
        description: `${record.approver} 于 ${record.approveDate} 驳回申请\n原因：${record.approveComment}`,
        status: 'error'
      })
    } else {
      steps.push({
        title: '审批通过',
        description: `${record.approver} 于 ${record.approveDate} 批准申请\n意见：${record.approveComment}`,
        status: 'finish'
      })
      
      // 处理步骤
      if (record.status === 'approved') {
        steps.push({
          title: '等待处理',
          description: '等待仓库处理报废',
          status: 'process'
        })
      } else if (record.status === 'processing') {
        steps.push({
          title: '处理中',
          description: '正在处理报废',
          status: 'process'
        })
      } else if (record.status === 'completed') {
        steps.push({
          title: '处理完成',
          description: `${record.processBy} 于 ${record.processDate} 完成报废处理`,
          status: 'finish'
        })
      }
    }
    
    return steps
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
          刀具报废管理
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理刀具报废申请，跟踪审批流程，确保报废流程规范有序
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
                    <TagsFilled style={{ marginRight: '6px' }} />
                    报废单号
                  </span>
                </div>
                <Input
                  placeholder="请输入报废单号"
                  value={filters.scrapNo}
                  onChange={(e) => setFilters({ ...filters, scrapNo: e.target.value })}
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
                    <DeleteFilled style={{ marginRight: '6px' }} />
                    报废类型
                  </span>
                </div>
                <Select
                  placeholder="请选择报废类型"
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
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <CheckCircleFilled style={{ marginRight: '6px' }} />
                    审批状态
                  </span>
                </div>
                <Select
                  placeholder="请选择审批状态"
                  value={filters.status}
                  onChange={(value) => setFilters({ ...filters, status: value })}
                  options={[
                    { label: '待审批', value: 'pending' },
                    { label: '已批准', value: 'approved' },
                    { label: '已驳回', value: 'rejected' },
                    { label: '处理中', value: 'processing' },
                    { label: '已完成', value: 'completed' }
                  ]}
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
            新增报废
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
              <DeleteFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑报废' : '新增报废'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改报废申请信息' : '创建新的报废申请'}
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
                label="报废单号"
                name="scrapNo"
                rules={[{ required: true, message: '请输入报废单号' }]}
              >
                <Input placeholder="请输入报废单号" />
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
                label="刀具编号"
                name="toolCode"
                rules={[{ required: true, message: '请输入刀具编号' }]}
              >
                <Input placeholder="请输入刀具编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="报废类型"
                name="type"
                rules={[{ required: true, message: '请选择报废类型' }]}
              >
                <Select placeholder="请选择报废类型" options={typeOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="数量"
                name="quantity"
                rules={[{ required: true, message: '请输入数量' }]}
              >
                <Input type="number" placeholder="请输入数量" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="申请人"
                name="applicant"
                rules={[{ required: true, message: '请输入申请人' }]}
              >
                <Input placeholder="请输入申请人" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            label="报废原因"
            name="reason"
            rules={[{ required: true, message: '请输入报废原因' }]}
          >
            <TextArea rows={3} placeholder="请详细描述报废原因" />
          </Form.Item>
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
                报废详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看报废申请完整信息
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
                    {currentRecord.scrapNo} | {currentRecord.toolCode}
                  </p>
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  background: getStatusConfig(currentRecord.status).bg,
                  color: getStatusConfig(currentRecord.status).color,
                  fontSize: '14px',
                  fontWeight: 500
                }}>
                  {getStatusConfig(currentRecord.status).icon}
                  {getStatusConfig(currentRecord.status).text}
                </div>
              </div>

              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      报废类型
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {typeOptions.find(opt => opt.value === currentRecord.type)?.label}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      数量
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.quantity} 件
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      申请人
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: '6px' }} />
                      {currentRecord.applicant}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      申请日期
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.applyDate}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 审批流程 */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <HistoryOutlined style={{ color: theme.primary }} />
                审批流程
              </h4>
              <Steps
                direction="vertical"
                current={getApprovalSteps(currentRecord).length - 1}
                items={getApprovalSteps(currentRecord)}
              />
            </div>

            {/* 报废原因 */}
            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <FileTextFilled style={{ color: theme.primary }} />
                报废原因
              </h4>
              <div style={{
                background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                borderRadius: '8px',
                padding: '16px',
                color: theme.text.primary,
                fontSize: '14px',
                lineHeight: 1.6
              }}>
                {currentRecord.reason}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ToolScrap
