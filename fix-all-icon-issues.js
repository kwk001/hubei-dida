const fs = require('fs');
const path = require('path');

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src';

// 不存在或错误的图标映射到正确的图标
const iconReplacements = {
  // Filled -> Outlined/Filled 修正
  'ClockFilled': 'ClockCircleFilled',
  'TeamFilled': 'TeamOutlined',
  'BarChartFilled': 'BarChartOutlined',
  'WrenchFilled': 'ToolFilled',
  'RiseFilled': 'RiseOutlined',
  'FallFilled': 'FallOutlined',
  
  // 不存在的 File*Filled 图标
  'FileDoneFilled': 'FileDoneOutlined',
  'FileProtectFilled': 'FileProtectOutlined',
  'FileDoneTwoTone': 'FileDoneOutlined',
  'FileProtectTwoTone': 'FileProtectOutlined',
  'FileSearchTwoTone': 'FileSearchOutlined',
  'FileSyncTwoTone': 'FileSyncOutlined',
  
  // 不存在的 Cloud*Filled 图标
  'CloudUploadFilled': 'CloudUploadOutlined',
  'CloudDownloadFilled': 'CloudDownloadOutlined',
  
  // 不存在的 ShoppingCartFilled
  'ShoppingCartFilled': 'ShoppingCartOutlined',
  
  // 其他不存在的图标
  'AimFilled': 'AimOutlined',
  'GlobalFilled': 'GlobalOutlined',
};

// 递归获取所有 JSX 文件
function getAllJsxFiles(dir, files = []) {
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory() && !item.includes('node_modules') && !item.includes('.git')) {
      getAllJsxFiles(fullPath, files);
    } else if (item.endsWith('.jsx')) {
      files.push(fullPath);
    }
  }

  return files;
}

const allFiles = getAllJsxFiles(baseDir);
let totalFixed = 0;

allFiles.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;

  // 替换所有无效图标
  Object.entries(iconReplacements).forEach(([invalid, valid]) => {
    if (content.includes(invalid)) {
      // 替换导入
      const importRegex = new RegExp(`${invalid},`, 'g');
      content = content.replace(importRegex, `${valid},`);

      // 替换使用（JSX 标签）
      const jsxRegex = new RegExp(`<${invalid}`, 'g');
      content = content.replace(jsxRegex, `<${valid}`);

      modified = true;
    }
  });

  if (modified) {
    fs.writeFileSync(filePath, content);
    const relativePath = path.relative(baseDir, filePath);
    console.log(`修复: ${relativePath}`);
    totalFixed++;
  }
});

console.log(`\n共修复 ${totalFixed} 个文件`);
