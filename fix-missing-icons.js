const fs = require('fs');
const path = require('path');

// 需要修复的文件和缺失的图标映射
const filesToFix = [
  { file: 'pages/admin/knowledge/materials.jsx', icons: ['FilePdfFilled', 'FileWordFilled', 'FileExcelFilled', 'FilePptFilled', 'FileImageFilled', 'FileZipFilled', 'FileUnknownFilled', 'FileTextFilled'] },
  { file: 'pages/admin/knowledge/normal-tasks/index.jsx', icons: ['FileTextFilled', 'ContainerFilled', 'SettingFilled'] },
  { file: 'pages/admin/knowledge/practice/index.jsx', icons: ['ExperimentFilled', 'ToolFilled', 'SettingFilled', 'FileTextFilled'] },
  { file: 'pages/admin/knowledge/practice-tasks/index.jsx', icons: ['ExperimentFilled', 'ToolFilled', 'SettingFilled', 'FileTextFilled', 'ContainerFilled'] },
  { file: 'pages/admin/knowledge/questions/index.jsx', icons: ['FileTextFilled', 'SettingFilled'] },
  { file: 'pages/admin/knowledge/videos.jsx', icons: ['VideoCameraFilled', 'SettingFilled'] },
  { file: 'pages/admin/management/classes/index.jsx', icons: ['HomeFilled', 'ProfileFilled'] },
  { file: 'pages/admin/management/classrooms/index.jsx', icons: ['HomeFilled', 'ProfileFilled', 'SettingFilled', 'ContainerFilled'] },
  { file: 'pages/admin/management/courses/index.jsx', icons: ['FileTextFilled', 'SettingFilled'] },
  { file: 'pages/admin/management/scheduling/index.jsx', icons: ['HomeFilled', 'ProfileFilled', 'SettingFilled', 'ContainerFilled'] },
  { file: 'pages/admin/management/students/index.jsx', icons: ['HomeFilled'] },
  { file: 'pages/admin/management/time-slots/index.jsx', icons: ['ProfileFilled'] },
  { file: 'pages/admin/management/timetable/index.jsx', icons: ['HomeFilled', 'ProfileFilled'] },
  { file: 'pages/student/courses/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/student/exams/index.jsx', icons: ['FileTextFilled', 'FireFilled'] },
  { file: 'pages/student/knowledge/process/index.jsx', icons: ['SettingFilled', 'BuildFilled', 'FilePdfFilled', 'VideoCameraFilled'] },
  { file: 'pages/student/knowledge/wrong-questions/index.jsx', icons: ['FireFilled'] },
  { file: 'pages/student/normal-tasks/index.jsx', icons: ['ToolFilled'] },
  { file: 'pages/student/practice-tasks/index.jsx', icons: ['ExperimentFilled', 'BuildFilled', 'ToolFilled'] },
  { file: 'pages/teacher/courses/index.jsx', icons: ['AppstoreFilled'] },
  { file: 'pages/teacher/exam/exam-grading/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/teacher/exam/exams/index.jsx', icons: ['FileTextFilled', 'AppstoreFilled'] },
  { file: 'pages/teacher/exam/normal-grading/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/teacher/exam/normal-tasks/index.jsx', icons: ['FileTextFilled', 'AppstoreFilled'] },
  { file: 'pages/teacher/exam/practice-grading/index.jsx', icons: ['ExperimentFilled', 'ToolFilled'] },
  { file: 'pages/teacher/exam/practice-tasks/index.jsx', icons: ['AppstoreFilled', 'FileTextFilled'] },
  { file: 'pages/teacher/exam/wrong-questions/index.jsx', icons: ['AppstoreFilled'] },
  { file: 'pages/teacher/knowledge/materials/index.jsx', icons: ['FilePdfFilled', 'FileWordFilled', 'FileExcelFilled', 'FilePptFilled', 'FileImageFilled', 'FileZipFilled', 'FileUnknownFilled', 'FileTextFilled'] },
  { file: 'pages/teacher/knowledge/videos/index.jsx', icons: ['VideoCameraFilled'] },
  { file: 'pages/teacher/production/gantt/index.jsx', icons: ['FlagFilled', 'AppstoreFilled'] },
  { file: 'pages/teacher/production/kanban/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/teacher/production/scheduling/index.jsx', icons: ['SettingFilled', 'FileTextFilled'] },
  { file: 'pages/teacher/production/templates/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/teacher/production/workorders/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/teacher/reports/alarm-analysis/index.jsx', icons: ['FireFilled', 'FileTextFilled', 'TagsFilled'] },
  { file: 'pages/teacher/reports/alarm-categories/index.jsx', icons: ['FireFilled', 'FileTextFilled', 'TagsFilled'] },
  { file: 'pages/teacher/reports/comprehensive/index.jsx', icons: ['PieChartFilled', 'FundFilled', 'FileTextFilled', 'TagsFilled'] },
  { file: 'pages/teacher/reports/data-collection/index.jsx', icons: ['DatabaseFilled', 'SettingFilled', 'FileTextFilled', 'TagsFilled'] },
  { file: 'pages/teacher/reports/in-production/index.jsx', icons: ['CarryOutFilled', 'FileTextFilled', 'TagsFilled'] },
  { file: 'pages/teacher/reports/oee-monitor/index.jsx', icons: ['DashboardFilled', 'SettingFilled', 'FileTextFilled', 'TagsFilled'] },
  { file: 'pages/teacher/reports/oee-screen/index.jsx', icons: ['SettingFilled', 'ToolFilled'] },
  { file: 'pages/teacher/reports/status-analysis/index.jsx', icons: ['ToolFilled', 'SettingFilled', 'FileTextFilled', 'TagsFilled'] },
  { file: 'pages/teacher/tools/archive/index.jsx', icons: ['ToolFilled', 'BarcodeOutlined', 'TagsFilled'] },
  { file: 'pages/teacher/tools/bom/index.jsx', icons: ['ToolFilled', 'AppstoreFilled', 'CopyFilled', 'BarcodeOutlined', 'FileTextFilled', 'TagsFilled'] },
  { file: 'pages/teacher/tools/checkout/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/teacher/tools/device-library/index.jsx', icons: ['SettingFilled', 'DatabaseFilled', 'ToolFilled', 'AppstoreFilled', 'TagsFilled', 'BuildFilled'] },
  { file: 'pages/teacher/tools/inventory/index.jsx', icons: ['SettingFilled', 'HomeFilled', 'TagsFilled', 'ToolFilled', 'ContainerFilled', 'FileTextFilled'] },
  { file: 'pages/teacher/tools/maintenance/index.jsx', icons: ['SettingFilled', 'ToolFilled', 'TagsFilled'] },
  { file: 'pages/teacher/tools/preparation/index.jsx', icons: ['ContainerFilled', 'SettingFilled', 'FileTextFilled'] },
  { file: 'pages/teacher/tools/replacement/index.jsx', icons: ['BarcodeOutlined', 'ToolFilled', 'FileTextFilled'] },
  { file: 'pages/teacher/tools/requirements-student/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/teacher/tools/requirements-teacher/index.jsx', icons: ['FileTextFilled'] },
  { file: 'pages/teacher/tools/scrap/index.jsx', icons: ['SettingFilled', 'ToolFilled', 'TagsFilled', 'FileTextFilled'] },
  { file: 'pages/teacher/tools/scrap-records/index.jsx', icons: ['FileTextFilled', 'CalendarFilled', 'ToolFilled', 'TagsFilled'] },
  { file: 'pages/teacher/tools/statistics/index.jsx', icons: ['ToolFilled', 'SettingFilled', 'TagsFilled', 'CalendarFilled', 'PieChartFilled'] },
  { file: 'pages/teacher/tools/tracking/index.jsx', icons: ['HomeFilled', 'SettingFilled', 'ToolFilled', 'DatabaseFilled', 'AppstoreFilled', 'EnvironmentFilled', 'TagsFilled'] },
  { file: 'pages/teacher/tools/types/index.jsx', icons: ['TagsFilled', 'ToolFilled', 'ThunderboltFilled', 'AppstoreFilled', 'SlidersFilled', 'BarcodeOutlined'] },
];

