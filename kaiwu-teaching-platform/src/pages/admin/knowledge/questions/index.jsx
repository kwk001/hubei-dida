import { useState, useEffect } from 'react'
import { Table, Button, Tag, Space, Input, Modal, message, Card, Badge, Tooltip, Select, Radio } from 'antd'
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
  QuestionCircleFilled,
  CheckCircleFilled,
  ClockCircleFilled,
  LoadingOutlined,
  TagsOutlined,
  BarChartOutlined,
  StarFilled,
  FileTextFilled,
  SettingFilled,
  DatabaseFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const { Option } = Select

const Question = () => {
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
  const [questionTitle, setQuestionTitle] = useState('')
  const [questionType, setQuestionType] = useState('single')
  const [questionDifficulty, setQuestionDifficulty] = useState('medium')
  const [questionContent, setQuestionContent] = useState('')
  const [optionA, setOptionA] = useState('')
  const [optionB, setOptionB] = useState('')
  const [optionC, setOptionC] = useState('')
  const [optionD, setOptionD] = useState('')
  const [correctAnswer, setCorrectAnswer] = useState('')
  const [analysis, setAnalysis] = useState('')

  // 统计数据
  const stats = [
    { title: '题目总数', value: 156, suffix: '道', icon: <DatabaseFilled />, color: '#6366F1', trend: '+12', trendUp: true },
    { title: '单选题', value: 89, suffix: '道', icon: <CheckCircleFilled />, color: '#10B981', trend: '+5', trendUp: true },
    { title: '多选题', value: 45, suffix: '道', icon: <TagsOutlined />, color: '#F59E0B', trend: '+3', trendUp: true },
    { title: '判断题', value: 22, suffix: '道', icon: <QuestionCircleFilled />, color: '#8B5CF6', trend: '+4', trendUp: true }
  ]

  const animatedStats = {
    total: useAnimatedNumber(156, 1500),
    single: useAnimatedNumber(89, 1500),
    multiple: useAnimatedNumber(45, 1500),
    judge: useAnimatedNumber(22, 1500)
  }

  // 查询处理函数
  const handleSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      let result = [...data]
      if (searchText.trim()) {
        result = result.filter(item =>
          item.title.toLowerCase().includes(searchText.toLowerCase()) ||
          item.content.toLowerCase().includes(searchText.toLowerCase())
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
      title: '数控车床基本操作规范',
      content: '在数控车床操作中，以下哪项是正确的安全操作规范？',
      type: 'single',
      typeText: '单选题',
      difficulty: 'easy',
      difficultyText: '简单',
      category: '数控加工',
      status: 'enabled',
      correctRate: 85,
      usageCount: 128,
      creator: '张教授',
      createTime: '2026-03-15 10:30',
      options: [
        { label: 'A', text: '操作前必须检查设备状态', correct: true },
        { label: 'B', text: '可以戴手套操作旋转部件', correct: false },
        { label: 'C', text: '不需要佩戴护目镜', correct: false },
        { label: 'D', text: '可以单人操作重型工件', correct: false }
      ],
      correctAnswer: 'A',
      analysis: '数控车床操作必须严格遵守安全规范，操作前检查设备状态是基本要求。'
    },
    {
      key: '2',
      title: 'G代码编程基础',
      content: '以下哪些G代码属于模态代码？（多选）',
      type: 'multiple',
      typeText: '多选题',
      difficulty: 'medium',
      difficultyText: '中等',
      category: '数控编程',
      status: 'enabled',
      correctRate: 72,
      usageCount: 96,
      creator: '李老师',
      createTime: '2026-03-14 14:20',
      options: [
        { label: 'A', text: 'G00 快速定位', correct: true },
        { label: 'B', text: 'G01 直线插补', correct: true },
        { label: 'C', text: 'G04 暂停', correct: false },
        { label: 'D', text: 'G28 返回参考点', correct: false }
      ],
      correctAnswer: 'A,B',
      analysis: '模态代码是指一旦执行就会保持有效直到被同组代码取代的G代码。'
    },
    {
      key: '3',
      title: '刀具材料选择',
      content: '高速钢刀具适合高速切削加工。',
      type: 'judge',
      typeText: '判断题',
      difficulty: 'easy',
      difficultyText: '简单',
      category: '刀具知识',
      status: 'enabled',
      correctRate: 68,
      usageCount: 84,
      creator: '王工程师',
      createTime: '2026-03-13 09:15',
      options: [
        { label: 'A', text: '正确', correct: false },
        { label: 'B', text: '错误', correct: true }
      ],
      correctAnswer: 'B',
      analysis: '高速钢刀具耐热性较差，不适合高速切削，硬质合金刀具更适合高速加工。'
    },
    {
      key: '4',
      title: 'CNC系统组成',
      content: '数控机床的CNC系统主要包括哪些部分？（多选）',
      type: 'multiple',
      typeText: '多选题',
      difficulty: 'hard',
      difficultyText: '困难',
      category: '数控原理',
      status: 'enabled',
      correctRate: 45,
      usageCount: 64,
      creator: '张教授',
      createTime: '2026-03-12 16:45',
      options: [
        { label: 'A', text: '输入/输出设备', correct: true },
        { label: 'B', text: '数控装置', correct: true },
        { label: 'C', text: '伺服系统', correct: true },
        { label: 'D', text: '机床本体', correct: true }
      ],
      correctAnswer: 'A,B,C,D',
      analysis: 'CNC系统由输入/输出设备、数控装置、伺服系统和机床本体四大部分组成。'
    },
    {
      key: '5',
      title: '切削参数选择',
      content: '切削速度提高时，切削温度会相应降低。',
      type: 'judge',
      typeText: '判断题',
      difficulty: 'medium',
      difficultyText: '中等',
      category: '加工工艺',
      status: 'disabled',
      correctRate: 78,
      usageCount: 52,
      creator: '李老师',
      createTime: '2026-03-11 11:20',
      options: [
        { label: 'A', text: '正确', correct: false },
        { label: 'B', text: '错误', correct: true }
      ],
      correctAnswer: 'B',
      analysis: '切削速度提高会增加切削热，导致切削温度升高而不是降低。'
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
      title: '题目信息',
      dataIndex: 'title',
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
            <QuestionCircleFilled style={{ fontSize: '20px', color: '#6366F1' }} />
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
            }}>{record.content}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <Tag color="blue" style={{ fontSize: '11px', padding: '0 6px' }}>{record.category}</Tag>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '题型',
      dataIndex: 'typeText',
      width: 100,
      render: (text, record) => {
        const typeColors = {
          single: '#10B981',
          multiple: '#F59E0B',
          judge: '#8B5CF6'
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
            <StarFilled style={{ fontSize: '10px' }} />
            {text}
          </div>
        )
      }
    },
    {
      title: '正确率',
      dataIndex: 'correctRate',
      width: 100,
      render: (rate) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: `conic-gradient(#10B981 ${rate * 3.6}deg, ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'} 0deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px',
            fontWeight: 700,
            color: theme.text.primary
          }}>
            {rate}%
          </div>
        </div>
      )
    },
    {
      title: '使用次数',
      dataIndex: 'usageCount',
      width: 100,
      render: (count) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <BarChartOutlined style={{ color: '#6366F1', fontSize: '14px' }} />
          <span style={{ fontWeight: 600, color: theme.text.primary }}>{count}</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 90,
      render: (status) => (
        <Badge
          status={status === 'enabled' ? 'success' : 'default'}
          text={status === 'enabled' ? '启用' : '停用'}
          style={{ color: theme.text.primary }}
        />
      )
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
      title: '创建时间',
      dataIndex: 'createTime',
      width: 150,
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
    setQuestionTitle(record.title)
    setQuestionType(record.type)
    setQuestionDifficulty(record.difficulty)
    setQuestionContent(record.content)
    setCorrectAnswer(record.correctAnswer)
    setAnalysis(record.analysis)
    if (record.options) {
      setOptionA(record.options[0]?.text || '')
      setOptionB(record.options[1]?.text || '')
      setOptionC(record.options[2]?.text || '')
      setOptionD(record.options[3]?.text || '')
    }
    setIsModalOpen(true)
  }

  const handleDelete = (record) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除题目"${record.title}"吗？`,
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
      message.warning('请先选择要删除的题目')
      return
    }
    Modal.confirm({
      title: '确认批量删除',
      content: `确定要删除选中的 ${selectedRowKeys.length} 道题目吗？`,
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
    setQuestionTitle('')
    setQuestionType('single')
    setQuestionDifficulty('medium')
    setQuestionContent('')
    setOptionA('')
    setOptionB('')
    setOptionC('')
    setOptionD('')
    setCorrectAnswer('')
    setAnalysis('')
    setIsModalOpen(true)
  }

  const handleSave = () => {
    if (!questionTitle.trim()) {
      message.error('请输入题目标题')
      return
    }
    if (!questionContent.trim()) {
      message.error('请输入题目内容')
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
          { title: '题目总数', value: animatedStats.total, suffix: '道', icon: <DatabaseFilled />, color: '#6366F1', trend: '+12', trendUp: true },
          { title: '单选题', value: animatedStats.single, suffix: '道', icon: <CheckCircleFilled />, color: '#10B981', trend: '+5', trendUp: true },
          { title: '多选题', value: animatedStats.multiple, suffix: '道', icon: <TagsOutlined />, color: '#F59E0B', trend: '+3', trendUp: true },
          { title: '判断题', value: animatedStats.judge, suffix: '道', icon: <QuestionCircleFilled />, color: '#8B5CF6', trend: '+4', trendUp: true }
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
                  题目名称
                </div>
                <Input
                  placeholder="请输入题目名称"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ borderRadius: '10px' }}
                  prefix={<SearchOutlined style={{ color: theme.text.secondary }} />}
                />
              </div>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <QuestionCircleFilled style={{ color: '#10B981' }} />
                  题型
                </div>
                <Select
                  value={typeFilter}
                  onChange={setTypeFilter}
                  style={{ width: '100%' }}
                  placeholder="全部题型"
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="all">全部题型</Option>
                  <Option value="single">单选题</Option>
                  <Option value="multiple">多选题</Option>
                  <Option value="judge">判断题</Option>
                </Select>
              </div>
              <div>
                <div style={{ fontSize: '13px', color: theme.text.secondary, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <StarFilled style={{ color: '#F59E0B' }} />
                  难度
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
                  状态
                </div>
                <Select
                  value={statusFilter}
                  onChange={setStatusFilter}
                  style={{ width: '100%' }}
                  placeholder="全部状态"
                  dropdownStyle={{ borderRadius: '10px' }}
                >
                  <Option value="all">全部状态</Option>
                  <Option value="enabled">启用</Option>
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
              新增题目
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
            <QuestionCircleFilled />
          </div>
          <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
            {isEditMode ? '编辑题目' : '新增题目'}
          </h3>
          <p style={{ margin: '8px 0 0', fontSize: '14px', color: theme.text.secondary }}>
            {isEditMode ? '修改题目信息' : '添加新的题目到题库'}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
              题目标题 <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <Input
              placeholder="请输入题目标题"
              value={questionTitle}
              onChange={(e) => setQuestionTitle(e.target.value)}
              style={{ borderRadius: '10px' }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                题型 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Radio.Group
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value)}
                style={{ width: '100%' }}
              >
                <Radio.Button value="single" style={{ borderRadius: '8px 0 0 8px' }}>单选题</Radio.Button>
                <Radio.Button value="multiple">多选题</Radio.Button>
                <Radio.Button value="judge" style={{ borderRadius: '0 8px 8px 0' }}>判断题</Radio.Button>
              </Radio.Group>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                难度 <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <Radio.Group
                value={questionDifficulty}
                onChange={(e) => setQuestionDifficulty(e.target.value)}
                style={{ width: '100%' }}
              >
                <Radio.Button value="easy" style={{ borderRadius: '8px 0 0 8px' }}>简单</Radio.Button>
                <Radio.Button value="medium">中等</Radio.Button>
                <Radio.Button value="hard" style={{ borderRadius: '0 8px 8px 0' }}>困难</Radio.Button>
              </Radio.Group>
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
              题目内容 <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <Input.TextArea
              placeholder="请输入题目内容"
              value={questionContent}
              onChange={(e) => setQuestionContent(e.target.value)}
              rows={3}
              style={{ borderRadius: '10px' }}
            />
          </div>
          {questionType !== 'judge' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                  选项A
                </label>
                <Input placeholder="选项A内容" value={optionA} onChange={(e) => setOptionA(e.target.value)} style={{ borderRadius: '10px' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                  选项B
                </label>
                <Input placeholder="选项B内容" value={optionB} onChange={(e) => setOptionB(e.target.value)} style={{ borderRadius: '10px' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                  选项C
                </label>
                <Input placeholder="选项C内容" value={optionC} onChange={(e) => setOptionC(e.target.value)} style={{ borderRadius: '10px' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
                  选项D
                </label>
                <Input placeholder="选项D内容" value={optionD} onChange={(e) => setOptionD(e.target.value)} style={{ borderRadius: '10px' }} />
              </div>
            </div>
          )}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
              正确答案 <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <Input
              placeholder={questionType === 'multiple' ? '多个答案用逗号分隔，如：A,B' : '请输入正确答案'}
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              style={{ borderRadius: '10px' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: theme.text.primary }}>
              答案解析
            </label>
            <Input.TextArea
              placeholder="请输入答案解析"
              value={analysis}
              onChange={(e) => setAnalysis(e.target.value)}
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
                <QuestionCircleFilled />
              </div>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: theme.text.primary }}>
                题目详情
              </h3>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px',
              marginBottom: '24px',
              padding: '16px',
              background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
              borderRadius: '12px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`
            }}>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>题型：</span>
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
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>正确率：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: '#10B981' }}>{currentRecord.correctRate}%</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>使用次数：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.usageCount}次</span>
              </div>
              <div>
                <span style={{ fontSize: '13px', color: theme.text.secondary }}>创建人：</span>
                <span style={{ marginLeft: '8px', fontWeight: 500, color: theme.text.primary }}>{currentRecord.creator}</span>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>题目内容</div>
              <div style={{
                padding: '16px',
                background: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}`,
                fontSize: '15px',
                color: theme.text.primary,
                lineHeight: 1.6
              }}>
                {currentRecord.content}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>选项</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {currentRecord.options?.map((option, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: `1px solid ${option.correct ? '#10B981' : isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`,
                      background: option.correct ? (isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)') : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <span style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: option.correct ? '#10B981' : isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb',
                      color: option.correct ? '#fff' : theme.text.secondary,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: 600
                    }}>
                      {option.label}
                    </span>
                    <span style={{ flex: 1, color: theme.text.primary }}>{option.text}</span>
                    {option.correct && (
                      <CheckCircleFilled style={{ color: '#10B981', fontSize: '18px' }} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary, marginBottom: '12px' }}>答案解析</div>
              <div style={{
                padding: '16px',
                background: isDark ? 'rgba(99, 102, 241, 0.05)' : 'rgba(99, 102, 241, 0.03)',
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.08)'}`,
                fontSize: '14px',
                color: theme.text.secondary,
                lineHeight: 1.8
              }}>
                {currentRecord.analysis}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default Question
