#!/usr/bin/env python3
"""
最终修复脚本 - 清理所有被破坏的导入并重建
"""

import re
import os

def clean_and_rebuild(filepath):
    """清理并重建文件"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # 步骤1: 删除所有图标导入相关的行
    lines = content.split('\n')
    new_lines = []
    skip_lines = 0

    i = 0
    while i < len(lines):
        line = lines[i]

        # 检测图标导入块的开始
        if 'import {' in line and i + 1 < len(lines):
            # 检查接下来的几行是否包含图标
            is_icon_import = False
            for j in range(i+1, min(i+5, len(lines))):
                if 'Outlined' in lines[j] or 'PlusOutlined' in lines[j]:
                    is_icon_import = True
                    break

            if is_icon_import:
                # 找到这个导入块的结束
                block_start = i
                block_end = i
                for j in range(i, len(lines)):
                    if "from '@ant-design/icons'" in lines[j]:
                        block_end = j
                        break
                    # 如果找到其他import，也停止
                    if j > i and 'import ' in lines[j] and '{' not in lines[j]:
                        block_end = j - 1
                        break

                # 跳过整个导入块
                i = block_end + 1
                continue

        new_lines.append(line)
        i += 1

    content = '\n'.join(new_lines)

    # 步骤2: 找到所有实际使用的图标
    used_icons = set()
    # 匹配 <IconName /> 或 <IconName
    icon_pattern = r'<([A-Za-z]+Outlined)'
    used_icons.update(re.findall(icon_pattern, content))

    # 步骤3: 如果有使用的图标，添加正确的导入
    if used_icons:
        icon_list = sorted(used_icons)
        import_lines = "import {\n"
        for icon in icon_list:
            import_lines += f"  {icon},\n"
        import_lines += "} from '@ant-design/icons'\n"

        # 找到最后一个import语句的位置
        last_import_idx = 0
        for i, line in enumerate(new_lines):
            if line.startswith('import '):
                last_import_idx = i + 1

        new_lines.insert(last_import_idx, import_lines)
        content = '\n'.join(new_lines)

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Fixed: {filepath} (icons: {len(used_icons)})")
        return True
    return False

def main():
    base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages"

    fixed_count = 0
    for root, dirs, files in os.walk(base_path):
        for file in files:
            if file.endswith('.jsx'):
                filepath = os.path.join(root, file)
                try:
                    if clean_and_rebuild(filepath):
                        fixed_count += 1
                except Exception as e:
                    print(f"Error fixing {filepath}: {e}")

    print(f"\nTotal fixed: {fixed_count} files")

if __name__ == '__main__':
    main()
