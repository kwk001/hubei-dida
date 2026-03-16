const fs = require('fs');
const path = require('path');

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src';

const files = [
  'pages/admin/knowledge/exams/index.jsx',
  'pages/admin/knowledge/normal-tasks/index.jsx',
  'pages/admin/knowledge/practice-tasks/index.jsx',
];

files.forEach(file => {
  const filePath = path.join(baseDir, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`跳过: ${file} (不存在)`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // 检查是否包含 BarChartFilled
  if (!content.includes('BarChartFilled')) {
    return;
  }
  
  // 替换导入
  content = content.replace(/BarChartFilled,/g, 'BarChartOutlined,');
  
  fs.writeFileSync(filePath, content);
  console.log(`修复: ${file}`);
});

console.log('\n完成!');
