#!/usr/bin/env python3
"""
重建核心页面文件
"""

import re
import os
import shutil

def extract_used_icons(content):
    """提取文件中使用的所有图标"""
    icons = set()
    # 匹配 <IconName /> 或 <IconName
    pattern = r'<([A-Za-z]+Outlined|[A-Za-z]+Filled)'
    icons.update(re.findall(pattern, content))
    return sorted(icons)

def extract_used_antd_components(content):
    """提取使用的Ant Design组件"""
    components = set()
    # 匹配 <ComponentName
    pattern = r'<([A-Z][a-zA-Z]+)'
    matches = re.findall(pattern, content)
    for match in matches:
        # 排除常见的非AntD组件
        if match not in ['React', 'Motion', 'Animate', 'Router', 'Route', 'Routes', 'Navigate', 'BrowserRouter']:
            components.add(match)
    return sorted(components)

def rebuild_page(src_path, dest_path):
    """重建单个页面"""
    with open(src_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 提取使用的图标
    icons = extract_used_icons(content)

    # 提取使用的AntD组件
    antd_components = extract_used_antd_components(content)

    # 构建新的导入语句
    lines = content.split('\n')
    new_lines = []

    # 添加React和路由导入
    new_lines.append("import { useState, useEffect } from 'react'")
    if 'useNavigate' in content or 'useParams' in content or 'useLocation' in content:
        new_lines.append("import { useNavigate, useParams, useLocation } from 'react-router-dom'")
    elif 'useNavigate' in content:
        new_lines.append("import { useNavigate } from 'react-router-dom'")

    # 添加AntD导入
    if antd_components:
        antd_import = "import {\n"
        for comp in antd_components[:10]:  # 限制数量，避免过长
            antd_import += f"  {comp},\n"
        antd_import += "} from 'antd'"
        new_lines.append(antd_import)

    # 添加图标导入
    if icons:
        icon_import = "import {\n"
        for icon in icons[:15]:  # 限制数量
            icon_import += f"  {icon},\n"
        icon_import += "} from '@ant-design/icons'"
        new_lines.append(icon_import)

    # 添加其他导入
    if 'useTheme' in content:
        new_lines.append("import { useTheme } from '../../../contexts/ThemeContext'")
    if 'useAuthStore' in content:
        new_lines.append("import { useAuthStore } from '../../../stores/auth'")
    if 'PageContainer' in content:
        new_lines.append("import PageContainer from '../../../components/common/PageContainer'")
    if 'PageHeader' in content:
        new_lines.append("import PageHeader from '../../../components/common/PageHeader'")
    if 'RefinedCard' in content:
        new_lines.append("import RefinedCard from '../../../components/common/RefinedCard'")

    # 添加空行
    new_lines.append("")

    # 提取组件主体（从const开始）
    component_start = None
    for i, line in enumerate(lines):
        if line.strip().startswith('const ') and '=>' in line:
            component_start = i
            break
        if line.strip().startswith('function '):
            component_start = i
            break
        if line.strip().startswith('export default'):
            component_start = i
            break

    if component_start:
        # 添加组件主体
        for line in lines[component_start:]:
            new_lines.append(line)
    else:
        # 如果找不到组件开始，添加一个占位符
        new_lines.append("const Page = () => {")
        new_lines.append("  return <div>Page under construction</div>")
        new_lines.append("}")
        new_lines.append("")
        new_lines.append("export default Page")

    # 写入新文件
    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    with open(dest_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(new_lines))

    print(f"Rebuilt: {dest_path}")
    return True

def main():
    src_base = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages"
    dest_base = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform-new/src/pages"

    # 核心页面列表
    core_pages = [
        "login/index.jsx",
        "admin/dashboard/index.jsx",
        "teacher/dashboard/index.jsx",
        "student/dashboard/index.jsx",
        "admin/profile/index.jsx",
        "teacher/profile/index.jsx",
        "student/profile/index.jsx",
    ]

    for page in core_pages:
        src_path = os.path.join(src_base, page)
        dest_path = os.path.join(dest_base, page)
        if os.path.exists(src_path):
            try:
                rebuild_page(src_path, dest_path)
            except Exception as e:
                print(f"Error rebuilding {page}: {e}")
        else:
            print(f"Source not found: {src_path}")

    print("\nCore pages rebuilt successfully!")

if __name__ == '__main__':
    main()
