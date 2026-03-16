#!/usr/bin/env python3
"""
批量修复 ThemeContext 导入路径 - 根据实际目录层级
"""

import os

base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages"
contexts_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/contexts/ThemeContext"

fixed_count = 0

for root, dirs, files in os.walk(base_path):
    for file in files:
        if file == "index.jsx":
            file_path = os.path.join(root, file)
            
            # 计算相对路径层级
            # 从 src/pages/xxx/yyy/index.jsx 到 src/contexts/ThemeContext
            rel_path = os.path.relpath(contexts_path, os.path.dirname(file_path))
            
            # 转换为JS导入路径 (去掉.js后缀)
            import_path = rel_path.replace('.jsx', '').replace(os.sep, '/')
            
            # 如果不是以 . 开头，添加 ./
            if not import_path.startswith('.'):
                import_path = './' + import_path
            
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # 替换所有可能的错误路径
            new_content = content.replace(
                "from '../../../contexts/ThemeContext'",
                f"from '{import_path}'"
            ).replace(
                "from '../../../../contexts/ThemeContext'",
                f"from '{import_path}'"
            ).replace(
                "from '../../contexts/ThemeContext'",
                f"from '{import_path}'"
            )
            
            if new_content != content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                fixed_count += 1
                print(f"✅ Fixed: {os.path.relpath(file_path, base_path)} -> {import_path}")

print(f"\n📊 Total: {fixed_count} files fixed!")
