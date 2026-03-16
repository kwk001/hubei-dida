const fs = require('fs');
const path = require('path');

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src';

const files = [
  'pages/admin/knowledge/practice-tasks/index.jsx',
  'pages/admin/knowledge/normal-tasks/index.jsx',
  'pages/admin/knowledge/exams/index.jsx',
  'pages/admin/knowledge/materials.jsx',
  'pages/teacher/production/gantt/index.jsx',
  'pages/teacher/exam/normal-grading/index.jsx',
  'pages/teacher/exam/practice-grading/index.jsx',
  'pages/teacher/exam/exam-grading/index.jsx',
  'pages/admin/management/scheduling/index.jsx',
  'pages/admin/management/timetable/index.jsx',
  'pages/admin/management/classrooms/index.jsx',
  'pages/admin/management/classes/index.jsx',
];

files.forEach(file => {
  const filePath = path.join(baseDir, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`跳过: ${file} (不存在)`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // 检查是否包含 TeamFilled
  if (!content.includes('TeamFilled')) {
    return;
  }
  
  // 替换导入
  content = content.replace(/TeamFilled,/g, 'TeamOutlined,');
  
  // 替换使用
  content = content.replace(/<TeamFilled/g, '<TeamOutlined');
  
  fs.writeFileSync(filePath, content);
  console.log(`修复: ${file}`);
});

console.log('\n完成!');
