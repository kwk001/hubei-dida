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
  Statistic,
  Progress,
  Avatar,
  Divider,
  Tooltip
} from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  CheckCircleFilled,
  WarningFilled,
  ContainerOutlined,
  ClusterOutlined,
  InboxOutlined,
  HistoryOutlined,
  ToolOutlined,
  BranchesOutlined,
  NodeIndexOutlined,
  PartitionOutlined,
  ApartmentOutlined,
  DeploymentUnitOutlined,
  GroupOutlined,
  FundOutlined,
  BarChartOutlined,
  LineChartOutlined,
  AreaChartOutlined,
  RadarChartOutlined,
  DotChartOutlined,
  ColumnHeightOutlined,
  ColumnWidthOutlined,
  SlidersOutlined,
  SwitcherFilled,
  ReconciliationFilled,
  AccountBookFilled,
  AlertFilled,
  SafetyCertificateFilled,
  InsuranceFilled,
  SecurityScanFilled,
  PropertySafetyFilled,
  SafetyOutlined,
  WarningOutlined,
  QuestionCircleFilled,
  CloseCircleFilled,
  CheckSquareFilled,
  CloseSquareFilled,
  ClockCircleFilled,
  MinusCircleFilled,
  PlusCircleFilled,
  StarFilled,
  TrophyFilled,
  CrownFilled,
  BankFilled,
  RestOutlined,
  DesktopOutlined,
  CloudUploadOutlined,
  CloudDownloadOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
  TagOutlined,
  QrcodeOutlined,
  IdcardFilled,
  IdcardOutlined,
  ContactsFilled,
  ContactsOutlined,
  UserOutlined,
  TeamOutlined,
  UserAddOutlined,
  UserDeleteOutlined,
  UserSwitchOutlined,
  UsergroupAddOutlined,
  UsergroupDeleteOutlined,
  SolutionOutlined,
  FileTextOutlined,
  FileFilled,
  FileOutlined,
  FolderFilled,
  FolderOpenFilled,
  FolderAddFilled,
  FolderOutlined,
  FolderOpenOutlined,
  FolderAddOutlined,
  FileAddOutlined,
  FileExcelOutlined,
  FileMarkdownOutlined,
  FilePptOutlined,
  FileWordOutlined,
  FileUnknownOutlined,
  FileProtectOutlined,
  FileSyncOutlined,
  FileSearchOutlined,
  ReconciliationOutlined,
  DatabaseOutlined,
  HddOutlined,
  UsbOutlined,
  SaveOutlined,
  PrinterOutlined,
  ScanOutlined,
  CarryOutOutlined,
  CalendarFilled,
  CalendarOutlined,
  ScheduleFilled,
  ScheduleOutlined,
  FieldTimeOutlined,
  UndoOutlined,
  RedoOutlined,
  ReloadOutlined,
  SyncOutlined,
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
  PlayCircleFilled,
  PlayCircleOutlined,
  PauseCircleFilled,
  PauseCircleOutlined,
  PlusCircleOutlined,
  MinusCircleOutlined,
  PlusSquareFilled,
  MinusSquareFilled,
  PlusSquareOutlined,
  MinusSquareOutlined,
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
  BorderOutlined,
  BorderTopOutlined,
  BorderBottomOutlined,
  BorderLeftOutlined,
  BorderRightOutlined,
  BorderVerticleOutlined,
  BorderHorizontalOutlined,
  BorderInnerOutlined,
  BorderOuterOutlined,
  MenuOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  EllipsisOutlined,
  MoreOutlined,
  DashOutlined,
  SmallDashOutlined,
  LineOutlined,
  StepBackwardFilled,
  StepForwardFilled,
  FastBackwardFilled,
  FastForwardFilled,
  BackwardFilled,
  ForwardFilled,
  PlaySquareFilled,
  PlaySquareOutlined,
  StopFilled,
  StopOutlined,
  CopyrightCircleOutlined,
  CiCircleFilled,
  CiCircleOutlined,
  CompassFilled,
  CompassOutlined,
  DingtalkCircleFilled,
  DingtalkOutlined,
  AlipayCircleFilled,
  AlipayOutlined,
  TaobaoCircleFilled,
  TaobaoOutlined,
  WeiboCircleFilled,
  WeiboOutlined,
  ZhihuCircleFilled,
  ZhihuOutlined,
  SlackCircleFilled,
  SlackOutlined,
  TwitterCircleFilled,
  TwitterOutlined,
  SkypeFilled,
  SkypeOutlined,
  GithubOutlined,
  GitlabOutlined,
  AndroidOutlined,
  AppleOutlined,
  WindowsOutlined,
  ChromeOutlined,
  CodepenCircleFilled,
  CodepenOutlined,
  CodeSandboxCircleFilled,
  CodeSandboxOutlined,
  DribbbleCircleFilled,
  DribbbleOutlined,
  BehanceCircleFilled,
  BehanceOutlined,
  AmazonCircleFilled,
  AmazonOutlined,
  GoogleCircleFilled,
  GoogleOutlined,
  Html5Outlined,
  YuqueFilled,
  YuqueOutlined,
  YahooFilled,
  YahooOutlined,
  WechatFilled,
  WechatOutlined,
  AlipaySquareFilled,
  TaobaoSquareFilled,
  CodeSandboxSquareFilled,
  DribbbleSquareFilled,
  BehanceSquareFilled,
  AmazonSquareFilled,
  GoogleSquareFilled,
  RedditCircleFilled,
  RedditOutlined,
  RedditSquareFilled,
  FacebookFilled,
  FacebookOutlined,
  LinkedinFilled,
  LinkedinOutlined,
  YoutubeFilled,
  YoutubeOutlined,
  InstagramOutlined,
  WhatsAppOutlined,
  QqOutlined,
  QqCircleFilled,
  IeOutlined,
  IeCircleFilled,
  MediumOutlined,
  MediumCircleFilled,
  MediumSquareFilled,
  DropboxOutlined,
  DropboxCircleFilled,
  DropboxSquareFilled,
  SlackSquareFilled,
  GooglePlusSquareFilled,
  GooglePlusCircleFilled,
  InstagramOutlined as InstagramOutlined2,
  DiffFilled,
  FileDoneOutlined,
  FileExclamationOutlined,
  FileZipOutlined,
  FileMarkdownOutlined as FileMarkdownOutlined2,
  FilePdfOutlined,
  FileImageOutlined,
  FileOutlined as FileOutlined2,
  FolderOutlined as FolderOutlined2,
  FolderOpenOutlined as FolderOpenOutlined2,
  FolderAddOutlined as FolderAddOutlined2,
  FolderViewOutlined,
  FolderFilled as FolderFilled2,
  FolderOpenFilled as FolderOpenFilled2,
  ContainerOutlined as ContainerOutlined2,
  DatabaseFilled as DatabaseFilled2,
  DatabaseOutlined as DatabaseOutlined2,
  HddFilled as HddFilled2,
  HddOutlined as HddOutlined2,
  UsbFilled as UsbFilled2,
  UsbOutlined as UsbOutlined2,
  SaveFilled as SaveFilled2,
  SaveOutlined as SaveOutlined2,
  PrinterFilled as PrinterFilled2,
  PrinterOutlined as PrinterOutlined2,
  ScanOutlined as ScanOutlined2,
  CarryOutFilled as CarryOutFilled2,
  CarryOutOutlined as CarryOutOutlined2,
  CalendarFilled as CalendarFilled2,
  CalendarOutlined as CalendarOutlined2,
  ScheduleFilled as ScheduleFilled2,
  ScheduleOutlined as ScheduleOutlined2,
  FieldTimeOutlined as FieldTimeOutlined2,
  HistoryOutlined as HistoryOutlined2,
  UndoOutlined as UndoOutlined2,
  RedoOutlined as RedoOutlined2,
  ReloadOutlined as ReloadOutlined2,
  SyncOutlined as SyncOutlined2,
  RotateLeftOutlined as RotateLeftOutlined2,
  RotateRightOutlined as RotateRightOutlined2,
  SwapOutlined as SwapOutlined2,
  SwapLeftOutlined as SwapLeftOutlined2,
  SwapRightOutlined as SwapRightOutlined2,
  ArrowUpOutlined as ArrowUpOutlined2,
  ArrowDownOutlined as ArrowDownOutlined2,
  ArrowLeftOutlined as ArrowLeftOutlined2,
  ArrowRightOutlined as ArrowRightOutlined2,
  UpOutlined as UpOutlined2,
  DownOutlined as DownOutlined2,
  LeftOutlined as LeftOutlined2,
  RightOutlined as RightOutlined2,
  CaretUpFilled as CaretUpFilled2,
  CaretDownFilled as CaretDownFilled2,
  CaretLeftFilled as CaretLeftFilled2,
  CaretRightFilled as CaretRightFilled2,
  UpCircleFilled as UpCircleFilled2,
  DownCircleFilled as DownCircleFilled2,
  LeftCircleFilled as LeftCircleFilled2,
  RightCircleFilled as RightCircleFilled2,
  UpSquareFilled as UpSquareFilled2,
  DownSquareFilled as DownSquareFilled2,
  LeftSquareFilled as LeftSquareFilled2,
  RightSquareFilled as RightSquareFilled2,
  PlayCircleFilled as PlayCircleFilled2,
  PlayCircleOutlined as PlayCircleOutlined2,
  PauseCircleFilled as PauseCircleFilled2,
  PauseCircleOutlined as PauseCircleOutlined2,
  PlusCircleFilled as PlusCircleFilled2,
  PlusCircleOutlined as PlusCircleOutlined2,
  MinusCircleFilled as MinusCircleFilled2,
  MinusCircleOutlined as MinusCircleOutlined2,
  PlusSquareFilled as PlusSquareFilled2,
  MinusSquareFilled as MinusSquareFilled2,
  PlusSquareOutlined as PlusSquareOutlined2,
  MinusSquareOutlined as MinusSquareOutlined2,
  PlusOutlined as PlusOutlined2,
  MinusOutlined as MinusOutlined2,
  CloseOutlined as CloseOutlined2,
  CheckOutlined as CheckOutlined2,
  EnterOutlined as EnterOutlined2,
  RollbackOutlined as RollbackOutlined2,
  RetweetOutlined as RetweetOutlined2,
  ShrinkOutlined as ShrinkOutlined2,
  ArrowsAltOutlined as ArrowsAltOutlined2,
  FullscreenOutlined as FullscreenOutlined2,
  FullscreenExitOutlined as FullscreenExitOutlined2,
  BorderlessTableOutlined as BorderlessTableOutlined2,
  BorderOutlined as BorderOutlined2,
  BorderTopOutlined as BorderTopOutlined2,
  BorderBottomOutlined as BorderBottomOutlined2,
  BorderLeftOutlined as BorderLeftOutlined2,
  BorderRightOutlined as BorderRightOutlined2,
  BorderVerticleOutlined as BorderVerticleOutlined2,
  BorderHorizontalOutlined as BorderHorizontalOutlined2,
  BorderInnerOutlined as BorderInnerOutlined2,
  BorderOuterOutlined as BorderOuterOutlined2,
  MenuOutlined as MenuOutlined2,
  MenuFoldOutlined as MenuFoldOutlined2,
  MenuUnfoldOutlined as MenuUnfoldOutlined2,
  EllipsisOutlined as EllipsisOutlined2,
  MoreOutlined as MoreOutlined2,
  DashOutlined as DashOutlined2,
  SmallDashOutlined as SmallDashOutlined2,
  LineOutlined as LineOutlined2,
  TagsFilled,
  ToolFilled,
  ThunderboltFilled,
  AppstoreFilled,
  SlidersFilled,
  BarcodeOutlined
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { TextArea } = Input

