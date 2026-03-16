#!/usr/bin/env python3
"""
修复解析错误 - 重新组织导入语句
"""

import os
import re

def fix_file(filepath):
    """修复单个文件的导入语句"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # 检查是否有混乱的导入
    lines = content.split('\n')

    # 找到所有导入行
    import_lines = []
    other_lines = []
    in_import = False

    for line in lines:
        if line.strip().startswith('import '):
            in_import = True
            import_lines.append(line)
        elif in_import and line.strip() and not line.strip().startswith('from '):
            # 可能是多行导入的一部分
            if 'from' not in line and ('}' in line or '{' in line or 'Outlined' in line):
                import_lines.append(line)
            else:
                in_import = False
                other_lines.append(line)
        else:
            in_import = False
            other_lines.append(line)

    # 如果没有找到导入问题，直接返回
    if len(import_lines) < 3:
        return False

    # 重新构建导入
    react_import = "import { useState, useEffect } from 'react'"
    antd_components = set()
    icons = set()
    other_imports = []

    # 提取所有导入的内容
    import_text = '\n'.join(import_lines)

    # 提取AntD组件
    antd_match = re.search(r'import\s*\{([^}]+)\}\s*from\s*[\'"]antd[\'"]', import_text)
    if antd_match:
        components = antd_match.group(1).split(',')
        antd_components.update([c.strip() for c in components if c.strip()])

    # 提取图标
    icon_match = re.search(r'import\s*\{([^}]+)\}\s*from\s*[\'"]@ant-design/icons[\'"]', import_text)
    if icon_match:
        icon_list = icon_match.group(1).split(',')
        icons.update([i.strip() for i in icon_list if i.strip() and 'Outlined' in i])

    # 提取其他导入
    other_matches = re.findall(r'import\s+(.+?)\s+from\s*[\'"](?!react|antd|@ant-design)([^\'"]+)[\'"]', import_text)
    for match in other_matches:
        other_imports.append(f"import {match[0]} from '{match[1]}'")

    # 构建新的导入语句
    new_lines = [react_import]

    # 添加路由导入（如果需要）
    if 'useNavigate' in content or 'useParams' in content:
        new_lines.append("import { useNavigate, useParams } from 'react-router-dom'")
    elif 'useNavigate' in content:
        new_lines.append("import { useNavigate } from 'react-router-dom'")

    # 添加AntD导入
    if antd_components:
        antd_line = "import { " + ", ".join(sorted(antd_components)) + " } from 'antd'"
        new_lines.append(antd_line)

    # 添加图标导入
    if icons:
        icon_line = "import { " + ", ".join(sorted(icons)) + " } from '@ant-design/icons'"
        new_lines.append(icon_line)

    # 添加其他导入
    new_lines.extend(other_imports)

    # 添加空行
    new_lines.append("")

    # 添加剩余代码
    for line in other_lines:
        if line.strip() or new_lines[-1].strip():  # 避免多个空行
            new_lines.append(line)

    new_content = '\n'.join(new_lines)

    if new_content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Fixed: {filepath}")
        return True
    return False

def main():
    # 有解析错误的文件列表
    error_files = [
        "admin/knowledge/exams.jsx",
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
        else:
            print(f"File not found: {filepath}")

    print(f"\nTotal fixed: {fixed_count} files")

if __name__ == '__main__':
    main()
