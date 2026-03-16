import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'

import Login from './pages/login'
import MainLayout from './components/layout/MainLayout'

// 教务端页面
import AdminDashboard from './pages/admin/dashboard'
import AdminVideos from './pages/admin/knowledge/videos'
import AdminMaterials from './pages/admin/knowledge/materials'
import AdminQuestions from './pages/admin/knowledge/questions'
import AdminPractice from './pages/admin/knowledge/practice'
import AdminNormalTasks from './pages/admin/knowledge/normal-tasks'
import AdminPracticeTasks from './pages/admin/knowledge/practice-tasks'
import AdminExams from './pages/admin/knowledge/exams'
import AdminTeachers from './pages/admin/management/teachers'
import AdminStudents from './pages/admin/management/students'
import AdminTimeSlots from './pages/admin/management/time-slots'
import AdminCourses from './pages/admin/management/courses'
import AdminClasses from './pages/admin/management/classes'
import AdminClassrooms from './pages/admin/management/classrooms'
import AdminScheduling from './pages/admin/management/scheduling'
import AdminTimetable from './pages/admin/management/timetable'

// 教师端页面
import TeacherDashboard from './pages/teacher/dashboard'
import TeacherCourses from './pages/teacher/courses'
import TeacherExamNormalTasks from './pages/teacher/exam/normal-tasks'
import TeacherExamPracticeTasks from './pages/teacher/exam/practice-tasks'
import TeacherExamExams from './pages/teacher/exam/exams'
import TeacherExamNormalGrading from './pages/teacher/exam/normal-grading'
import TeacherExamPracticeGrading from './pages/teacher/exam/practice-grading'
import TeacherExamExamGrading from './pages/teacher/exam/exam-grading'
import TeacherExamWrongQuestions from './pages/teacher/exam/wrong-questions'
import TeacherKnowledgeVideos from './pages/teacher/knowledge/videos'
import TeacherKnowledgeMaterials from './pages/teacher/knowledge/materials'
import TeacherKnowledgeQuestions from './pages/teacher/knowledge/questions'
import TeacherKnowledgePractice from './pages/teacher/knowledge/practice'
import TeacherProductionWorkorders from './pages/teacher/production/workorders'
import TeacherProductionScheduling from './pages/teacher/production/scheduling'
import TeacherProductionTemplates from './pages/teacher/production/templates'
import TeacherProductionGantt from './pages/teacher/production/gantt'
import TeacherProductionKanban from './pages/teacher/production/kanban'
import TeacherToolsTypes from './pages/teacher/tools/types'
import TeacherToolsArchive from './pages/teacher/tools/archive'
import TeacherToolsBom from './pages/teacher/tools/bom'
import TeacherToolsReqTeacher from './pages/teacher/tools/requirements-teacher'
import TeacherToolsReqStudent from './pages/teacher/tools/requirements-student'
import TeacherToolsPreparation from './pages/teacher/tools/preparation'
import TeacherToolsCheckout from './pages/teacher/tools/checkout'
import TeacherToolsScrap from './pages/teacher/tools/scrap'
import TeacherToolsReplacement from './pages/teacher/tools/replacement'
import TeacherToolsMaintenance from './pages/teacher/tools/maintenance'
import TeacherToolsInventory from './pages/teacher/tools/inventory'
import TeacherToolsDeviceLibrary from './pages/teacher/tools/device-library'
import TeacherToolsTracking from './pages/teacher/tools/tracking'
import TeacherToolsScrapRecords from './pages/teacher/tools/scrap-records'
import TeacherToolsStatistics from './pages/teacher/tools/statistics'
import TeacherReportsWorkData from './pages/teacher/reports/work-data'
import TeacherReportsAlarmCategories from './pages/teacher/reports/alarm-categories'
import TeacherReportsAlarmAnalysis from './pages/teacher/reports/alarm-analysis'
import TeacherReportsOEEMonitor from './pages/teacher/reports/oee-monitor'
import TeacherReportsDataCollection from './pages/teacher/reports/data-collection'
import TeacherReportsStatusAnalysis from './pages/teacher/reports/status-analysis'
import TeacherReportsOEEScreen from './pages/teacher/reports/oee-screen'
import TeacherReportsInProduction from './pages/teacher/reports/in-production'
import TeacherReportsComprehensive from './pages/teacher/reports/comprehensive'

