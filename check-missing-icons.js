const fs = require('fs');
const path = require('path');

// Ant Design Icons 中实际存在的图标列表
const validIcons = new Set([
  // Filled
  'AccountBookFilled', 'AlertFilled', 'AlipayCircleFilled', 'AlipaySquareFilled',
  'AliwangwangFilled', 'AmazonCircleFilled', 'AmazonSquareFilled', 'AndroidFilled',
  'AppleFilled', 'AppstoreFilled', 'AudioFilled', 'BackwardFilled', 'BankFilled',
  'BehanceCircleFilled', 'BehanceSquareFilled', 'BellFilled', 'BookFilled',
  'BoxPlotFilled', 'BugFilled', 'BuildFilled', 'BulbFilled', 'CalculatorFilled',
  'CalendarFilled', 'CameraFilled', 'CarFilled', 'CaretDownFilled', 'CaretLeftFilled',
  'CaretRightFilled', 'CaretUpFilled', 'CarryOutFilled', 'CheckCircleFilled',
  'CheckSquareFilled', 'ChromeFilled', 'CiCircleFilled', 'ClockCircleFilled',
  'CloseCircleFilled', 'CloseSquareFilled', 'CloudFilled', 'CodeFilled',
  'CodeSandboxCircleFilled', 'CodeSandboxSquareFilled', 'CodepenCircleFilled',
  'CodepenSquareFilled', 'CompassFilled', 'ContactsFilled', 'ContainerFilled',
  'ControlFilled', 'CopyFilled', 'CreditCardFilled', 'CrownFilled', 'CustomerServiceFilled',
  'DashboardFilled', 'DatabaseFilled', 'DeleteFilled', 'DiffFilled', 'DingtalkCircleFilled',
  'DingtalkSquareFilled', 'DislikeFilled', 'DollarCircleFilled', 'DownCircleFilled',
  'DownSquareFilled', 'DribbbleCircleFilled', 'DribbbleSquareFilled', 'DropboxCircleFilled',
  'DropboxSquareFilled', 'EditFilled', 'EnvironmentFilled', 'EuroCircleFilled',
  'ExclamationCircleFilled', 'ExperimentFilled', 'EyeFilled', 'EyeInvisibleFilled',
  'FacebookFilled', 'FastBackwardFilled', 'FastForwardFilled', 'FileAddFilled',
  'FileExcelFilled', 'FileExclamationFilled', 'FileFilled', 'FileImageFilled',
  'FileMarkdownFilled', 'FilePdfFilled', 'FilePptFilled', 'FileTextFilled',
  'FileUnknownFilled', 'FileWordFilled', 'FileZipFilled', 'FilterFilled', 'FireFilled',
  'FlagFilled', 'FolderAddFilled', 'FolderFilled', 'FolderOpenFilled', 'FormatPainterFilled',
  'ForwardFilled', 'FrownFilled', 'FundFilled', 'FunnelPlotFilled', 'GiftFilled',
  'GithubFilled', 'GitlabFilled', 'GoldFilled', 'GoldenFilled', 'GoogleCircleFilled',
  'GooglePlusCircleFilled', 'GooglePlusSquareFilled', 'GoogleSquareFilled',
  'HddFilled', 'HeartFilled', 'HighlightFilled', 'HomeFilled', 'HourglassFilled',
  'Html5Filled', 'IdcardFilled', 'IeCircleFilled', 'IeSquareFilled', 'InsuranceFilled',
  'InteractionFilled', 'LayoutFilled', 'LeftCircleFilled', 'LeftSquareFilled',
  'LikeFilled', 'LinkedinFilled', 'LockFilled', 'MacCommandFilled', 'MailFilled',
  'MedicineBoxFilled', 'MediumCircleFilled', 'MediumSquareFilled', 'MehFilled',
  'MessageFilled', 'MinusCircleFilled', 'MinusSquareFilled', 'MobileFilled',
  'MoneyCollectFilled', 'NotificationFilled', 'PauseCircleFilled', 'PayCircleFilled',
  'PhoneFilled', 'PictureFilled', 'PieChartFilled', 'PlayCircleFilled', 'PlaySquareFilled',
  'PlusCircleFilled', 'PlusSquareFilled', 'PoundCircleFilled', 'PrinterFilled',
  'ProfileFilled', 'ProjectFilled', 'PropertySafetyFilled', 'PushpinFilled',
  'QqCircleFilled', 'QqSquareFilled', 'QuestionCircleFilled', 'ReadFilled',
  'ReconciliationFilled', 'RedEnvelopeFilled', 'RedditCircleFilled', 'RedditSquareFilled',
  'RestFilled', 'RightCircleFilled', 'RightSquareFilled', 'RocketFilled', 'SafetyCertificateFilled',
  'SaveFilled', 'ScheduleFilled', 'SecurityScanFilled', 'SettingFilled', 'ShopFilled',
  'ShoppingFilled', 'SignalFilled', 'SketchCircleFilled', 'SketchSquareFilled',
  'SkinFilled', 'SkypeFilled', 'SlackCircleFilled', 'SlackSquareFilled', 'SlidersFilled',
  'SmileFilled', 'SnippetsFilled', 'SoundFilled', 'StarFilled', 'StepBackwardFilled',
  'StepForwardFilled', 'StopFilled', 'SwitcherFilled', 'TabletFilled', 'TagFilled',
  'TagsFilled', 'TaobaoCircleFilled', 'TaobaoSquareFilled', 'ThunderboltFilled',
  'ToolFilled', 'TrademarkCircleFilled', 'TrophyFilled', 'TwitterCircleFilled',
  'TwitterSquareFilled', 'UnlockFilled', 'UpCircleFilled', 'UpSquareFilled',
  'UsbFilled', 'VideoCameraFilled', 'WalletFilled', 'WarningFilled', 'WechatFilled',
  'WeiboCircleFilled', 'WeiboSquareFilled', 'WindowsFilled', 'YahooFilled',
  'YoutubeFilled', 'YuqueFilled', 'ZhihuCircleFilled', 'ZhihuSquareFilled',
  
  // Outlined
  'AccountBookOutlined', 'AimOutlined', 'AlertOutlined', 'AlibabaOutlined',
  'AlignCenterOutlined', 'AlignLeftOutlined', 'AlignRightOutlined', 'AlipayCircleOutlined',
  'AlipayOutlined', 'AliwangwangOutlined', 'AliyunOutlined', 'AmazonOutlined',
  'AndroidOutlined', 'AntCloudOutlined', 'AntDesignOutlined', 'ApartmentOutlined',
  'ApiOutlined', 'AppleOutlined', 'AppstoreAddOutlined', 'AppstoreOutlined',
  'AreaChartOutlined', 'ArrowDownOutlined', 'ArrowLeftOutlined', 'ArrowRightOutlined',
  'ArrowUpOutlined', 'ArrowsAltOutlined', 'AudioMutedOutlined', 'AudioOutlined',
  'AuditOutlined', 'BackwardOutlined', 'BankOutlined', 'BarChartOutlined',
  'BarcodeOutlined', 'BarsOutlined', 'BehanceOutlined', 'BellOutlined', 'BgColorsOutlined',
  'BlockOutlined', 'BoldOutlined', 'BookOutlined', 'BorderBottomOutlined',
  'BorderHorizontalOutlined', 'BorderInnerOutlined', 'BorderLeftOutlined',
  'BorderOuterOutlined', 'BorderOutlined', 'BorderRightOutlined', 'BorderTopOutlined',
  'BorderVerticleOutlined', 'BorderlessTableOutlined', 'BoxPlotOutlined', 'BranchesOutlined',
  'BugOutlined', 'BuildOutlined', 'BulbOutlined', 'CalculatorOutlined', 'CalendarOutlined',
  'CameraOutlined', 'CarOutlined', 'CaretDownOutlined', 'CaretLeftOutlined',
  'CaretRightOutlined', 'CaretUpOutlined', 'CarryOutOutlined', 'CheckCircleOutlined',
  'CheckOutlined', 'CheckSquareOutlined', 'ChromeOutlined', 'CiCircleOutlined',
  'CiOutlined', 'ClearOutlined', 'ClockCircleOutlined', 'CloseCircleOutlined',
  'CloseOutlined', 'CloseSquareOutlined', 'CloudDownloadOutlined', 'CloudOutlined',
  'CloudServerOutlined', 'CloudSyncOutlined', 'CloudUploadOutlined', 'ClusterOutlined',
  'CodeOutlined', 'CodeSandboxOutlined', 'CodepenOutlined', 'CoffeeOutlined',
  'ColumnHeightOutlined', 'ColumnWidthOutlined', 'CommentOutlined', 'CompassOutlined',
  'CompressOutlined', 'ConsoleSqlOutlined', 'ContactsOutlined', 'ContainerOutlined',
  'ControlOutlined', 'CopyOutlined', 'CopyrightCircleOutlined', 'CopyrightOutlined',
  'CreditCardOutlined', 'CrownOutlined', 'CustomerServiceOutlined', 'DashOutlined',
  'DashboardOutlined', 'DatabaseOutlined', 'DeleteColumnOutlined', 'DeleteOutlined',
  'DeleteRowOutlined', 'DeliveredProcedureOutlined', 'DeploymentUnitOutlined',
  'DesktopOutlined', 'DiffOutlined', 'DingdingOutlined', 'DingtalkOutlined',
  'DisconnectOutlined', 'DislikeOutlined', 'DollarCircleOutlined', 'DollarOutlined',
  'DotChartOutlined', 'DoubleLeftOutlined', 'DoubleRightOutlined', 'DownCircleOutlined',
  'DownOutlined', 'DownSquareOutlined', 'DownloadOutlined', 'DragOutlined',
  'DribbbleOutlined', 'DropboxOutlined', 'EditOutlined', 'EllipsisOutlined',
  'EnterOutlined', 'EnvironmentOutlined', 'EuroCircleOutlined', 'EuroOutlined',
  'ExceptionOutlined', 'ExclamationCircleOutlined', 'ExclamationOutlined',
  'ExpandAltOutlined', 'ExpandOutlined', 'ExperimentOutlined', 'ExportOutlined',
  'EyeInvisibleOutlined', 'EyeOutlined', 'FacebookOutlined', 'FallOutlined',
  'FastBackwardOutlined', 'FastForwardOutlined', 'FieldBinaryOutlined', 'FieldNumberOutlined',
  'FieldStringOutlined', 'FieldTimeOutlined', 'FileAddOutlined', 'FileDoneOutlined',
  'FileExcelOutlined', 'FileExclamationOutlined', 'FileFilled', 'FileGifOutlined',
  'FileImageOutlined', 'FileJpgOutlined', 'FileMarkdownOutlined', 'FileOutlined',
  'FilePdfOutlined', 'FilePptOutlined', 'FileProtectOutlined', 'FileSearchOutlined',
  'FileSyncOutlined', 'FileTextOutlined', 'FileUnknownOutlined', 'FileWordOutlined',
  'FileZipOutlined', 'FilterOutlined', 'FireOutlined', 'FlagOutlined', 'FolderAddOutlined',
  'FolderFilled', 'FolderOpenOutlined', 'FolderOutlined', 'FolderViewOutlined',
  'ForkOutlined', 'FormatPainterOutlined', 'FormOutlined', 'ForwardOutlined',
  'FrownOutlined', 'FullscreenExitOutlined', 'FullscreenOutlined', 'FunctionOutlined',
  'FundOutlined', 'FundProjectionScreenOutlined', 'FundViewOutlined', 'FunnelPlotOutlined',
  'GatewayOutlined', 'GifOutlined', 'GiftOutlined', 'GithubOutlined', 'GitlabOutlined',
  'GlobalOutlined', 'GoldOutlined', 'GoogleOutlined', 'GooglePlusOutlined', 'GroupOutlined',
  'HddOutlined', 'HeartOutlined', 'HeatMapOutlined', 'HighlightOutlined', 'HistoryOutlined',
  'HomeOutlined', 'HourglassOutlined', 'Html5Outlined', 'IdcardOutlined', 'IeOutlined',
  'ImportOutlined', 'InboxOutlined', 'InfoCircleOutlined', 'InfoOutlined', 'InsertRowAboveOutlined',
  'InsertRowBelowOutlined', 'InsertRowLeftOutlined', 'InsertRowRightOutlined',
  'InstagramOutlined', 'InsuranceOutlined', 'InteractionOutlined', 'IssuesCloseOutlined',
  'ItalicOutlined', 'KeyOutlined', 'LaptopOutlined', 'LayoutOutlined', 'LeftCircleOutlined',
  'LeftOutlined', 'LeftSquareOutlined', 'LikeOutlined', 'LineChartOutlined', 'LineHeightOutlined',
  'LineOutlined', 'LinkOutlined', 'LinkedinOutlined', 'Loading3QuartersOutlined',
  'LoadingOutlined', 'LockOutlined', 'LoginOutlined', 'LogoutOutlined', 'MacCommandOutlined',
  'MailOutlined', 'ManOutlined', 'MedicineBoxOutlined', 'MediumOutlined', 'MediumWorkmarkOutlined',
  'MehOutlined', 'MenuFoldOutlined', 'MenuOutlined', 'MenuUnfoldOutlined', 'MergeCellsOutlined',
  'MessageOutlined', 'MinusCircleOutlined', 'MinusOutlined', 'MinusSquareOutlined',
  'MobileOutlined', 'MoneyCollectOutlined', 'MonitorOutlined', 'MoreOutlined',
  'NodeCollapseOutlined', 'NodeExpandOutlined', 'NodeIndexOutlined', 'NotificationOutlined',
  'NumberOutlined', 'OneToOneOutlined', 'OrderedListOutlined', 'PaperClipOutlined',
  'PartitionOutlined', 'PauseCircleOutlined', 'PauseOutlined', 'PayCircleOutlined',
  'PercentageOutlined', 'PhoneOutlined', 'PicCenterOutlined', 'PicLeftOutlined',
  'PicRightOutlined', 'PictureOutlined', 'PieChartOutlined', 'PlayCircleOutlined',
  'PlaySquareOutlined', 'PlusCircleOutlined', 'PlusOutlined', 'PlusSquareOutlined',
  'PoundCircleOutlined', 'PoundOutlined', 'PoweroffOutlined', 'PrinterOutlined',
  'ProfileOutlined', 'ProjectOutlined', 'PropertySafetyOutlined', 'PullRequestOutlined',
  'PushpinOutlined', 'QqOutlined', 'QrcodeOutlined', 'QuestionCircleOutlined',
  'QuestionOutlined', 'RadarChartOutlined', 'RadiusBottomleftOutlined', 'RadiusBottomrightOutlined',
  'RadiusSettingOutlined', 'RadiusUpleftOutlined', 'RadiusUprightOutlined', 'ReadOutlined',
  'ReconciliationOutlined', 'RedEnvelopeOutlined', 'RedditOutlined', 'RedoOutlined',
  'ReloadOutlined', 'RestOutlined', 'RetweetOutlined', 'RightCircleOutlined',
  'RightOutlined', 'RightSquareOutlined', 'RiseOutlined', 'RobotOutlined', 'RocketOutlined',
  'RollbackOutlined', 'RotateLeftOutlined', 'RotateRightOutlined', 'SafetyCertificateOutlined',
  'SafetyOutlined', 'SaveOutlined', 'ScanOutlined', 'ScheduleOutlined', 'ScissorOutlined',
  'SearchOutlined', 'SecurityScanOutlined', 'SelectOutlined', 'SendOutlined',
  'SettingOutlined', 'ShakeOutlined', 'ShareAltOutlined', 'ShopOutlined', 'ShoppingCartOutlined',
  'ShoppingOutlined', 'ShrinkOutlined', 'SketchOutlined', 'SkinOutlined', 'SkypeOutlined',
  'SlackOutlined', 'SlidersOutlined', 'SmallDashOutlined', 'SmileOutlined', 'SnippetsOutlined',
  'SolutionOutlined', 'SortAscendingOutlined', 'SortDescendingOutlined', 'SoundOutlined',
  'SplitCellsOutlined', 'StarOutlined', 'StepBackwardOutlined', 'StepForwardOutlined',
  'StockOutlined', 'StopOutlined', 'StrikethroughOutlined', 'SubnodeOutlined',
  'SwapLeftOutlined', 'SwapOutlined', 'SwapRightOutlined', 'SwitcherOutlined',
  'SyncOutlined', 'TableOutlined', 'TabletOutlined', 'TagOutlined', 'TagsOutlined',
  'TaobaoCircleOutlined', 'TaobaoOutlined', 'TeamOutlined', 'ThunderboltOutlined',
  'ToolOutlined', 'ToTopOutlined', 'TrademarkCircleOutlined', 'TrademarkOutlined',
  'TransactionOutlined', 'TranslationOutlined', 'TrophyOutlined', 'TwitterOutlined',
  'UnderlineOutlined', 'UndoOutlined', 'UngroupOutlined', 'UnlockOutlined',
  'UpCircleOutlined', 'UpOutlined', 'UpSquareOutlined', 'UploadOutlined', 'UsbOutlined',
  'UserAddOutlined', 'UserDeleteOutlined', 'UserOutlined', 'UserSwitchOutlined',
  'UsergroupAddOutlined', 'UsergroupDeleteOutlined', 'VerifiedOutlined', 'VerticalAlignBottomOutlined',
  'VerticalAlignMiddleOutlined', 'VerticalAlignTopOutlined', 'VerticalLeftOutlined',
  'VerticalRightOutlined', 'VideoCameraAddOutlined', 'VideoCameraOutlined',
  'WalletOutlined', 'WarningOutlined', 'WechatOutlined', 'WeiboOutlined', 'WhatsAppOutlined',
  'WifiOutlined', 'WindowsOutlined', 'WomanOutlined', 'YahooOutlined', 'YoutubeOutlined',
  'YuqueOutlined', 'ZhihuOutlined',
  
  // TwoTone
  'AccountBookTwoTone', 'AlertTwoTone', 'ApiTwoTone', 'AppstoreTwoTone', 'AudioTwoTone',
  'BankTwoTone', 'BellTwoTone', 'BookTwoTone', 'BoxPlotTwoTone', 'BugTwoTone',
  'BuildTwoTone', 'BulbTwoTone', 'CalculatorTwoTone', 'CalendarTwoTone', 'CameraTwoTone',
  'CarTwoTone', 'CarryOutTwoTone', 'CheckCircleTwoTone', 'CheckSquareTwoTone',
  'CiCircleTwoTone', 'CiTwoTone', 'ClockCircleTwoTone', 'CloseCircleTwoTone',
  'CloseSquareTwoTone', 'CloudTwoTone', 'CodeTwoTone', 'CompassTwoTone', 'ContactsTwoTone',
  'ContainerTwoTone', 'ControlTwoTone', 'CopyTwoTone', 'CopyrightCircleTwoTone',
  'CopyrightTwoTone', 'CreditCardTwoTone', 'CrownTwoTone', 'CustomerServiceTwoTone',
  'DashboardTwoTone', 'DatabaseTwoTone', 'DeleteTwoTone', 'DiffTwoTone', 'DislikeTwoTone',
  'DollarCircleTwoTone', 'DollarTwoTone', 'DownCircleTwoTone', 'DownSquareTwoTone',
  'EditTwoTone', 'EnvironmentTwoTone', 'EuroCircleTwoTone', 'EuroTwoTone',
  'ExclamationCircleTwoTone', 'ExclamationTwoTone', 'ExperimentTwoTone', 'EyeInvisibleTwoTone',
  'EyeTwoTone', 'FileAddTwoTone', 'FileExcelTwoTone', 'FileExclamationTwoTone',
  'FileImageTwoTone', 'FileMarkdownTwoTone', 'FilePdfTwoTone', 'FilePptTwoTone',
  'FileTextTwoTone', 'FileTwoTone', 'FileUnknownTwoTone', 'FileWordTwoTone',
  'FileZipTwoTone', 'FilterTwoTone', 'FireTwoTone', 'FlagTwoTone', 'FolderAddTwoTone',
  'FolderOpenTwoTone', 'FolderTwoTone', 'FrownTwoTone', 'FundTwoTone', 'FunnelPlotTwoTone',
  'GiftTwoTone', 'GoldTwoTone', 'HddTwoTone', 'HeartTwoTone', 'HighlightTwoTone',
  'HomeTwoTone', 'HourglassTwoTone', 'Html5TwoTone', 'IdcardTwoTone', 'InfoCircleTwoTone',
  'InsuranceTwoTone', 'InteractionTwoTone', 'LayoutTwoTone', 'LeftCircleTwoTone',
  'LeftSquareTwoTone', 'LikeTwoTone', 'LockTwoTone', 'MailTwoTone', 'MedicineBoxTwoTone',
  'MehTwoTone', 'MessageTwoTone', 'MinusCircleTwoTone', 'MinusSquareTwoTone',
  'MobileTwoTone', 'MoneyCollectTwoTone', 'NotificationTwoTone', 'PauseCircleTwoTone',
  'PhoneTwoTone', 'PictureTwoTone', 'PieChartTwoTone', 'PlayCircleTwoTone',
  'PlaySquareTwoTone', 'PlusCircleTwoTone', 'PlusSquareTwoTone', 'PoundCircleTwoTone',
  'PrinterTwoTone', 'ProfileTwoTone', 'ProjectTwoTone', 'PropertySafetyTwoTone',
  'PushpinTwoTone', 'QuestionCircleTwoTone', 'ReconciliationTwoTone', 'RedEnvelopeTwoTone',
  'RestTwoTone', 'RightCircleTwoTone', 'RightSquareTwoTone', 'RocketTwoTone',
  'SafetyCertificateTwoTone', 'SaveTwoTone', 'ScheduleTwoTone', 'SecurityScanTwoTone',
  'SettingTwoTone', 'ShopTwoTone', 'ShoppingTwoTone', 'SkinTwoTone', 'SmileTwoTone',
  'SnippetsTwoTone', 'SoundTwoTone', 'StarTwoTone', 'StopTwoTone', 'SwitcherTwoTone',
  'TabletTwoTone', 'TagTwoTone', 'TagsTwoTone', 'ThunderboltTwoTone', 'ToolTwoTone',
  'TrademarkCircleTwoTone', 'TrophyTwoTone', 'UnlockTwoTone', 'UpCircleTwoTone',
  'UpSquareTwoTone', 'UsbTwoTone', 'VideoCameraTwoTone', 'WalletTwoTone', 'WarningTwoTone',
]);

