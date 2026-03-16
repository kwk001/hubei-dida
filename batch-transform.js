#!/usr/bin/env node

/**
 * 批量页面改造脚本
 * 自动应用标准改造模式到所有页面
 */

const fs = require('fs')
const path = require('path')

// 需要跳过的页面（已经是标准或不需要改造）
const skipPages = [
  'teacher/courses/index.jsx',
  'admin/knowledge/videos.jsx',
  'login/index.jsx',
  'dashboard/index.jsx',
  'admin/management/courses/index.jsx' // 已完成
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

// 添加公共组件导入
function addCommonImports(content) {
  // 检查是否已有公共组件导入
  if (content.includes('StatCard') || content.includes('PageContainer')) {
    return content
  }
  
  // 在 useTheme 导入后添加公共组件导入
  const useThemeImport = "import { useTheme } from '@/contexts/ThemeContext'"
  const commonImport = "import { StatCard, PageContainer } from '@/components/common'\nimport { useAnimatedNumber } from '@/hooks/useAnimatedNumber'"
  
  return content.replace(useThemeImport, useThemeImport + '\n' + commonImport)
}

// 添加 ReloadOutlined 导入
function addReloadOutlinedImport(content) {
  if (content.includes('ReloadOutlined')) {
    return content
  }
  
  // 在 UpOutlined 后添加 ReloadOutlined
  return content.replace(
    /UpOutlined,?(\s*)/,
    'UpOutlined,\n  ReloadOutlined,'
  )
}

// 替换 div 容器为 PageContainer
function replaceContainer(content) {
  // 替换开始标签
  content = content.replace(
    /return \(\s*<div style=\{\{ padding: '24px' \}\}>/,
    'const [hoveredRow, setHoveredRow] = useState(null)\n\n  return (\n    <PageContainer>'
  )
  
  // 替换结束标签（找到最后的 </div> 在 export 之前）
  content = content.replace(
    /(\s*<\/Modal>\s*)<\/div>(\s*\)\s*}\s*export default)/,
    '$1</PageContainer>$2'
  )
  
  return content
}

// 主函数
function batchTransform() {
  const jsxFiles = getAllJsxFiles(pagesDir)
  
  console.log('找到 ' + jsxFiles.length + ' 个需要改造的页面文件\n')
  
  let successCount = 0
  let skipCount = 0
  let errorCount = 0
  
  jsxFiles.forEach((file, index) => {
    const relativePath = path.relative(pagesDir, file)
    try {
      let content = fs.readFileSync(file, 'utf-8')
      let modified = false
      
      // 应用改造
      const newContent = addCommonImports(addReloadOutlinedImport(content))
      if (newContent !== content) {
        content = newContent
        modified = true
      }
      
      if (modified) {
        fs.writeFileSync(file, content, 'utf-8')
        console.log('✓ [' + (index + 1) + '/' + jsxFiles.length + '] 已改造: ' + relativePath)
        successCount++
      } else {
        console.log('- [' + (index + 1) + '/' + jsxFiles.length + '] 跳过: ' + relativePath)
        skipCount++
      }
    } catch (error) {
      console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] 错误: ' + relativePath + ' - ' + error.message)
      errorCount++
    }
  })
  
  console.log('\n========================================')
  console.log('批量改造完成！')
  console.log('成功: ' + successCount + ' 个文件')
  console.log('跳过: ' + skipCount + ' 个文件')
  console.log('错误: ' + errorCount + ' 个文件')
  console.log('========================================')
}

// 执行
batchTransform()
