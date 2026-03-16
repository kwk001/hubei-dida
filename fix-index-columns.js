#!/usr/bin/env node

/**
 * 修复序号列脚本
 * 检查所有页面是否有序号列，并修复缺失的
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

// 添加序号列
function addIndexColumn(content) {
  // 检查是否已有序号列
  if (content.includes("title: '序号'")) return content
  
  // 查找 columns 数组定义后的第一个列定义
  const patterns = [
    /(const columns = \[)(\s*\{\s*title:\s*['"]盘点单号['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]刀具编号['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]设备编号['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]工单单号['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]工号['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]学号['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]课程编号['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]编号['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]名称['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]标题['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]日期['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]时间['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]状态['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]类型['"])/,
    /(const columns = \[)(\s*\{\s*title:\s*['"]姓名['"])/
  ]
  
  for (const pattern of patterns) {
    if (pattern.test(content)) {
      const indexColumn = `{
      title: '序号',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      fixed: 'left',
      render: (_, __, index) => (
        <span style={{
          fontWeight: 600,
          color: theme.text.secondary,
          fontSize: '14px'
        }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      )
    },
    `
      
      return content.replace(pattern, '$1\n    ' + indexColumn + '$2')
    }
  }
  
  return content
}

// 主函数
function fixIndexColumns() {
  const jsxFiles = getAllJsxFiles(pagesDir)
  
  console.log('找到 ' + jsxFiles.length + ' 个页面文件\n')
  
  let successCount = 0
  let skipCount = 0
  let errorCount = 0
  
  jsxFiles.forEach((file, index) => {
    const relativePath = path.relative(pagesDir, file)
    try {
      let content = fs.readFileSync(file, 'utf-8')
      
      if (content.includes("title: '序号'")) {
        console.log('- [' + (index + 1) + '/' + jsxFiles.length + '] 已有序号列: ' + relativePath)
        skipCount++
        return
      }
      
      const newContent = addIndexColumn(content)
      
      if (newContent !== content) {
        fs.writeFileSync(file, newContent, 'utf-8')
        console.log('✓ [' + (index + 1) + '/' + jsxFiles.length + '] 已添加序号列: ' + relativePath)
        successCount++
      } else {
        console.log('? [' + (index + 1) + '/' + jsxFiles.length + '] 无法识别列格式: ' + relativePath)
        skipCount++
      }
    } catch (error) {
      console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] 错误: ' + relativePath + ' - ' + error.message)
      errorCount++
    }
  })
  
  console.log('\n========================================')
  console.log('序号列修复完成！')
  console.log('成功添加: ' + successCount + ' 个文件')
  console.log('已有/跳过: ' + skipCount + ' 个文件')
  console.log('错误: ' + errorCount + ' 个文件')
  console.log('========================================')
}

// 执行
fixIndexColumns()
