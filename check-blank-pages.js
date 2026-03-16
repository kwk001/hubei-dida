#!/usr/bin/env node

/**
 * 检查可能导致页面空白的常见问题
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

// 检查文件中的潜在问题
function checkPotentialIssues(content, filePath) {
  const issues = []
  const lines = content.split('\n')
  
  // 1. 检查是否使用了 theme 但没有定义
  const themeUsagePattern = /theme\.(?!\?)/g
  const hasThemeUsage = themeUsagePattern.test(content)
  const hasUseThemeCall = content.includes('const { theme') && content.includes('useTheme()')
  
  if (hasThemeUsage && !hasUseThemeCall) {
    issues.push('使用了 theme. 但没有调用 useTheme()')
  }
  
  // 2. 检查是否使用了 isDark 但没有定义
  const isDarkUsagePattern = /isDark(?!\?)/g
  const hasIsDarkUsage = isDarkUsagePattern.test(content)
  const hasIsDarkInDestructuring = content.includes('isDark') && content.includes('useTheme()')
  
  if (hasIsDarkUsage && !hasIsDarkInDestructuring) {
    // 检查是否在组件props中
    const isInProps = /const \w+ = \(\{[^}]*isDark/.test(content)
    if (!isInProps) {
      issues.push('使用了 isDark 但没有从 useTheme() 解构或作为props传入')
    }
  }
  
  // 3. 检查 StatCard 组件是否传入了 theme
  const statCardPattern = /<StatCard[\s\S]*?\/>/g
  const statCardMatches = content.match(statCardPattern) || []
  
  for (const match of statCardMatches) {
    if (match.includes('isDark') && !match.includes('theme=') && !match.includes('theme={theme}')) {
      issues.push('StatCard 组件传入了 isDark 但没有传入 theme')
    }
  }
  
  // 4. 检查是否有未闭合的标签
  const openTags = (content.match(/<[A-Z][a-zA-Z]*/g) || []).length
  const closeTags = (content.match(/<\/[A-Z][a-zA-Z]*/g) || []).length
  const selfClosingTags = (content.match(/<[A-Z][a-zA-Z]*[^>]*\/>/g) || []).length
  
  if (openTags - selfClosingTags !== closeTags) {
    issues.push(`标签可能不匹配: 开标签${openTags}, 闭标签${closeTags}, 自闭合${selfClosingTags}`)
  }
  
  // 5. 检查是否有重复的 import
  const importLines = lines.filter(line => line.startsWith('import '))
  const importSet = new Set()
  for (const line of importLines) {
    const trimmed = line.trim()
    if (importSet.has(trimmed)) {
      issues.push(`重复导入: ${trimmed.substring(0, 50)}...`)
    }
    importSet.add(trimmed)
  }
  
  // 6. 检查是否有重复的状态声明
  const stateDeclarations = content.match(/const \[\w+,\s*set\w+\]\s*=\s*useState/g) || []
  const stateSet = new Set()
  for (const decl of stateDeclarations) {
    const match = decl.match(/const \[(\w+),/)
    if (match) {
      const stateName = match[1]
      if (stateSet.has(stateName)) {
        issues.push(`重复的状态声明: ${stateName}`)
      }
      stateSet.add(stateName)
    }
  }
  
  return issues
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
      const issues = checkPotentialIssues(content, file)
      
      if (issues.length > 0) {
        console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] ' + relativePath + ':')
        issues.forEach(issue => console.log('    - ' + issue))
        errorCount++
        console.log('')
      }
    } catch (error) {
      console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] 读取错误: ' + relativePath)
      console.log('    ' + error.message)
      console.log('')
    }
  })
  
  console.log('========================================')
  if (errorCount === 0) {
    console.log('所有文件检查通过！')
  } else {
    console.log('发现 ' + errorCount + ' 个文件有潜在问题')
  }
  console.log('========================================')
}

// 执行
checkAllFiles()
