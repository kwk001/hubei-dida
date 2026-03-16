const fs = require('fs');

const filePath = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages/teacher/tools/types/index.jsx';

let content = fs.readFileSync(filePath, 'utf-8');

// 找到所有 @ant-design/icons 导入块
const importBlocks = [];
const regex = /import\s*\{([\s\S]*?)\}\s*from\s*['"]@ant-design\/icons['"];/g;

let match;
while ((match = regex.exec(content)) !== null) {
  importBlocks.push({
    fullMatch: match[0],
    imports: match[1],
    index: match.index
  });
}

console.log(`找到 ${importBlocks.length} 个导入块`);

if (importBlocks.length > 1) {
  // 合并所有导入
  const allIcons = new Set();
  
  importBlocks.forEach(block => {
    const lines = block.imports.split('\n')
      .map(l => l.trim())
      .filter(l => l && l !== '' && !l.startsWith('//'));
    
    lines.forEach(line => {
      const cleanLine = line.replace(/,$/, '');
      const iconName = cleanLine.split(/\s+as\s+/)[0].trim();
      allIcons.add(iconName);
    });
  });
  
  // 创建新的导入块
  const sortedIcons = Array.from(allIcons).sort();
  const newImportBlock = `import {\n  ${sortedIcons.join(',\n  ')}\n} from '@ant-design/icons';`;
  
  // 替换第一个导入块
  const firstBlock = importBlocks[0];
  let newContent = content.substring(0, firstBlock.index) + 
                   newImportBlock + 
                   content.substring(firstBlock.index + firstBlock.fullMatch.length);
  
  // 删除其他导入块
  for (let i = importBlocks.length - 1; i > 0; i--) {
    const block = importBlocks[i];
    const idx = newContent.indexOf(block.fullMatch);
    if (idx !== -1) {
      newContent = newContent.substring(0, idx) + newContent.substring(idx + block.fullMatch.length);
    }
  }
  
  fs.writeFileSync(filePath, newContent);
  console.log(`已合并 ${importBlocks.length} 个导入块，共 ${sortedIcons.length} 个唯一图标`);
} else {
  console.log('只有一个导入块，无需合并');
}
