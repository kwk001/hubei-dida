const fs = require('fs');
const path = require('path');

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src';

const files = [
  'pages/teacher/tools/scrap/index.jsx',
  'pages/teacher/tools/tracking/index.jsx',
  'pages/teacher/tools/maintenance/index.jsx',
  'pages/teacher/tools/inventory/index.jsx',
];

files.forEach(file => {
  const filePath = path.join(baseDir, file);

  if (!fs.existsSync(filePath)) {
    console.log(`跳过: ${file} (不存在)`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf-8');

  // 检查是否包含 WrenchFilled
  if (!content.includes('WrenchFilled')) {
    return;
  }

  // 替换导入
  content = content.replace(/WrenchFilled,/g, 'ToolFilled,');

  // 替换使用（JSX 标签）
  content = content.replace(/<WrenchFilled/g, '<ToolFilled');

  fs.writeFileSync(filePath, content);
  console.log(`修复: ${file}`);
});

console.log('\n完成!');
