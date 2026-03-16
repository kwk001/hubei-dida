import { useState, useEffect } from 'react'
import {
  Table,
  Button,
  Tag,
  Space,
  Input,
  Modal,
  message,
  Card,
  Row,
  Col,
  Progress,
  Badge,
  Tooltip,
  Statistic
} from 'antd'
import {SearchOutlined,
  EyeOutlined,
  PlayCircleOutlined,
  ClockCircleFilled,
  CheckCircleFilled,
  TrophyFilled,
  StarFilled,
  CalendarFilled,
  FilterOutlined,
  DownOutlined,
  UpOutlined,
  ReloadOutlined,HistoryOutlined,
  EyeFilled,
  CheckSquareFilled,
  ContactsFilled,
  BookFilled,
  FileTextFilled,
  FireFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import dayjs from 'dayjs'
import '@/styles/standard-page.css'

const Exam = () => {
  const { theme, isDark } = useTheme()
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [currentRecord, setCurrentRecord] = useState(null)
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [loading, setLoading] = useState(false)

  // 筛选条件状态
  const [filters, setFilters] = useState({
    examName: '',
    status: undefined,
    type: undefined
  })

  // 动画数字状态
  // 使用动画数字 hook
  const animatedTotalExams = useAnimatedNumber(12)
  const animatedPendingExams = useAnimatedNumber(3)
  const animatedCompletedExams = useAnimatedNumber(9)
  const animatedAvgScore = useAnimatedNumber(86)

  // 目标数值
  

  

  // 状态选项
  const statusOptions = [
    { label: '未开始', value: 'pending' },
    { label: '进行中', value: 'inProgress' },
    { label: '已完成', value: 'completed' }
  ]

  // 类型选项
  const typeOptions = [
    { label: '理论考试', value: 'theory' },
    { label: '实操考试', value: 'practice' },
    { label: '综合考试', value: 'comprehensive' }
  ]

  // 统计数据卡片
  const statsCards = [
    {
      title: '考试总数',
      value: animatedTotalExams,
      suffix: '场',
      icon: <FileTextFilled />,
      color: '#6366F1',
      trend: '+2',
      trendUp: true
    },
    {
      title: '待考试',
      value: animatedPendingExams,
      suffix: '场',
      icon: <ClockCircleFilled />,
      color: '#F59E0B',
      trend: '-1',
      trendUp: true
    },
    {
      title: '已完成',
      value: animatedCompletedExams,
      suffix: '场',
      icon: <CheckCircleFilled />,
      color: '#10B981',
      trend: '+3',
      trendUp: true
    },
    {
      title: '平均分',
      value: animatedAvgScore,
      suffix: '分',
      icon: <TrophyFilled />,
      color: '#8B5CF6',
      trend: '+5',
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
      title: '考试名称',
      dataIndex: 'examName',
      width: 280,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: record.status === 'completed' ? '#10B981' : 
                       record.status === 'inProgress' ? '#F59E0B' : '#6366F1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            color: '#fff'
          }}>
            <FileTextFilled />
          </div>
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>{text}</div>
            <div style={{ fontSize: '12px', color: theme.text.secondary }}>
              {typeOptions.find(opt => opt.value === record.type)?.label}
            </div>
          </div>
        </div>
      )
    },
    {
      title: '课程',
      dataIndex: 'courseName',
      width: 180,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <BookFilled style={{ color: '#6366F1' }} />
          <span style={{ color: theme.text.secondary }}>{text}</span>
        </div>
      )
    },
    {
      title: '考试时间',
      dataIndex: 'examTime',
      width: 200,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <CalendarFilled style={{ color: '#F59E0B' }} />
          <span style={{ color: theme.text.secondary, fontSize: '13px' }}>{text}</span>
        </div>
      )
    },
    {
      title: '时长',
      dataIndex: 'duration',
      width: 100,
      render: (text) => (
        <span style={{ color: theme.text.secondary }}>{text}分钟</span>
      )
    },
    {
      title: '成绩',
      dataIndex: 'score',
      width: 120,
      render: (score, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {record.status === 'completed' ? (
            <>
              <span style={{ 
                fontSize: '18px',
                fontWeight: 700,
                color: score >= 90 ? '#10B981' : score >= 60 ? '#6366F1' : '#EF4444'
              }}>
                {score}
              </span>
              <Tag color={score >= 90 ? 'success' : score >= 60 ? 'processing' : 'error'} style={{ fontSize: '11px' }}>
                {score >= 90 ? '优秀' : score >= 80 ? '良好' : score >= 60 ? '及格' : '不及格'}
              </Tag>
            </>
          ) : (
            <span style={{ color: '#9CA3AF' }}>-</span>
          )}
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 120,
      render: (status) => {
        const statusMap = {
          'pending': { text: '未开始', color: '#9CA3AF', bg: isDark ? 'rgba(156, 163, 175, 0.2)' : 'rgba(156, 163, 175, 0.1)', icon: <ClockCircleFilled /> },
          'inProgress': { text: '进行中', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)', icon: <FireFilled /> },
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
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {record.status === 'pending' ? (
            <Button
              type="primary"
              size="small"
              icon={<PlayCircleOutlined />}
              onClick={() => message.info('进入考试')}
              style={{ 
                borderRadius: '6px',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
              }}
            >
              开始考试
            </Button>
          ) : record.status === 'inProgress' ? (
            <Button
              type="primary"
              size="small"
              icon={<PlayCircleOutlined />}
              onClick={() => message.info('继续考试')}
              style={{ 
                borderRadius: '6px',
                background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)'
              }}
            >
              继续考试
            </Button>
          ) : (
            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => handleView(record)}
              style={{ color: theme.primary }}
            >
              查看详情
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
      examName: '数控加工技术期末考试',
      courseName: '数控加工技术',
      examTime: '2024-12-25 14:00-16:00',
      duration: 120,
      score: 0,
      status: 'pending',
      type: 'comprehensive',
      totalQuestions: 50,
      description: '本学期数控加工技术课程期末考试'
    },
    {
      key: '2',
      examName: '机械制图期中考试',
      courseName: '机械制图',
      examTime: '2024-12-20 09:00-11:00',
      duration: 120,
      score: 88,
      status: 'completed',
      type: 'theory',
      totalQuestions: 40,
      description: '机械制图课程期中理论考试'
    },
    {
      key: '3',
      examName: 'CAD/CAM技术实操考核',
      courseName: 'CAD/CAM技术',
      examTime: '2024-12-18 14:00-17:00',
      duration: 180,
      score: 0,
      status: 'inProgress',
      type: 'practice',
      totalQuestions: 5,
      description: 'CAD/CAM软件操作实操考核'
    },
    {
      key: '4',
      examName: '金属材料与热处理考试',
      courseName: '金属材料与热处理',
      examTime: '2024-12-15 10:00-12:00',
      duration: 120,
      score: 92,
      status: 'completed',
      type: 'theory',
      totalQuestions: 45,
      description: '金属材料理论知识考试'
    },
    {
      key: '5',
      examName: '数控编程基础测试',
      courseName: '数控加工技术',
      examTime: '2024-12-10 14:00-15:30',
      duration: 90,
      score: 85,
      status: 'completed',
      type: 'theory',
      totalQuestions: 30,
      description: 'G代码编程基础测试'
    },
    {
      key: '6',
      examName: '机械基础综合考试',
      courseName: '机械基础',
      examTime: '2024-12-28 09:00-11:00',
      duration: 120,
      score: 0,
      status: 'pending',
      type: 'comprehensive',
      totalQuestions: 50,
      description: '机械基础课程综合考试'
    }
  ]

  // 处理查看
  const handleView = (record) => {
    setCurrentRecord(record)
    setIsDetailModalOpen(true)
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
      status: undefined,
      type: undefined
    })
    message.success('已重置筛选条件')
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
          我的考试
        </h1>
        <p style={{
          fontSize: '14px',
          color: theme.text.secondary,
          margin: 0
        }}>
          查看考试安排，参与在线考试，查询考试成绩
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
              <Col xs={24} sm={12} lg={8}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <FileTextFilled style={{ marginRight: '6px' }} />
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
              <Col xs={24} sm={12} lg={8}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <CheckSquareFilled style={{ marginRight: '6px' }} />
                    状态
                  </span>
                </div>
                <Input
                  placeholder="请选择状态"
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB',
                    border: `1px solid ${theme.border}`,
                    borderRadius: '10px',
                    color: theme.text.primary
                  }}
                />
              </Col>
              <Col xs={24} sm={12} lg={8}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: theme.text.secondary }}>
                    <BookFilled style={{ marginRight: '6px' }} />
                    考试类型
                  </span>
                </div>
                <Input
                  placeholder="请选择考试类型"
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.05)' : '#F9FAFB',
                    border: `1px solid ${theme.border}`,
                    borderRadius: '10px',
                    color: theme.text.primary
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
        <Table
          columns={columns}
          dataSource={data}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条记录`
          }}
          scroll={{ x: 1200 }}
          rowClassName={() => 'table-row-hover'}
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
                考试详情
              </div>
              <div style={{ fontSize: '13px', color: theme.text.secondary }}>
                查看考试信息和成绩详情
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
        width={700}
      >
        {currentRecord && (
          <div>
            <div style={{
              background: isDark ? 'rgba(255,255,255,0.03)' : '#F9FAFB',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: currentRecord.status === 'completed' ? '#10B981' : 
                             currentRecord.status === 'inProgress' ? '#F59E0B' : '#6366F1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  color: '#fff'
                }}>
                  <FileTextFilled />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '18px', fontWeight: 600, color: theme.text.primary, marginBottom: '4px' }}>
                    {currentRecord.examName}
                  </div>
                  <div style={{ fontSize: '14px', color: theme.text.secondary }}>
                    {currentRecord.courseName}
                  </div>
                </div>
                {currentRecord.status === 'completed' && (
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '36px', fontWeight: 700, color: currentRecord.score >= 90 ? '#10B981' : currentRecord.score >= 60 ? '#6366F1' : '#EF4444' }}>
                      {currentRecord.score}
                    </div>
                    <div style={{ fontSize: '13px', color: theme.text.secondary }}>分</div>
                  </div>
                )}
              </div>
              <Row gutter={[24, 16]}>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      考试时间
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.examTime}
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      考试时长
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.duration}分钟
                    </div>
                  </div>
                </Col>
                <Col span={8}>
                  <div>
                    <div style={{ fontSize: '12px', color: theme.text.secondary, marginBottom: '4px' }}>
                      题目数量
                    </div>
                    <div style={{ fontSize: '14px', color: theme.text.primary }}>
                      {currentRecord.totalQuestions}题
                    </div>
                  </div>
                </Col>
              </Row>
            </div>

            <div>
              <h4 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: theme.text.primary,
                marginBottom: '12px'
              }}>
                考试说明
              </h4>
              <div style={{
                background: isDark ? 'rgba(255,255,255,0.02)' : '#FAFAFA',
                borderRadius: '8px',
                padding: '16px',
                color: theme.text.secondary,
                lineHeight: 1.6
              }}>
                {currentRecord.description}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  )
}

export default Exam
