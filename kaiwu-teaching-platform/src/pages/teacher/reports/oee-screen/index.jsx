import { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Progress, Tag, Table, Button, Tooltip } from 'antd'
import {DashboardOutlined,
  CheckCircleFilled,
  WarningFilled,
  CloseCircleFilled,
  ClockCircleFilled,
  RiseOutlined,
  FallOutlined,
  EyeOutlined,
  ReloadOutlined,
  FullscreenOutlined,
  SettingFilled,
  ToolFilled
} from '@ant-design/icons'
import { useTheme } from '@/contexts/ThemeContext'
import { StatCard, PageContainer } from '@/components/common'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import '@/styles/standard-page.css'

const OEEScreen = () => {
  const { theme, isDark } = useTheme()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [animatedValues, setAnimatedValues] = useState({ oee: 0, availability: 0, performance: 0, quality: 0 })

  // 更新时间
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // 数字动画效果
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    const targetValues = { oee: 87.5, availability: 92.3, performance: 89.1, quality: 98.2 }

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      setAnimatedValues({
        oee: parseFloat((targetValues.oee * progress).toFixed(1)),
        availability: parseFloat((targetValues.availability * progress).toFixed(1)),
        performance: parseFloat((targetValues.performance * progress).toFixed(1)),
        quality: parseFloat((targetValues.quality * progress).toFixed(1))
      })

      if (step >= steps) {
        clearInterval(timer)
        setAnimatedValues(targetValues)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [])

  // OEE 统计卡片数据
  const oeeStats = [
    {
      title: '综合设备效率 (OEE)',
      value: animatedValues.oee,
      suffix: '%',
      icon: <DashboardOutlined />,
      color: '#6366F1',
      trend: '+2.3%',
      trendUp: true,
      description: '设备综合效率指标'
    },
    {
      title: '时间开动率',
      value: animatedValues.availability,
      suffix: '%',
      icon: <ClockCircleFilled />,
      color: '#10B981',
      trend: '+1.5%',
      trendUp: true,
      description: '设备实际运行时间占比'
    },
    {
      title: '性能开动率',
      value: animatedValues.performance,
      suffix: '%',
      icon: <SettingFilled />,
      color: '#F59E0B',
      trend: '-0.8%',
      trendUp: false,
      description: '设备运行速度达标率'
    },
    {
      title: '合格品率',
      value: animatedValues.quality,
      suffix: '%',
      icon: <CheckCircleFilled />,
      color: '#8B5CF6',
      trend: '+0.5%',
      trendUp: true,
      description: '产品质量合格率'
    }
  ]

  // 设备OEE数据
  const deviceData = [
    { key: '1', name: 'CNC加工中心-01', oee: 92.5, availability: 95.2, performance: 94.8, quality: 99.1, status: 'running', runtime: '168h' },
    { key: '2', name: 'CNC加工中心-02', oee: 88.3, availability: 91.5, performance: 93.2, quality: 98.5, status: 'running', runtime: '156h' },
    { key: '3', name: '车床-01', oee: 85.7, availability: 89.3, performance: 91.5, quality: 97.8, status: 'warning', runtime: '142h' },
    { key: '4', name: '铣床-01', oee: 91.2, availability: 93.8, performance: 95.1, quality: 98.9, status: 'running', runtime: '165h' },
    { key: '5', name: '磨床-01', oee: 78.5, availability: 82.1, performance: 88.3, quality: 96.2, status: 'maintenance', runtime: '98h' },
    { key: '6', name: '钻床-01', oee: 89.6, availability: 92.4, performance: 93.8, quality: 98.1, status: 'running', runtime: '158h' },
  ]

  // 获取状态配置
  const getStatusConfig = (status) => {
    const config = {
      'running': { text: '运行中', color: '#10B981', bg: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)' },
      'warning': { text: '警告', color: '#F59E0B', bg: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)' },
      'maintenance': { text: '维护中', color: '#3B82F6', bg: isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)' },
      'stopped': { text: '停机', color: '#EF4444', bg: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }
    }
    return config[status] || config['stopped']
  }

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
      title: '排名',
      dataIndex: 'index',
      width: 80,
      align: 'center',
      render: (_, __, index) => (
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: index < 3
            ? `linear-gradient(135deg, ${index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32'} 0%, ${index === 0 ? '#FFA500' : index === 1 ? '#A0A0A0' : '#B87333'} 100%)`
            : isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          color: index < 3 ? '#fff' : '#6366F1',
          fontSize: '14px',
          margin: '0 auto'
        }}>
          {index + 1}
        </div>
      )
    },
    {
      title: '设备名称',
      dataIndex: 'name',
      render: (text) => (
        <span style={{
          fontWeight: 600,
          color: theme.text.primary,
          fontSize: '14px'
        }}>
          {text}
        </span>
      )
    },
    {
      title: 'OEE',
      dataIndex: 'oee',
      width: 120,
      render: (value) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Progress
            type="circle"
            percent={value}
            width={44}
            strokeWidth={8}
            strokeColor={value >= 90 ? '#10B981' : value >= 80 ? '#6366F1' : '#F59E0B'}
            trailColor={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}
            format={() => null}
          />
          <span style={{
            fontWeight: 700,
            color: value >= 90 ? '#10B981' : value >= 80 ? '#6366F1' : '#F59E0B',
            fontSize: '16px'
          }}>
            {value}%
          </span>
        </div>
      )
    },
    {
      title: '时间开动率',
      dataIndex: 'availability',
      width: 130,
      render: (value) => (
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '6px',
            fontSize: '13px'
          }}>
            <span style={{ color: theme.text.secondary }}>可用性</span>
            <span style={{ fontWeight: 600, color: '#10B981' }}>{value}%</span>
          </div>
          <div style={{
            height: '6px',
            background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            borderRadius: '3px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${value}%`,
              background: 'linear-gradient(90deg, #10B981, #34D399)',
              borderRadius: '3px',
              transition: 'width 1s ease-out'
            }} />
          </div>
        </div>
      )
    },
    {
      title: '性能开动率',
      dataIndex: 'performance',
      width: 130,
      render: (value) => (
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '6px',
            fontSize: '13px'
          }}>
            <span style={{ color: theme.text.secondary }}>性能</span>
            <span style={{ fontWeight: 600, color: '#F59E0B' }}>{value}%</span>
          </div>
          <div style={{
            height: '6px',
            background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            borderRadius: '3px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${value}%`,
              background: 'linear-gradient(90deg, #F59E0B, #FBBF24)',
              borderRadius: '3px',
              transition: 'width 1s ease-out'
            }} />
          </div>
        </div>
      )
    },
    {
      title: '合格品率',
      dataIndex: 'quality',
      width: 130,
      render: (value) => (
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '6px',
            fontSize: '13px'
          }}>
            <span style={{ color: theme.text.secondary }}>质量</span>
            <span style={{ fontWeight: 600, color: '#8B5CF6' }}>{value}%</span>
          </div>
          <div style={{
            height: '6px',
            background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            borderRadius: '3px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${value}%`,
              background: 'linear-gradient(90deg, #8B5CF6, #A78BFA)',
              borderRadius: '3px',
              transition: 'width 1s ease-out'
            }} />
          </div>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (status) => {
        const config = getStatusConfig(status)
        return (
          <Tag style={{
            background: config.bg,
            color: config.color,
            border: `1px solid ${config.color}40`,
            borderRadius: '6px',
            fontWeight: 600,
            padding: '4px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            width: 'fit-content'
          }}>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: config.color
            }} />
            {config.text}
          </Tag>
        )
      }
    },
    {
      title: '运行时长',
      dataIndex: 'runtime',
      width: 100,
      render: (time) => (
        <span style={{
          fontWeight: 600,
          color: theme.text.primary,
          fontSize: '14px'
        }}>
          {time}
        </span>
      )
    }
  ]

  const [hoveredRow, setHoveredRow] = useState(null)

  return (
    <PageContainer>
      {/* 页面标题和时间 */}
      <div style={{
        marginBottom: '28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 700,
            color: theme.text.primary,
            margin: '0 0 8px 0',
            letterSpacing: '-0.5px'
          }}>
            设备OEE大屏
          </h1>
          <p style={{
            fontSize: '14px',
            color: theme.text.secondary,
            margin: 0
          }}>
            实时监控设备综合效率，优化生产资源配置
          </p>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: 600,
            color: theme.text.primary,
            fontFamily: 'monospace',
            background: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)',
            padding: '12px 20px',
            borderRadius: '12px',
            border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)'}`
          }}>
            {currentTime.toLocaleTimeString('zh-CN')}
          </div>
          <Button
            icon={<ReloadOutlined />}
            style={{
              height: '48px',
              width: '48px',
              borderRadius: '12px',
              border: `1px solid ${theme.border.light}`,
              color: theme.text.secondary
            }}
            onClick={() => window.location.reload()}
          />
          <Button
            icon={<FullscreenOutlined />}
            style={{
              height: '48px',
              width: '48px',
              borderRadius: '12px',
              border: `1px solid ${theme.border.light}`,
              color: theme.text.secondary
            }}
            onClick={() => {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen()
              } else {
                document.exitFullscreen()
              }
            }}
          />
        </div>
      </div>

      {/* OEE 核心指标卡片 */}
      <Row gutter={[20, 20]} style={{ marginBottom: '24px' }}>
        {oeeStats.map((stat, index) => (
          <Col span={6} key={index}>
            <Card
              style={{
                borderRadius: '16px',
                background: isDark
                  ? `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}05 100%)`
                  : `linear-gradient(135deg, ${stat.color}08 0%, ${stat.color}02 100%)`,
                border: `1px solid ${isDark ? stat.color + '30' : stat.color + '20'}`,
                boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
                height: '100%'
              }}
              bodyStyle={{ padding: '24px' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div>
                  <div style={{
                    fontSize: '14px',
                    color: theme.text.secondary,
                    marginBottom: '4px',
                    fontWeight: 500
                  }}>
                    {stat.title}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: theme.text.secondary,
                    opacity: 0.7
                  }}>
                    {stat.description}
                  </div>
                </div>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: `${stat.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  color: stat.color
                }}>
                  {stat.icon}
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '8px',
                marginBottom: '12px'
              }}>
                <span style={{
                  fontSize: '42px',
                  fontWeight: 700,
                  color: stat.color,
                  lineHeight: 1
                }}>
                  {stat.value}
                </span>
                <span style={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: stat.color,
                  opacity: 0.8
                }}>
                  {stat.suffix}
                </span>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Tag style={{
                  background: stat.trendUp ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: stat.trendUp ? '#10B981' : '#EF4444',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 600,
                  padding: '2px 8px'
                }}>
                  {stat.trendUp ? <RiseOutlined /> : <FallOutlined />}
                  {stat.trend}
                </Tag>
                <span style={{
                  fontSize: '12px',
                  color: theme.text.secondary
                }}>
                  较上月
                </span>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 设备OEE排名表格 */}
      <Card
        style={{
          borderRadius: '16px',
          background: theme.background.paper,
          boxShadow: isDark
            ? '0 4px 20px rgba(0, 0, 0, 0.3)'
            : '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: `1px solid ${theme.border.light}`,
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: '20px' }}
        title={
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '4px',
                height: '20px',
                borderRadius: '2px',
                background: 'linear-gradient(180deg, #6366F1 0%, #8B5CF6 100%)'
              }} />
              <span style={{
                fontSize: '18px',
                fontWeight: 600,
                color: theme.text.primary
              }}>
                设备OEE排名
              </span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Tag style={{
                background: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
                color: '#10B981',
                border: `1px solid ${isDark ? 'rgba(16, 185, 129, 0.3)' : 'rgba(16, 185, 129, 0.2)'}`,
                borderRadius: '6px'
              }}>
                <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', marginRight: '6px' }} />
                优秀 (≥90%)
              </Tag>
              <Tag style={{
                background: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)',
                color: '#6366F1',
                border: `1px solid ${isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(99, 102, 241, 0.2)'}`,
                borderRadius: '6px'
              }}>
                <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#6366F1', marginRight: '6px' }} />
                良好 (80-90%)
              </Tag>
              <Tag style={{
                background: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)',
                color: '#F59E0B',
                border: `1px solid ${isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(245, 158, 11, 0.2)'}`,
                borderRadius: '6px'
              }}>
                <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B', marginRight: '6px' }} />
                需改进 (&lt;80%)
              </Tag>
            </div>
          </div>
        }
      >
        <Table
          columns={columns}
          dataSource={deviceData}
          pagination={false}
          style={{
            '--table-header-bg': isDark ? 'rgba(99, 102, 241, 0.1)' : '#F9FAFB',
            '--table-header-color': theme.text.primary,
            '--table-border-color': isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light
          }}
        />
      </Card>

      {/* 底部统计 */}
      <Row gutter={[20, 20]} style={{ marginTop: '24px' }}>
        <Col span={8}>
          <Card
            style={{
              borderRadius: '16px',
              background: isDark
                ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.02) 100%)'
                : 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(16, 185, 129, 0.01) 100%)',
              border: `1px solid ${isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
              boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)'
            }}
            bodyStyle={{ padding: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'rgba(16, 185, 129, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                color: '#10B981'
              }}>
                <CheckCircleFilled />
              </div>
              <div>
                <div style={{
                  fontSize: '14px',
                  color: theme.text.secondary,
                  marginBottom: '4px'
                }}>
                  达标设备
                </div>
                <div style={{
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#10B981'
                }}>
                  4 <span style={{ fontSize: '14px', color: theme.text.secondary, fontWeight: 400 }}>/ 6台</span>
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card
            style={{
              borderRadius: '16px',
              background: isDark
                ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(245, 158, 11, 0.02) 100%)'
                : 'linear-gradient(135deg, rgba(245, 158, 11, 0.05) 0%, rgba(245, 158, 11, 0.01) 100%)',
              border: `1px solid ${isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)'}`,
              boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)'
            }}
            bodyStyle={{ padding: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'rgba(245, 158, 11, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                color: '#F59E0B'
              }}>
                <WarningFilled />
              </div>
              <div>
                <div style={{
                  fontSize: '14px',
                  color: theme.text.secondary,
                  marginBottom: '4px'
                }}>
                  需关注
                </div>
                <div style={{
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#F59E0B'
                }}>
                  1 <span style={{ fontSize: '14px', color: theme.text.secondary, fontWeight: 400 }}>/ 6台</span>
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card
            style={{
              borderRadius: '16px',
              background: isDark
                ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.02) 100%)'
                : 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(59, 130, 246, 0.01) 100%)',
              border: `1px solid ${isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
              boxShadow: isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(0, 0, 0, 0.08)'
            }}
            bodyStyle={{ padding: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'rgba(59, 130, 246, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                color: '#3B82F6'
              }}>
                <ToolFilled />
              </div>
              <div>
                <div style={{
                  fontSize: '14px',
                  color: theme.text.secondary,
                  marginBottom: '4px'
                }}>
                  维护中
                </div>
                <div style={{
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#3B82F6'
                }}>
                  1 <span style={{ fontSize: '14px', color: theme.text.secondary, fontWeight: 400 }}>/ 6台</span>
                </div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 样式 */}
      <style>{`
        .ant-table-thead > tr > th {
          background: ${isDark ? 'rgba(99, 102, 241, 0.1)' : '#F9FAFB'} !important;
          color: ${theme.text.primary} !important;
          font-weight: 600 !important;
          border-bottom: 1px solid ${isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light} !important;
        }

        .ant-table-tbody > tr > td {
          border-bottom: 1px solid ${isDark ? 'rgba(139, 92, 246, 0.1)' : theme.border.light} !important;
        }

        .ant-table-tbody > tr:hover > td {
          background: ${isDark ? 'rgba(99, 102, 241, 0.05)' : 'rgba(99, 102, 241, 0.02)'} !important;
        }
      `}</style>
    </PageContainer>
  )
}

export default OEEScreen
