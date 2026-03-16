const fs = require('fs');
const path = require('path');

// Ant Design Icons 中实际存在的图标列表（基于官方文档）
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

// 修复单个文件
function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;
  let removedIcons = [];
  
  // 检查是否包含 @ant-design/icons
  if (!content.includes('@ant-design/icons')) {
    return { fixed: false, count: 0, removed: [] };
  }
  
  // 找到导入块
  const importMatch = content.match(/from ['"]@ant-design\/icons['"];?/);
  if (!importMatch) {
    return { fixed: false, count: 0, removed: [] };
  }
  
  // 提取所有导入的图标
  const importRegex = /([A-Za-z]+(?:Outlined|Filled|TwoTone))(?:\s+as\s+[A-Za-z0-9_]+)?,?/g;
  let match;
  const lines = content.split('\n');
  const linesToRemove = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('@ant-design/icons')) continue;
    
    const iconMatches = [...line.matchAll(importRegex)];
    for (const m of iconMatches) {
      const iconName = m[1];
      if (!validIcons.has(iconName)) {
        linesToRemove.push(i);
        removedIcons.push(iconName);
      }
    }
  }
  
  // 从后往前删除行
  if (linesToRemove.length > 0) {
    const uniqueLines = [...new Set(linesToRemove)].sort((a, b) => b - a);
    for (const idx of uniqueLines) {
      lines.splice(idx, 1);
    }
    content = lines.join('\n');
    fs.writeFileSync(filePath, content);
    return { fixed: true, count: removedIcons.length, removed: removedIcons };
  }
  
  return { fixed: false, count: 0, removed: [] };
}

// 主函数
const srcDir = path.join(__dirname, 'kaiwu-teaching-platform', 'src');
const files = findJsxFiles(srcDir);

let totalFixed = 0;
let totalRemoved = 0;

console.log('开始扫描文件...\n');

for (const file of files) {
  const result = fixFile(file);
  if (result.fixed) {
    totalFixed++;
    totalRemoved += result.count;
    console.log(`✓ ${path.relative(srcDir, file)}`);
    console.log(`  移除 ${result.count} 个无效图标: ${result.removed.join(', ')}`);
  }
}

console.log(`\n共修复 ${totalFixed} 个文件，移除 ${totalRemoved} 个无效图标导入`);
