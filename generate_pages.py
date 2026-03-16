#!/usr/bin/env python3
"""
批量生成教学实训平台页面
"""

import os

# 页面配置
pages_config = {
    # 教务端页面
    "admin": {
        "knowledge": [
            ("questions", "普通题目", "Question"),
            ("practice", "实训题目", "PracticeQuestion"),
            ("normal-tasks", "普通任务库", "NormalTask"),
            ("practice-tasks", "实训任务库", "PracticeTask"),
            ("exams", "试卷库", "Exam"),
        ],
        "management": [
            ("teachers", "教师管理", "Teacher"),
            ("students", "学生管理", "Student"),
            ("time-slots", "上课时间段", "TimeSlot"),
            ("courses", "课程管理", "Course"),
            ("classes", "班级管理", "Class"),
            ("classrooms", "教室管理", "Classroom"),
            ("scheduling", "课程排课管理", "Scheduling"),
            ("timetable", "课程表", "Timetable"),
        ]
    },
    # 教师端页面
    "teacher": {
        "courses": [("index", "我的课程", "MyCourse")],
        "exam": [
            ("normal-tasks", "普通任务", "NormalTask"),
            ("practice-tasks", "实训任务", "PracticeTask"),
            ("exams", "试卷", "Exam"),
            ("normal-grading", "普通任务批阅", "NormalGrading"),
            ("practice-grading", "实训任务批阅", "PracticeGrading"),
            ("exam-grading", "试卷批阅", "ExamGrading"),
            ("wrong-questions", "错题集", "WrongQuestion"),
        ],
        "knowledge": [
            ("videos", "视频教材", "Video"),
            ("materials", "辅导教材", "Material"),
            ("questions", "普通题目", "Question"),
            ("practice", "实训题目", "PracticeQuestion"),
        ],
        "production": [
            ("workorders", "生产工单", "WorkOrder"),
            ("scheduling", "排产策略", "Scheduling"),
            ("templates", "项目模版", "Template"),
            ("gantt", "项目甘特图", "Gantt"),
            ("kanban", "项目看板", "Kanban"),
        ],
        "tools": [
            ("types", "刀具类型", "ToolType"),
            ("archive", "刀具档案", "ToolArchive"),
            ("bom", "刀具BOM", "ToolBOM"),
            ("requirements-teacher", "刀具需求计划-教师", "ToolReqTeacher"),
            ("requirements-student", "刀具需求计划-学生", "ToolReqStudent"),
            ("preparation", "备刀任务单", "ToolPreparation"),
            ("checkout", "刀具签还", "ToolCheckout"),
            ("scrap", "刀具报废与申领", "ToolScrap"),
            ("replacement", "刀具更换", "ToolReplacement"),
            ("maintenance", "刀具保养管理", "ToolMaintenance"),
            ("inventory", "刀具库存", "ToolInventory"),
            ("device-library", "设备刀具库", "DeviceLibrary"),
            ("tracking", "刀具实时定位", "ToolTracking"),
            ("scrap-records", "刀具报废记录", "ToolScrapRecord"),
            ("statistics", "刀具统计分析", "ToolStatistics"),
        ],
        "reports": [
            ("work-data", "报工数据校验", "WorkData"),
            ("alarm-categories", "报警分类表", "AlarmCategory"),
            ("alarm-analysis", "设备报警分析", "AlarmAnalysis"),
            ("oee-monitor", "设备稼动率监控", "OEEMonitor"),
            ("data-collection", "设备数据采集看板", "DataCollection"),
            ("status-analysis", "设备状态分析", "StatusAnalysis"),
            ("oee-screen", "设备OEE大屏", "OEEScreen"),
            ("in-production", "在途生产设备", "InProduction"),
            ("comprehensive", "综合报表", "Comprehensive"),
        ]
    },
    # 学生端页面
    "student": {
        "courses": [("index", "我的课程", "MyCourse")],
        "practice-tasks": [("index", "我的实训任务", "PracticeTask")],
        "normal-tasks": [("index", "我的普通任务", "NormalTask")],
        "exams": [("index", "我的试卷", "Exam")],
        "knowledge": [
            ("process", "工艺管理", "Process"),
            ("wrong-questions", "错题集", "WrongQuestion"),
        ]
    }
}

