#!/usr/bin/env node

/**
 * 修复重复声明脚本
 */

const fs = require('fs')
const path = require('path')

const pagesDir = path.join(__dirname, 'kaiwu-teaching-platform/src/pages')

// 获取所有jsx文件
function getAllJsxFiles(dir, files = []) {
  const items = fs.readdirSync(dir)
  
  for (const item of items) {
    const fullPath = path.join(dir, item)
    const stat = fs.statSync(fullPath)
    
    if (stat.isDirectory()) {
      getAllJsxFiles(fullPath, files)
    } else if (item.endsWith('.jsx')) {
      files.push(fullPath)
    }
  }
  
  return files
}

// 修复重复声明
function fixDuplicateDeclarations(content) {
  // 查找重复的 hoveredRow 声明
  const matches = content.match(/const \[hoveredRow, setHoveredRow\] = useState\(null\)/g)
  
  if (matches && matches.length > 1) {
    // 只保留第一个声明，删除其他的
    let count = 0
    content = content.replace(/const \[hoveredRow, setHoveredRow\] = useState\(null\)/g, (match) => {
      count++
      return count === 1 ? match : ''
    })
  }
  
  return content
}

// 主函数
function fixDuplicateDeclarationsInAllFiles() {
  const jsxFiles = getAllJsxFiles(pagesDir)
  
  console.log('找到 ' + jsxFiles.length + ' 个页面文件\n')
  
  let successCount = 0
  let skipCount = 0
  let errorCount = 0
  
  jsxFiles.forEach((file, index) => {
    const relativePath = path.relative(pagesDir, file)
    try {
      let content = fs.readFileSync(file, 'utf-8')
      const newContent = fixDuplicateDeclarations(content)
      
      if (newContent !== content) {
        fs.writeFileSync(file, newContent, 'utf-8')
        console.log('✓ [' + (index + 1) + '/' + jsxFiles.length + '] 已修复重复声明: ' + relativePath)
        successCount++
      } else {
        skipCount++
      }
    } catch (error) {
      console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] 错误: ' + relativePath + ' - ' + error.message)
      errorCount++
    }
  })
  
  console.log('\n========================================')
  console.log('修复完成！')
  console.log('成功: ' + successCount + ' 个文件')
  console.log('跳过: ' + skipCount + ' 个文件')
  console.log('错误: ' + errorCount + ' 个文件')
  console.log('========================================')
}

// 执行
fixDuplicateDeclarationsInAllFiles()