// 学生端页面
import StudentDashboard from './pages/student/dashboard'
import StudentCourses from './pages/student/courses'
import StudentPracticeTasks from './pages/student/practice-tasks'
import StudentNormalTasks from './pages/student/normal-tasks'
import StudentExams from './pages/student/exams'
import StudentKnowledgeProcess from './pages/student/knowledge/process'
import StudentKnowledgeWrongQuestions from './pages/student/knowledge/wrong-questions'

const adminMenuItems = [
  { key: '/admin/dashboard', icon: '📊', label: '工作台' },
  { key: 'knowledge', icon: '📚', label: '知识库', children: [
    { key: '/admin/knowledge/videos', label: '视频教材库' },
    { key: '/admin/knowledge/materials', label: '辅导教材库' },
    { key: '/admin/knowledge/questions', label: '普通题目' },
    { key: '/admin/knowledge/practice', label: '实训题目' },
    { key: '/admin/knowledge/normal-tasks', label: '普通任务库' },
    { key: '/admin/knowledge/practice-tasks', label: '实训任务库' },
    { key: '/admin/knowledge/exams', label: '试卷库' },
  ]},
  { key: 'management', icon: '⚙️', label: '教务管理', children: [
    { key: '/admin/teachers', label: '教师管理' },
    { key: '/admin/students', label: '学生管理' },
    { key: '/admin/time-slots', label: '上课时间段' },
    { key: '/admin/courses', label: '课程管理' },
    { key: '/admin/classes', label: '班级管理' },
    { key: '/admin/classrooms', label: '教室管理' },
    { key: '/admin/scheduling', label: '课程排课管理' },
    { key: '/admin/timetable', label: '课程表' },
  ]},
]

const teacherMenuItems = [
  { key: '/teacher/dashboard', icon: '📊', label: '工作台' },
  { key: '/teacher/courses', icon: '📖', label: '我的教学' },
  { key: 'exam', icon: '📝', label: '考试管理', children: [
    { key: '/teacher/exam/normal-tasks', label: '普通任务' },
    { key: '/teacher/exam/practice-tasks', label: '实训任务' },
    { key: '/teacher/exam/exams', label: '试卷' },
    { key: '/teacher/exam/normal-grading', label: '普通任务批阅' },
    { key: '/teacher/exam/practice-grading', label: '实训任务批阅' },
    { key: '/teacher/exam/exam-grading', label: '试卷批阅' },
    { key: '/teacher/exam/wrong-questions', label: '错题集' },
  ]},
  { key: 'knowledge', icon: '📚', label: '知识库', children: [
    { key: '/teacher/knowledge/videos', label: '视频教材' },
    { key: '/teacher/knowledge/materials', label: '辅导教材' },
    { key: '/teacher/knowledge/questions', label: '普通题目' },
    { key: '/teacher/knowledge/practice', label: '实训题目' },
  ]},
  { key: 'production', icon: '🏭', label: '生产管理', children: [
    { key: '/teacher/production/workorders', label: '生产工单' },
    { key: '/teacher/production/scheduling', label: '排产策略' },
    { key: '/teacher/production/templates', label: '项目模版' },
    { key: '/teacher/production/gantt', label: '项目甘特图' },
    { key: '/teacher/production/kanban', label: '项目看板' },
  ]},
  { key: 'tools', icon: '🔧', label: '刀具管理', children: [
    { key: '/teacher/tools/types', label: '刀具类型' },
    { key: '/teacher/tools/archive', label: '刀具档案' },
    { key: '/teacher/tools/bom', label: '刀具BOM' },
    { key: '/teacher/tools/requirements-teacher', label: '刀具需求计划-教师' },
    { key: '/teacher/tools/requirements-student', label: '刀具需求计划-学生' },
    { key: '/teacher/tools/preparation', label: '备刀任务单' },
    { key: '/teacher/tools/checkout', label: '刀具签还' },
    { key: '/teacher/tools/scrap', label: '刀具报废与申领' },
    { key: '/teacher/tools/replacement', label: '刀具更换' },
    { key: '/teacher/tools/maintenance', label: '刀具保养管理' },
    { key: '/teacher/tools/inventory', label: '刀具库存' },
    { key: '/teacher/tools/device-library', label: '设备刀具库' },
    { key: '/teacher/tools/tracking', label: '刀具实时定位' },
    { key: '/teacher/tools/scrap-records', label: '刀具报废记录' },
    { key: '/teacher/tools/statistics', label: '刀具统计分析' },
  ]},
  { key: 'reports', icon: '📈', label: '报表', children: [
    { key: '/teacher/reports/work-data', label: '报工数据校验' },
    { key: '/teacher/reports/alarm-categories', label: '报警分类表' },
    { key: '/teacher/reports/alarm-analysis', label: '设备报警分析' },
    { key: '/teacher/reports/oee-monitor', label: '设备稼动率监控' },
    { key: '/teacher/reports/data-collection', label: '设备数据采集看板' },
    { key: '/teacher/reports/status-analysis', label: '设备状态分析' },
    { key: '/teacher/reports/oee-screen', label: '设备OEE大屏' },
    { key: '/teacher/reports/in-production', label: '在途生产设备' },
    { key: '/teacher/reports/comprehensive', label: '综合报表' },
  ]},
]

