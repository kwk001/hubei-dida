import { useState, useEffect } from 'react'
import {
  Table,
  Button,
  Tag,
  Space,
  Input,
  Modal,
  message,
  Form,
  Select,
  Card,
  Row,
  Col,
  Popconfirm,
  Upload,
  Statistic,
  Badge,
  Tooltip,
  Progress,
  Avatar,
  Rate
} from 'antd'
import {SearchOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  UploadOutlined,
  ExportOutlined,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,CheckCircleFilled,
  ClockCircleFilled,
  TeamOutlined,
  StarFilled,
  TrophyFilled,
  EditFilled,
  CheckSquareFilled,
  EyeFilled,
  IdcardFilled,
  BookFilled,
  CalendarFilled,
  ContactsFilled,
  ScheduleFilled,
  RiseOutlined,
  FallOutlined,
  CheckOutlined,
  CloseOutlined,
  FileTextFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import * as XLSX from 'xlsx'
import '@/styles/standard-page.css'

const { Option } = Select
const { TextArea } = Input

const ExamGrading = () => {
  const { theme, isDark } = useTheme()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isGradingModalOpen, setIsGradingModalOpen] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [selectedRows, setSelectedRows] = useState([])
  const [form] = Form.useForm()
  const [gradingForm] = Form.useForm()
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [loading, setLoading] = useState(false)

  // 筛选条件状态
  const [filters, setFilters] = useState({
    examName: '',
    studentName: '',
    className: undefined,
    status: undefined,
    scoreRange: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalExams = useAnimatedNumber(156)
  const animatedPendingGrading = useAnimatedNumber(23)
  const animatedCompletedGrading = useAnimatedNumber(133)
  const animatedAvgScore = useAnimatedNumber(82)

  // 目标数值
  

  

  // 班级选项
  const classOptions = [
    { label: '数控2301班', value: '数控2301' },
    { label: '数控2302班', value: '数控2302' },
    { label: '机电2301班', value: '机电2301' },
    { label: '机电2302班', value: '机电2302' },
    { label: '机器人2301班', value: '机器人2301' }
  ]

  // 状态选项
  const statusOptions = [
    { label: '待批阅', value: 'pending' },
    { label: '批阅中', value: 'grading' },
    { label: '已完成', value: 'completed' }
  ]

  // 分数段选项
  const scoreRangeOptions = [
    { label: '90-100分', value: '90-100' },
    { label: '80-89分', value: '80-89' },
    { label: '70-79分', value: '70-79' },
    { label: '60-69分', value: '60-69' },
    { label: '60分以下', value: '0-59' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '待批阅试卷',
      value: animatedPendingGrading,
      suffix: '份',
      icon: <EditFilled />,
      color: '#F59E0B',
      trend: '-5',
      trendUp: true
    },
    {
      title: '已批阅试卷',
      value: animatedCompletedGrading,
      suffix: '份',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+12',
      trendUp: true
    },
    {
      title: '平均分',
      value: animatedAvgScore,
      suffix: '分',
      icon: <TrophyFilled />,
      color: '#6366F1',
      trend: '+3',
      trendUp: true
    },
    {
      title: '试卷总数',
      value: animatedTotalExams,
      suffix: '份',
      icon: <FileTextFilled />,
      color: '#8B5CF6',
      trend: '+8',
      trendUp: true
    }
  ]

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
      title: '试卷编号',
      dataIndex: 'examCode',
      width: 140,
      fixed: 'left',
      render: (text) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.text.primary }}>
          {text}
        </span>
      )
    },
    {
      title: '考试名称',
      dataIndex: 'examName',
      width: 200,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: record.status === 'completed' ? '#10B981' : 
                       record.status === 'grading' ? '#6366F1' : '#F59E0B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: '#fff'
          }}>
            <FileTextFilled />
          </div>
          <span style={{ fontWeight: 500, color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '学生姓名',
      dataIndex: 'studentName',
      width: 120,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Avatar size="small" style={{ backgroundColor: '#6366F1' }}>
            {text.charAt(0)}
          </Avatar>
          <span style={{ color: theme.text.primary }}>{text}</span>
        </div>
      )
    },
    {
      title: '班级',
      dataIndex: 'className',
      width: 140,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <TeamOutlined style={{ color: '#10B981' }} />
          <span style={{ color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '客观题得分',
      dataIndex: 'objectiveScore',
      width: 120,
      render: (score) => (
        <span style={{ 
          color: score >= 80 ? '#10B981' : score >= 60 ? '#F59E0B' : '#EF4444',
          fontWeight: 600 
        }}>
          {score}分
        </span>
      )
    },
    {
      title: '主观题得分',
      dataIndex: 'subjectiveScore',
      width: 120,
      render: (score, record) => (
        <span style={{ 
          color: record.status === 'pending' ? '#9CA3AF' : 
                score >= 30 ? '#10B981' : score >= 20 ? '#F59E0B' : '#EF4444',
          fontWeight: 600 
        }}>
          {record.status === 'pending' ? '待批阅' : `${score}分`}
        </span>
      )
    },
    {
      title: '总分',
      dataIndex: 'totalScore',
      width: 100,
      render: (score, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ 
            fontSize: '16px',
            fontWeight: 700,
            color: record.status === 'completed' ? 
              (score >= 90 ? '#10B981' : score >= 60 ? '#6366F1' : '#EF4444') : '#9CA3AF'
          }}>
            {record.status === 'pending' ? '-' : score}
          </span>
          {record.status === 'completed' && (
            <Tag color={score >= 90 ? 'success' : score >= 60 ? 'processing' : 'error'} style={{ fontSize: '11px' }}>
              {score >= 90 ? '优秀' : score >= 80 ? '良好' : score >= 60 ? '及格' : '不及格'}
            </Tag>
          )}
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (status) => {
        const statusMap = {
          'pending': { text: '待批阅', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <ClockCircleFilled /> },
          'grading': { text: '批阅中', color: '#6366F1', bg: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)', icon: <EditFilled /> },
          'completed': { text: '已完成', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)', icon: <CheckCircleFilled /> }
        }
        const config = statusMap[status] || statusMap['pending']
        return (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '20px',
            background: config.bg,
            color: config.color,
            fontSize: '13px',
            fontWeight: 500
          }}>
            {config.icon}
            {config.text}
          </div>
        )
      }
    },
    {
      title: '提交时间',
      dataIndex: 'submitTime',
      width: 160,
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
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            style={{ color: theme.primary }}
          >
            查看
          </Button>
          {record.status !== 'completed' ? (
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleGrade(record)}
              style={{ color: '#F59E0B' }}
            >
              批阅
            </Button>
          ) : (
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleGrade(record)}
              style={{ color: '#6366F1' }}
            >
              修改
            </Button>
          )}
        </Space>
      )
    }
  ]

  // 表格数据
  const data = [
    {
      key: '1',
      examCode: 'EX2024001',
      examName: '数控加工技术期中考试',
      studentName: '张三',
      className: '数控2301班',
      objectiveScore: 45,
      subjectiveScore: 0,
      totalScore: 0,
      status: 'pending',
      submitTime: '2024-12-20 10:30',
      answers: {
        q1: 'G00指令用于快速定位',
        q2: 'M03指令用于主轴正转'
      }
    },
    {
      key: '2',
      examCode: 'EX2024001',
      examName: '数控加工技术期中考试',
      studentName: '李四',
      className: '数控2301班',
      objectiveScore: 42,
      subjectiveScore: 35,
      totalScore: 77,
      status: 'completed',
      submitTime: '2024-12-20 09:15',
      answers: {
        q1: 'G00指令用于快速定位',
        q2: 'M03指令用于主轴正转'
      }
    },
    {
      key: '3',
      examCode: 'EX2024002',
      examName: '机械制图期末考试',
      studentName: '王五',
      className: '机电2301班',
      objectiveScore: 38,
      subjectiveScore: 0,
      totalScore: 0,
      status: 'grading',
      submitTime: '2024-12-19 16:45',
      answers: {
        q1: '三视图包括主视图、俯视图、左视图',
        q2: '尺寸标注应清晰、完整、合理'
      }
    },
    {
      key: '4',
      examCode: 'EX2024002',
      examName: '机械制图期末考试',
      studentName: '赵六',
      className: '机电2301班',
      objectiveScore: 48,
      subjectiveScore: 42,
      totalScore: 90,
      status: 'completed',
      submitTime: '2024-12-19 14:20',
      answers: {
        q1: '三视图包括主视图、俯视图、左视图',
        q2: '尺寸标注应清晰、完整、合理'
      }
    },
    {
      key: '5',
      examCode: 'EX2024003',
      examName: 'C语言程序设计测试',
      studentName: '钱七',
      className: '机器人2301班',
      objectiveScore: 35,
      subjectiveScore: 0,
      totalScore: 0,
      status: 'pending',
      submitTime: '2024-12-18 11:30',
      answers: {
        q1: 'int类型占用4字节',
        q2: 'for循环的基本结构包括初始化、条件判断、迭代'
      }
    },
    {
      key: '6',
      examCode: 'EX2024003',
      examName: 'C语言程序设计测试',
      studentName: '孙八',
      className: '机器人2301班',
      objectiveScore: 50,
      subjectiveScore: 45,
      totalScore: 95,
      status: 'completed',
      submitTime: '2024-12-18 10:00',
      answers: {
        q1: 'int类型占用4字节',
        q2: 'for循环的基本结构包括初始化、条件判断、迭代'
      }
    }
  ]

  // 处理查看
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
  }

  // 处理批阅
  const handleGrade = (record) => {
    setCurrentRecord(record)
    gradingForm.setFieldsValue({
      subjectiveScore: record.subjectiveScore || 0,
      comment: ''
    })
    setIsGradingModalOpen(true)
  }

  // 处理批阅提交
  const handleGradingSubmit = () => {
    gradingForm.validateFields().then((values) => {
      message.success('批阅成功')
      setIsGradingModalOpen(false)
      gradingForm.resetFields()
    })
  }

  // 处理查询
  const handleSearch = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      message.success('查询完成')
    }, 500)
  }

  // 处理重置
  const handleReset = () => {
    setFilters({
      examName: '',
      studentName: '',
      className: undefined,
      status: undefined,
      scoreRange: undefined
    })
    message.success('已重置筛选条件')
  }

  // 处理批量导出
  const handleExport = () => {
    const exportData = data.map(item => ({
      '试卷编号': item.examCode,
      '考试名称': item.examName,
      '学生姓名': item.studentName,
      '班级': item.className,
      '客观题得分': item.objectiveScore,
      '主观题得分': item.subjectiveScore,
      '总分': item.totalScore,
      '状态': statusOptions.find(opt => opt.value === item.status)?.label || item.status,
      '提交时间': item.submitTime
    }))
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '试卷批阅列表')
    XLSX.writeFile(wb, `试卷批阅列表_${dayjs().format('YYYY-MM-DD')}.xlsx`)
    message.success('导出成功')
  }

  // 行选择配置
  const rowSelection = {
    selectedRowKeys: selectedRows.map(row => row.key),
    onChange: (_, selected) => {
      setSelectedRows(selected)
    }
  }

  const [hoveredRow, setHoveredRow] = useState(null)

  return (
    <PageContainer>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: 700,
          color: theme.text.primary,
          margin: 0,
          marginBottom: '8px'
        }}>
          试卷批阅
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          批阅学生试卷，查看考试成绩，管理阅卷进度
        </p>
      </div>

      {/* 数据统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {statsCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <StatCard {...card} isDark={isDark} index={index} />
          </Col>
        ))}
      </Row>

      {/* 筛选模块 */}
      <Card
        style={{
          background: theme.background.paper,
          borderRadius: '16px',
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow.sm,
          marginBottom: '24px'
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div
          style={{
            padding: '16px 20px',
            borderBottom: filterExpanded ? `1px solid ${theme.border}` : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            borderRadius: filterExpanded ? '16px 16px 0 0' : '16px'
          }}
          onClick={() => setFilterExpanded(!filterExpanded)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FilterOutlined style={{ color: theme.primary }} />
            <span style={{ fontSize: '15px', fontWeight: 600, color: theme.text.primary }}>
              筛选条件
            </span>
            {!filterExpanded && (
              <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                点击展开筛选
              </span>
            )}
          </div>
          <Button type="text" icon={filterExpanded ? <UpOutlined /> : <DownOutlined />} />
        </div>

        {filterExpanded && (
          <div style={{ padding: '20px' }}>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <BookFilled style={{ marginRight: '6px' }} />
                    考试名称
                  </span>
                </div>
                <Input
                  placeholder="请输入考试名称"
                  value={filters.examName}
                  onChange={(e) => setFilters({ ...filters, examName: e.target.value })}
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB',
                    border: `1px solid ${theme.border}`,
                    borderRadius: '10px',
                    color: theme.text.primary
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <ContactsFilled style={{ marginRight: '6px' }} />
                    学生姓名
                  </span>
                </div>
                <Input
                  placeholder="请输入学生姓名"
                  value={filters.studentName}
                  onChange={(e) => setFilters({ ...filters, studentName: e.target.value })}
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB',
                    border: `1px solid ${theme.border}`,
                    borderRadius: '10px',
                    color: theme.text.primary
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <TeamOutlined style={{ marginRight: '6px' }} />
                    班级
                  </span>
                </div>
                <Select
                  placeholder="请选择班级"
                  value={filters.className}
                  onChange={(value) => setFilters({ ...filters, className: value })}
                  options={classOptions}
                  style={{ width: '100%' }}
                  dropdownStyle={{
                    background: theme.background.paper,
                    border: `1px solid ${theme.border}`
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <CheckSquareFilled style={{ marginRight: '6px' }} />
                    状态
                  </span>
                </div>
                <Select
                  placeholder="请选择状态"
                  value={filters.status}
                  onChange={(value) => setFilters({ ...filters, status: value })}
                  options={statusOptions}
                  style={{ width: '100%' }}
                  dropdownStyle={{
                    background: theme.background.paper,
                    border: `1px solid ${theme.border}`
                  }}
                />
              </Col>
            </Row>
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <Button
                onClick={handleReset}
                style={{
                  borderRadius: '10px',
                  padding: '0 20px'
                }}
              >
                重置
              </Button>
              <Button
                type="primary"
                icon={<SearchOutlined />}
                onClick={handleSearch}
                loading={loading}
                className="glow-button-primary"
                style={{
                  borderRadius: '10px',
                  padding: '0 24px',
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

      {/* 数据表格 */}
      <Card
        style={{
          background: theme.background.paper,
          borderRadius: '16px',
          border: `1px solid ${theme.border}`,
          boxShadow: theme.shadow.sm
        }}
        bodyStyle={{ padding: '20px' }}
      >
        {/* 批量操作按钮 */}
        <div style={{ marginBottom: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Button
            icon={<ExportOutlined />}
            onClick={handleExport}
            style={{
              borderRadius: '10px'
            }}
          >
            批量导出
          </Button>
        </div>

        <Table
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
          })}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条记录`
          }}
          scroll={{ x: 1400 }}
          rowClassName={() => 'table-row-hover'}
          style={{
            '.ant-table-thead > tr > th': {
              background: isDark ? 'rgba(255,255,255,0.04)' : '#F9FAFB',
              color: theme.text.primary,
              fontWeight: 600
            }
          }}
        />
      </Card>

      {/* 详情模态框 */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              color: '#6366F1'
            }}>
              <EyeFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                试卷详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看学生答题详情
              </div>
            </div>
          </div>
        }
        open={isDetailModalOpen}
        onCancel={() => setIsDetailModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalOpen(false)}>
            关闭
          </Button>
        ]}
        width={800}
      >
        {currentRecord && (
          <div>
            {/* 学生信息 */}
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <Avatar size={64} style={{ backgroundColor: '#6366F1', fontSize: '24px' }}>
                  {currentRecord.studentName.charAt(0)}
                </Avatar>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.studentName}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary }}>
                    {currentRecord.className} · {currentRecord.examCode}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ fontSize: '36px', fontWeight: 700, color: currentRecord.status === 'completed' ? '#10B981' : '#F59E0B' }}>
                    {currentRecord.status === 'pending' ? '-' : currentRecord.totalScore}
                  </div>
                  <div style={{ fontSize: '13px', color: theme.text.secondary }}>总分</div>
                </div>
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      客观题得分
                    </div>
                    <div style={{ fontSize: '18px', fontWeight: 600, color: '#6366F1' }}>
                      {currentRecord.objectiveScore}分
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      主观题得分
                    </div>
                    <div style={{ fontSize: '18px', fontWeight: 600, color: currentRecord.status === 'pending' ? '#9CA3AF' : '#10B981' }}>
                      {currentRecord.status === 'pending' ? '待批阅' : `${currentRecord.subjectiveScore}分`}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      提交时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.submitTime}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            {/* 答题内容 */}
            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '16px'
              }}>
                <FileTextFilled style={{ marginRight: '8px', color: '#6366F1' }} />
                答题内容
              </h4>
              {currentRecord.answers && Object.entries(currentRecord.answers).map(([key, value], index) => (
                <div key={key} style={{
                  padding: '16px',
                  background: isDark ? 'rgba(255,255,255,0.02)' : '#FAFAFA',
                  borderRadius: '8px',
                  marginBottom: '12px'
                }}>
                  <div style={{ fontWeight: 500, color: theme.text.primary, marginBottom: '8px' }}>
                    问题 {index + 1}
                  </div>
                  <div style={{ color: theme.text.secondary, lineHeight: 1.6 }}>
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* 批阅模态框 */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              color: '#F59E0B'
            }}>
              <EditFilled />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary }}>
                试卷批阅
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                {currentRecord?.studentName} - {currentRecord?.examName}
              </div>
            </div>
          </div>
        }
        open={isGradingModalOpen}
        onOk={handleGradingSubmit}
        onCancel={() => {
          setIsGradingModalOpen(false)
          gradingForm.resetFields()
        }}
        width={700}
        bodyStyle={{ padding: '24px' }}
      >
        <Form form={gradingForm} layout="vertical">
          <div style={{
            background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '24px'
          }}>
            <Row gutter={16}>
              <Col span={12}>
                <div>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                    客观题得分
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: '#6366F1' }}>
                    {currentRecord?.objectiveScore}分
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div>
                  <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                    当前总分
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: '#10B981' }}>
                    {(currentRecord?.objectiveScore || 0) + (gradingForm.getFieldValue('subjectiveScore') || 0)}分
                  </div>
                </div>
              </Col>
            </Row>
          </div>

          <Form.Item
            label="主观题得分"
            name="subjectiveScore"
            rules={[{ required: true, message: '请输入主观题得分' }]}
          >
            <Input type="number" placeholder="请输入主观题得分（0-50分）" suffix="分" />
          </Form.Item>

          <Form.Item
            label="评语"
            name="comment"
          >
            <TextArea rows={4} placeholder="请输入评语（可选）" />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  )
}

export default ExamGrading