const ToolTypes = () => {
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
    typeCode: '',
    typeName: '',
    category: undefined,
    status: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalTypes = useAnimatedNumber(24)
  const animatedActiveTypes = useAnimatedNumber(22)
  const animatedTotalTools = useAnimatedNumber(1256)
  const animatedAvgLife = useAnimatedNumber(85)

  // 目标数值
  

  

  // 分类选项
  const categoryOptions = [
    { label: '切削刀具', value: 'cutting' },
    { label: '夹持刀具', value: 'holding' },
    { label: '测量工具', value: 'measuring' },
    { label: '辅助工具', value: 'auxiliary' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '启用', value: 'active' },
    { label: '停用', value: 'inactive' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '类型总数',
      value: animatedTotalTypes,
      suffix: '种',
      icon: <TagsFilled />,
      color: '#6366F1',
      trend: '+2',
      trendUp: true
    },
    {
      title: '启用中',
      value: animatedActiveTypes,
      suffix: '种',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+1',
      trendUp: true
    },
    {
      title: '关联刀具',
      value: animatedTotalTools,
      suffix: '件',
      icon: <ToolFilled />,
      color: '#3B82F6',
      trend: '+15',
      trendUp: true
    },
    {
      title: '平均寿命',
      value: animatedAvgLife,
      suffix: '%',
      icon: <HistoryOutlined />,
      color: '#F59E0B',
      trend: '+3%',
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
      title: '类型编号',
      dataIndex: 'typeCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '类型名称',
      dataIndex: 'typeName',
      width: 180,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Avatar
            size="small"
            style={{
              background: record.iconColor,
              fontSize: '14px'
            }}
            icon={record.icon}
          />
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '分类',
      dataIndex: 'category',
      width: 120,
      render: (text) => {
        const categoryMap = {
          'cutting': { text: '切削刀具', color: '#6366F1', icon: <ThunderboltFilled /> },
          'holding': { text: '夹持刀具', color: '#3B82F6', icon: <AppstoreFilled /> },
          'measuring': { text: '测量工具', color: '#10B981', icon: <SlidersFilled /> },
          'auxiliary': { text: '辅助工具', color: '#F59E0B', icon: <ToolFilled /> }
        }
        const config = categoryMap[text] || { text: '其他', color: '#6B7280', icon: <ToolFilled /> }
        return (
          <Tag
            color={config.color}
            style={{ borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}
          >
            {config.icon}
            {config.text}
          </Tag>
        )
      }
    },
    {
      title: '规格范围',
      dataIndex: 'specRange',
      width: 150,
      render: (text) => (
        <span style={{ color: theme.text.secondary }}>{text}</span>
      )
    },
    {
      title: '刀具数量',
      dataIndex: 'toolCount',
      width: 100,
      render: (text) => (
        <span style={{ color: theme.text.secondary }}>{text} 件</span>
      )
    },
    {
      title: '使用寿命',
      dataIndex: 'lifeExpectancy',
      width: 140,
      render: (text) => (
        <span style={{ color: theme.text.secondary }}>{text} 小时</span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => {
        const statusMap = {
          'active': { text: '启用', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          'inactive': { text: '停用', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
        }
        const config = statusMap[status] || statusMap['active']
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
      title: '创建时间',
      dataIndex: 'createTime',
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
            description="确定要删除这个刀具类型吗？"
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
      typeCode: 'TYPE-001',
      typeName: '立铣刀',
      category: 'cutting',
      specRange: 'Φ1-Φ20mm',
      toolCount: 156,
      lifeExpectancy: 120,
      status: 'active',
      createTime: '2025-06-15',
      description: '用于平面铣削、沟槽加工等',
      icon: <ThunderboltFilled />,
      iconColor: '#6366F1',
      materials: ['高速钢', '硬质合金', '陶瓷'],
      applications: ['平面加工', '沟槽加工', '型腔加工']
    },
    {
      key: '2',
      typeCode: 'TYPE-002',
      typeName: '球头铣刀',
      category: 'cutting',
      specRange: 'R1-R10mm',
      toolCount: 89,
      lifeExpectancy: 100,
      status: 'active',
      createTime: '2025-07-20',
      description: '用于曲面加工、3D轮廓加工',
      icon: <ThunderboltFilled />,
      iconColor: '#8B5CF6',
      materials: ['硬质合金', 'CBN'],
      applications: ['曲面加工', '3D轮廓', '模具加工']
    },
    {
      key: '3',
      typeCode: 'TYPE-003',
      typeName: '钻头',
      category: 'cutting',
      specRange: 'Φ0.5-Φ50mm',
      toolCount: 234,
      lifeExpectancy: 80,
      status: 'active',
      createTime: '2025-03-10',
      description: '用于钻孔加工',
      icon: <ThunderboltFilled />,
      iconColor: '#3B82F6',
      materials: ['高速钢', '硬质合金'],
      applications: ['通孔加工', '盲孔加工', '深孔加工']
    },
    {
      key: '4',
      typeCode: 'TYPE-004',
      typeName: 'BT刀柄',
      category: 'holding',
      specRange: 'BT30-BT50',
      toolCount: 67,
      lifeExpectancy: 500,
      status: 'active',
      createTime: '2025-09-05',
      description: '加工中心标准刀柄',
      icon: <AppstoreFilled />,
      iconColor: '#10B981',
      materials: ['合金钢'],
      applications: ['加工中心', '数控铣床']
    },
    {
      key: '5',
      typeCode: 'TYPE-005',
      typeName: '游标卡尺',
      category: 'measuring',
      specRange: '0-150mm',
      toolCount: 45,
      lifeExpectancy: 1000,
      status: 'active',
      createTime: '2024-12-01',
      description: '精密测量工具',
      icon: <SlidersFilled />,
      iconColor: '#F59E0B',
      materials: ['不锈钢'],
      applications: ['长度测量', '内外径测量']
    },
    {
      key: '6',
      typeCode: 'TYPE-006',
      typeName: '拉钉',
      category: 'auxiliary',
      specRange: 'BT30-BT50',
      toolCount: 112,
      lifeExpectancy: 200,
      status: 'inactive',
      createTime: '2025-07-22',
      description: '刀柄拉紧装置',
      icon: <ToolFilled />,
      iconColor: '#EF4444',
      materials: ['合金钢'],
      applications: ['刀柄连接']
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
    message.success(`已删除刀具类型：${record.typeCode}`)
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
      typeCode: '',
      typeName: '',
      category: undefined,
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
      content: `确定要删除选中的 ${selectedRows.length} 个刀具类型吗？`,
      onOk() {
        message.success(`已删除 ${selectedRows.length} 个类型`)
        setSelectedRows([])
      }
    })
  }

  // 处理下载模板
  const handleDownloadTemplate = () => {
    const templateData = [
      {
        类型编号: 'TYPE-XXX',
        类型名称: '类型名称',
        分类: 'cutting',
        规格范围: '规格范围',
        使用寿命: 100,
        状态: 'active',
        描述: '描述信息'
      }
    ]
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '类型导入模板')
    XLSX.writeFile(wb, '类型导入模板.xlsx')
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
      '类型编号': item.typeCode,
      '类型名称': item.typeName,
      '分类': categoryOptions.find(opt => opt.value === item.category)?.label || item.category,
      '规格范围': item.specRange,
      '刀具数量': item.toolCount,
      '使用寿命': item.lifeExpectancy + '小时',
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '创建时间': item.createTime,
      '描述': item.description
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '刀具类型')
    XLSX.writeFile(wb, `刀具类型_${dayjs().format('YYYY-MM-DD')}.xlsx`)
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
          刀具类型
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          管理刀具分类体系，建立标准化的刀具类型库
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
                    <BarcodeOutlined style={{ marginRight: '6px' }} />
                    类型编号
                  </span>
                </div>
                <Input
                  placeholder="请输入类型编号"
                  value={filters.typeCode}
                  onChange={(e) => setFilters({ ...filters, typeCode: e.target.value })}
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
                    类型名称
                  </span>
                </div>
                <Input
                  placeholder="请输入类型名称"
                  value={filters.typeName}
                  onChange={(e) => setFilters({ ...filters, typeName: e.target.value })}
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
                    <AppstoreFilled style={{ marginRight: '6px' }} />
                    分类
                  </span>
                </div>
                <Select
                  placeholder="请选择分类"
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
                    状态
                  </span>
                </div>
                <Select
                  placeholder="请选择状态"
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
            新增类型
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
          scroll={{ x: 1300 }}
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
              <TagsFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                {isEditMode ? '编辑类型' : '新增类型'}
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {isEditMode ? '修改刀具类型信息' : '创建新的刀具类型'}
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
                label="类型编号"
                name="typeCode"
                rules={[{ required: true, message: '请输入类型编号' }]}
              >
                <Input placeholder="请输入类型编号" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="类型名称"
                name="typeName"
                rules={[{ required: true, message: '请输入类型名称' }]}
              >
                <Input placeholder="请输入类型名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="分类"
                name="category"
                rules={[{ required: true, message: '请选择分类' }]}
              >
                <Select placeholder="请选择分类" options={categoryOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="规格范围"
                name="specRange"
                rules={[{ required: true, message: '请输入规格范围' }]}
              >
                <Input placeholder="请输入规格范围" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="使用寿命"
                name="lifeExpectancy"
                rules={[{ required: true, message: '请输入使用寿命' }]}
              >
                <Input type="number" placeholder="请输入使用寿命" suffix="小时" />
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
          <Form.Item
            label="描述"
            name="description"
          >
            <TextArea rows={3} placeholder="请输入描述（可选）" />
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
                类型详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看刀具类型完整信息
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
            {/* 类型基本信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <Avatar
                  size={64}
                  style={{
                    background: currentRecord.iconColor,
                    fontSize: '28px'
                  }}
                  icon={currentRecord.icon}
                />
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.typeName}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary, fontFamily: 'monospace' }}>
                    {currentRecord.typeCode}
                  </div>
                </div>
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      分类
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {categoryOptions.find(opt => opt.value === currentRecord.category)?.label || currentRecord.category}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      规格范围
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.specRange}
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
                          'active': { text: '启用', color: '#10B981' },
                          'inactive': { text: '停用', color: '#EF4444' }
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
                      刀具数量
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.toolCount} 件
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      使用寿命
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.lifeExpectancy} 小时
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      创建时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary, fontWeight: 500 }}>
                      {currentRecord.createTime}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 材质与应用 */}
            <Row gutter={16} style={{ marginBottom: '24px' }}>
              <Col span={12}>
                <Card style={{ background: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)', border: 'none' }}>
                  <div style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>
                    常用材质
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {currentRecord.materials?.map((material, index) => (
                      <Tag key={index} color="purple">{material}</Tag>
                    ))}
                  </div>
                </Card>
              </Col>
              <Col span={12}>
                <Card style={{ background: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)', border: 'none' }}>
                  <div style={{ marginBottom: '12px', fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>
                    应用场景
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {currentRecord.applications?.map((app, index) => (
                      <Tag key={index} color="blue">{app}</Tag>
                    ))}
                  </div>
                </Card>
              </Col>
            </Row>

            {/* 类型统计 */}
            <Row gutter={16}>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)', border: 'none' }}>
                  <Statistic
                    title="刀具数量"
                    value={currentRecord.toolCount}
                    suffix="件"
                    valueStyle={{ color: '#10B981' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)', border: 'none' }}>
                  <Statistic
                    title="使用寿命"
                    value={currentRecord.lifeExpectancy}
                    suffix="小时"
                    valueStyle={{ color: '#F59E0B' }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card style={{ background: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)', border: 'none' }}>
                  <Statistic
                    title="占比"
                    value={Math.round((currentRecord.toolCount / 703) * 100)}
                    suffix="%"
                    valueStyle={{ color: '#EF4444' }}
                  />
                </Card>
              </Col>
            </Row>

            {currentRecord.description && (
              <div style={{ marginTop: '24px' }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: theme.text.primary,
                  marginBottom: '12px'
                }}>
                  描述
                </h4>
                <p style={{ color: theme.text.secondary, margin: 0 }}>
                  {currentRecord.description}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default ToolTypes
