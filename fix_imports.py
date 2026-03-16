#!/usr/bin/env python3
"""
批量修复 ThemeContext 导入路径
"""

import os
import re

# 需要修复的文件列表
files_to_fix = [
    "kaiwu-teaching-platform/src/pages/student/knowledge/wrong-questions/index.jsx",
    "kaiwu-teaching-platform/src/pages/student/knowledge/process/index.jsx",
    "kaiwu-teaching-platform/src/pages/student/exams/index.jsx",
    "kaiwu-teaching-platform/src/pages/student/normal-tasks/index.jsx",
    "kaiwu-teaching-platform/src/pages/student/practice-tasks/index.jsx",
    "kaiwu-teaching-platform/src/pages/student/courses/index.jsx",
    "kaiwu-teaching-platform/src/pages/student/dashboard/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/comprehensive/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/in-production/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/oee-screen/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/status-analysis/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/data-collection/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/oee-monitor/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/alarm-analysis/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/alarm-categories/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/reports/work-data/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/statistics/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/scrap-records/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/tracking/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/device-library/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/inventory/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/maintenance/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/replacement/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/scrap/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/checkout/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/preparation/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/requirements-student/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/requirements-teacher/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/bom/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/archive/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/tools/types/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/production/kanban/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/production/gantt/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/production/templates/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/production/scheduling/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/production/workorders/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/knowledge/practice/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/knowledge/questions/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/knowledge/materials/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/knowledge/videos/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/exam/wrong-questions/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/exam/exam-grading/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/exam/practice-grading/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/exam/normal-grading/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/exam/exams/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/exam/practice-tasks/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/exam/normal-tasks/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/courses/index.jsx",
    "kaiwu-teaching-platform/src/pages/teacher/dashboard/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/management/timetable/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/management/scheduling/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/management/classrooms/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/management/classes/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/management/courses/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/management/time-slots/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/management/students/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/management/teachers/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/knowledge/exams/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/knowledge/practice-tasks/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/knowledge/normal-tasks/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/knowledge/practice/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/knowledge/questions/index.jsx",
    "kaiwu-teaching-platform/src/pages/admin/knowledge/materials.jsx",
    "kaiwu-teaching-platform/src/pages/admin/knowledge/videos.jsx",
    "kaiwu-teaching-platform/src/pages/admin/dashboard/index.jsx",
]

base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2"
fixed_count = 0

for file_path in files_to_fix:
    full_path = os.path.join(base_path, file_path)
    
    if not os.path.exists(full_path):
        print(f"❌ File not found: {file_path}")
        continue
    
    with open(full_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 替换导入路径
    # 从 '../../../contexts/ThemeContext' 改为 '../../../../contexts/ThemeContext'
    new_content = content.replace(
        "from '../../../contexts/ThemeContext'",
        "from '../../../../contexts/ThemeContext'"
    )
    
    if new_content != content:
        with open(full_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        fixed_count += 1
        print(f"✅ Fixed: {file_path}")
    else:
        print(f"⏭️  Skipped: {file_path}")

print(f"\n📊 Total: {fixed_count}/{len(files_to_fix)} files fixed!")
