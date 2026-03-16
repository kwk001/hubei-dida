const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'kaiwu-teaching-platform', 'src');

// 需要修复的文件列表
const filesToFix = [
  {
    file: 'pages/admin/knowledge/exams/index.jsx',
    addIcons: ['DatabaseFilled', 'FileTextFilled']
  },
  {
    file: 'pages/admin/knowledge/normal-tasks/index.jsx',
    addIcons: ['DatabaseFilled', 'FlagFilled'],
    fixSyntax: true  // 有双逗号问题
  },
  {
    file: 'pages/admin/knowledge/practice/index.jsx',
    addIcons: ['DatabaseFilled', 'BuildFilled']
  },
  {
    file: 'pages/admin/knowledge/practice-tasks/index.jsx',
    addIcons: ['DatabaseFilled', 'FlagFilled']
  },
  {
    file: 'pages/admin/knowledge/questions/index.jsx',
    addIcons: ['DatabaseFilled'],
    fixSyntax: true  // 有双逗号问题
  },
  {
    file: 'pages/admin/management/classrooms/index.jsx',
    addIcons: ['ToolFilled', 'VideoCameraFilled', 'ExperimentFilled', 'EnvironmentFilled', 'BuildFilled']
  },
  {
    file: 'pages/admin/management/courses/index.jsx',
    addIcons: ['ContainerFilled', 'ProfileFilled']
  }
];

function fixFile(fileInfo) {
  const filePath = path.join(srcDir, fileInfo.file);

  if (!fs.existsSync(filePath)) {
    console.log(`⚠️ 文件不存在: ${fileInfo.file}`);
    return false;
  }

  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;

  // 修复语法错误（双逗号）
  if (fileInfo.fixSyntax) {
    const originalContent = content;
    content = content.replace(/,,/g, ',');
    if (content !== originalContent) {
      modified = true;
      console.log(`🔧 修复语法错误: ${fileInfo.file}`);
    }
  }

  // 添加缺失的图标
  if (fileInfo.addIcons && fileInfo.addIcons.length > 0) {
    // 找到导入块
    const importBlockMatch = content.match(/(import\s*\{)([^}]+)(\}\s*from\s*['"]@ant-design\/icons['"];?)/s);
    if (importBlockMatch) {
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
      const iconsToAdd = fileInfo.addIcons.filter(icon => !existingIcons.has(icon));

      if (iconsToAdd.length > 0) {
        // 添加新图标到导入块
        const newImportContent = importContent.trim() + ',\n  ' + iconsToAdd.join(',\n  ');

        // 替换导入块
        const newImport = importStart + newImportContent + '\n' + importEnd;
        content = content.replace(importBlockMatch[0], newImport);
        modified = true;
        console.log(`✅ 添加图标到 ${fileInfo.file}: ${iconsToAdd.join(', ')}`);
      }
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, content);
    return true;
  }

  return false;
}

console.log('开始修复剩余的图标问题...\n');

let fixedCount = 0;

for (const fileInfo of filesToFix) {
  if (fixFile(fileInfo)) {
    fixedCount++;
  }
}

console.log(`\n共修复 ${fixedCount} 个文件`);
