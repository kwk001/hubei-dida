#!/usr/bin/env node

/**
 * 修复 StatCard 组件缺少 theme 的问题
 */

const fs = require('fs')
const path = require('path')

const filesToFix = [
  'kaiwu-teaching-platform/src/pages/teacher/production/gantt/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/bom/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/device-library/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/inventory/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/maintenance/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/replacement/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/scrap/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/scrap-records/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/statistics/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/tracking/index.jsx',
  'kaiwu-teaching-platform/src/pages/teacher/tools/types/index.jsx',
]

let fixedCount = 0
let errorCount = 0

filesToFix.forEach((relativePath, index) => {
  const fullPath = path.join(__dirname, relativePath)
  
  try {
    if (!fs.existsSync(fullPath)) {
      console.log(`[${index + 1}/${filesToFix.length}] ✗ 文件不存在: ${relativePath}`)
      errorCount++
      return
    }
    
    let content = fs.readFileSync(fullPath, 'utf-8')
    let originalContent = content
    
    // 查找 StatCard 组件定义，添加 theme 参数
    // 匹配 const StatCard = ({ ... }) => { 或 function StatCard({ ... }) {
    const statCardDefPattern = /(const StatCard = \(\{[^}]*)(\}\) => \{)/
    const statCardDefPattern2 = /(function StatCard\(\{[^}]*)(\}\) \{)/
    
    if (statCardDefPattern.test(content) || statCardDefPattern2.test(content)) {
      // 检查是否已经有 theme 参数
      if (!content.includes('const StatCard = ({') || content.match(/const StatCard = \(\{[^}]*theme/)) {
        // 已经有 theme 参数或不是这种定义方式
      } else {
        // 在参数列表中添加 theme
        content = content.replace(
          /(const StatCard = \(\{[^}]*isDark)(,?\s*\})/,
          '$1, theme$2'
        )
      }
    }
    
    // 修复使用 StatCard 的地方，确保传入 theme
    // 匹配 <StatCard ... isDark={isDark} ... /> 但没有 theme
    const statCardUsagePattern = /<StatCard\s+\{\.\.\.card\}\s+isDark=\{isDark\}\s+index=\{\s*index\s*\}\s*\/>/g
    
    if (statCardUsagePattern.test(content)) {
      content = content.replace(
        /(<StatCard\s+\{\.\.\.card\}\s+isDark=\{isDark\})(\s+index=\{\s*index\s*\}\s*\/>)/g,
        '$1 theme={theme}$2'
      )
    }
    
    // 另一种模式: <StatCard {...card} isDark={isDark} />
    const statCardPattern2 = /<StatCard\s+\{\.\.\.card\}\s+isDark=\{isDark\}\s*\/>/g
    if (statCardPattern2.test(content)) {
      content = content.replace(
        /(<StatCard\s+\{\.\.\.card\}\s+isDark=\{isDark\})(\s*\/>)/g,
        '$1 theme={theme}$2'
      )
    }
    
    // 检查 StatCard 组件内部是否使用了 theme
    const statCardStart = content.indexOf('const StatCard = (')
    if (statCardStart !== -1) {
      // 找到 StatCard 组件的结束位置（大致）
      let braceCount = 0
      let inStatCard = false
      let statCardEnd = statCardStart
      
      for (let i = statCardStart; i < content.length; i++) {
        if (content[i] === '{') {
          if (!inStatCard) inStatCard = true
          braceCount++
        } else if (content[i] === '}') {
          braceCount--
          if (braceCount === 0 && inStatCard) {
            statCardEnd = i
            break
          }
        }
      }
      
      const statCardContent = content.substring(statCardStart, statCardEnd)
      
      // 如果 StatCard 内部使用了 theme 但没有作为参数传入
      if (statCardContent.includes('theme.') && !statCardContent.match(/const StatCard = \(\{[^}]*theme/)) {
        // 在参数中添加 theme
        content = content.replace(
          /(const StatCard = \(\{[^}]*)(\}\) => \{)/,
          '$1, theme$2'
        )
      }
    }
    
    if (content !== originalContent) {
      fs.writeFileSync(fullPath, content, 'utf-8')
      console.log(`[${index + 1}/${filesToFix.length}] ✓ 已修复: ${relativePath}`)
      fixedCount++
    } else {
      console.log(`[${index + 1}/${filesToFix.length}] - 无需修改: ${relativePath}`)
    }
    
  } catch (error) {
    console.log(`[${index + 1}/${filesToFix.length}] ✗ 错误: ${relativePath}`)
    console.log(`    ${error.message}`)
    errorCount++
  }
})

console.log('\n========================================')
console.log(`修复完成: ${fixedCount} 个文件`)
console.log(`错误: ${errorCount} 个文件`)
console.log('========================================')
