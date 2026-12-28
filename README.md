<p align="center">
  <img src="assets/icon-256.png" width="128" height="128" alt="ProfileSmith 图标">
</p>

<h1 align="center">ProfileSmith</h1>

<p align="center">
  原生 macOS 描述文件管理器：自动索引本机所有 <code>.mobileprovision</code> / <code>.provisionprofile</code>，一眼看清哪些快过期、哪些在这台 Mac 上真正能签名，并支持安装、导出、比较和批量清理；也可以检查 <code>.ipa</code>、<code>.xcarchive</code>、<code>.app</code>、<code>.appex</code> 的签名配置。
</p>

<p align="center">
  <a href="https://wangwanjie.github.io/ProfileSmith/">主页</a> ·
  <a href="https://github.com/wangwanjie/ProfileSmith/releases/latest">下载</a> ·
  <a href="https://github.com/wangwanjie/ProfileSmith/issues">反馈</a>
</p>

<p align="center">
  <a href="https://github.com/wangwanjie/ProfileSmith/releases/latest"><img src="https://img.shields.io/github/v/release/wangwanjie/ProfileSmith" alt="Latest Release"></a>
  <img src="https://img.shields.io/badge/platform-macOS%2012%2B-blue" alt="Platform">
  <img src="https://img.shields.io/badge/arch-Apple%20Silicon%20%7C%20Intel-lightgrey" alt="Arch">
</p>

![ProfileSmith 主界面](assets/screenshots/main-light.png)

<details>
<summary>深色模式</summary>

![ProfileSmith 主界面（深色）](assets/screenshots/main-dark.png)

</details>

> 截图中的描述文件均为演示数据。

## 下载

ProfileSmith 为 Apple 芯片和 Intel 芯片分别提供安装包，需要 **macOS 12.0 或更高版本**。前往 [最新版本](https://github.com/wangwanjie/ProfileSmith/releases/latest) 下载与你的 Mac 芯片对应的安装包：

| 你的 Mac | 下载文件 |
| --- | --- |
| Apple 芯片（M1 / M2 / M3 / M4 …） | `ProfileSmith_V_<版本>_arm64.dmg` |
| Intel 芯片 | `ProfileSmith_V_<版本>_x86_64.dmg` |

不确定芯片类型时，点击屏幕左上角  →“关于本机”查看“芯片”或“处理器”一栏，或在终端执行 `uname -m`：输出 `arm64` 选 arm64 包，输出 `x86_64` 选 x86_64 包。历史版本见 [Releases](https://github.com/wangwanjie/ProfileSmith/releases)。

安装包均已通过 Developer ID 签名与 Apple 公证，打开 DMG 后把 ProfileSmith 拖进“应用程序”即可。

应用内置 Sparkle 自动更新，会根据当前 Mac 的芯片自动下载对应架构的新版本；1.4.x 及更早的通用包用户升级时也会自动切换到匹配的版本。

## 功能

- **签名状态**：核对钥匙串里的私钥和证书有效期，标出可签名、缺少私钥和证书已过期的描述文件。
- **自动索引**：扫描 `~/Library/Developer/Xcode/UserData/Provisioning Profiles` 与 `~/Library/MobileDevice/Provisioning Profiles`，目录有变化时自动刷新。
- **搜索与筛选**：按名称、Bundle ID、团队、UUID、证书、权限或设备 UDID 搜索，多个关键字用空格分隔；边栏按状态、类型、平台和团队筛选。UUID、UDID 和证书指纹需要输入至少 6 个字符。
- **详情**：有效期、权限、证书、设备清单和 plist 源码；证书可导出为 `.cer` 或 `.pem`。
- **比较**：选中两个描述文件，查看权限、证书和设备的差异。
- **清理**：找出已过期、已有新版本和重复的描述文件，确认后移到废纸篓，可以撤销。
- **安装包检查**：列出 IPA、Archive、App 里的主 App 和全部扩展，检查描述文件过期、Bundle ID 不匹配等问题，并可安装其中的描述文件。
- **文件管理**：拖入安装、批量导出、按名称或 UUID 重命名、拷贝 ExportOptions 片段。安装位置默认自动选择，可在设置中指定。
- **菜单栏**：显示即将到期的描述文件，点击定位。
- **多语言与外观**：简体中文、繁体中文、English；浅色、深色或跟随系统。

### 快捷键

| 操作 | 快捷键 |
| --- | --- |
| 打开或安装 | ⌘O |
| 搜索描述文件 | ⌘F |
| 比较选中的两项 | ⌘D |
| 在新窗口中打开 | 双击 / ⌘↩ |
| 在访达中显示 | ⇧⌘R |
| 导出 | ⌘E |
| 拷贝 Bundle ID / UUID | ⇧⌘C / ⌥⌘C |
| 移到废纸篓 | Delete / ⌘⌫ |
| 撤销 | ⌘Z |
| 清理 | ⇧⌘K |
| 显示或隐藏详情 | ⌥⌘I |
| 设置 | ⌘, |

## 系统要求

- macOS 12.0 或更高版本
- Apple 芯片或 Intel 芯片的 Mac（分别下载对应安装包）

## 更新日志

见 [CHANGELOG.md](CHANGELOG.md)，每个版本的完整发布说明见 [release-notes/](release-notes/)。

## 反馈

遇到问题或有功能建议，请在 [Issues](https://github.com/wangwanjie/ProfileSmith/issues) 中提交。
