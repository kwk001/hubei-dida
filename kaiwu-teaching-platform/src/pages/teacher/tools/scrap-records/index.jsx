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
  Timeline,
  Statistic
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
  FileTextFilled,
  CalendarFilled,
  ToolFilled,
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

const ToolScrapRecord = () => {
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
    recordNo: '',
    toolName: '',
    type: undefined,
    dateRange: null
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalRecords = useAnimatedNumber(156)
  const animatedThisMonth = useAnimatedNumber(23)
  const animatedTotalQuantity = useAnimatedNumber(312)
  const animatedTotalValue = useAnimatedNumber(45600)

  // 目标数值
  

  

  // 报废类型选项
  const typeOptions = [
    { label: '正常报废', value: 'normal' },
    { label: '损坏报废', value: 'damaged' },
    { label: '过期报废', value: 'expired' },
    { label: '技术淘汰', value: 'obsolete' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '报废记录总数',
      value: animatedTotalRecords,
      suffix: '条',
      icon: <FileTextFilled />,
      color: '#6366F1',
      trend: '+12.5%',
      trendUp: true
    },
    {
      title: '本月报废',
      value: animatedThisMonth,
      suffix: '条',
      icon: <CalendarFilled />,
      color: '#F59E0B',
      trend: '+8.3%',
      trendUp: true
    },
    {
      title: '报废刀具总数',
      value: animatedTotalQuantity,
      suffix: '件',
      icon: <ToolFilled />,
      color: '#3B82F6',
      trend: '+15.2%',
      trendUp: true
    },
    {
      title: '报废总价值',
      value: animatedTotalValue,
      suffix: '元',
      icon: <AccountBookFilled />,
      color: '#10B981',
      trend: '-5.1%',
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
      title: '记录编号',
      dataIndex: 'recordNo',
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
      title: '报废价值',
      dataIndex: 'value',
      width: 120,
      render: (text) => (
        <span style={{ fontWeight: 600, color: '#EF4444' }}>
          ¥{text.toLocaleString()}
        </span>
      )
    },
    {
      title: '报废日期',
      dataIndex: 'scrapDate',
      width: 120
    },
    {
      title: '处理人',
      dataIndex: 'processor',
      width: 100,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Avatar size="small" icon={<UserOutlined />} />
          <span>{text}</span>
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
      recordNo: 'SCR-R-2026-001',
      toolName: '硬质合金铣刀 Φ10',
      toolCode: 'TOOL-001',
      type: 'damaged',
      quantity: 5,
      value: 2500,
      scrapDate: '2026-03-15',
      processor: '王管理员',
      reason: '刀具磨损严重，刃口崩缺',
      applicant: '张三',
      approver: '李主管',
      processTime: '2026-03-17 14:30',
      disposalMethod: '回收处理',
      remarks: '已按规定流程处理完毕'
    },
    {
      key: '2',
      recordNo: 'SCR-R-2026-002',
      toolName: '钻头套装 HSS',
      toolCode: 'TOOL-015',
      type: 'expired',
      quantity: 10,
      value: 800,
      scrapDate: '2026-03-14',
      processor: '王管理员',
      reason: '存放时间过长，表面生锈',
      applicant: '李四',
      approver: '李主管',
      processTime: '2026-03-16 10:15',
      disposalMethod: '环保处理',
      remarks: '已送废品回收站'
    },
    {
      key: '3',
      recordNo: 'SCR-R-2026-003',
      toolName: '车刀杆 20×20',
      toolCode: 'TOOL-032',
      type: 'obsolete',
      quantity: 3,
      value: 1200,
      scrapDate: '2026-03-12',
      processor: '赵管理员',
      reason: '该型号已停产',
      applicant: '王五',
      approver: '李主管',
      processTime: '2026-03-14 16:45',
      disposalMethod: '回收处理',
      remarks: '金属部件已回收'
    },
    {
      key: '4',
      recordNo: 'SCR-R-2026-004',
      toolName: '丝锥 M8',
      toolCode: 'TOOL-058',
      type: 'normal',
      quantity: 20,
      value: 600,
      scrapDate: '2026-03-10',
      processor: '王管理员',
      reason: '达到使用寿命',
      applicant: '赵六',
      approver: '李主管',
      processTime: '2026-03-12 09:20',
      disposalMethod: '回收处理',
      remarks: '正常报废流程'
    },
    {
      key: '5',
      recordNo: 'SCR-R-2026-005',
      toolName: '铰刀 Φ12H7',
      toolCode: 'TOOL-067',
      type: 'damaged',
      quantity: 2,
      value: 1800,
      scrapDate: '2026-03-08',
      processor: '赵管理员',
      reason: '操作不当导致损坏',
      applicant: '张三',
      approver: '李主管',
      processTime: '2026-03-10 11:30',
      disposalMethod: '环保处理',
      remarks: '已调查损坏原因'
    },
    {
      key: '6',
      recordNo: 'SCR-R-2026-006',
      toolName: '镗刀 BT40',
      toolCode: 'TOOL-089',
      type: 'normal',
      quantity: 1,
      value: 3500,
      scrapDate: '2026-03-05',
      processor: '王管理员',
      reason: '正常磨损报废',
      applicant: '李四',
      approver: '李主管',
      processTime: '2026-03-07 15:00',
      disposalMethod: '回收处理',
      remarks: '高价值刀具已单独处理'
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
    message.success(`已删除报废记录：${record.recordNo}`)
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
      recordNo: '',
      toolName: '',
      type: undefined,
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
        记录编号: 'SCR-R-2026-XXX',
        刀具编号: 'TOOL-XXX',
        刀具名称: '示例刀具',
        报废类型: 'normal',
        数量: 1,
        报废价值: 100,
        报废日期: '2026-03-15',
        处理人: '管理员',
        报废原因: '报废原因说明'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '报废记录导入模板')
    XLSX.writeFile(wb, '报废记录导入模板.xlsx')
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
      '记录编号': item.recordNo,
      '刀具名称': item.toolName,
      '刀具编号': item.toolCode,
      '报废类型': typeOptions.find(opt => opt.value === item.type)?.label || item.type,
      '数量': item.quantity,
      '报废价值': item.value,
      '报废日期': item.scrapDate,
      '处理人': item.processor
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具报废记录')
    XLSX.writeFile(wb, `刀具报废记录_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          刀具报废记录
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          查看和管理刀具报废历史记录，追踪报废处理详情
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
                    记录编号
                  </span>
                </div>
                <Input
                  placeholder="请输入记录编号"
                  value={filters.recordNo}
                  onChange={(e) => setFilters({ ...filters, recordNo: e.target.value })}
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
                    <CalendarFilled style={{ marginRight: '6px' }} />
                    报废日期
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
            新增记录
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
              <FileTextFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑记录' : '新增记录'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改报废记录信息' : '创建新的报废记录'}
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
                label="记录编号"
                name="recordNo"
                rules={[{ required: true, message: '请输入记录编号' }]}
              >
                <Input placeholder="请输入记录编号" />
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
                label="报废价值"
                name="value"
                rules={[{ required: true, message: '请输入报废价值' }]}
              >
                <Input type="number" placeholder="请输入报废价值" prefix="¥" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="报废日期"
                name="scrapDate"
                rules={[{ required: true, message: '请选择报废日期' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="处理人"
                name="processor"
                rules={[{ required: true, message: '请输入处理人' }]}
              >
                <Input placeholder="请输入处理人" />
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
                记录详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看报废记录完整信息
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
                    {currentRecord.recordNo} | {currentRecord.toolCode}
                  </p>
                </div>
                <div style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  color: '#EF4444'
                }}>
                  ¥{currentRecord.value.toLocaleString()}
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
                      报废日期
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.scrapDate}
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
                      审批人
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: '6px' }} />
                      {currentRecord.approver}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      处理人
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: '6px' }} />
                      {currentRecord.processor}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 处理信息 */}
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
                处理信息
              </h4>
              <Timeline
                items={[
                  {
                    children: (
                      <div>
                        <div style={{ fontWeight: 500, color: theme.text.primary }}>提交申请</div>
                        <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                          {currentRecord.applicant} 提交报废申请
                        </div>
                      </div>
                    )
                  },
                  {
                    children: (
                      <div>
                        <div style={{ fontWeight: 500, color: theme.text.primary }}>审批通过</div>
                        <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                          {currentRecord.approver} 批准报废申请
                        </div>
                      </div>
                    )
                  },
                  {
                    children: (
                      <div>
                        <div style={{ fontWeight: 500, color: theme.text.primary }}>处理完成</div>
                        <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                          {currentRecord.processor} 于 {currentRecord.processTime} 完成处理
                          <br />
                          处理方式：{currentRecord.disposalMethod}
                        </div>
                      </div>
                    )
                  }
                ]}
              />
            </div>

            {/* 报废原因和备注 */}
            <Row gutter={16}>
              <Col span={12}>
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
                  padding: '12px',
                  color: theme.text.primary,
                  fontSize: '14px'
                }}>
                  {currentRecord.reason}
                </div>
              </Col>
              <Col span={12}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <ContainerOutlined style={{ color: theme.primary }} />
                  备注
                </h4>
                <div style={{
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
                  borderRadius: '8px',
                  padding: '12px',
                  color: theme.text.primary,
                  fontSize: '14px'
                }}>
                  {currentRecord.remarks}
                </div>
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ToolScrapRecord
