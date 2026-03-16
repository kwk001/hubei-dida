#!/usr/bin/env node

/**
 * 检查JSX标签平衡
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

// 简单检查JSX标签平衡（只检查PageContainer和顶层div）
function checkJsxBalance(content, filePath) {
  const errors = []
  
  // 检查PageContainer标签
  const pageContainerOpen = (content.match(/<PageContainer>/g) || []).length
  const pageContainerClose = (content.match(/<\/PageContainer>/g) || []).length
  
  if (pageContainerOpen !== pageContainerClose) {
    errors.push('PageContainer标签不匹配: 开' + pageContainerOpen + ' 闭' + pageContainerClose)
  }
  
  // 检查是否有return语句后面直接跟PageContainer但没有包裹div的情况
  // 这种情况可能是改造时直接替换了div为PageContainer但没有正确处理
  const returnPageContainerPattern = /return \(\s*<PageContainer>/
  if (returnPageContainerPattern.test(content)) {
    // 检查是否有对应的</PageContainer>
    const closeTagIndex = content.lastIndexOf('</PageContainer>')
    const lastParenIndex = content.lastIndexOf(')')
    
    if (closeTagIndex > -1 && lastParenIndex > closeTagIndex) {
      // 检查</PageContainer>和)之间是否有其他内容
      const between = content.substring(closeTagIndex + 16, lastParenIndex).trim()
      if (between && !between.startsWith('\n') && !between.startsWith('\r')) {
        errors.push('PageContainer闭合标签后有多余内容: ' + between.substring(0, 50))
      }
    }
  }
  
  return errors
}

// 主函数
function checkAllFiles() {
  const jsxFiles = getAllJsxFiles(pagesDir)
  
  console.log('检查 ' + jsxFiles.length + ' 个页面文件...\n')
  
  let errorCount = 0
  
  jsxFiles.forEach((file, index) => {
    const relativePath = path.relative(pagesDir, file)
    try {
      const content = fs.readFileSync(file, 'utf-8')
      const errors = checkJsxBalance(content, file)
      
      if (errors.length > 0) {
        console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] ' + relativePath + ':')
        errors.forEach(err => console.log('    - ' + err))
        errorCount++
      }
    } catch (error) {
      console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] 读取错误: ' + relativePath + ' - ' + error.message)
      errorCount++
    }
  })
  
  console.log('\n========================================')
  if (errorCount === 0) {
    console.log('所有文件检查通过！')
  } else {
    console.log('发现 ' + errorCount + ' 个文件有问题')
  }
  console.log('========================================')
}

// 执行
checkAllFiles()