# 生成页面模板
def generate_page_template(title, component_name, is_table=True):
    if is_table:
        return f'''import {{ useState }} from 'react'
import {{ Table, Button, Tag, Space, Input, Modal, message }} from 'antd'
import {{ SearchOutlined, PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined }} from '@ant-design/icons'
import {{ useTheme }} from '../../../contexts/ThemeContext'

const {component_name} = () => {{
  const {{ theme }} = useTheme()
  const [searchText, setSearchText] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const columns = [
    {{ title: '序号', dataIndex: 'index', width: 80, render: (_, __, index) => index + 1 }},
    {{ title: '名称', dataIndex: 'name' }},
    {{ title: '状态', dataIndex: 'status', render: (text) => <Tag color="green">{{text}}</Tag> }},
    {{ title: '创建时间', dataIndex: 'createTime', width: 180 }},
    {{
      title: '操作',
      key: 'action',
      width: 200,
      render: () => (
        <Space>
          <Button type="text" icon={{<EyeOutlined />}}>查看</Button>
          <Button type="text" icon={{<EditOutlined />}}>编辑</Button>
          <Button type="text" danger icon={{<DeleteOutlined />}}>删除</Button>
        </Space>
      ),
    }},
  ]

  const data = [
    {{ key: '1', name: '示例数据1', status: '正常', createTime: '2026-03-15 10:30' }},
    {{ key: '2', name: '示例数据2', status: '正常', createTime: '2026-03-14 14:20' }},
    {{ key: '3', name: '示例数据3', status: '正常', createTime: '2026-03-13 09:15' }},
  ]

  return (
    <div style={{{{ padding: '24px' }}}}>
      <div style={{{{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}}}>
        <h1 style={{{{ fontSize: '24px', fontWeight: 700, color: theme.text.primary, margin: 0 }}}}>{title}</h1>
        <Button type="primary" icon={{<PlusOutlined />}} onClick={{() => setIsModalOpen(true)}}>新增</Button>
      </div>

      <div style={{{{
        background: theme.background.paper,
        padding: '24px',
        borderRadius: '12px',
        boxShadow: theme.shadow.md
      }}}}>
        <div style={{{{ marginBottom: '16px' }}}}>
          <Input
            placeholder="搜索..."
            prefix={{<SearchOutlined />}}
            value={{searchText}}
            onChange={{(e) => setSearchText(e.target.value)}}
            style={{{{ width: 300 }}}}
          />
        </div>
        <Table columns={{columns}} dataSource={{data}} pagination={{{{ pageSize: 10 }}}} />
      </div>

      <Modal
        title="新增"
        open={{isModalOpen}}
        onCancel={{() => setIsModalOpen(false)}}
        onOk={{() => setIsModalOpen(false)}}
      >
        <p>表单内容</p>
      </Modal>
    </div>
  )
}}

export default {component_name}
'''
    else:
        return f'''import {{ useState }} from 'react'
import {{ Card, Row, Col, Statistic }} from 'antd'
import {{ useTheme }} from '../../../contexts/ThemeContext'

const {component_name} = () => {{
  const {{ theme }} = useTheme()

  return (
    <div style={{{{ padding: '24px' }}}}>
      <h1 style={{{{
        fontSize: '24px',
        fontWeight: 700,
        color: theme.text.primary,
        marginBottom: '24px'
      }}}}>
        {title}
      </h1>
      
      <div style={{{{
        background: theme.background.paper,
        padding: '24px',
        borderRadius: '12px',
        boxShadow: theme.shadow.md
      }}}}>
        <p style={{{{ color: theme.text.secondary }}}}>
          {title}页面内容
        </p>
      </div>
    </div>
  )
}}

export default {component_name}
'''

def main():
    base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages"
    
    total_pages = 0
    created_pages = 0
    
    for user_type, categories in pages_config.items():
        for category, pages in categories.items():
            for page_file, page_title, component_name in pages:
                total_pages += 1
                
                # 确定目录路径
                if page_file == "index":
                    dir_path = os.path.join(base_path, user_type, category)
                    file_path = os.path.join(dir_path, "index.jsx")
                else:
                    dir_path = os.path.join(base_path, user_type, category, page_file)
                    file_path = os.path.join(dir_path, "index.jsx")
                
                # 创建目录
                os.makedirs(dir_path, exist_ok=True)
                
                # 生成页面内容
                is_table = "图表" not in page_title and "大屏" not in page_title
                content = generate_page_template(page_title, component_name, is_table)
                
                # 写入文件
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                created_pages += 1
                print(f"✅ Created: {file_path}")
    
    print(f"\n📊 Total: {created_pages}/{total_pages} pages created successfully!")

if __name__ == '__main__':
    main()
