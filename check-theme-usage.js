#!/usr/bin/env node

/**
 * 检查 theme 变量使用是否正确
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

// 检查文件中的 theme 使用
function checkThemeUsage(content, filePath) {
  const errors = []
  
  // 检查是否使用了 theme. 但没有定义 useTheme
  const hasThemeUsage = content.includes('theme.') || content.includes('theme?.')
  const hasUseThemeImport = content.includes("import { useTheme }") || content.includes("from '@/contexts/ThemeContext'")
  const hasUseThemeCall = content.includes('const { theme, isDark } = useTheme()') || 
                          content.includes('const { theme') && content.includes('useTheme()')
  
  if (hasThemeUsage && hasUseThemeImport && !hasUseThemeCall) {
    // 可能有问题，进一步检查
    // 检查是否在组件内部使用
    const lines = content.split('\n')
    let useThemeLine = -1
    let firstThemeUsage = -1
    
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('const { theme') && lines[i].includes('useTheme()')) {
        useThemeLine = i
      }
      if (firstThemeUsage === -1 && (lines[i].includes('theme.') || lines[i].includes('theme?.')) && !lines[i].includes('//')) {
        firstThemeUsage = i
      }
    }
    
    if (firstThemeUsage !== -1 && useThemeLine !== -1 && firstThemeUsage < useThemeLine) {
      errors.push('第 ' + (firstThemeUsage + 1) + ' 行使用了 theme，但 useTheme() 在第 ' + (useThemeLine + 1) + ' 行才定义')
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
      const errors = checkThemeUsage(content, file)
      
      if (errors.length > 0) {
        console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] ' + relativePath + ':')
        errors.forEach(err => console.log('    - ' + err))
        errorCount++
      }
    } catch (error) {
      console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] 读取错误: ' + relativePath)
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
