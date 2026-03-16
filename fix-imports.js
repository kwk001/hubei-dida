const fs = require('fs');
const path = require('path');

// 需要检查的文件列表
const files = [
  'src/pages/teacher/tools/archive/index.jsx',
  'src/pages/teacher/tools/replacement/index.jsx',
  'src/pages/teacher/tools/statistics/index.jsx',
  'src/pages/teacher/tools/scrap-records/index.jsx',
  'src/pages/teacher/tools/types/index.jsx',
  'src/pages/teacher/tools/tracking/index.jsx',
  'src/pages/teacher/tools/inventory/index.jsx',
  'src/pages/teacher/tools/maintenance/index.jsx',
  'src/pages/teacher/tools/device-library/index.jsx',
  'src/pages/teacher/tools/checkout/index.jsx',
  'src/pages/teacher/tools/preparation/index.jsx',
];

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform';

files.forEach(file => {
  const filePath = path.join(baseDir, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`跳过: ${file} (文件不存在)`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf-8');
  const originalContent = content;
  
  // 找到所有导入语句
  const importRegex = /import\s*\{([^}]+)\}\s*from\s*['"]@ant-design\/icons['"]/g;
  
  let match;
  while ((match = importRegex.exec(originalContent)) !== null) {
    const importsBlock = match[1];
    const lines = importsBlock.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//'));
    
    const seen = new Set();
    const duplicates = [];
    
    lines.forEach(line => {
      // 提取图标名称（处理别名）
      const iconName = line.replace(/,$/, '').split(' as ')[0].trim();
      if (seen.has(iconName)) {
        duplicates.push(line);
      } else {
        seen.add(iconName);
      }
    });
    
    if (duplicates.length > 0) {
      console.log(`\n文件: ${file}`);
      console.log(`发现 ${duplicates.length} 个重复导入:`);
      duplicates.forEach(d => console.log(`  - ${d}`));
    }
  }
});

console.log('\n检查完成!');
