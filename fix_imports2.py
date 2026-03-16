#!/usr/bin/env python3
"""
修复被破坏的图标导入语句 - 版本2
处理更复杂的模式
"""

import re
import os

def fix_file(filepath):
    """修复单个文件的导入语句"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # 修复模式1: 处理 } 后面跟着图标名称的情况
    # 例如: } EyeOutlined, from -> EyeOutlined,\n} from
    pattern1 = r'\}\s+([A-Za-z]+Outlined)\s*,\s*from'
    content = re.sub(pattern1, r'\1,\n} from', content)

    # 修复模式2: 处理 } 后面跟着多个图标名称的情况
    # 例如: } EyeOutlined, ClockCircleOutlined, from
    pattern2 = r'\}\s+([A-Za-z]+Outlined(?:,\s*[A-Za-z]+Outlined)*)\s*,\s*from'
    def replace_multiple(match):
        icons = match.group(1)
        # 清理多余的空格
        icons = ', '.join([i.strip() for i in icons.split(',')])
        return icons + ',\n} from'
    content = re.sub(pattern2, replace_multiple, content)

    # 修复模式3: 处理图标在单独一行且前面没有{的情况
    # 例如: ClockCircleOutlined,\n} from
    pattern3 = r'^([A-Za-z]+Outlined),\s*$'
    content = re.sub(pattern3, r'  \1,', content, flags=re.MULTILINE)

    # 修复模式4: 删除重复的图标导入
    lines = content.split('\n')
    seen_icons = set()
    new_lines = []
    in_import_block = False
    import_start_idx = 0

    for i, line in enumerate(lines):
        if "from '@ant-design/icons'" in line:
            in_import_block = False
            # 检查这个导入块中的重复
            import_block = lines[import_start_idx:i+1]
            import_content = '\n'.join(import_block)

            # 提取所有图标名称
            icon_pattern = r'([A-Za-z]+Outlined)'
            icons = re.findall(icon_pattern, import_content)

            # 检查重复
            unique_icons = []
            for icon in icons:
                if icon not in seen_icons:
                    seen_icons.add(icon)
                    unique_icons.append(icon)

            # 如果有重复，重建导入块
            if len(icons) != len(unique_icons):
                # 找到导入块的开始
                new_import_lines = []
                for j in range(import_start_idx, i):
                    if 'import {' in lines[j] or '}' in lines[j]:
                        new_import_lines.append(lines[j])
                    else:
                        # 检查这一行是否是图标
                        match = re.search(r'([A-Za-z]+Outlined)', lines[j])
                        if match and match.group(1) in unique_icons:
                            new_import_lines.append(lines[j])
                            unique_icons.remove(match.group(1))
                new_import_lines.append(lines[i])  # 添加 from 行
                new_lines.extend(new_import_lines)
            else:
                new_lines.extend(import_block)
            continue

        if 'import {' in line and '@ant-design/icons' not in line:
            # 检查是否是图标导入块的开始
            if i+1 < len(lines) and 'Outlined' in lines[i+1]:
                in_import_block = True
                import_start_idx = len(new_lines)

        new_lines.append(line)

    content = '\n'.join(new_lines)

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Fixed: {filepath}")
        return True
    return False

def main():
    base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages"

    fixed_count = 0
    for root, dirs, files in os.walk(base_path):
        for file in files:
            if file.endswith('.jsx'):
                filepath = os.path.join(root, file)
                if fix_file(filepath):
                    fixed_count += 1

    print(f"\nTotal fixed: {fixed_count} files")

if __name__ == '__main__':
    main()
