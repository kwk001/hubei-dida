#!/usr/bin/env node

/**
 * 深度页面改造脚本
 * 自动应用所有标准改造到页面
 */

const fs = require('fs')
const path = require('path')

// 需要跳过的页面
const skipPages = [
  'teacher/courses/index.jsx',
  'admin/knowledge/videos.jsx',
  'login/index.jsx',
  'dashboard/index.jsx',
  'admin/management/courses/index.jsx'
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

// 替换动画数字实现
function replaceAnimatedStats(content) {
  // 查找动画数字状态定义
  const animatedStatsPattern = /const \[animatedStats, setAnimatedStats\] = useState\(\{[\s\S]*?\}\)/
  const targetStatsPattern = /const targetStats = \{[\s\S]*?\}/
  const useEffectPattern = /\/\/ 动画效果[\s\S]*?return \(\) => clearInterval\(timer\)[\s\S]*?\}, \[\]\)/
  
  if (!animatedStatsPattern.test(content)) return content
  
  // 提取统计名称
  const statsMatch = content.match(/const \[animatedStats, setAnimatedStats\] = useState\(\{([\s\S]*?)\}\)/)
  if (!statsMatch) return content
  
  const statsContent = statsMatch[1]
  const statNames = []
  const lines = statsContent.split('\n')
  
  for (const line of lines) {
    const match = line.match(/(\w+):\s*0/)
    if (match) {
      statNames.push(match[1])
    }
  }
  
  if (statNames.length === 0) return content
  
  // 提取目标数值
  const targetMatch = content.match(/const targetStats = \{([\s\S]*?)\}/)
  let targetValues = {}
  
  if (targetMatch) {
    const targetContent = targetMatch[1]
    const targetLines = targetContent.split('\n')
    for (const line of targetLines) {
      const match = line.match(/(\w+):\s*(\d+)/)
      if (match) {
        targetValues[match[1]] = match[2]
      }
    }
  }
  
  // 构建新的动画数字 hook 调用
  let newHooks = '\n  // 使用动画数字 hook'
  for (const name of statNames) {
    const value = targetValues[name] || '0'
    const hookName = 'animated' + name.charAt(0).toUpperCase() + name.slice(1)
    newHooks += `\n  const ${hookName} = useAnimatedNumber(${value})`
  }
  
  // 替换动画数字状态定义
  content = content.replace(animatedStatsPattern, newHooks.trim())
  
  // 删除目标数值定义
  content = content.replace(targetStatsPattern, '')
  
  // 删除 useEffect 动画效果
  content = content.replace(useEffectPattern, '')
  
  return content
}

// 替换统计卡片中的变量引用
function replaceStatsCardReferences(content) {
  // 查找 statsCards 数组
  const statsCardsMatch = content.match(/const statsCards = \[([\s\S]*?)\]/)
  if (!statsCardsMatch) return content
  
  let statsCardsContent = statsCardsMatch[1]
  
  // 替换 animatedStats.xxx 为 animatedXxx
  statsCardsContent = statsCardsContent.replace(/animatedStats\.(\w+)/g, (match, name) => {
    return 'animated' + name.charAt(0).toUpperCase() + name.slice(1)
  })
  
  // 替换整个 statsCards 定义
  content = content.replace(/const statsCards = \[[\s\S]*?\]/, 'const statsCards = [' + statsCardsContent + ']')
  
  return content
}