const studentMenuItems = [
  { key: '/student/dashboard', icon: '📊', label: '工作台' },
  { key: 'my-learning', icon: '📖', label: '我的学习', children: [
    { key: '/student/courses', label: '我的课程' },
    { key: '/student/practice-tasks', label: '我的实训任务' },
    { key: '/student/normal-tasks', label: '我的普通任务' },
    { key: '/student/exams', label: '我的试卷' },
  ]},
  { key: 'knowledge', icon: '📚', label: '知识库', children: [
    { key: '/student/knowledge/process', label: '工艺管理' },
    { key: '/student/knowledge/wrong-questions', label: '错题集' },
  ]},
]

// 教务端布局组件
const AdminLayout = () => <MainLayout menuItems={adminMenuItems} userType="admin" />

// 教师端布局组件
const TeacherLayout = () => <MainLayout menuItems={teacherMenuItems} userType="teacher" />

// 学生端布局组件
const StudentLayout = () => <MainLayout menuItems={studentMenuItems} userType="student" />

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* 教务端路由 */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="knowledge/videos" element={<AdminVideos />} />
              <Route path="knowledge/materials" element={<AdminMaterials />} />
              <Route path="knowledge/questions" element={<AdminQuestions />} />
              <Route path="knowledge/practice" element={<AdminPractice />} />
              <Route path="knowledge/normal-tasks" element={<AdminNormalTasks />} />
              <Route path="knowledge/practice-tasks" element={<AdminPracticeTasks />} />
              <Route path="knowledge/exams" element={<AdminExams />} />
              <Route path="teachers" element={<AdminTeachers />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="time-slots" element={<AdminTimeSlots />} />
              <Route path="courses" element={<AdminCourses />} />
              <Route path="classes" element={<AdminClasses />} />
              <Route path="classrooms" element={<AdminClassrooms />} />
              <Route path="scheduling" element={<AdminScheduling />} />
              <Route path="timetable" element={<AdminTimetable />} />
              <Route path="*" element={<Navigate to="/admin/dashboard" />} />
            </Route>

            {/* 教师端路由 */}
            <Route path="/teacher" element={<TeacherLayout />}>
              <Route index element={<Navigate to="/teacher/dashboard" />} />
              <Route path="dashboard" element={<TeacherDashboard />} />
              <Route path="courses" element={<TeacherCourses />} />
              <Route path="exam/normal-tasks" element={<TeacherExamNormalTasks />} />
              <Route path="exam/practice-tasks" element={<TeacherExamPracticeTasks />} />
              <Route path="exam/exams" element={<TeacherExamExams />} />
              <Route path="exam/normal-grading" element={<TeacherExamNormalGrading />} />
              <Route path="exam/practice-grading" element={<TeacherExamPracticeGrading />} />
              <Route path="exam/exam-grading" element={<TeacherExamExamGrading />} />
              <Route path="exam/wrong-questions" element={<TeacherExamWrongQuestions />} />
              <Route path="knowledge/videos" element={<TeacherKnowledgeVideos />} />
              <Route path="knowledge/materials" element={<TeacherKnowledgeMaterials />} />
              <Route path="knowledge/questions" element={<TeacherKnowledgeQuestions />} />
              <Route path="knowledge/practice" element={<TeacherKnowledgePractice />} />
              <Route path="production/workorders" element={<TeacherProductionWorkorders />} />
              <Route path="production/scheduling" element={<TeacherProductionScheduling />} />
              <Route path="production/templates" element={<TeacherProductionTemplates />} />
              <Route path="production/gantt" element={<TeacherProductionGantt />} />
              <Route path="production/kanban" element={<TeacherProductionKanban />} />
              <Route path="tools/types" element={<TeacherToolsTypes />} />
              <Route path="tools/archive" element={<TeacherToolsArchive />} />
              <Route path="tools/bom" element={<TeacherToolsBom />} />
              <Route path="tools/requirements-teacher" element={<TeacherToolsReqTeacher />} />
              <Route path="tools/requirements-student" element={<TeacherToolsReqStudent />} />
              <Route path="tools/preparation" element={<TeacherToolsPreparation />} />
              <Route path="tools/checkout" element={<TeacherToolsCheckout />} />
              <Route path="tools/scrap" element={<TeacherToolsScrap />} />
              <Route path="tools/replacement" element={<TeacherToolsReplacement />} />
              <Route path="tools/maintenance" element={<TeacherToolsMaintenance />} />
              <Route path="tools/inventory" element={<TeacherToolsInventory />} />
              <Route path="tools/device-library" element={<TeacherToolsDeviceLibrary />} />
              <Route path="tools/tracking" element={<TeacherToolsTracking />} />
              <Route path="tools/scrap-records" element={<TeacherToolsScrapRecords />} />
              <Route path="tools/statistics" element={<TeacherToolsStatistics />} />
              <Route path="reports/work-data" element={<TeacherReportsWorkData />} />
              <Route path="reports/alarm-categories" element={<TeacherReportsAlarmCategories />} />
              <Route path="reports/alarm-analysis" element={<TeacherReportsAlarmAnalysis />} />
              <Route path="reports/oee-monitor" element={<TeacherReportsOEEMonitor />} />
              <Route path="reports/data-collection" element={<TeacherReportsDataCollection />} />
              <Route path="reports/status-analysis" element={<TeacherReportsStatusAnalysis />} />
              <Route path="reports/oee-screen" element={<TeacherReportsOEEScreen />} />
              <Route path="reports/in-production" element={<TeacherReportsInProduction />} />
              <Route path="reports/comprehensive" element={<TeacherReportsComprehensive />} />
              <Route path="*" element={<Navigate to="/teacher/dashboard" />} />
            </Route>

            {/* 学生端路由 */}
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<Navigate to="/student/dashboard" />} />
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="courses" element={<StudentCourses />} />
              <Route path="practice-tasks" element={<StudentPracticeTasks />} />
              <Route path="normal-tasks" element={<StudentNormalTasks />} />
              <Route path="exams" element={<StudentExams />} />
              <Route path="knowledge/process" element={<StudentKnowledgeProcess />} />
              <Route path="knowledge/wrong-questions" element={<StudentKnowledgeWrongQuestions />} />
              <Route path="*" element={<Navigate to="/student/dashboard" />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </ConfigProvider>
  )
}

export default App
