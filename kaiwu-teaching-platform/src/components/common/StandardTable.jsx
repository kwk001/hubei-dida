import { Table } from 'antd'
import { useTheme } from '@/contexts/ThemeContext'

export const StandardTable = ({
  columns,
  dataSource,
  loading,
  selectedRowKeys,
  setSelectedRowKeys,
  hoveredRow,
  setHoveredRow,
  onRowClick,
  scrollX = 1200,
  ...props
}) => {
  const { theme, isDark } = useTheme()

  // 序号列标准化
  const standardColumns = columns.map(col => {
    if (col.title === '序号') {
      return {
        ...col,
        width: 80,
        align: 'center',
        render: (_, __, index) => (
          <span style={{
            fontWeight: 600,
            color: theme.text.secondary,
            fontSize: '14px'
          }}>
            {String(index + 1).padStart(2, '0')}
          </span>
        )
      }
    }
    return col
  })

  // 行选择配置
  const rowSelection = selectedRowKeys !== undefined ? {
    selectedRowKeys,
    onChange: (keys) => setSelectedRowKeys(keys),
    columnWidth: 50,
    selections: [
      {
        key: 'all',
        text: '全选所有',
        onSelect: () => {
          setSelectedRowKeys(dataSource.map(item => item.key))
        }
      },
      {
        key: 'invert',
        text: '反选',
        onSelect: () => {
          setSelectedRowKeys(
            dataSource.map(item => item.key).filter(key => !selectedRowKeys.includes(key))
          )
        }
      },
      {
        key: 'none',
        text: '清空选择',
        onSelect: () => {
          setSelectedRowKeys([])
        }
      }
    ]
  } : undefined

  // 分页配置
  const pagination = {
    pageSize: 10,
    showSizeChanger: true,
    showTotal: (total, range) => (
      <span style={{
        color: theme.text.secondary,
        fontSize: '14px',
        marginRight: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <span>显示</span>
        <strong style={{ color: '#6366F1', fontWeight: 600 }}>{range[0]}-{range[1]}</strong>
        <span>条，共</span>
        <strong style={{ color: '#6366F1', fontWeight: 600 }}>{total}</strong>
        <span>条记录</span>
      </span>
    ),
    itemRender: (page, type, originalElement) => {
      if (type === 'page') {
        return (
          <div style={{
            minWidth: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '8px',
            background: page === 1 ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)' : 'transparent',
            color: page === 1 ? '#fff' : theme.text.primary,
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            border: page === 1 ? 'none' : `1px solid ${theme.border.light}`
          }}>
            {page}
          </div>
        )
      }
      return originalElement
    },
    style: { padding: '16px 24px', margin: 0 }
  }

  return (
    <Table
      columns={standardColumns}
      dataSource={dataSource}
      loading={loading}
      rowSelection={rowSelection}
      pagination={pagination}
      scroll={{ x: scrollX }}
      rowClassName={() => 'custom-table-row'}
      onRow={(record, index) => ({
        onClick: () => onRowClick && onRowClick(record),
        onMouseEnter: () => setHoveredRow && setHoveredRow(index),
        onMouseLeave: () => setHoveredRow && setHoveredRow(null),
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
      style={{
        '--table-header-bg': isDark ? 'rgba(99, 102, 241, 0.1)' : '#F9FAFB',
      }}
      {...props}
    />
  )
}

export default StandardTable
