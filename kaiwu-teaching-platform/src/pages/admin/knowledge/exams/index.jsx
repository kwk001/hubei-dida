import { useState, useEffect } from 'react'
import { Table, Button, Tag, Space, Input, Modal, message, Card, Badge, Tooltip, Select, Radio, Progress } from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  DownOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  BookFilled,
  CheckCircleFilled,
  ClockCircleFilled,
  LoadingOutlined,
  TeamOutlined,
  TrophyFilled,
  BarChartOutlined,
  QuestionCircleFilled,
  CalendarFilled,
  DatabaseFilled,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const { Option } = Select

const Exam = () => {
  const { theme, isDark } = useTheme()
  const [searchText, setSearchText] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [hoveredRow, setHoveredRow] = useState(null)
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false)
  const [typeFilter, setTypeFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isSearching, setIsSearching] = useState(false)
  const [filteredData, setFilteredData] = useState(null)
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  // 表单状态
  const [examName, setExamName] = useState('')
  const [examType, setExamType] = useState('regular')
  const [examDifficulty, setExamDifficulty] = useState('medium')
  const [examDuration, setExamDuration] = useState('')
  const [totalScore, setTotalScore] = useState(100)
  const [passScore, setPassScore] = useState(60)
  const [questionCount, setQuestionCount] = useState('')
  const [examDescription, setExamDescription] = useState('')

  // 统计数据
  const animatedStats = {
    total: useAnimatedNumber(48, 1500),
    regular: useAnimatedNumber(32, 1500),
    practice: useAnimatedNumber(12, 1500),
    mock: useAnimatedNumber(4, 1500)
  }

  // 查询处理函数
  const handleSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      let result = [...data]
      if (searchText.trim()) {
        result = result.filter(item =>
          item.name.toLowerCase().includes(searchText.toLowerCase())
        )
      }
      if (typeFilter !== 'all') {
        result = result.filter(item => item.type === typeFilter)
      }
      if (difficultyFilter !== 'all') {
        result = result.filter(item => item.difficulty === difficultyFilter)
      }
      if (statusFilter !== 'all') {
        result = result.filter(item => item.status === statusFilter)
      }
      setFilteredData(result)
      setIsSearching(false)
      message.success(`查询完成，共找到 ${result.length} 条记录`)
    }, 800)
  }

  const handleReset = () => {
    setSearchText('')
    setTypeFilter('all')
    setDifficultyFilter('all')
    setStatusFilter('all')
    setFilteredData(null)
    message.success('筛选条件已重置')
  }

  // 表格数据
  const data = [
    {
      key: '1',
      name: '数控加工基础理论考试',
      type: 'regular',
      typeText: '理论考试',
      difficulty: 'medium',
      difficultyText: '中等',
      category: '数控加工',
      duration: 120,
      totalScore: 100,
      passScore: 60,
      questionCount: 50,
      status: 'published',
      usageCount: 156,
      avgScore: 72.5,
      passRate: 85,
      creator: '张教授',
      createTime: '2026-03-15 10:30',
      description: '数控加工基础理论知识综合测试',
      questions: [
        { type: '单选题', count: 30, score: 60 },
        { type: '多选题', count: 10, score: 20 },
        { type: '判断题', count: 10, score: 20 }
      ]
    },
    {
      key: '2',
      name: '机械制图实训考核',
      type: 'practice',
      typeText: '实训考核',
      difficulty: 'hard',
      difficultyText: '困难',
      category: '机械制图',
      duration: 180,
      totalScore: 100,
      passScore: 70,
      questionCount: 5,
      status: 'published',
      usageCount: 89,
      avgScore: 68.3,
      passRate: 72,
      creator: '李老师',
      createTime: '2026-03-14 14:20',
      description: '机械制图实操技能考核',
      questions: [
        { type: '绘图题', count: 3, score: 60 },
        { type: '识图题', count: 2, score: 40 }
      ]
    },
    {
      key: '3',
      name: 'CAD/CAM软件应用考试',
      type: 'regular',
      typeText: '理论考试',
      difficulty: 'easy',
      difficultyText: '简单',
      category: 'CAD/CAM',
      duration: 90,
      totalScore: 100,
      passScore: 60,
      questionCount: 40,
      status: 'draft',
      usageCount: 0,
      avgScore: 0,
      passRate: 0,
      creator: '王工程师',
      createTime: '2026-03-13 09:15',
      description: 'CAD/CAM软件基础操作知识测试',
      questions: [
        { type: '单选题', count: 25, score: 50 },
        { type: '多选题', count: 8, score: 20 },
        { type: '判断题', count: 7, score: 15 },
        { type: '简答题', count: 2, score: 15 }
      ]
    },
    {
      key: '4',
      name: '加工工艺模拟考试',
      type: 'mock',
      typeText: '模拟考试',
      difficulty: 'hard',
      difficultyText: '困难',
      category: '加工工艺',
      duration: 150,
      totalScore: 100,
      passScore: 65,
      questionCount: 45,
      status: 'published',
      usageCount: 234,
      avgScore: 65.8,
      passRate: 68,
      creator: '赵老师',
      createTime: '2026-03-12 16:45',
      description: '加工工艺知识模拟测试',
      questions: [
        { type: '单选题', count: 25, score: 50 },
        { type: '多选题', count: 12, score: 30 },
        { type: '计算题', count: 3, score: 20 }
      ]
    },
    {
      key: '5',
      name: '质量检测技术考核',
      type: 'practice',
      typeText: '实训考核',
      difficulty: 'medium',
      difficultyText: '中等',
      category: '质量检测',
      duration: 120,
      totalScore: 100,
      passScore: 70,
      questionCount: 8,
      status: 'disabled',
      usageCount: 45,
      avgScore: 75.2,
      passRate: 82,
      creator: '刘老师',
      createTime: '2026-03-11 11:20',
      description: '质量检测技术实操考核',
      questions: [
        { type: '检测操作', count: 5, score: 70 },
        { type: '数据分析', count: 3, score: 30 }
      ]
    }
  ]

  const displayData = filteredData || data

  // 表格列定义
  const columns = [
    {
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
    {
      title: '试卷信息',
      dataIndex: 'name',
      width: 320,
      fixed: 'left',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)'}`,
          }}>
            <BookFilled style={{ fontSize: '20px', color: '#6366F1' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontWeight: 600,
              color: theme.text.primary,
              fontSize: '14px',
              lineHeight: 1.4,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>{text}</div>
            <div style={{
              fontSize: '13px',
              color: theme.text.secondary,
              marginTop: '6px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>{record.description}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <Tag color="blue" style={{ fontSize: '11px', padding: '0 6px' }}>{record.category}</Tag>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '类型',
      dataIndex: 'typeText',
      width: 100,
      render: (text, record) => {
        const typeColors = {
          regular: '#6366F1',
          practice: '#10B981',
          mock: '#F59E0B'
        }
        return (
          <Tag style={{
            background: isDark ? `${typeColors[record.type]}20` : `${typeColors[record.type]}10`,
            color: typeColors[record.type],
            border: `1px solid ${typeColors[record.type]}40`,
            fontSize: '12px',
            fontWeight: 500
          }}>
            {text}
          </Tag>
        )
      }
    },
    {
      title: '难度',
      dataIndex: 'difficultyText',
      width: 90,
      render: (text, record) => {
        const difficultyColors = {
          easy: { color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
          medium: { color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
          hard: { color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
        }
        const config = difficultyColors[record.difficulty]
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 10px',
            borderRadius: '12px',
            background: config.bg,
            color: config.color,
            fontSize: '12px',
            fontWeight: 600
          }}>
            <TrophyFilled style={{ fontSize: '10px' }} />
            {text}
          </div>
        )
      }
    },
    {
      title: '考试时长',
      dataIndex: 'duration',
      width: 100,
      render: (duration) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ClockCircleFilled style={{ color: '#6366F1', fontSize: '14px' }} />
          <span style={{ fontWeight: 600, color: theme.text.primary }}>{duration}分钟</span>
        </div>
      )
    },
    {
      title: '总分/及格分',
      dataIndex: 'totalScore',
      width: 120,
      render: (score, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <BarChartOutlined style={{ color: '#8B5CF6', fontSize: '14px' }} />
          <span style={{ fontWeight: 600, color: theme.text.primary }}>{score}/{record.passScore}</span>
        </div>
      )
    },
    {
      title: '题目数',
      dataIndex: 'questionCount',
      width: 90,
      render: (count) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <QuestionCircleFilled style={{ color: '#10B981', fontSize: '14px' }} />
          <span style={{ fontWeight: 600, color: theme.text.primary }}>{count}题</span>
        </div>
      )
    },
    {
      title: '平均分',
      dataIndex: 'avgScore',
      width: 100,
      render: (score) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: `conic-gradient(#6366F1 ${score * 3.6}deg, ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'} 0deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px',
            fontWeight: 700,
            color: theme.text.primary
          }}>
            {score}
          </div>
        </div>
      )
    },
    {
      title: '及格率',
      dataIndex: 'passRate',
      width: 120,
      render: (rate) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Progress
            percent={rate}
            size="small"
            strokeColor={rate >= 80 ? '#10B981' : rate >= 60 ? '#F59E0B' : '#EF4444'}
            trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}
            style={{ width: '60px' }}
          />
          <span style={{
            fontSize: '12px',
            fontWeight: 600,
            color: rate >= 80 ? '#10B981' : rate >= 60 ? '#F59E0B' : '#EF4444'
          }}>{rate}%</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 90,
      render: (status) => {
        const statusMap = {
          published: { text: '已发布', color: 'success' },
          draft: { text: '草稿', color: 'warning' },
          disabled: { text: '停用', color: 'default' }
        }
        const config = statusMap[status]
        return (
          <Badge
            status={config.color}
            text={config.text}
            style={{ color: theme.text.primary }}
          />
        )
      }
    },
    {
      title: '创建人',
      dataIndex: 'creator',
      width: 100,
      render: (text) => (
        <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{text}</span>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="查看">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => handleView(record)}
              style={{ color: '#6366F1' }}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
              style={{ color: '#10B981' }}
            />
          </Tooltip>
          <Tooltip title="删除">
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ]

  // 事件处理函数
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
  }

  const handleEdit = (record) => {
    setIsEditMode(true)
    setCurrentRecord(record)
    setExamName(record.name)
    setExamType(record.type)
    setExamDifficulty(record.difficulty)
    setExamDuration(record.duration.toString())
    setTotalScore(record.totalScore)
    setPassScore(record.passScore)
    setQuestionCount(record.questionCount.toString())
    setExamDescription(record.description)
    setIsModalOpen(true)
  }

  const handleDelete = (record) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除试卷"${record.name}"吗？`,
      okText: '确认',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        message.success('删除成功')
      }
    })
  }

  const handleBatchDelete = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的试卷')
      return
    }
    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 份试卷吗？`,
      okText: '确认',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        setSelectedRowKeys([])
        message.success('批量删除成功')
      }
    })
  }

  const handleAdd = () => {
    setIsEditMode(false)
    setCurrentRecord(null)
    setExamName('')
    setExamType('regular')
    setExamDifficulty('medium')
    setExamDuration('')
    setTotalScore(100)
    setPassScore(60)
    setQuestionCount('')
    setExamDescription('')
    setIsModalOpen(true)
  }

  const handleSave = () => {
    if (!examName.trim()) {
      message.error('请输入试卷名称')
      return
    }
    message.success(isEditMode ? '编辑成功' : '添加成功')
    setIsModalOpen(false)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  }

  

  return (
    <PageContainer>
      {/* 统计卡片 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '24px'
      }}>
        {[
          { title: '试卷总数', value: animatedStats.total, suffix: '份', icon: <DatabaseFilled />, color: '#6366F1', trend: '+5', trendUp: true },
          { title: '理论考试', value: animatedStats.regular, suffix: '份', icon: <BookFilled />, color: '#10B981', trend: '+3', trendUp: true },
          { title: '实训考核', value: animatedStats.practice, suffix: '份', icon: <TeamOutlined />, color: '#F59E0B', trend: '+1', trendUp: true },
          { title: '模拟考试', value: animatedStats.mock, suffix: '份', icon: <TrophyFilled />, color: '#8B5CF6', trend: '+1', trendUp: true }
        ].map((stat, index) => (
          <Card
            key={index}
            style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
              borderRadius: '16px',
              boxShadow: isDark ? 'none' : '0 1px 3px rgba(0,0,0,0.02)',
              overflow: 'hidden'
            }}
            bodyStyle={{ padding: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '14px', color: theme.text.secondary, marginBottom: '8px' }}>{stat.title}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontSize: '32px', fontWeight: 700, color: theme.text.primary }}>{stat.value}</span>
                  <span style={{ fontSize: '14px', color: theme.text.secondary }}>{stat.suffix}</span>
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: '8px',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  background: stat.trendUp ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: stat.trendUp ? '#10B981' : '#EF4444',
                  fontSize: '12px',
                  fontWeight: 500
                }}>
                  {stat.trendUp ? '↑' : '↓'} {stat.trend}
                </div>
              </div>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: `${stat.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: stat.color,
                fontSize: '24px'
              }}>
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* 筛选模块 */}
      <Card
        style={{
          background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
          borderRadius: '16px',
          marginBottom: '20px',
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div
          style={{
            padding: '16px 20px',
            borderBottom: showAdvancedFilter ? `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}` : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)',
            borderRadius: showAdvancedFilter ? '16px 16px 0 0' : '16px'
          }}
          onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SearchOutlined style={{ color: '#6366F1', fontSize: '16px' }} />
            <span style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>筛选条件</span>
            {(typeFilter !== 'all' || difficultyFilter !== 'all' || statusFilter !== 'all') && (
              <Badge count={(typeFilter !== 'all' ? 1 : 0) + (difficultyFilter !== 'all' ? 1 : 0) + (statusFilter !== 'all' ? 1 : 0)} style={{ backgroundColor: '#6366F1' }} />
            )}
          </div>
          <DownOutlined style={{
            color: theme.text.secondary,
            transform: showAdvancedFilter ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s'
          }} />
        </div>

        {showAdvancedFilter && (
          <div style={{ padding: '20px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px 24px'
            }}>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FileTextFilled style={{ color: '#6366F1' }} />
                  试卷名称
                </div>
                <Input
                  placeholder="请输入试卷名称"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ borderRadius: '10px' }}
                  prefix={<SearchOutlined style={{ color: theme.text.secondary }} />}
                />
              </div>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <BookFilled style={{ color: '#10B981' }} />
                  考试类型
                </div>
                <Select
                  value={typeFilter}
                  onChange={setTypeFilter}
                  style={{ width: '100%' }}
                  placeholder="全部类型"
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="all">全部类型</Option>
                  <Option value="regular">理论考试</Option>
                  <Option value="practice">实训考核</Option>
                  <Option value="mock">模拟考试</Option>
                </Select>
              </div>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <TrophyFilled style={{ color: '#F59E0B' }} />
                  难度等级
                </div>
                <Select
                  value={difficultyFilter}
                  onChange={setDifficultyFilter}
                  style={{ width: '100%' }}
                  placeholder="全部难度"
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="all">全部难度</Option>
                  <Option value="easy">简单</Option>
                  <Option value="medium">中等</Option>
                  <Option value="hard">困难</Option>
                </Select>
              </div>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircleFilled style={{ color: '#8B5CF6' }} />
                  发布状态
                </div>
                <Select
                  value={statusFilter}
                  onChange={setStatusFilter}
                  style={{ width: '100%' }}
                  placeholder="全部状态"
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="all">全部状态</Option>
                  <Option value="published">已发布</Option>
                  <Option value="draft">草稿</Option>
                  <Option value="disabled">停用</Option>
                </Select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
              <Button
                icon={<ReloadOutlined />}
                onClick={handleReset}
                style={{ borderRadius: '10px' }}
              >
                重置
              </Button>
              <Button
                type="primary"
                icon={isSearching ? <LoadingOutlined /> : <SearchOutlined />}
                onClick={handleSearch}
                className="glow-button-primary"
                style={{
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                  border: 'none'
                }}
              >
                查询
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* 表格区域 */}
      <Card
        style={{
          background: isDark ? 'rgba(255,255,255,0.03)' : '#fff',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
          borderRadius: '16px',
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 批量操作按钮 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAdd}
              className="glow-button-primary"
              style={{
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                border: 'none'
              }}
            >
              新增试卷
            </Button>
            <Button
              danger
              icon={<DeleteOutlined />}
              onClick={handleBatchDelete}
              disabled={selectedRowKeys.length === 0}
              style={{ borderRadius: '10px' }}
            >
              批量删除
            </Button>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button icon={<DownloadOutlined />} style={{ borderRadius: '10px' }}>下载模板</Button>
            <Button icon={<UploadOutlined />} style={{ borderRadius: '10px' }}>批量导入</Button>
            <Button icon={<ExportOutlined />} style={{ borderRadius: '10px' }}>批量导出</Button>
          </div>
        </div>

        {/* 表格 */}
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={displayData}
          rowKey="key"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => (
              <span style={{ color: theme.text.secondary }}>
                共 <span style={{ color: theme.text.primary, fontWeight: 600 }}>{total}</span> 条记录
              </span>
            ),
            style: { marginTop: '16px' }
          }}
          scroll={{ x: 1400 }}
          onRow={(record) => ({
            onMouseEnter: () => setHoveredRow(record.key),
            onMouseLeave: () => setHoveredRow(null),
          })}
          rowClassName={(record) =>
            hoveredRow === record.key ? 'table-row-hover' : ''
          }
        />
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={null}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsModalOpen(false)} style={{ borderRadius: '10px' }}>
            取消
          </Button>,
          <Button
            key="submit"
            type="primary"
            onClick={handleSave}
            style={{
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              border: 'none'
            }}
          >
            {isEditMode ? '保存修改' : '确认添加'}
          </Button>
        ]}
        width={700}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            fontSize: '28px',
            color: '#fff'
          }}>
            <BookFilled />
          </div>
          <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
            {isEditMode ? '编辑试卷' : '新增试卷'}
          </h3>
          <p style={{ margin: '8px 0 0', fontSize: '14px', color: theme.text.secondary }}>
            {isEditMode ? '修改试卷信息' : '创建新的考试试卷'}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
              试卷名称 <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <Input
              placeholder="请输入试卷名称"
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              style={{ borderRadius: '10px' }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                考试类型 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Select
                value={examType}
                onChange={setExamType}
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="regular">理论考试</Option>
                <Option value="practice">实训考核</Option>
                <Option value="mock">模拟考试</Option>
              </Select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                难度等级 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Select
                value={examDifficulty}
                onChange={setExamDifficulty}
                style={{ width: '100%' }}
                dropdownStyle={{ borderRadius: '10px' }}
              >
                <Option value="easy">简单</Option>
                <Option value="medium">中等</Option>
                <Option value="hard">困难</Option>
              </Select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                考试时长(分钟) <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Input
                placeholder="如：120"
                value={examDuration}
                onChange={(e) => setExamDuration(e.target.value)}
                style={{ borderRadius: '10px' }}
                type="number"
              />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                总分 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Input
                placeholder="如：100"
                value={totalScore}
                onChange={(e) => setTotalScore(Number(e.target.value))}
                style={{ borderRadius: '10px' }}
                type="number"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                及格分 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Input
                placeholder="如：60"
                value={passScore}
                onChange={(e) => setPassScore(Number(e.target.value))}
                style={{ borderRadius: '10px' }}
                type="number"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                题目数量 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Input
                placeholder="如：50"
                value={questionCount}
                onChange={(e) => setQuestionCount(e.target.value)}
                style={{ borderRadius: '10px' }}
                type="number"
              />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
              试卷描述
            </label>
            <Input.TextArea
              placeholder="请输入试卷描述"
              value={examDescription}
              onChange={(e) => setExamDescription(e.target.value)}
              rows={3}
              style={{ borderRadius: '10px' }}
            />
          </div>
        </div>
      </Modal>

      {/* 详情弹窗 */}
      <Modal
        title={null}
        open={isDetailModalOpen}
        onCancel={() => setIsDetailModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalOpen(false)} style={{ borderRadius: '10px' }}>
            关闭
          </Button>
        ]}
        width={700}
        bodyStyle={{ padding: '24px' }}
        style={{ borderRadius: '16px' }}
      >
        {currentRecord && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontSize: '28px',
                color: '#fff'
              }}>
                <BookFilled />
              </div>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
                {currentRecord.name}
              </h3>
              <p style={{ margin: '8px 0 0', fontSize: '14px', color: theme.text.secondary }}>
                {currentRecord.description}
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              marginBottom: '24px',
              padding: '16px',
              background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
              borderRadius: '12px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
            }}>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>类型：</span>
                <Tag style={{
                  background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
                  color: '#6366F1',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  marginLeft: '8px'
                }}>{currentRecord.typeText}</Tag>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>难度：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.difficultyText}</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>分类：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.category}</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>时长：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.duration}分钟</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>总分：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.totalScore}分</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>及格分：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.passScore}分</span>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>题目分布</div>
              <div style={{
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
              }}>
                {currentRecord.questions?.map((q, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: index < currentRecord.questions.length - 1 ? `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}` : 'none'
                  }}>
                    <span style={{ color: theme.text.primary }}>{q.type}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{q.count}题</span>
                      <span style={{ color: '#6366F1', fontWeight: 600 }}>{q.score}分</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>考试统计</div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '16px'
              }}>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
                }}>
                  <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px' }}>平均分</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#6366F1' }}>{currentRecord.avgScore}分</div>
                </div>
                <div style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                  borderRadius: '10px',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
                }}>
                  <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px' }}>及格率</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#10B981' }}>{currentRecord.passRate}%</div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>使用记录</div>
              <div style={{
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <TeamOutlined style={{ color: '#6366F1', fontSize: '20px' }} />
                <span style={{ color: theme.text.primary }}>已被使用</span>
                <span style={{ color: '#6366F1', fontWeight: 700, fontSize: '20px' }}>{currentRecord.usageCount}</span>
                <span style={{ color: theme.text.secondary }}>次</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default Exam
