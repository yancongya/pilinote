# 安装包打包与脚本说明

本文档说明如何通过一条命令构建当前平台安装包（BiliTools 同风格）：
- 桌面端安装包（按当前操作系统）

## 1. 前置条件

在仓库根目录执行，确保已安装：

- Node.js + pnpm
- Python（推荐复用 `apps/api/venv`）
- Electron 依赖下载可用网络

首次建议先安装 desktop 依赖：

```bash
pnpm --dir apps/desktop install
```

## 2. 根目录脚本

### 2.1 一键构建当前系统安装包

脚本：

```bash
./pack-installers.command
```

执行内容：

1. 自动识别当前系统（mac 或 linux）
2. 执行对应的 `pack:<target>` 打包

安装包输出目录：

```text
apps/desktop/dist/
```

常见文件：

- `PiliNote-<version>-arm64.dmg`
- `PiliNote Setup <version>.exe`
- `PiliNote-<version>-arm64.AppImage`

## 3. 单独打包命令（不走一键脚本）

如果要明确指定平台命令：

```bash
pnpm --dir apps/desktop pack:mac
pnpm --dir apps/desktop pack:win
pnpm --dir apps/desktop pack:linux
```

也可以直接用统一入口（自动识别当前系统）：

```bash
pnpm --dir apps/desktop pack
```

每个 `pack:*` 都会自动执行：

1. 构建 Web 前端
2. 构建并同步该平台 API 二进制
3. 校验打包必需文件（图标、入口、后端）
4. 产出安装包

## 4. 测试建议

### 4.1 基础检查

1. 安装包文件已生成到 `apps/desktop/dist/`
2. 启动后端健康检查可达：`/health`
3. 设置页路径可保存并落盘

### 4.2 mac 本机可验证项

- `.dmg` 可安装启动
- `~/Library/Application Support/pilinote-desktop/` 下有：
  - `data/`
  - `logs/`
  - `downloads/`
  - `temp/`

### 4.3 跨平台验证建议

- Windows 安装和运行建议在 Windows 机器或 CI 上验证
- Linux AppImage 建议在目标发行版实际运行验证

## 5. 常见问题

### Q1: 打包很慢？

首次构建会下载 Electron 与打包依赖，并构建 Python onefile 二进制，耗时明显更长。

### Q2: 为什么出现未签名提示？

当前流程默认是未签名构建，mac 上会有系统安全提示，属于预期行为。
