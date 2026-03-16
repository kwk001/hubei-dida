import { useState } from 'react'
import { Layout, Menu, Button, Avatar, Dropdown, Badge, Switch } from 'antd'
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined, BellOutlined, MoonOutlined, SunOutlined, LogoutOutlined, SettingOutlined } from '@ant-design/icons'
import { useTheme } from '../../contexts/ThemeContext'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'

const { Header, Sider, Content } = Layout

const MainLayout = ({ menuItems, userType }) => {
  const { theme, isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  const userMenuItems = [
    { key: 'profile', icon: <UserOutlined />, label: '个人中心' },
    { key: 'settings', icon: <SettingOutlined />, label: '系统设置' },
    { type: 'divider' },
    { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
  ]

  const handleMenuClick = ({ key }) => {
    if (key === 'logout') {
      navigate('/login')
    } else if (key === 'profile') {
      navigate(`/${userType}/profile`)
    } else {
      navigate(key)
    }
  }

  return (
    <Layout style={{ minHeight: '100vh', background: theme.background.default }}>
      <Sider trigger={null} collapsible collapsed={collapsed} width={260} style={{ background: isDark ? '#1E293B' : '#FFFFFF', boxShadow: '2px 0 8px rgba(0,0,0,0.1)', zIndex: 100 }}>
        <div style={{ height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: `1px solid ${theme.border.light}`, padding: '0 20px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: theme.primary.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', marginRight: collapsed ? 0 : '12px' }}>
            🎓
          </div>
          {!collapsed && (
            <div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: theme.text.primary }}>教学实训平台</div>
              <div style={{ fontSize: '12px', color: theme.text.secondary }}>
                {userType === 'admin' ? '教务管理端' : userType === 'teacher' ? '教师端' : '学生端'}
              </div>
            </div>
          )}
        </div>
        <Menu mode="inline" selectedKeys={[location.pathname]} items={menuItems} onClick={handleMenuClick} style={{ background: 'transparent', border: 'none', padding: '12px' }} theme={isDark ? 'dark' : 'light'} />
      </Sider>

      <Layout>
        <Header style={{ background: theme.background.paper, padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 4px rgba(0,0,0,0.1)', zIndex: 99 }}>
          <Button type="text" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={() => setCollapsed(!collapsed)} style={{ fontSize: '16px', width: 48, height: 48, color: theme.text.primary }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 12px', borderRadius: '20px', background: isDark ? theme.background.elevated : '#F1F5F9' }}>
              <Switch checked={isDark} onChange={toggleTheme} size="small" />
            </div>
            <Badge count={5} size="small">
              <Button type="text" icon={<BellOutlined />} style={{ fontSize: '18px', color: theme.text.primary }} />
            </Badge>
            <Dropdown menu={{ items: userMenuItems, onClick: handleMenuClick }} placement="bottomRight">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '6px 12px', borderRadius: '8px' }}>
                <Avatar size="large" style={{ background: theme.primary.gradient }}>
                  {userType === 'admin' ? '管' : userType === 'teacher' ? '师' : '学'}
                </Avatar>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text.primary }}>
                    {userType === 'admin' ? '系统管理员' : userType === 'teacher' ? '张老师' : '王同学'}
                  </div>
                  <div style={{ fontSize: '12px', color: theme.text.secondary }}>
                    {userType === 'admin' ? '管理员' : userType === 'teacher' ? '教授' : '数控2301班'}
                  </div>
                </div>
              </div>
            </Dropdown>
          </div>
        </Header>

        <Content style={{ margin: 0, padding: 0, background: theme.background.default, overflow: 'auto' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout
