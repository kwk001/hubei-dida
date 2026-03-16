const fs = require('fs');
const path = require('path');

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform';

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

// 修复单个文件
function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  
  // 检查是否包含 @ant-design/icons
  if (!content.includes('@ant-design/icons')) {
    return 0;
  }
  
  // 找到 @ant-design/icons 导入块的范围
  let importStart = -1;
  let importEnd = -1;
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("import {") && importStart === -1) {
      // 检查接下来的几行是否包含 @ant-design/icons
      for (let j = i; j < Math.min(i + 800, lines.length); j++) {
        if (lines[j] && lines[j].includes("@ant-design/icons")) {
          importStart = i + 1;
          break;
        }
      }
    }
    if (importStart !== -1 && lines[i] && lines[i].includes("} from '@ant-design/icons'") && importEnd === -1) {
      importEnd = i;
      break;
    }
  }
  
  if (importStart === -1 || importEnd === -1) {
    return 0;
  }
  
  // 收集所有导入项
  const seen = new Set();
  const duplicateLines = [];
  
  for (let i = importStart; i < importEnd; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    if (!trimmed || trimmed.startsWith('//')) continue;
    
    // 提取图标名称
    const match = trimmed.match(/^([A-Za-z]+(?:Outlined|Filled|TwoTone))(?:\s+as\s+([A-Za-z0-9_]+))?,$/);
    if (match) {
      const iconName = match[1];
      const alias = match[2];
      
      if (!alias && seen.has(iconName)) {
        duplicateLines.push(i);
      } else {
        seen.add(iconName);
      }
    }
  }
  
  if (duplicateLines.length > 0) {
    // 从后往前删除
    duplicateLines.sort((a, b) => b - a);
    duplicateLines.forEach(idx => {
      lines.splice(idx, 1);
    });
    
    fs.writeFileSync(filePath, lines.join('\n'));
    return duplicateLines.length;
  }
  
  return 0;
}

// 主程序
console.log('开始扫描并修复所有 JSX 文件...\n');

const allFiles = getAllJsxFiles(baseDir);
let totalFixed = 0;
let filesFixed = 0;

allFiles.forEach(filePath => {
  const fixed = fixFile(filePath);
  if (fixed > 0) {
    const relativePath = path.relative(baseDir, filePath);
    console.log(`${relativePath}: 修复 ${fixed} 个重复导入`);
    totalFixed += fixed;
    filesFixed++;
  }
});

console.log(`\n\n修复完成! 共修复 ${filesFixed} 个文件，${totalFixed} 个重复导入。`);
