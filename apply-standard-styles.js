#!/usr/bin/env node

/**
 * 批量应用标准样式脚本
 * 为所有列表页面添加标准样式引用
 */

const fs = require('fs')
const path = require('path')

// 需要跳过的页面
const skipPages = [
  'teacher/courses/index.jsx',
  'admin/knowledge/videos.jsx',
  'login/index.jsx',
  'dashboard/index.jsx'
]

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

// 检查文件是否需要添加样式引用
function needsStyleImport(content) {
  return !content.includes('standard-page.css')
}

// 添加样式引用
function addStyleImport(content) {
  // 在最后一个 import 语句后添加样式引用
  const lines = content.split('\n')
  let lastImportIndex = -1
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('import ')) {
      lastImportIndex = i
    }
  }
  
  if (lastImportIndex !== -1) {
    lines.splice(lastImportIndex + 1, 0, "import '@/styles/standard-page.css'")
    return lines.join('\n')
  }
  
  return content
}

// 主函数
function applyStandardStyles() {
  const jsxFiles = getAllJsxFiles(pagesDir)
  
  console.log('找到 ' + jsxFiles.length + ' 个页面文件')
  console.log('开始应用标准样式...\n')
  
  let successCount = 0
  let skipCount = 0
  
  jsxFiles.forEach((file, index) => {
    const relativePath = path.relative(pagesDir, file)
    const content = fs.readFileSync(file, 'utf-8')
    
    if (needsStyleImport(content)) {
      const newContent = addStyleImport(content)
      fs.writeFileSync(file, newContent, 'utf-8')
      console.log('✓ [' + (index + 1) + '/' + jsxFiles.length + '] 已添加样式: ' + relativePath)
      successCount++
    } else {
      console.log('- [' + (index + 1) + '/' + jsxFiles.length + '] 已存在样式: ' + relativePath)
      skipCount++
    }
  })
  
  console.log('\n========================================')
  console.log('处理完成！')
  console.log('成功添加: ' + successCount + ' 个文件')
  console.log('跳过: ' + skipCount + ' 个文件')
  console.log('========================================')
}

// 执行
applyStandardStyles()
