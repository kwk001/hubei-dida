#!/usr/bin/env python3
"""
批量修复 ThemeContext 导入路径 - 使用 @ 别名
"""

import os

base_path = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages"

fixed_count = 0

for root, dirs, files in os.walk(base_path):
    for file in files:
        if file.endswith('.jsx'):
            file_path = os.path.join(root, file)
            
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # 替换所有 ThemeContext 导入为使用 @ 别名
            new_content = content.replace(
                "from '../../../contexts/ThemeContext'",
                "from '@/contexts/ThemeContext'"
            ).replace(
                "from '../../../../contexts/ThemeContext'",
                "from '@/contexts/ThemeContext'"
            ).replace(
                "from '../../contexts/ThemeContext'",
                "from '@/contexts/ThemeContext'"
            )
            
            if new_content != content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                fixed_count += 1
                print(f"✅ Fixed: {os.path.relpath(file_path, base_path)}")

# 同时修复 login 页面
login_file = "/Users/apple/Desktop/文件/kaiwu_dida_V1.2/kaiwu-teaching-platform/src/pages/login/index.jsx"
if os.path.exists(login_file):
    with open(login_file, 'r', encoding='utf-8') as f:
        content = f.read()
    new_content = content.replace(
        "from '../../contexts/ThemeContext'",
        "from '@/contexts/ThemeContext'"
    )
    if new_content != content:
        with open(login_file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        fixed_count += 1
        print(f"✅ Fixed: login/index.jsx")

print(f"\n📊 Total: {fixed_count} files fixed!")
