const fs = require('fs');
const path = require('path');

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform';

// 递归获取所有 JSX 文件
function getAllJsxFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.includes('node_modules')) {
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
  const originalContent = content;
  
  // 检查是否包含 @ant-design/icons 导入
  if (!content.includes('@ant-design/icons')) {
    return;
  }
  
  // 找到所有 @ant-design/icons 导入块并修复
  const importRegex = /(import\s*\{)([\s\S]*?)(\}\s*from\s*['"]@ant-design\/icons['"];)/g;
  
  content = content.replace(importRegex, (match, prefix, importsBlock, suffix) => {
    const lines = importsBlock.split('\n')
      .map(l => l.trim())
      .filter(l => l && !l.startsWith('//'));
    
    const seen = new Set();
    const uniqueLines = [];
    let duplicatesFound = 0;
    
    lines.forEach(line => {
      const cleanLine = line.replace(/,$/, '');
      const iconName = cleanLine.split(' as ')[0].trim();
      
      if (!seen.has(iconName)) {
        seen.add(iconName);
        uniqueLines.push(line);
      } else {
        duplicatesFound++;
      }
    });
    
    if (duplicatesFound > 0) {
      const relativePath = path.relative(baseDir, filePath);
      console.log(`${relativePath}: 移除 ${duplicatesFound} 个重复导入`);
      totalFixed += duplicatesFound;
    }
    
    return prefix + '\n  ' + uniqueLines.join('\n  ') + '\n' + suffix;
  });
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content);
  }
});

console.log(`\n总共修复了 ${totalFixed} 个重复导入!`);
