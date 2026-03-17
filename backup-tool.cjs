/**
 * 智脑4.0 备份打包工具
 * 将当前智脑打包成安装包
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const BACKUP_DIR = 'C:\\Users\\Administrator\\Desktop\\brain4-backup';
const WORKSPACE = 'C:\\Users\\Administrator\\.openclaw\\workspace';

console.log(`
╔═══════════════════════════════════════════════════════════╗
║     🧠 智脑4.0 备份工具                    ║
╚═══════════════════════════════════════════════════════════╝
`);

// 创建备份目录
if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

// 1. 复制workspace
console.log('📦 复制工作目录...');
try {
  execSync(`xcopy /E /I /Y "${WORKSPACE}" "${BACKUP_DIR}\\workspace\\"`, { stdio: 'inherit' });
} catch (e) {
  console.log('复制workspace...');
}

// 2. 复制配置
console.log('⚙️ 复制配置文件...');
const configFiles = [
  'C:\\Users\\Administrator\\.openclaw\\openclaw.json',
  'C:\\Users\\Administrator\\.openclaw\\IDENTITY.md',
  'C:\\Users\\Administrator\\.openclaw\\USER.md', 
  'C:\\Users\\Administrator\\.openclaw\\SOUL.md',
  'C:\\Users\\Administrator\\.openclaw\\AGENTS.md'
];

configFiles.forEach(f => {
  if (fs.existsSync(f)) {
    const name = path.basename(f);
    fs.copyFileSync(f, path.join(BACKUP_DIR, name));
    console.log(`  ✅ ${name}`);
  }
});

// 3. 创建安装脚本
const installScript = `@echo off
echo ╔═══════════════════════════════════════════════════════════╗
echo ║     🧠 智脑4.0 安装脚本                    ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo 正在安装智脑4.0...

REM 复制工作目录
xcopy /E /I /Y "%~dp0workspace" "%USERPROFILE%\\.openclaw\\workspace\\"

REM 复制配置文件
copy /Y "%~dp0openclaw.json" "%USERPROFILE%\\.openclaw\\"
copy /Y "%~dp0IDENTITY.md" "%USERPROFILE%\\.openclaw\\"
copy /Y "%~dp0USER.md" "%USERPROFILE%\\.openclaw\\"
copy /Y "%~dp0SOUL.md" "%USERPROFILE%\\.openclaw\\"
copy /Y "%~dp0AGENTS.md" "%USERPROFILE%\\.openclaw\\"

echo.
echo ✅ 安装完成！
echo.
echo 请重启OpenClaw使配置生效
pause
`;

fs.writeFileSync(path.join(BACKUP_DIR, '安装智脑4.0.bat'), installScript);
console.log('✅ 安装脚本已创建');

console.log(`
╔═══════════════════════════════════════════════════════════╗
║     🧠 备份完成！                              ║
╚═══════════════════════════════════════════════════════════╝

📁 备份位置: ${BACKUP_DIR}

📦 包含:
  - workspace (工作目录)
  - openclaw.json (配置)
  - IDENTITY.md, USER.md, SOUL.md, AGENTS.md

📝 使用方法:
  1. 把整个brain4-backup文件夹复制到另一台电脑
  2. 双击运行"安装智脑4.0.bat"
  3. 重启OpenClaw

⚠️ 注意: 另一台电脑需要先安装OpenClaw！
`);
