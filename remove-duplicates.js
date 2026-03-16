const fs = require('fs');

const filePath = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages/teacher/tools/types/index.jsx';

let content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

// 找到 @ant-design/icons 导入块的范围
let importStart = -1;
let importEnd = -1;

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("import {") && importStart === -1) {
    // 检查接下来的几行是否包含 @ant-design/icons
    for (let j = i; j < Math.min(i + 600, lines.length); j++) {
      if (lines[j] && lines[j].includes("@ant-design/icons")) {
        importStart = i + 1; // 从 { 后开始
        break;
      }
    }
  }
  if (importStart !== -1 && lines[i].includes("} from '@ant-design/icons'") && importEnd === -1) {
    importEnd = i;
    break;
  }
}

console.log(`导入块范围: 第 ${importStart} 行 到 第 ${importEnd} 行`);

if (importStart === -1 || importEnd === -1) {
  console.log('未找到导入块');
  process.exit(1);
}

// 收集所有导入项
const seen = new Set();
const uniqueLines = [];
const duplicateLines = [];

for (let i = importStart; i < importEnd; i++) {
  const line = lines[i];
  const trimmed = line.trim();
  
  // 跳过空行和注释
  if (!trimmed || trimmed.startsWith('//')) {
    uniqueLines.push({ index: i, line });
    continue;
  }
  
  // 提取图标名称
  const match = trimmed.match(/^([A-Za-z]+(?:Outlined|Filled|TwoTone))(?:\s+as\s+([A-Za-z0-9_]+))?,$/);
  if (match) {
    const iconName = match[1];
    const alias = match[2];
    
    // 如果已经有这个图标（不带别名），跳过
    if (!alias && seen.has(iconName)) {
      duplicateLines.push({ index: i, line, iconName });
    } else {
      seen.add(iconName);
      uniqueLines.push({ index: i, line });
    }
  } else {
    uniqueLines.push({ index: i, line });
  }
}

console.log(`\n找到 ${duplicateLines.length} 个重复导入:`);
duplicateLines.forEach(d => {
  console.log(`  第 ${d.index + 1} 行: ${d.iconName}`);
});

// 删除重复行（从后往前删除）
const linesToDelete = duplicateLines.map(d => d.index).sort((a, b) => b - a);
linesToDelete.forEach(idx => {
  lines.splice(idx, 1);
});

// 写回文件
fs.writeFileSync(filePath, lines.join('\n'));
console.log(`\n已删除 ${linesToDelete.length} 个重复导入`);
