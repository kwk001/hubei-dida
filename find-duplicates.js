const fs = require('fs');
const path = require('path');

const baseDir = '/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform';

function getAllJsxFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.includes('node_modules')) {
      getAllJsxFiles(fullPath, files);
    } else if (item.endsWith('.jsx')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

const allFiles = getAllJsxFiles(baseDir);

allFiles.forEach(filePath => {
  const content = fs.readFileSync(filePath, 'utf-8');
  
  if (!content.includes('@ant-design/icons')) {
    return;
  }
  
  // 找到所有导入行
  const lines = content.split('\n');
  const importLines = [];
  let inImportBlock = false;
  let importStart = -1;
  
  lines.forEach((line, idx) => {
    if (line.includes("from '@ant-design/icons'") || line.includes('from "@ant-design/icons"')) {
      inImportBlock = false;
    }
    if (inImportBlock && line.trim().startsWith('import')) {
      inImportBlock = false;
    }
    if (line.includes("import {") && (lines.slice(idx, idx + 10).some(l => l.includes('@ant-design/icons')))) {
      inImportBlock = true;
      importStart = idx;
    }
    
    if (inImportBlock && line.trim() && !line.trim().startsWith('//')) {
      const match = line.match(/^\s+([A-Za-z]+Outlined|[A-Za-z]+Filled|[A-Za-z]+TwoTone),?$/);
      if (match) {
        importLines.push({ line: idx + 1, icon: match[1], text: line.trim() });
      }
    }
  });
  
  // 检查重复
  const seen = new Set();
  const duplicates = [];
  
  importLines.forEach(({ line, icon, text }) => {
    if (seen.has(icon)) {
      duplicates.push({ line, icon, text });
    } else {
      seen.add(icon);
    }
  });
  
  if (duplicates.length > 0) {
    const relativePath = path.relative(baseDir, filePath);
    console.log(`\n${relativePath}:`);
    duplicates.forEach(d => {
      console.log(`  第 ${d.line} 行: ${d.icon}`);
    });
  }
});

console.log('\n检查完成!');
