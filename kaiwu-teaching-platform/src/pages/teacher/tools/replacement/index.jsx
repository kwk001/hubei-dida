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
  Timeline,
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
  BarcodeOutlined,
  ToolFilled,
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

const ToolReplacement = () => {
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
    oldToolCode: '',
    newToolCode: '',
    status: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalReplacements = useAnimatedNumber(328)
  const animatedThisMonth = useAnimatedNumber(45)
  const animatedPending = useAnimatedNumber(8)
  const animatedCompleted = useAnimatedNumber(320)

  // 目标数值
  

  

  // 状态选项
  const statusOptions = [
    { label: '待更换', value: 'pending' },
    { label: '更换中', value: 'processing' },
    { label: '已完成', value: 'completed' },
    { label: '已取消', value: 'cancelled' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '更换总数',
      value: animatedTotalReplacements,
      suffix: '次',
      icon: <SyncOutlined />,
      color: '#6366F1',
      trend: '+12.5%',
      trendUp: true
    },
    {
      title: '本月更换',
      value: animatedThisMonth,
      suffix: '次',
      icon: <ClockCircleFilled />,
      color: '#3B82F6',
      trend: '+8.3%',
      trendUp: true
    },
    {
      title: '待处理',
      value: animatedPending,
      suffix: '次',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '-2.1%',
      trendUp: false
    },
    {
      title: '已完成',
      value: animatedCompleted,
      suffix: '次',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+15.2%',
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
      title: '更换单号',
      dataIndex: 'replacementNo',
      width: 150,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '旧刀具编号',
      dataIndex: 'oldToolCode',
      width: 140,
      render: (text) => (
        <span style={{ fontFamily: 'monospace', color: theme.text.secondary }}>{text}</span>
      )
    },
    {
      title: '旧刀具名称',
      dataIndex: 'oldToolName',
      width: 180,
      render: (text) => (
        <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '新刀具编号',
      dataIndex: 'newToolCode',
      width: 140,
      render: (text) => (
        <span style={{ fontFamily: 'monospace', color: theme.primary }}>{text}</span>
      )
    },
    {
      title: '新刀具名称',
      dataIndex: 'newToolName',
      width: 180,
      render: (text) => (
        <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (status) => {
        const statusMap = {
          'pending': { text: '待更换', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ClockCircleFilled /> },
          'processing': { text: '更换中', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)', icon: <SyncOutlined spin /> },
          'completed': { text: '已完成', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> },
          'cancelled': { text: '已取消', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)', icon: <CloseCircleFilled /> }
        }
        const config = statusMap[status] || statusMap['pending']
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
      width: 120,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Avatar size="small" icon={<UserOutlined />} style={{ background: theme.primary }} />
          <span style={{ color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '申请时间',
      dataIndex: 'applyTime',
      width: 160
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
            description="确定要删除这条更换记录吗？"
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
      replacementNo: 'REP-2026-001',
      oldToolCode: 'TOOL-001',
      oldToolName: '硬质合金铣刀 Φ10',
      newToolCode: 'TOOL-101',
      newToolName: '硬质合金铣刀 Φ10 (新)',
      status: 'completed',
      applicant: '张三',
      applyTime: '2026-03-15 09:30',
      approver: '王主管',
      approveTime: '2026-03-15 10:00',
      operator: '李四',
      completeTime: '2026-03-15 14:30',
      reason: '刀具磨损严重，影响加工精度',
      remark: '更换完成，新刀具已调试到位'
    },
    {
      key: '2',
      replacementNo: 'REP-2026-002',
      oldToolCode: 'TOOL-032',
      oldToolName: '车刀杆 20×20',
      newToolCode: 'TOOL-132',
      newToolName: '车刀杆 20×20 (新)',
      status: 'processing',
      applicant: '李四',
      applyTime: '2026-03-15 10:15',
      approver: '王主管',
      approveTime: '2026-03-15 10:45',
      operator: '王五',
      completeTime: null,
      reason: '刀具崩刃，需要紧急更换',
      remark: '正在更换中'
    },
    {
      key: '3',
      replacementNo: 'REP-2026-003',
      oldToolCode: 'TOOL-058',
      oldToolName: '丝锥 M8',
      newToolCode: 'TOOL-158',
      newToolName: '丝锥 M8 (新)',
      status: 'pending',
      applicant: '王五',
      applyTime: '2026-03-15 11:00',
      approver: null,
      approveTime: null,
      operator: null,
      completeTime: null,
      reason: '丝锥断裂，无法继续使用',
      remark: '等待审批'
    },
    {
      key: '4',
      replacementNo: 'REP-2026-004',
      oldToolCode: 'TOOL-089',
      oldToolName: '镗刀 BT40',
      newToolCode: 'TOOL-189',
      newToolName: '镗刀 BT40 (新)',
      status: 'completed',
      applicant: '赵六',
      applyTime: '2026-03-14 15:30',
      approver: '王主管',
      approveTime: '2026-03-14 16:00',
      operator: '张三',
      completeTime: '2026-03-14 18:00',
      reason: '刀具寿命到期',
      remark: '按计划更换完成'
    },
    {
      key: '5',
      replacementNo: 'REP-2026-005',
      oldToolCode: 'TOOL-102',
      oldToolName: '钻头 Φ5',
      newToolCode: 'TOOL-202',
      newToolName: '钻头 Φ5 (新)',
      status: 'cancelled',
      applicant: '李四',
      applyTime: '2026-03-14 09:00',
      approver: '王主管',
      approveTime: '2026-03-14 09:30',
      operator: null,
      completeTime: null,
      reason: '发现旧刀具仍可继续使用',
      remark: '申请取消，经检查旧刀具状态良好'
    }
  ]

  // 筛选数据
  const filteredData = data.filter(item => {
    const matchSearch = !searchText ||
      item.oldToolName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.newToolName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.replacementNo.toLowerCase().includes(searchText.toLowerCase())
    const matchOldCode = !filters.oldToolCode || item.oldToolCode.toLowerCase().includes(filters.oldToolCode.toLowerCase())
    const matchNewCode = !filters.newToolCode || item.newToolCode.toLowerCase().includes(filters.newToolCode.toLowerCase())
    const matchStatus = !filters.status || item.status === filters.status
    const matchDate = !filters.dateRange ||
      (dayjs(item.applyTime).isAfter(filters.dateRange[0]) &&
       dayjs(item.applyTime).isBefore(filters.dateRange[1]))

    return matchSearch && matchOldCode && matchNewCode && matchStatus && matchDate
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
      dateRange: record.applyTime ? [dayjs(record.applyTime), dayjs(record.applyTime)] : null
    })
    setIsModalOpen(true)
  }

  // 处理删除
  const handleDelete = (record) => {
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
        message.success('编辑成功')
      } else {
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
        更换单号: 'REP-2026-XXX',
        旧刀具编号: 'TOOL-XXX',
        旧刀具名称: '旧刀具名称',
        新刀具编号: 'TOOL-XXX',
        新刀具名称: '新刀具名称',
        状态: 'pending',
        申请人: '申请人姓名',
        申请时间: '2026-03-15 09:00',
        更换原因: '更换原因描述'
      }
    ]

    const ws = XLSX.utils.json_to_sheet(template)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具更换模板')
    XLSX.writeFile(wb, '刀具更换导入模板.xlsx')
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
      更换单号: item.replacementNo,
      旧刀具编号: item.oldToolCode,
      旧刀具名称: item.oldToolName,
      新刀具编号: item.newToolCode,
      新刀具名称: item.newToolName,
      状态: statusOptions.find(opt => opt.value === item.status)?.label,
      申请人: item.applicant,
      申请时间: item.applyTime,
      审批人: item.approver,
      审批时间: item.approveTime,
      操作人: item.operator,
      完成时间: item.completeTime,
      更换原因: item.reason,
      备注: item.remark
    }))

    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具更换记录')
    XLSX.writeFile(wb, `刀具更换记录_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows,
    onChange: (selectedRowKeys) => {
      setSelectedRows(selectedRowKeys)
    }
  }

  return (
    <div className="page-container" style={{ padding: '24px' }}>
      {/* 页面标题 */}
      <div className="page-header" style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>刀具更换</h1>
        <p style={{ color: isDark ? '#999' : '#666' }}>管理刀具更换申请、审批和执行流程</p>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {statsCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <StatCard {...card} isDark={isDark} theme={theme} index={index} />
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
                <div style={{ marginBottom: 8, color: isDark ? '#999' : '#666', fontSize: 13 }}>旧刀具编号</div>
                <Input
                  placeholder="请输入旧刀具编号"
                  value={filters.oldToolCode}
                  onChange={(e) => setFilters({ ...filters, oldToolCode: e.target.value })}
                  prefix={<BarcodeOutlined style={{ color: isDark ? '#666' : '#999' }} />}
                  style={{
                    borderRadius: 8,
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#f5f5f5',
                    border: 'none'
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={8} xl={6}>
                <div style={{ marginBottom: 8, color: isDark ? '#999' : '#666', fontSize: 13 }}>新刀具编号</div>
                <Input
                  placeholder="请输入新刀具编号"
                  value={filters.newToolCode}
                  onChange={(e) => setFilters({ ...filters, newToolCode: e.target.value })}
                  prefix={<BarcodeOutlined style={{ color: isDark ? '#666' : '#999' }} />}
                  style={{
                    borderRadius: 8,
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#f5f5f5',
                    border: 'none'
                  }}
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
                <div style={{ marginBottom: 8, color: isDark ? '#999' : '#666', fontSize: 13 }}>申请时间</div>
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
                  oldToolCode: '',
                  newToolCode: '',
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
              新增更换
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
              placeholder="搜索更换单号/刀具名称"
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
            scroll={{ x: 1400 }}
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
        title={isEditMode ? '编辑更换记录' : '新增更换记录'}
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
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="replacementNo"
                label="更换单号"
                rules={[{ required: true, message: '请输入更换单号' }]}
              >
                <Input prefix={<BarcodeOutlined />} placeholder="请输入更换单号" />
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
                name="oldToolCode"
                label="旧刀具编号"
                rules={[{ required: true, message: '请输入旧刀具编号' }]}
              >
                <Input prefix={<ToolFilled />} placeholder="请输入旧刀具编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="oldToolName"
                label="旧刀具名称"
                rules={[{ required: true, message: '请输入旧刀具名称' }]}
              >
                <Input placeholder="请输入旧刀具名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="newToolCode"
                label="新刀具编号"
                rules={[{ required: true, message: '请输入新刀具编号' }]}
              >
                <Input prefix={<ToolFilled />} placeholder="请输入新刀具编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="newToolName"
                label="新刀具名称"
                rules={[{ required: true, message: '请输入新刀具名称' }]}
              >
                <Input placeholder="请输入新刀具名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="applicant"
                label="申请人"
                rules={[{ required: true, message: '请输入申请人' }]}
              >
                <Input prefix={<UserOutlined />} placeholder="请输入申请人" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="applyTime"
                label="申请时间"
                rules={[{ required: true, message: '请选择申请时间' }]}
              >
                <DatePicker showTime style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="reason"
                label="更换原因"
                rules={[{ required: true, message: '请输入更换原因' }]}
              >
                <Input.TextArea rows={3} placeholder="请输入更换原因" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="remark"
                label="备注"
              >
                <Input.TextArea rows={2} placeholder="请输入备注" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* 详情弹窗 */}
      <Modal
        title="更换详情"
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
            <Steps
              current={currentRecord.status === 'completed' ? 3 : currentRecord.status === 'processing' ? 2 : currentRecord.status === 'cancelled' ? 0 : 1}
              status={currentRecord.status === 'cancelled' ? 'error' : 'process'}
              style={{ marginBottom: 40 }}
            >
              <Step title="提交申请" description={currentRecord.applyTime} icon={<FileTextFilled />} />
              <Step title="审批通过" description={currentRecord.approveTime || '等待审批'} icon={<CheckCircleFilled />} />
              <Step title="更换执行" description={currentRecord.status === 'processing' ? '进行中' : currentRecord.completeTime ? '已完成' : '等待执行'} icon={<SyncOutlined spin={currentRecord.status === 'processing'} />} />
              <Step title="更换完成" description={currentRecord.completeTime} icon={<CheckCircleFilled />} />
            </Steps>

            <Row gutter={[24, 16]}>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>更换单号</div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#1890ff' }}>{currentRecord.replacementNo}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>状态</div>
                  <Tag
                    icon={currentRecord.status === 'completed' ? <CheckCircleFilled /> : currentRecord.status === 'processing' ? <SyncOutlined spin /> : currentRecord.status === 'cancelled' ? <CloseCircleFilled /> : <ClockCircleFilled />}
                    color={currentRecord.status === 'completed' ? '#10B981' : currentRecord.status === 'processing' ? '#3B82F6' : currentRecord.status === 'cancelled' ? '#EF4444' : '#F59E0B'}
                  >
                    {statusOptions.find(opt => opt.value === currentRecord.status)?.label}
                  </Tag>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>申请人</div>
                  <div style={{ fontSize: 14 }}>{currentRecord.applicant}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>旧刀具编号</div>
                  <div style={{ fontSize: 14, fontFamily: 'monospace' }}>{currentRecord.oldToolCode}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>旧刀具名称</div>
                  <div style={{ fontSize: 14 }}>{currentRecord.oldToolName}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>申请时间</div>
                  <div style={{ fontSize: 14 }}>{currentRecord.applyTime}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>新刀具编号</div>
                  <div style={{ fontSize: 14, fontFamily: 'monospace', color: '#1890ff' }}>{currentRecord.newToolCode}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>新刀具名称</div>
                  <div style={{ fontSize: 14 }}>{currentRecord.newToolName}</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>审批人</div>
                  <div style={{ fontSize: 14 }}>{currentRecord.approver || '-'}</div>
                </div>
              </Col>
              <Col span={24}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>更换原因</div>
                  <div style={{ fontSize: 14, padding: 12, background: isDark ? 'rgba(255,255,255,0.05)' : '#f5f5f5', borderRadius: 8 }}>{currentRecord.reason}</div>
                </div>
              </Col>
              {currentRecord.remark && (
                <Col span={24}>
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ color: isDark ? '#999' : '#666', fontSize: 12, marginBottom: 4 }}>备注</div>
                    <div style={{ fontSize: 14 }}>{currentRecord.remark}</div>
                  </div>
                </Col>
              )}
            </Row>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ToolReplacement
