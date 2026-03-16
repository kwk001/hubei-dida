const fs = require('fs');
const path = require('path');

const files = [
  'src/pages/teacher/tools/archive/index.jsx',
  'src/pages/teacher/tools/replacement/index.jsx',
  'src/pages/teacher/tools/statistics/index.jsx',
  'src/pages/teacher/tools/scrap-records/index.jsx',
  'src/pages/teacher/tools/types/index.jsx',
];

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform';

files.forEach(file => {
  const filePath = path.join(baseDir, file);
  
  if (!fs.existsSync(filePath)) {
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // 找到 @ant-design/icons 导入块
  const importRegex = /(import\s*\{)([^}]+)(\}\s*from\s*['"]@ant-design\/icons['"];)/g;
  
  content = content.replace(importRegex, (match, prefix, importsBlock, suffix) => {
    const lines = importsBlock.split('\n')
      .map(l => l.trim())
      .filter(l => l && !l.startsWith('//'));
    
    const seen = new Set();
    const uniqueLines = [];
    
    lines.forEach(line => {
      // 提取图标名称（处理别名）
      const cleanLine = line.replace(/,$/, '');
      const iconName = cleanLine.split(' as ')[0].trim();
      
      if (!seen.has(iconName)) {
        seen.add(iconName);
        uniqueLines.push(line);
      }
    });
    
    if (uniqueLines.length !== lines.length) {
      console.log(`${file}: 移除 ${lines.length - uniqueLines.length} 个重复导入`);
    }
    
    return prefix + '\n  ' + uniqueLines.join('\n  ') + '\n' + suffix;
  });
  
  fs.writeFileSync(filePath, content);
});

console.log('修复完成!');
