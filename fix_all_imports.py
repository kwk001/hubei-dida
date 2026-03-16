#!/usr/bin/env python3
"""
修复所有导入问题
"""

import os
import re

def fix_file(filepath):
    """修复单个文件的导入语句"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 提取所有使用的组件和图标
    antd_components = set()
    icons = set()

    # 匹配 <ComponentName
    component_pattern = r'<(Table|Button|Tag|Space|Input|Select|Modal|Descriptions|message|Popconfirm|Row|Col|Card|Badge|Empty|List|Avatar|Progress|Timeline|Calendar|Form|Upload|Tabs|Tooltip|Popover|Divider|Statistic|DatePicker|RangePicker|Checkbox|Radio|Switch|Slider|Rate|Alert|Spin|Skeleton|Result|Steps|Menu|Dropdown|Breadcrumb|Pagination|Segmented|Drawer|Notification)'
    antd_components.update(re.findall(component_pattern, content))

    # 匹配 <IconName
    icon_pattern = r'<([A-Za-z]+Outlined)'
    icons.update(re.findall(icon_pattern, content))

    # 如果没有找到任何组件或图标，跳过
    if not antd_components and not icons:
        return False

    # 构建新的导入语句
    new_lines = ["import { useState } from 'react'"]

    # 添加AntD导入
    if antd_components:
        antd_line = "import { " + ", ".join(sorted(antd_components)) + " } from 'antd'"
        new_lines.append(antd_line)

    # 添加图标导入
    if icons:
        icon_line = "import { " + ", ".join(sorted(icons)) + " } from '@ant-design/icons'"
        new_lines.append(icon_line)

    # 添加其他常用导入
    if 'useTheme' in content:
        new_lines.append("import { useTheme } from '../../../contexts/ThemeContext'")
    if 'PageContainer' in content:
        new_lines.append("import PageContainer from '../../../components/common/PageContainer'")
    if 'PageHeader' in content:
        new_lines.append("import PageHeader from '../../../components/common/PageHeader'")
    if 'RefinedCard' in content:
        new_lines.append("import RefinedCard from '../../../components/common/RefinedCard'")

    new_lines.append("")

    # 提取组件主体
    lines = content.split('\n')
    component_started = False
    for line in lines:
        if line.strip().startswith('const ') and '=>' in line:
            component_started = True
        if component_started:
            new_lines.append(line)

    new_content = '\n'.join(new_lines)

    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Fixed: {filepath}")
        return True
    return False

def main():
    error_files = [
        "admin/knowledge/materials.jsx",
        "admin/knowledge/normal-tasks.jsx",
        "admin/knowledge/practice-questions.jsx",
        "admin/knowledge/practice-tasks.jsx",
        "admin/knowledge/questions.jsx",
        "admin/profile/index.jsx",
        "student/knowledge/materials.jsx",
        "student/knowledge/process.jsx",
        "student/knowledge/wrong-questions.jsx",
        "student/tasks/design.jsx",
        "student/tasks/inspection.jsx",
        "student/tasks/machining.jsx",
        "student/tasks/process.jsx",
        "student/tasks/programming.jsx",
        "teacher/knowledge/exams.jsx",
        "teacher/knowledge/materials.jsx",
        "teacher/knowledge/normal-tasks.jsx",
        "teacher/knowledge/practice-questions.jsx",
        "teacher/knowledge/practice-tasks.jsx",
        "teacher/knowledge/questions.jsx",
    ]

    base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages"

    fixed_count = 0
    for file in error_files:
        filepath = os.path.join(base_path, file)
        if os.path.exists(filepath):
            try:
                if fix_file(filepath):
                    fixed_count += 1
            except Exception as e:
                print(f"Error fixing {file}: {e}")

    print(f"\nTotal fixed: {fixed_count} files")

if __name__ == '__main__':
    main()
