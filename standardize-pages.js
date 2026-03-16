#!/usr/bin/env node

/**
 * 页面标准化脚本
 * 将所有列表页面按照 teacher/courses/index.jsx 的标准进行改造
 */

const fs = require('fs')
const path = require('path')

// 需要跳过的页面（已经是标准或不需要改造）
const skipPages = [
  'teacher/courses/index.jsx',
  'admin/knowledge/videos.jsx',
  'login/index.jsx',
  'dashboard/index.jsx'
]

// 主函数
function standardizePages() {
  const pagesDir = path.join(__dirname, 'kaiwu-teaching-platform/src/pages')
  
  // 获取所有jsx文件
  function getAllJsxFiles(dir, files = []) {
    const items = fs.readdirSync(dir)
    
    for (const item of items) {
      const fullPath = path.join(dir, item)
      const stat = fs.statSync(fullPath)
      
      if (stat.isDirectory()) {
        getAllJsxFiles(fullPath, files)
      } else if (item.endsWith('.jsx') && !item.includes('dashboard') && !item.includes('login')) {
        const relativePath = path.relative(pagesDir, fullPath)
        if (!skipPages.some(skip => relativePath.includes(skip))) {
          files.push(fullPath)
        }
      }
    }
    
    return files
  }
  
  const jsxFiles = getAllJsxFiles(pagesDir)
  
  console.log('找到 ' + jsxFiles.length + ' 个需要标准化的页面')
  console.log('跳过以下页面:', skipPages)
  
  // 这里我们只是打印信息，实际修改需要谨慎处理
  // 建议先备份，然后逐个确认修改
  jsxFiles.forEach((file, index) => {
    console.log((index + 1) + '. ' + path.relative(pagesDir, file))
  })
  
  return jsxFiles
}

// 执行
const files = standardizePages()

console.log('\n注意：这是一个分析脚本，不会实际修改文件。')
console.log('建议手动逐个修改页面，或使用更精细的替换策略。')
console.log('已创建的公共组件可以在 @/components/common 中导入使用。')
