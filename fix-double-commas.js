const fs = require('fs');
const path = require('path');

const filesToFix = [
  'kaiwu-teaching-platform/src/pages/admin/management/courses/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/preparation/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/inventory/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/device-library/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/exam/practice-grading/index.jsx'
];

let fixedCount = 0;

for (const file of filesToFix) {
  const filePath = path.join(__dirname, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️ 文件不存在: ${file}`);
    continue;
  }
  
  let content = fs.readFileSync(filePath, 'utf-8');
  const originalContent = content;
  
  // 修复双逗号
  content = content.replace(/,,/g, ',');
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content);
    console.log(`✅ 修复: ${file}`);
    fixedCount++;
  } else {
    console.log(`ℹ️ 无需修复: ${file}`);
  }
}

console.log(`\n共修复 ${fixedCount} 个文件`);
