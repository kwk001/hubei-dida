#!/usr/bin/env python3
"""
重建被破坏的图标导入语句
策略：删除所有图标导入，然后根据实际使用情况重新添加
"""

import re
import os

def rebuild_file(filepath):
    """重建单个文件的导入语句"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # 步骤1: 找到所有实际使用的图标
    used_icons = set()
    icon_pattern = r'<([A-Za-z]+Outlined)'
    used_icons = set(re.findall(icon_pattern, content))

    if not used_icons:
        # 如果没有使用任何图标，删除整个图标导入块
        # 找到图标导入块并删除
        lines = content.split('\n')
        new_lines = []
        skip_until_end = False
        for line in lines:
            if "import {" in line and "@ant-design/icons" not in line:
                # 检查是否是图标导入块的开始
                if any(icon in line for icon in ['Outlined', 'PlusOutlined', 'EditOutlined']):
                    skip_until_end = True
                    continue
            if skip_until_end:
                if "from '@ant-design/icons'" in line:
                    skip_until_end = False
                continue
            new_lines.append(line)
        content = '\n'.join(new_lines)
    else:
        # 步骤2: 删除原有的图标导入块
        lines = content.split('\n')
        new_lines = []
        in_icon_import = False
        import_lines = []

        for line in lines:
            if "import {" in line and not in_icon_import:
                # 检查是否是图标导入块
                next_idx = lines.index(line) + 1
                if next_idx < len(lines) and ('Outlined' in lines[next_idx] or 'PlusOutlined' in lines[next_idx]):
                    in_icon_import = True
                    import_lines = [line]
                    continue

            if in_icon_import:
                import_lines.append(line)
                if "from '@ant-design/icons'" in line:
                    in_icon_import = False
                    # 跳过这些行，后面会重新添加
                    continue
                continue

            new_lines.append(line)

        # 步骤3: 重建图标导入语句
        icon_list = sorted(used_icons)
        if icon_list:
            # 构建导入语句
            import_statement = "import {\n"
            for icon in icon_list:
                import_statement += f"  {icon},\n"
            import_statement += "} from '@ant-design/icons'\n"

            # 找到合适的位置插入（在其他import之后）
            insert_idx = 0
            for i, line in enumerate(new_lines):
                if line.startswith('import ') and '@ant-design/icons' not in line:
                    insert_idx = i + 1

            new_lines.insert(insert_idx, import_statement)

        content = '\n'.join(new_lines)

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Rebuilt: {filepath} (icons: {len(used_icons)})")
        return True
    return False

def main():
    base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages"

    fixed_count = 0
    for root, dirs, files in os.walk(base_path):
        for file in files:
            if file.endswith('.jsx'):
                filepath = os.path.join(root, file)
                if rebuild_file(filepath):
                    fixed_count += 1

    print(f"\nTotal rebuilt: {fixed_count} files")

if __name__ == '__main__':
    main()