const srcDir = path.join(__dirname, 'kaiwu-teaching-platform', 'src');

function fixFile(fileInfo) {
  const filePath = path.join(srcDir, fileInfo.file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️ 文件不存在: ${fileInfo.file}`);
    return false;
  }
  
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // 检查是否包含 @ant-design/icons
  if (!content.includes('@ant-design/icons')) {
    console.log(`⚠️ 没有图标导入: ${fileInfo.file}`);
    return false;
  }
  
  // 找到导入块
  const importBlockMatch = content.match(/(import\s*\{)([^}]+)(\}\s*from\s*['"]@ant-design\/icons['"];?)/s);
  if (!importBlockMatch) {
    console.log(`⚠️ 无法找到导入块: ${fileInfo.file}`);
    return false;
  }
  
  const importStart = importBlockMatch[1];
  const importContent = importBlockMatch[2];
  const importEnd = importBlockMatch[3];
  
  // 提取已导入的图标
  const existingIcons = new Set();
  const iconRegex = /([A-Za-z]+(?:Outlined|Filled|TwoTone))(?:\s+as\s+[A-Za-z0-9_]+)?/g;
  let match;
  while ((match = iconRegex.exec(importContent)) !== null) {
    existingIcons.add(match[1]);
  }
  
  // 找出需要添加的图标
  const iconsToAdd = fileInfo.icons.filter(icon => !existingIcons.has(icon));
  
  if (iconsToAdd.length === 0) {
    return false;
  }
  
  // 添加新图标到导入块
  const newImportContent = importContent.trim() + ',\n  ' + iconsToAdd.join(',\n  ');
  
  // 替换导入块
  const newImport = importStart + newImportContent + '\n' + importEnd;
  content = content.replace(importBlockMatch[0], newImport);
  
  fs.writeFileSync(filePath, content);
  console.log(`✅ 修复: ${fileInfo.file}`);
  console.log(`   添加图标: ${iconsToAdd.join(', ')}`);
  return true;
}

console.log('开始修复缺失的图标...\n');

let fixedCount = 0;

for (const fileInfo of filesToFix) {
  if (fixFile(fileInfo)) {
    fixedCount++;
  }
}

console.log(`\n共修复 ${fixedCount} 个文件`);
