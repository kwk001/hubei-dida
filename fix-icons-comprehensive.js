const fs = require('fs');
const path = require('path');

// 所有已知不存在的图标（根据错误信息逐步添加）
const invalidIcons = [
  'ProjectorFilled',
  'ProjectorOutlined', 
  'FacebookSquareFilled',
  'FileSearchFilled',
  'FileSyncFilled',
  'FileWarningFilled',
  'FileMarkdownFilled',
  'FileExcelFilled',
  'FilePdfFilled',
  'FileImageFilled',
  'FileZipFilled',
  'FilePptFilled',
  'FileWordFilled',
  'FileUnknownFilled',
  'FileAddFilled',
  'FileDoneFilled',
  'FileExclamationFilled',
  'FileProtectFilled',
  'FileTextFilled',
  'SnippetsFilled',
  'IssuesCloseFilled',
  'VerifiedFilled',
  'BuildFilled',
  'ContainerFilled',
  'ProfileFilled',
  'FundFilled',
  'PieChartFilled',
  'DashboardFilled',
  'ControlFilled',
  'SlidersFilled',
  'ThunderboltFilled',
  'FireFilled',
  'GoldFilled',
  'ExperimentFilled',
  'ToolFilled',
  'TagsFilled',
  'AppstoreFilled',
  'DatabaseFilled',
  'HomeFilled',
  'EnvironmentFilled',
  'PushpinFilled',
  'FlagFilled',
  'CloudFilled',
  'HddFilled',
  'UsbFilled',
  'SaveFilled',
  'PrinterFilled',
  'CarryOutFilled',
  'SkinFilled',
  'SmileFilled',
  'FrownFilled',
  'MehFilled',
  'MessageFilled',
  'MailFilled',
  'PhoneFilled',
  'MobileFilled',
  'TabletFilled',
  'LaptopFilled',
  'ShoppingFilled',
  'WalletFilled',
  'CreditCardFilled',
  'RedEnvelopeFilled',
  'HeartFilled',
  'LikeFilled',
  'GiftFilled',
  'RestFilled',
  'CoffeeFilled',
  'MedicineBoxFilled',
  'CopyFilled',
  'SettingFilled',
  'VideoCameraFilled',
  'SoundFilled',
  'BarcodeOutlined',
];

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
  let removedCount = 0;
  
  // 检查是否包含 @ant-design/icons
  if (!content.includes('@ant-design/icons')) {
    return { fixed: false, count: 0 };
  }
  
  // 删除无效的图标导入
  for (const icon of invalidIcons) {
    // 匹配各种格式的导入
    const patterns = [
      new RegExp(`\\s+${icon},?\\n`, 'g'),
      new RegExp(`^\\s*${icon},?\\n`, 'gm'),
    ];
    
    for (const pattern of patterns) {
      if (pattern.test(content)) {
        content = content.replace(pattern, '\n');
        modified = true;
        removedCount++;
      }
    }
  }
  
  if (modified) {
    fs.writeFileSync(filePath, content);
    return { fixed: true, count: removedCount };
  }
  
  return { fixed: false, count: 0 };
}

// 主函数
const srcDir = path.join(__dirname, 'kaiwu-teaching-platform', 'src');
const files = findJsxFiles(srcDir);

let totalFixed = 0;
let totalRemoved = 0;
let fixedFiles = [];

for (const file of files) {
  const result = fixFile(file);
  if (result.fixed) {
    totalFixed++;
    totalRemoved += result.count;
    fixedFiles.push(path.relative(srcDir, file));
    console.log(`修复: ${path.relative(srcDir, file)} (移除 ${result.count} 个)`);
  }
}

console.log(`\n共修复 ${totalFixed} 个文件，移除 ${totalRemoved} 个无效图标导入`);
