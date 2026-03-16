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

// 解析导入块
function parseImports(content) {
  const imports = [];
  const regex = /import\s*\{([^}]+)\}\s*from\s*['"]@ant-design\/icons['"];/g;
  
  let match;
  while ((match = regex.exec(content)) !== null) {
    const block = match[1];
    const lines = block.split('\n')
      .map(l => l.trim())
      .filter(l => l && l !== '' && !l.startsWith('//'));
    
    lines.forEach((line, idx) => {
      // 提取图标名称，处理别名
      const cleanLine = line.replace(/,$/, '');
      const parts = cleanLine.split(/\s+as\s+/);
      const iconName = parts[0].trim();
      const alias = parts[1] ? parts[1].trim() : null;
      
      imports.push({
        fullLine: line,
        iconName,
        alias,
        index: idx
      });
    });
  }
  
  return imports;
}

// 修复文件
function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;
  
  // 找到所有 @ant-design/icons 导入块
  const regex = /(import\s*\{)([\s\S]*?)(\}\s*from\s*['"]@ant-design\/icons['"];)/g;
  
  content = content.replace(regex, (match, prefix, importsBlock, suffix) => {
    const lines = importsBlock.split('\n')
      .map(l => l.trim())
      .filter(l => l && l !== '' && !l.startsWith('//'));
    
    const seen = new Map(); // iconName -> fullLine
    const uniqueLines = [];
    const duplicates = [];
    
    lines.forEach(line => {
      const cleanLine = line.replace(/,$/, '');
      const parts = cleanLine.split(/\s+as\s+/);
      const iconName = parts[0].trim();
      
      if (seen.has(iconName)) {
        duplicates.push({ iconName, line });
      } else {
        seen.set(iconName, line);
        uniqueLines.push(line);
      }
    });
    
    if (duplicates.length > 0) {
      modified = true;
      const relativePath = path.relative(baseDir, filePath);
      console.log(`\n${relativePath}:`);
      console.log(`  移除 ${duplicates.length} 个重复:`);
      duplicates.forEach(d => console.log(`    - ${d.iconName}`));
    }
    
    // 重新构建导入块
    const formattedLines = uniqueLines.map((line, idx) => {
      const isLast = idx === uniqueLines.length - 1;
      const hasComma = line.endsWith(',');
      if (isLast && hasComma) {
        return line;
      } else if (!isLast && !hasComma) {
        return line + ',';
      }
      return line;
    });
    
    return prefix + '\n  ' + formattedLines.join('\n  ') + '\n' + suffix;
  });
  
  if (modified) {
    fs.writeFileSync(filePath, content);
    return true;
  }
  return false;
}

// 主程序
console.log('开始扫描所有 JSX 文件...\n');

const allFiles = getAllJsxFiles(baseDir);
let fixedCount = 0;

allFiles.forEach(filePath => {
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // 只处理包含 @ant-design/icons 的文件
  if (!content.includes('@ant-design/icons')) {
    return;
  }
  
  if (fixFile(filePath)) {
    fixedCount++;
  }
});

console.log(`\n\n修复完成! 共修复 ${fixedCount} 个文件。`);
