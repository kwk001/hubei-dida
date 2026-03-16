#!/usr/bin/env node

/**
 * 修复重复导入脚本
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

// 修复重复导入
function fixDuplicateImports(content) {
  // 修复 useAnimatedNumber 重复导入
  const duplicatePattern = /(import \{ useAnimatedNumber \} from '@\/hooks\/useAnimatedNumber')\n\1/
  content = content.replace(duplicatePattern, '$1')
  
  // 修复 StatCard 重复导入
  const duplicateStatCard = /(import \{ StatCard, PageContainer \} from '@\/components\/common')\n\1/
  content = content.replace(duplicateStatCard, '$1')
  
  return content
}

// 主函数
function fixDuplicateImportsInAllFiles() {
  const jsxFiles = getAllJsxFiles(pagesDir)
  
  console.log('找到 ' + jsxFiles.length + ' 个页面文件\n')
  
  let successCount = 0
  let skipCount = 0
  let errorCount = 0
  
  jsxFiles.forEach((file, index) => {
    const relativePath = path.relative(pagesDir, file)
    try {
      let content = fs.readFileSync(file, 'utf-8')
      const newContent = fixDuplicateImports(content)
      
      if (newContent !== content) {
        fs.writeFileSync(file, newContent, 'utf-8')
        console.log('✓ [' + (index + 1) + '/' + jsxFiles.length + '] 已修复重复导入: ' + relativePath)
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
fixDuplicateImportsInAllFiles()