// 添加序号列
function addIndexColumn(content) {
  // 检查是否已有序号列
  if (content.includes("title: '序号'")) return content
  
  // 查找 columns 数组定义
  const columnsMatch = content.match(/(const columns = \[)([\s\S]*?)(\{\s*title:\s*['"]学号['"]|\{\s*title:\s*['"]课程编号['"]|\{\s*title:\s*['"]工号['"]|\{\s*title:\s*['"]编号['"])/)
  
  if (!columnsMatch) return content
  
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
  
  content = content.replace(columnsMatch[0], columnsMatch[1] + '\n    ' + indexColumn + columnsMatch[3])
  
  return content
}

// 替换 div 容器为 PageContainer
function replaceContainer(content) {
  // 检查是否已有 PageContainer
  if (content.includes('<PageContainer>')) return content
  
  // 替换 return 语句中的 div 为 PageContainer
  content = content.replace(
    /return \(\s*<div style=\{\{ padding: ['"]24px['"] \}\}>/,
    'const [hoveredRow, setHoveredRow] = useState(null)\n\n  return (\n    <PageContainer>'
  )
  
  // 替换最后的 </div> 为 </PageContainer>
  // 需要找到 export default 之前的最后一个 </div>
  const exportMatch = content.match(/(\s*<\/Modal>[\s\S]*?)<\/div>(\s*\)\s*}\s*export default)/)
  if (exportMatch) {
    content = content.replace(
      /(\s*<\/Modal>[\s\S]*?)<\/div>(\s*\)\s*}\s*export default)/,
      '$1</PageContainer>$2'
    )
  }
  
  return content
}

// 替换统计卡片为 StatCard 组件
function replaceStatCards(content) {
  // 检查是否已使用 StatCard
  if (content.includes('<StatCard')) return content
  
  // 查找统计卡片渲染部分
  const statsCardsPattern = /\{statsCards\.map\(\(card, index\) => \([\s\S]*?<Col[\s\S]*?<Card[\s\S]*?<\/Card>[\s\S]*?<\/Col>\s*\)\)\}/
  
  if (!statsCardsPattern.test(content)) return content
  
  content = content.replace(
    /\{statsCards\.map\(\(card, index\) => \([\s\S]*?<Col[\s\S]*?<Card[\s\S]*?<\/Card>[\s\S]*?<\/Col>\s*\)\)\}/,
    '{statsCards.map((card, index) => (\n          <Col xs={24} sm={12} lg={6} key={index}>\n            <StatCard {...card} isDark={isDark} index={index} />\n          </Col>\n        ))}'
  )
  
  return content
}

// 添加表格行hover效果
function addTableHoverEffect(content) {
  // 检查是否已有 onRow
  if (content.includes('onRow=')) return content
  
  // 查找 Table 组件
  const tablePattern = /<Table\s+rowSelection=\{rowSelection\}\s+columns=\{columns\}\s+dataSource=\{data\}/
  
  if (!tablePattern.test(content)) return content
  
  // 在 Table 组件中添加 onRow
  content = content.replace(
    /<Table\s+rowSelection=\{rowSelection\}\s+columns=\{columns\}\s+dataSource=\{data\}/,
    `<Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={data}
          onRow={(record, index) => ({
            onMouseEnter: () => setHoveredRow(index),
            onMouseLeave: () => setHoveredRow(null),
            style: {
              cursor: 'pointer',
              background: hoveredRow === index
                ? isDark
                  ? 'linear-gradient(90deg, rgba(99, 102, 241, 0.25) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 100%)'
                  : 'linear-gradient(90deg, rgba(99, 102, 241, 0.12) 0%, rgba(99, 102, 241, 0.03) 50%, transparent 100%)'
                : 'transparent',
              borderLeft: hoveredRow === index ? '3px solid #6366F1' : '3px solid transparent',
              transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
            }
          })}`
  )
  
  return content
}

// 主函数
function deepTransform() {
  const jsxFiles = getAllJsxFiles(pagesDir)
  
  console.log('找到 ' + jsxFiles.length + ' 个需要深度改造的页面文件\n')
  
  let successCount = 0
  let skipCount = 0
  let errorCount = 0
  
  jsxFiles.forEach((file, index) => {
    const relativePath = path.relative(pagesDir, file)
    try {
      let content = fs.readFileSync(file, 'utf-8')
      let modified = false
      
      // 应用所有改造
      const transformations = [
        replaceAnimatedStats,
        replaceStatsCardReferences,
        addIndexColumn,
        replaceContainer,
        replaceStatCards,
        addTableHoverEffect
      ]
      
      for (const transform of transformations) {
        const newContent = transform(content)
        if (newContent !== content) {
          content = newContent
          modified = true
        }
      }
      
      if (modified) {
        fs.writeFileSync(file, content, 'utf-8')
        console.log('✓ [' + (index + 1) + '/' + jsxFiles.length + '] 已深度改造: ' + relativePath)
        successCount++
      } else {
        console.log('- [' + (index + 1) + '/' + jsxFiles.length + '] 无需改造: ' + relativePath)
        skipCount++
      }
    } catch (error) {
      console.log('✗ [' + (index + 1) + '/' + jsxFiles.length + '] 错误: ' + relativePath + ' - ' + error.message)
      errorCount++
    }
  })
  
  console.log('\n========================================')
  console.log('深度改造完成！')
  console.log('成功: ' + successCount + ' 个文件')
  console.log('跳过: ' + skipCount + ' 个文件')
  console.log('错误: ' + errorCount + ' 个文件')
  console.log('========================================')
}

// 执行
deepTransform()
