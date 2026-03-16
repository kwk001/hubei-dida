const fs = require('fs');
const path = require('path');

// 无效图标到有效图标的映射
const invalidIconMap = {
  // 投影仪相关
  'ProjectorFilled': 'VideoCameraFilled',
  'ProjectorOutlined': 'VideoCameraOutlined',
  
  // 社交媒体相关（可能不存在）
  'FacebookSquareFilled': 'FacebookFilled',
  'FacebookSquareOutlined': 'FacebookOutlined',
  'TwitterSquareFilled': 'TwitterSquareFilled',
  'TwitterSquareOutlined': 'TwitterOutlined',
  
  // 其他可能不存在的图标
  'WeiboSquareFilled': 'WeiboFilled',
  'WeiboSquareOutlined': 'WeiboOutlined',
  'WechatSquareFilled': 'WechatFilled',
  'WechatSquareOutlined': 'WechatOutlined',
  'QqSquareFilled': 'QqFilled',
  'QqSquareOutlined': 'QqOutlined',
  
  // 其他可能不存在的 Filled 图标
  'ChromeFilled': 'ChromeOutlined',
  'GithubFilled': 'GithubOutlined',
  'GitlabFilled': 'GitlabOutlined',
  'AndroidFilled': 'AndroidOutlined',
  'AppleFilled': 'AppleOutlined',
  'WindowsFilled': 'WindowsOutlined',
  'IeFilled': 'IeOutlined',
  'Html5Filled': 'Html5Outlined',
};

// 需要删除的图标（没有合适的替代）
const iconsToRemove = [
  'ProjectorFilled',
  'ProjectorOutlined',
  'FacebookSquareFilled',
  'FacebookSquareOutlined',
  'TwitterSquareFilled',
  'TwitterSquareOutlined',
  'WeiboSquareFilled',
  'WeiboSquareOutlined',
  'WechatSquareFilled',
  'WechatSquareOutlined',
  'QqSquareFilled',
  'QqSquareOutlined',
  'ChromeFilled',
  'GithubFilled',
  'GitlabFilled',
  'AndroidFilled',
  'AppleFilled',
  'WindowsFilled',
  'IeFilled',
  'Html5Filled',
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
  
  // 检查是否包含 @ant-design/icons
  if (!content.includes('@ant-design/icons')) {
    return { fixed: false, count: 0 };
  }
  
  // 删除无效的图标导入
  for (const icon of iconsToRemove) {
    const regex = new RegExp(`\\s+${icon},?\\n`, 'g');
    if (regex.test(content)) {
      content = content.replace(regex, '\n');
      modified = true;
    }
  }
  
  if (modified) {
    fs.writeFileSync(filePath, content);
    return { fixed: true, count: 1 };
  }
  
  return { fixed: false, count: 0 };
}

// 主函数
const srcDir = path.join(__dirname, 'kaiwu-teaching-platform', 'src');
const files = findJsxFiles(srcDir);

let totalFixed = 0;
let fixedFiles = [];

for (const file of files) {
  const result = fixFile(file);
  if (result.fixed) {
    totalFixed++;
    fixedFiles.push(file);
    console.log(`修复: ${path.relative(srcDir, file)}`);
  }
}

console.log(`\n共修复 ${totalFixed} 个文件`);
