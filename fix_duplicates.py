#!/usr/bin/env python3
"""
修复重复的图标导入
"""

import os
import re

def fix_file(filepath):
    """修复单个文件中的重复导入"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # 找到图标导入块
    lines = content.split('\n')
    new_lines = []
    antd_icons = set()
    icon_icons = set()

    in_antd_import = False
    in_icon_import = False

    i = 0
    while i < len(lines):
        line = lines[i]

        # 检测AntD导入块
        if 'from \'antd\'' in line and 'import {' in content[:content.find(line)]:
            # 提取AntD导入的图标
            match = re.findall(r'(\w+Outlined|\w+Filled)', line)
            antd_icons.update(match)

        # 检测图标导入块
        if 'from \'@ant-design/icons\'' in line:
            # 提取图标导入
            match = re.findall(r'(\w+Outlined|\w+Filled)', line)
            icon_icons.update(match)

        new_lines.append(line)
        i += 1

    # 检查重复
    duplicates = antd_icons & icon_icons
    if duplicates:
        print(f"Found duplicates in {filepath}: {duplicates}")
        # 从AntD导入中移除重复的图标
        content = content
        for dup in duplicates:
            # 移除AntD导入中的重复图标
            content = re.sub(rf'\s+{dup},?\n', '\n', content)

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Fixed duplicates: {filepath}")
        return True
    return False

def main():
    base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform-new/src/pages"

    fixed_count = 0
    for root, dirs, files in os.walk(base_path):
        for file in files:
            if file.endswith('.jsx'):
                filepath = os.path.join(root, file)
                try:
                    if fix_file(filepath):
                        fixed_count += 1
                except Exception as e:
                    print(f"Error fixing {filepath}: {e}")

    print(f"\nTotal fixed: {fixed_count} files")

if __name__ == '__main__':
    main()