// 递归查找所有 JSX 文件
function findJsxFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.includes('node_modules')) {
      findJsxFiles(fullPath, files);
    } else if (stat.isFile() && (item.endsWith('.jsx') || item.endsWith('.js'))) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// 检查单个文件
function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // 检查是否包含 @ant-design/icons
  if (!content.includes('@ant-design/icons')) {
    return null;
  }
  
  // 提取导入的图标
  const importMatch = content.match(/from ['"]@ant-design\/icons['"];?/);
  if (!importMatch) {
    return null;
  }
  
  // 找到导入块
  const importBlockMatch = content.match(/import\s*\{([^}]+)\}\s*from\s*['"]@ant-design\/icons['"];?/s);
  if (!importBlockMatch) {
    return null;
  }
  
  const importBlock = importBlockMatch[1];
  const importedIcons = new Set();
  
  // 提取所有导入的图标名称
  const iconRegex = /([A-Za-z]+(?:Outlined|Filled|TwoTone))(?:\s+as\s+[A-Za-z0-9_]+)?/g;
  let match;
  while ((match = iconRegex.exec(importBlock)) !== null) {
    importedIcons.add(match[1]);
  }
  
  // 查找代码中使用的图标
  const usedIcons = new Set();
  const usageRegex = /<([A-Za-z]+(?:Outlined|Filled|TwoTone))/g;
  while ((match = usageRegex.exec(content)) !== null) {
    usedIcons.add(match[1]);
  }
  
  // 找出使用了但未导入的图标
  const missingIcons = [];
  for (const icon of usedIcons) {
    if (!importedIcons.has(icon) && validIcons.has(icon)) {
      missingIcons.push(icon);
    }
  }
  
  if (missingIcons.length > 0) {
    return {
      file: path.relative(path.join(__dirname, 'kaiwu-teaching-platform', 'src'), filePath),
      missingIcons: missingIcons
    };
  }
  
  return null;
}

// 主函数
const srcDir = path.join(__dirname, 'kaiwu-teaching-platform', 'src');
const files = findJsxFiles(srcDir);

const issues = [];

console.log('扫描文件中...\n');

for (const file of files) {
  const result = checkFile(file);
  if (result) {
    issues.push(result);
    console.log(`❌ ${result.file}`);
    console.log(`   缺失图标: ${result.missingIcons.join(', ')}`);
  }
}

if (issues.length === 0) {
  console.log('✅ 所有文件图标导入正常！');
} else {
  console.log(`\n共发现 ${issues.length} 个文件存在问题`);
}
