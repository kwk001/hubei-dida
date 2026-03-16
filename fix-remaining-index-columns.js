#!/usr/bin/env node

/**
 * 修复剩余页面的序号列
 */

const fs = require('fs')
const path = require('path')

const pagesDir = path.join(__dirname, 'kaiwu-teaching-platform/src/pages')

// 需要修复的文件列表
const filesToFix = [
  'admin/knowledge/exams/index.jsx',
  'admin/knowledge/normal-tasks/index.jsx',
  'admin/knowledge/practice/index.jsx',
  'admin/knowledge/practice-tasks/index.jsx',
  'admin/knowledge/questions/index.jsx',
  'admin/management/classes/index.jsx',
  'admin/management/classrooms/index.jsx',
  'admin/management/scheduling/index.jsx',
  'admin/management/time-slots/index.jsx',
  'student/exams/index.jsx',
  'teacher/exam/exam-grading/index.jsx',
  'teacher/exam/normal-grading/index.jsx',
  'teacher/exam/practice-grading/index.jsx',
  'teacher/production/gantt/index.jsx',
  'teacher/reports/oee-screen/index.jsx',
  'teacher/reports/work-data/index.jsx',
  'teacher/tools/bom/index.jsx',
  'teacher/tools/checkout/index.jsx',
  'teacher/tools/maintenance/index.jsx',
  'teacher/tools/preparation/index.jsx',
  'teacher/tools/replacement/index.jsx',
  'teacher/tools/requirements-student/index.jsx',
  'teacher/tools/requirements-teacher/index.jsx',
  'teacher/tools/scrap/index.jsx',
  'teacher/tools/scrap-records/index.jsx',
  'teacher/tools/tracking/index.jsx',
  'teacher/tools/types/index.jsx'
]

const indexColumn = `    {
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
    },`

// 主函数
function fixRemainingIndexColumns() {
  console.log('开始修复剩余页面的序号列...\n')
  
  let successCount = 0
  let skipCount = 0
  let errorCount = 0
  
  filesToFix.forEach((relativePath, index) => {
    const filePath = path.join(pagesDir, relativePath)
    
    try {
      if (!fs.existsSync(filePath)) {
        console.log('✗ [' + (index + 1) + '/' + filesToFix.length + '] 文件不存在: ' + relativePath)
        errorCount++
        return
      }
      
      let content = fs.readFileSync(filePath, 'utf-8')
      
      // 检查是否已有序号列
      if (content.includes("title: '序号'")) {
        console.log('- [' + (index + 1) + '/' + filesToFix.length + '] 已有序号列: ' + relativePath)
        skipCount++
        return
      }
      
      // 查找 columns 数组定义
      const columnsMatch = content.match(/(const columns = \[)\s*(\{)/)
      if (!columnsMatch) {
        console.log('? [' + (index + 1) + '/' + filesToFix.length + '] 无法找到 columns: ' + relativePath)
        errorCount++
        return
      }
      
      // 在第一列之前插入序号列
      content = content.replace(
        /(const columns = \[)\s*(\{)/,
        '$1\n' + indexColumn + '\n$2'
      )
      
      fs.writeFileSync(filePath, content, 'utf-8')
      console.log('✓ [' + (index + 1) + '/' + filesToFix.length + '] 已添加序号列: ' + relativePath)
      successCount++
      
    } catch (error) {
      console.log('✗ [' + (index + 1) + '/' + filesToFix.length + '] 错误: ' + relativePath + ' - ' + error.message)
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
fixRemainingIndexColumns()
