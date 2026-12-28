/* ProfileSmith 主页脚本：三语、三主题、证书卡片叠、锻造火星、下载直链 */
(function () {
  "use strict";

  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  var darkQuery = matchMedia("(prefers-color-scheme: dark)");
  var REPO = "wangwanjie/ProfileSmith";

  // ---------- 文案 ----------
  var I18N = {
    "zh-CN": {
      "meta.title": "ProfileSmith — macOS 描述文件管理器",
      "meta.desc": "ProfileSmith 是原生 macOS 描述文件管理器：自动索引本机所有 .mobileprovision / .provisionprofile，看清哪些快过期、哪些在这台 Mac 上能签名，支持安装、导出、比较、批量清理和 IPA 签名检查。",
      "skip": "跳到正文",
      "brandLabel": "ProfileSmith 首页",
      "navLabel": "页面导航",
      "nav.status": "状态",
      "nav.features": "功能",
      "nav.window": "截图",
      "nav.package": "安装包检查",
      "nav.install": "安装",
      "langLabel": "语言",
      "themeLabel": "主题",
      "theme.light": "浅色",
      "theme.dark": "深色",
      "theme.system": "跟随系统",
      "githubLabel": "GitHub 仓库",
      "hero.eyebrow": "描述文件档案馆 · macOS 12+",
      "hero.title1": "每一张描述文件，",
      "hero.title2": "都归档在册。",
      "hero.lead": "ProfileSmith 自动索引本机所有 <code>.mobileprovision</code> / <code>.provisionprofile</code>，一眼看清哪些快过期、哪些在这台 Mac 上真正能签名，并支持安装、导出、比较和批量清理。",
      "dl.arm": "下载 Apple 芯片版",
      "dl.intel": "下载 Intel 版",
      "dl.history": "全部版本 →",
      "hero.meta": "免费 · Developer ID 签名并经 Apple 公证 · 内置 Sparkle 自动更新",
      "deck.label": "演示用描述文件卡片",
      "deck.flip": "翻面",
      "deck.next": "下一张",
      "deck.note": "演示数据 · 点按卡片翻面",
      "deck.cardLabel": "{name}，{status}。点按翻面",
      "f.team": "团队",
      "f.teamId": "Team ID",
      "f.expires": "到期",
      "f.created": "创建",
      "f.type": "类型",
      "back.title": "权限",
      "back.cert": "证书",
      "type.dev": "开发",
      "type.enterprise": "企业",
      "type.devid": "Developer ID",
      "st.expired": "已过期",
      "st.valid": "有效",
      "st.today": "今天到期",
      "st.soon": "还剩 {n} 天",
      "status.code": "状态看板",
      "status.title": "还剩几天、能否签名，一眼可辨",
      "status.sub": "列表直接显示每个描述文件的剩余天数，并核对钥匙串里的私钥和证书有效期，告诉你这台 Mac 能不能用它签名。",
      "status.bad.title": "已过期",
      "status.bad.text": "在边栏的「已过期」中集中查看，用「清理」一次移到废纸篓。",
      "status.warn.badge": "30 天内到期",
      "status.warn.title": "即将到期",
      "status.warn.text": "边栏的「即将到期」单独列出，菜单栏图标旁显示数量。",
      "status.ok.title": "有效",
      "status.ok.text": "显示剩余天数和到期日期，可以按到期时间排序。",
      "sign.ready.badge": "可签名",
      "sign.ready.title": "可以签名",
      "sign.ready.text": "这台 Mac 上有匹配证书的私钥，可以直接用它签名。",
      "sign.key.badge": "缺少私钥",
      "sign.key.title": "缺少私钥",
      "sign.key.text": "钥匙串里没有匹配证书的私钥，需要向创建证书的同事索取 .p12 文件并导入。",
      "sign.cert.badge": "证书已过期",
      "sign.cert.title": "证书已过期",
      "sign.cert.text": "描述文件里的证书全部过期，需要用新证书重新生成描述文件。",
      "features.code": "功能索引",
      "features.title": "从索引到清理，整个档案柜都在手边",
      "features.sub": "识别开发、Ad Hoc、App Store、企业和 Developer ID 描述文件，覆盖 iOS、macOS、tvOS、watchOS 和 visionOS。",
      "ft.index.t": "自动索引",
      "ft.index.d": "扫描 Xcode 与 MobileDevice 的描述文件目录，目录有变化时列表自动刷新。",
      "ft.search.t": "搜索与筛选",
      "ft.search.d": "按名称、Bundle ID、团队、UUID、证书、权限或设备 UDID 搜索，多个关键字用空格分隔；边栏按状态、类型、平台和团队筛选。",
      "ft.detail.t": "详情",
      "ft.detail.d": "概览、权限、证书、设备和 plist 源码分为五页，切换描述文件时停留在同一页。",
      "ft.compare.t": "比较",
      "ft.compare.d": "选中两个描述文件，查看权限、证书和设备的差异。",
      "ft.cleanup.t": "清理",
      "ft.cleanup.d": "找出已过期、已有新版本和重复的描述文件，逐项确认后移到废纸篓，可以撤销。",
      "ft.files.t": "文件管理",
      "ft.files.d": "拖入即可安装，安装位置自动选择或在设置中指定；按名称或 UUID 重命名文件，可以撤销。",
      "ft.export.t": "导出与拷贝",
      "ft.export.d": "批量导出描述文件，证书导出为 .cer 或 .pem；拷贝 Bundle ID、UUID 和 ExportOptions 片段。",
      "ft.menubar.t": "菜单栏",
      "ft.menubar.d": "菜单栏图标列出即将到期的描述文件，点击即可定位；可在设置中关闭。",
      "ft.lang.t": "多语言与外观",
      "ft.lang.d": "简体中文、繁体中文、English；浅色、深色或跟随系统。",
      "window.code": "实物照片",
      "window.title": "原生 AppKit 界面",
      "window.sub": "左侧边栏筛选，中间是列表，右侧是详情。截图中的描述文件均为演示数据。",
      "window.alt": "ProfileSmith 主界面：边栏、描述文件列表与详情",
      "archive.code": "拆封检视",
      "archive.title": "打开安装包，检查签名配置",
      "archive.sub": "打开 IPA、Archive 或 App，列出主 App 和全部扩展，提示描述文件过期、缺失、Bundle ID 不匹配和团队不一致，并可直接安装其中的描述文件。读取 IPA 时不写临时文件。",
      "archive.finder": "在访达中右键描述文件、IPA 或 Archive →「打开方式 → ProfileSmith」：描述文件未安装时自动安装，已安装时直接定位；安装包会打开检查窗口。",
      "keys.code": "工具架",
      "keys.title": "常用操作都有快捷键",
      "keys.open": "打开或安装",
      "keys.search": "搜索描述文件",
      "keys.compare": "比较选中的两项",
      "keys.windowKey": "双击 / ⌘ ↩",
      "keys.window": "在新窗口中打开",
      "keys.reveal": "在访达中显示",
      "keys.export": "导出",
      "keys.copy": "拷贝 Bundle ID / UUID",
      "keys.trash": "移到废纸篓",
      "keys.undo": "撤销",
      "keys.cleanup": "清理",
      "keys.detail": "显示或隐藏详情",
      "keys.settings": "设置",
      "install.code": "领用登记",
      "install.title": "安装",
      "install.sub": "需要 macOS 12.0 或更高版本。不确定芯片类型？打开「苹果菜单 › 关于本机」查看「芯片」或「处理器」，或在终端执行 <code>uname -m</code>。",
      "install.s1": "下载与本机芯片匹配的 DMG：Apple 芯片选 <code>arm64</code>，Intel 芯片选 <code>x86_64</code>。",
      "install.s2": "打开 DMG，把 ProfileSmith 拖进「应用程序」文件夹，再从「应用程序」中打开。",
      "install.s3": "ProfileSmith 会自动索引本机的描述文件；把描述文件拖进窗口即可安装，拖入 IPA、App 或 Archive 可以检查签名配置。",
      "install.s4": "之后的新版本由内置的 Sparkle 自动更新，会按本机芯片下载对应的安装包。",
      "footerLabel": "页脚链接",
      "footer.more": "VanJay 的更多作品",
      "footer.repo": "GitHub 仓库",
      "footer.changelog": "更新日志",
      "footer.issues": "反馈问题",
      "ver.latest": "最新版本 {v}"
    },
    "en": {
      "meta.title": "ProfileSmith — Provisioning profile manager for macOS",
      "meta.desc": "ProfileSmith is a native provisioning profile manager for macOS. It indexes every .mobileprovision and .provisionprofile on your Mac, shows which ones expire soon and which can sign on this Mac, and lets you install, export, compare, clean up and inspect the signing of IPAs.",
      "skip": "Skip to content",
      "brandLabel": "ProfileSmith home",
      "navLabel": "Page navigation",
      "nav.status": "Status",
      "nav.features": "Features",
      "nav.window": "Screenshots",
      "nav.package": "Package check",
      "nav.install": "Install",
      "langLabel": "Language",
      "themeLabel": "Theme",
      "theme.light": "Light",
      "theme.dark": "Dark",
      "theme.system": "System",
      "githubLabel": "GitHub repository",
      "hero.eyebrow": "A profile archive · macOS 12+",
      "hero.title1": "Every provisioning profile,",
      "hero.title2": "on file.",
      "hero.lead": "ProfileSmith indexes every <code>.mobileprovision</code> and <code>.provisionprofile</code> on your Mac and shows at a glance which ones expire soon and which can actually sign on this Mac. Install, export, compare and clean up in bulk.",
      "dl.arm": "Download for Apple silicon",
      "dl.intel": "Download for Intel",
      "dl.history": "All releases →",
      "hero.meta": "Free · Signed with Developer ID and notarized by Apple · Sparkle auto-update built in",
      "deck.label": "Demo provisioning profile cards",
      "deck.flip": "Flip",
      "deck.next": "Next",
      "deck.note": "Demo data · Tap a card to flip it",
      "deck.cardLabel": "{name}, {status}. Tap to flip",
      "f.team": "Team",
      "f.teamId": "Team ID",
      "f.expires": "Expires",
      "f.created": "Created",
      "f.type": "Type",
      "back.title": "Entitlements",
      "back.cert": "Certificate",
      "type.dev": "Development",
      "type.enterprise": "Enterprise",
      "type.devid": "Developer ID",
      "st.expired": "Expired",
      "st.valid": "Valid",
      "st.today": "Expires today",
      "st.soon": "{n} days left",
      "status.code": "Status board",
      "status.title": "Days left and signing status at a glance",
      "status.sub": "The list shows the days left on every profile. ProfileSmith also checks your keychain for private keys and valid certificates, so you know whether this Mac can sign with it.",
      "status.bad.title": "Expired",
      "status.bad.text": "Listed under Expired in the sidebar. Clean Up moves them to the Trash together.",
      "status.warn.badge": "Within 30 days",
      "status.warn.title": "Expiring soon",
      "status.warn.text": "Listed under Expiring Soon in the sidebar and counted next to the menu bar icon.",
      "status.ok.title": "Valid",
      "status.ok.text": "Shows the days left and the expiration date. Sort the list by expiration.",
      "sign.ready.badge": "Can sign",
      "sign.ready.title": "Ready to sign",
      "sign.ready.text": "This Mac has the private key for a certificate in the profile.",
      "sign.key.badge": "No private key",
      "sign.key.title": "Private key missing",
      "sign.key.text": "Your keychain has no matching private key. Import the .p12 file from the teammate who created the certificate.",
      "sign.cert.badge": "Certs expired",
      "sign.cert.title": "Certificates expired",
      "sign.cert.text": "Every certificate in the profile has expired. Regenerate the profile with a current one.",
      "features.code": "Feature index",
      "features.title": "From indexing to cleanup, the whole cabinet at hand",
      "features.sub": "Recognizes Development, Ad Hoc, App Store, Enterprise and Developer ID profiles for iOS, macOS, tvOS, watchOS and visionOS.",
      "ft.index.t": "Auto indexing",
      "ft.index.d": "Scans the Xcode and MobileDevice profile folders and refreshes the list whenever they change.",
      "ft.search.t": "Search & filter",
      "ft.search.d": "Search by name, bundle ID, team, UUID, certificate, entitlement or device UDID; separate keywords with spaces. The sidebar filters by status, type, platform and team.",
      "ft.detail.t": "Details",
      "ft.detail.d": "Overview, entitlements, certificates, devices and plist source in five tabs. The tab stays put as you move between profiles.",
      "ft.compare.t": "Compare",
      "ft.compare.d": "Select two profiles to see how their entitlements, certificates and devices differ.",
      "ft.cleanup.t": "Clean up",
      "ft.cleanup.d": "Finds expired, superseded and duplicate profiles. Review them, move them to the Trash, and undo if you need to.",
      "ft.files.t": "File management",
      "ft.files.d": "Drag profiles in to install them, to an automatic location or one you pick in Settings. Rename files by profile name or UUID, with undo.",
      "ft.export.t": "Export & copy",
      "ft.export.d": "Export profiles in bulk and certificates as .cer or .pem. Copy bundle IDs, UUIDs and ExportOptions snippets.",
      "ft.menubar.t": "Menu bar",
      "ft.menubar.d": "The menu bar icon lists profiles that expire soon. Click one to find it in the list. You can turn the icon off in Settings.",
      "ft.lang.t": "Languages & appearance",
      "ft.lang.d": "Simplified Chinese, Traditional Chinese and English; light, dark or system appearance.",
      "window.code": "On the bench",
      "window.title": "A native AppKit interface",
      "window.sub": "Filters in the sidebar, the list in the middle, details on the right. Profiles in the screenshots are demo data.",
      "window.alt": "ProfileSmith main window with the sidebar, profile list and details",
      "archive.code": "Unsealed",
      "archive.title": "Open a package and check how every part is signed",
      "archive.sub": "Open an IPA, archive or app to list the main app and all its extensions. ProfileSmith flags expired or missing profiles, bundle ID mismatches and team mismatches, and can install the embedded profiles. IPAs are read without writing temporary files.",
      "archive.finder": "In Finder, right-click a profile, IPA or archive › Open With › ProfileSmith. New profiles are installed, existing ones are selected in the list, and packages open in an inspection window.",
      "keys.code": "Tool rack",
      "keys.title": "Keyboard shortcuts for common actions",
      "keys.open": "Open or install",
      "keys.search": "Search profiles",
      "keys.compare": "Compare two selected profiles",
      "keys.windowKey": "Double-click / ⌘ ↩",
      "keys.window": "Open in new window",
      "keys.reveal": "Show in Finder",
      "keys.export": "Export",
      "keys.copy": "Copy bundle ID / UUID",
      "keys.trash": "Move to Trash",
      "keys.undo": "Undo",
      "keys.cleanup": "Clean up",
      "keys.detail": "Show or hide details",
      "keys.settings": "Settings",
      "install.code": "Check-out",
      "install.title": "Install",
      "install.sub": "Requires macOS 12.0 or later. Not sure which chip you have? Open  › About This Mac and check “Chip” or “Processor”, or run <code>uname -m</code> in Terminal.",
      "install.s1": "Download the DMG for your chip: <code>arm64</code> for Apple silicon, <code>x86_64</code> for Intel.",
      "install.s2": "Open the DMG, drag ProfileSmith into Applications and launch it from there.",
      "install.s3": "ProfileSmith indexes the profiles on your Mac automatically. Drag profiles into the window to install them, or drag in an IPA, app or archive to inspect its signing.",
      "install.s4": "New versions arrive through the built-in Sparkle updater, which downloads the package for your chip.",
      "footerLabel": "Footer links",
      "footer.more": "More by VanJay",
      "footer.repo": "GitHub repository",
      "footer.changelog": "Changelog",
      "footer.issues": "Feedback",
      "ver.latest": "Latest {v}"
    },
    "zh-TW": {
      "meta.title": "ProfileSmith — macOS 描述檔管理器",
      "meta.desc": "ProfileSmith 是原生 macOS 描述檔管理器：自動索引本機所有 .mobileprovision / .provisionprofile，看清哪些快過期、哪些在這台 Mac 上能簽名，支援安裝、輸出、比較、批次清理和 IPA 簽名檢查。",
      "skip": "跳到內文",
      "brandLabel": "ProfileSmith 首頁",
      "navLabel": "頁面導覽",
      "nav.status": "狀態",
      "nav.features": "功能",
      "nav.window": "截圖",
      "nav.package": "安裝包檢查",
      "nav.install": "安裝",
      "langLabel": "語言",
      "themeLabel": "主題",
      "theme.light": "淺色",
      "theme.dark": "深色",
      "theme.system": "跟隨系統",
      "githubLabel": "GitHub 儲存庫",
      "hero.eyebrow": "描述檔檔案館 · macOS 12+",
      "hero.title1": "每一張描述檔，",
      "hero.title2": "都歸檔在冊。",
      "hero.lead": "ProfileSmith 自動索引本機所有 <code>.mobileprovision</code> / <code>.provisionprofile</code>，一眼看清哪些快過期、哪些在這台 Mac 上真正能簽名，並支援安裝、輸出、比較和批次清理。",
      "dl.arm": "下載 Apple 晶片版",
      "dl.intel": "下載 Intel 版",
      "dl.history": "所有版本 →",
      "hero.meta": "免費 · Developer ID 簽署並經 Apple 公證 · 內建 Sparkle 自動更新",
      "deck.label": "示範用描述檔卡片",
      "deck.flip": "翻面",
      "deck.next": "下一張",
      "deck.note": "示範資料 · 點按卡片翻面",
      "deck.cardLabel": "{name}，{status}。點按翻面",
      "f.team": "團隊",
      "f.teamId": "Team ID",
      "f.expires": "到期",
      "f.created": "建立",
      "f.type": "類型",
      "back.title": "權限",
      "back.cert": "憑證",
      "type.dev": "開發",
      "type.enterprise": "企業",
      "type.devid": "Developer ID",
      "st.expired": "已過期",
      "st.valid": "有效",
      "st.today": "今天到期",
      "st.soon": "還剩 {n} 天",
      "status.code": "狀態看板",
      "status.title": "還剩幾天、能否簽名，一眼可辨",
      "status.sub": "列表直接顯示每個描述檔的剩餘天數，並核對鑰匙圈裡的私密金鑰和憑證有效期，告訴你這台 Mac 能不能用它簽名。",
      "status.bad.title": "已過期",
      "status.bad.text": "在側邊欄的「已過期」中集中檢視，用「清理」一次移到垃圾桶。",
      "status.warn.badge": "30 天內到期",
      "status.warn.title": "即將到期",
      "status.warn.text": "側邊欄的「即將到期」單獨列出，選單列圖示旁顯示數量。",
      "status.ok.title": "有效",
      "status.ok.text": "顯示剩餘天數和到期日期，可以依到期時間排序。",
      "sign.ready.badge": "可簽名",
      "sign.ready.title": "可以簽名",
      "sign.ready.text": "這台 Mac 上有相符憑證的私密金鑰，可以直接用它簽名。",
      "sign.key.badge": "缺少私密金鑰",
      "sign.key.title": "缺少私密金鑰",
      "sign.key.text": "鑰匙圈裡沒有相符憑證的私密金鑰，需要向建立憑證的同事索取 .p12 檔案並輸入。",
      "sign.cert.badge": "憑證已過期",
      "sign.cert.title": "憑證已過期",
      "sign.cert.text": "描述檔裡的憑證全部過期，需要用新憑證重新產生描述檔。",
      "features.code": "功能索引",
      "features.title": "從索引到清理，整個檔案櫃都在手邊",
      "features.sub": "識別開發、Ad Hoc、App Store、企業和 Developer ID 描述檔，涵蓋 iOS、macOS、tvOS、watchOS 和 visionOS。",
      "ft.index.t": "自動索引",
      "ft.index.d": "掃描 Xcode 與 MobileDevice 的描述檔目錄，目錄有變化時列表自動重新整理。",
      "ft.search.t": "搜尋與篩選",
      "ft.search.d": "依名稱、Bundle ID、團隊、UUID、憑證、權限或裝置 UDID 搜尋，多個關鍵字用空格分隔；側邊欄依狀態、類型、平台和團隊篩選。",
      "ft.detail.t": "詳細資訊",
      "ft.detail.d": "概覽、權限、憑證、裝置和 plist 原始碼分為五頁，切換描述檔時停留在同一頁。",
      "ft.compare.t": "比較",
      "ft.compare.d": "選取兩個描述檔，檢視權限、憑證和裝置的差異。",
      "ft.cleanup.t": "清理",
      "ft.cleanup.d": "找出已過期、已有新版本和重複的描述檔，逐項確認後移到垃圾桶，可以還原。",
      "ft.files.t": "檔案管理",
      "ft.files.d": "拖入即可安裝，安裝位置自動選擇或在設定中指定；依名稱或 UUID 重新命名檔案，可以還原。",
      "ft.export.t": "輸出與拷貝",
      "ft.export.d": "批次輸出描述檔，憑證輸出為 .cer 或 .pem；拷貝 Bundle ID、UUID 和 ExportOptions 片段。",
      "ft.menubar.t": "選單列",
      "ft.menubar.d": "選單列圖示列出即將到期的描述檔，點按即可定位；可在設定中關閉。",
      "ft.lang.t": "多語言與外觀",
      "ft.lang.d": "簡體中文、繁體中文、English；淺色、深色或跟隨系統。",
      "window.code": "實物照片",
      "window.title": "原生 AppKit 介面",
      "window.sub": "左側邊欄篩選，中間是列表，右側是詳細資訊。截圖中的描述檔皆為示範資料。",
      "window.alt": "ProfileSmith 主視窗：側邊欄、描述檔列表與詳細資訊",
      "archive.code": "拆封檢視",
      "archive.title": "打開安裝包，檢查簽名設定",
      "archive.sub": "打開 IPA、Archive 或 App，列出主 App 和全部延伸功能，提示描述檔過期、缺少、Bundle ID 不相符和團隊不一致，並可直接安裝其中的描述檔。讀取 IPA 時不寫入暫存檔。",
      "archive.finder": "在 Finder 中右鍵點按描述檔、IPA 或 Archive →「打開檔案的應用程式 → ProfileSmith」：描述檔未安裝時自動安裝，已安裝時直接定位；安裝包會打開檢查視窗。",
      "keys.code": "工具架",
      "keys.title": "常用操作都有快速鍵",
      "keys.open": "打開或安裝",
      "keys.search": "搜尋描述檔",
      "keys.compare": "比較選取的兩項",
      "keys.windowKey": "點兩下 / ⌘ ↩",
      "keys.window": "在新視窗中打開",
      "keys.reveal": "在 Finder 中顯示",
      "keys.export": "輸出",
      "keys.copy": "拷貝 Bundle ID / UUID",
      "keys.trash": "移到垃圾桶",
      "keys.undo": "還原",
      "keys.cleanup": "清理",
      "keys.detail": "顯示或隱藏詳細資訊",
      "keys.settings": "設定",
      "install.code": "領用登記",
      "install.title": "安裝",
      "install.sub": "需要 macOS 12.0 或以上版本。不確定晶片類型？打開「蘋果選單 › 關於這台 Mac」查看「晶片」或「處理器」，或在終端機執行 <code>uname -m</code>。",
      "install.s1": "下載與本機晶片相符的 DMG：Apple 晶片選 <code>arm64</code>，Intel 晶片選 <code>x86_64</code>。",
      "install.s2": "打開 DMG，把 ProfileSmith 拖進「應用程式」檔案夾，再從「應用程式」中打開。",
      "install.s3": "ProfileSmith 會自動索引本機的描述檔；把描述檔拖進視窗即可安裝，拖入 IPA、App 或 Archive 可以檢查簽名設定。",
      "install.s4": "之後的新版本由內建的 Sparkle 自動更新，會依本機晶片下載對應的安裝包。",
      "footerLabel": "頁尾連結",
      "footer.more": "VanJay 的更多作品",
      "footer.repo": "GitHub 儲存庫",
      "footer.changelog": "更新日誌",
      "footer.issues": "回報問題",
      "ver.latest": "最新版本 {v}"
    }
  };

  var lang = "zh-CN";

  function t(key, vars) {
    var dict = I18N[lang] || I18N["zh-CN"];
    var text = dict[key];
    if (text === undefined) {
      text = I18N["zh-CN"][key];
    }
    if (text === undefined) {
      return key;
    }
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, function (m, name) {
        return vars[name] !== undefined ? vars[name] : m;
      });
    }
    return text;
  }

  // 把各种写法归一到三种语言代码
  function normalizeLang(value) {
    if (!value) {
      return null;
    }
    var v = String(value).toLowerCase();
    if (v === "en" || v.indexOf("en-") === 0) {
      return "en";
    }
    if (/^zh[-_](tw|hk|mo|hant)/.test(v) || v === "tw" || v === "zh-hant") {
      return "zh-TW";
    }
    if (v.indexOf("zh") === 0 || v === "cn") {
      return "zh-CN";
    }
    return null;
  }

  function detectLang() {
    var fromParam = normalizeLang(params.get("lang"));
    if (fromParam) {
      return fromParam;
    }
    try {
      var saved = normalizeLang(localStorage.getItem("profilesmith.lang"));
      if (saved) {
        return saved;
      }
    } catch (e) {}
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var v = String(list[i]).toLowerCase();
      if (v.indexOf("zh") === 0) {
        return normalizeLang(v) || "zh-CN";
      }
      if (v.indexOf("en") === 0) {
        return "en";
      }
    }
    return "en";
  }

  function applyLang(next, persist) {
    lang = I18N[next] ? next : "zh-CN";
    root.lang = lang;
    document.title = t("meta.title");
    document.querySelector('meta[name="description"]').content = t("meta.desc");
    document.querySelector('meta[property="og:title"]').content = t("meta.title");
    document.querySelector('meta[property="og:description"]').content = t("meta.desc");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(";").forEach(function (pair) {
        var parts = pair.split(":");
        el.setAttribute(parts[0], t(parts[1]));
      });
    });
    document.getElementById("lang-select").value = lang;
    renderFeatures();
    renderDeck();
    renderVersion();
    if (persist) {
      try {
        localStorage.setItem("profilesmith.lang", lang);
      } catch (e) {}
    }
  }

  // ---------- 主题 ----------
  function resolveTheme(pref) {
    return pref === "dark" || (pref === "system" && darkQuery.matches) ? "dark" : "light";
  }

  function applyTheme(pref, persist) {
    root.dataset.themePref = pref;
    var theme = resolveTheme(pref);
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#0a0e18" : "#eef1f0";
    document.querySelectorAll("#theme-switch button").forEach(function (b) {
      b.setAttribute("aria-checked", String(b.dataset.themeValue === pref));
    });
    if (persist) {
      try {
        localStorage.setItem("profilesmith.theme", pref);
      } catch (e) {}
    }
    showShot(theme);
    sparks.sync();
  }

  // ---------- 功能索引卡 ----------
  var ICONS = {
    index: '<path d="M4 7h16M4 12h16M4 17h10"/><circle cx="19" cy="17" r="2"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
    detail: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    compare: '<rect x="3" y="5" width="7" height="14" rx="1.5"/><rect x="14" y="5" width="7" height="14" rx="1.5"/><path d="M5.5 9h2M5.5 12h2M16.5 9h2M16.5 15h2"/>',
    cleanup: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
    files: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 10v6m-3-3h6"/>',
    export: '<path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
    menubar: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M14 6.5h1M17.5 6.5h.5"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
  };
  var FEATURES = ["index", "search", "detail", "compare", "cleanup", "files", "export", "menubar", "lang"];

  function renderFeatures() {
    var grid = document.getElementById("feature-grid");
    var html = "";
    FEATURES.forEach(function (id, i) {
      var code = "PS-B" + String(i + 1).padStart(2, "0");
      html += '<article class="icard reveal" data-tab="' + code + '" style="--delay:' + (i % 3) * 0.08 + 's">' +
        '<div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[id] + "</svg></div>" +
        "<h3>" + t("ft." + id + ".t") + "</h3><p>" + t("ft." + id + ".d") + "</p></article>";
    });
    grid.innerHTML = html;
    observeReveal(grid.querySelectorAll(".reveal"));
  }

  // ---------- 证书卡片叠（演示数据，到期日相对今天计算，状态始终自洽） ----------
  var DAY = 86400000;
  var today = new Date();
  today.setHours(12, 0, 0, 0);

  var PROFILES = [
    {
      name: "Acme Wallet Enterprise", bundle: "com.acme.enterprise.wallet", platform: "iOS", type: "type.enterprise",
      days: 3, age: 362, uuid: "95370711-8178-4610-892C-6250CF5AA432",
      ents: [["application-identifier", "ACME123456.com.acme.enterprise.wallet", "s"], ["aps-environment", "production", "s"],
        ["com.apple.developer.team-identifier", "ACME123456", "s"], ["get-task-allow", "false", "f"], ["keychain-access-groups", "[ACME123456.*]", "s"]],
      cert: "Apple Distribution: Acme Studio Inc."
    },
    {
      name: "Acme Notes Share Extension", bundle: "com.acme.notes.share", platform: "iOS", type: "type.dev",
      days: 12, age: 353, uuid: "4C1E7B2A-0F3D-4A8E-9B61-2D7F0C5E8A13",
      ents: [["application-identifier", "ACME123456.com.acme.notes.share", "s"], ["aps-environment", "development", "s"],
        ["com.apple.security.application-groups", "[group.com.acme.notes]", "s"], ["get-task-allow", "true", "t"], ["keychain-access-groups", "[ACME123456.*]", "s"]],
      cert: "Apple Development: Acme Studio Inc."
    },
    {
      name: "Acme Studio Mac Developer ID", bundle: "com.acme.studio.mac", platform: "macOS", type: "type.devid",
      days: 1623, age: 203, uuid: "B2D45F10-6E7A-4C39-8A0B-91F3E6D2C7A4",
      ents: [["com.apple.application-identifier", "ACME123456.com.acme.studio.mac", "s"], ["com.apple.developer.team-identifier", "ACME123456", "s"],
        ["keychain-access-groups", "[ACME123456.*]", "s"]],
      cert: "Developer ID Application: Acme Studio Inc."
    },
    {
      name: "Acme Legacy Push Debug", bundle: "com.acme.legacy", platform: "iOS", type: "type.dev",
      days: -149, age: 514, uuid: "7E0A93C5-2B18-4F6D-A4E2-58C1B907D3F6",
      ents: [["application-identifier", "ACME123456.com.acme.legacy", "s"], ["aps-environment", "development", "s"],
        ["get-task-allow", "true", "t"]],
      cert: "Apple Development: Acme Studio Inc."
    }
  ];

  function fmtDate(offsetDays) {
    var d = new Date(today.getTime() + offsetDays * DAY);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  // 与应用一致的判定：已过期 / 30 天内到期 / 有效
  function statusOf(days) {
    if (days < 0) {
      return { tone: "bad", text: t("st.expired") };
    }
    if (days === 0) {
      return { tone: "warn", text: t("st.today") };
    }
    if (days <= 30) {
      return { tone: "warn", text: t("st.soon", { n: days }) };
    }
    return { tone: "ok", text: t("st.valid") };
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var deck = document.getElementById("deck");
  var order = PROFILES.map(function (_, i) {
    return i;
  });
  var cards = [];

  function cardHTML(p) {
    var st = statusOf(p.days);
    var ents = p.ents.map(function (e) {
      return '<li><span class="k">' + esc(e[0]) + '</span><span class="v ' + e[2] + '">' + esc(e[1]) + "</span></li>";
    }).join("");
    return '<div class="pcard-inner">' +
      '<div class="face face-front">' +
        '<div class="face-band"><span>' + esc(t(p.type)) + '</span><span class="plat">' + p.platform + "</span></div>" +
        '<div class="face-body">' +
          '<div class="seal" aria-hidden="true">P</div>' +
          '<p class="pc-name">' + esc(p.name) + "</p>" +
          '<p class="pc-bundle">' + esc(p.bundle) + "</p>" +
          '<dl class="pc-fields">' +
            "<div><dt>" + t("f.team") + "</dt><dd>Acme Studio Inc.</dd></div>" +
            "<div><dt>" + t("f.teamId") + '</dt><dd class="mono">ACME123456</dd></div>' +
            "<div><dt>" + t("f.created") + '</dt><dd class="mono">' + fmtDate(p.days - p.age) + "</dd></div>" +
            "<div><dt>" + t("f.expires") + '</dt><dd class="mono">' + fmtDate(p.days) + "</dd></div>" +
          "</dl>" +
        "</div>" +
        '<div class="face-foot"><span class="uuid">' + p.uuid + '</span><span class="badge" data-tone="' + st.tone + '"><i></i>' + esc(st.text) + "</span></div>" +
      "</div>" +
      '<div class="face face-back" aria-hidden="true">' +
        '<div class="face-band"><span>' + t("back.title") + '</span><span class="plat">' + p.platform + "</span></div>" +
        '<ul class="ents">' + ents + "</ul>" +
        '<div class="face-foot"><span class="cert">' + t("back.cert") + " · " + esc(p.cert) + "</span></div>" +
      "</div>" +
    "</div>";
  }

  function renderDeck() {
    var flipped = cards.map(function (c) {
      return c.classList.contains("is-flipped");
    });
    deck.innerHTML = "";
    cards = PROFILES.map(function (p, i) {
      var el = document.createElement("div");
      el.className = "pcard" + (flipped[i] ? " is-flipped" : "");
      el.innerHTML = cardHTML(p);
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", t("deck.cardLabel", { name: p.name, status: statusOf(p.days).text }));
      el.addEventListener("click", function () {
        if (order[0] === i) {
          flip();
        } else {
          next();
        }
        pauseAuto();
      });
      deck.appendChild(el);
      return el;
    });
    layout();
  }

  // 第 n 层卡片的位置：向右上方错开，逐层压后
  function posTransform(n) {
    return "translate3d(" + n * 16 + "px," + n * -18 + "px," + n * -46 + "px) rotateZ(" + n * 2.2 + "deg)";
  }

  function layout() {
    order.forEach(function (cardIndex, n) {
      var el = cards[cardIndex];
      el.style.transform = posTransform(n);
      el.style.zIndex = String(10 - n);
      el.style.setProperty("--dim", String(n * 0.16));
      el.tabIndex = n === 0 ? 0 : -1;
    });
  }

  function flip() {
    var top = cards[order[0]];
    top.classList.toggle("is-flipped");
  }

  var dealing = false;

  // 顶层卡片抽出、滑到最底层
  function next() {
    if (dealing) {
      return;
    }
    var topIndex = order.shift();
    order.push(topIndex);
    var el = cards[topIndex];
    var last = order.length - 1;
    if (reduceMotion.matches || !el.animate) {
      el.classList.remove("is-flipped");
      layout();
      return;
    }
    dealing = true;
    el.style.transition = "none";
    var anim = el.animate([
      { transform: posTransform(0) },
      { transform: "translate3d(118%, 6%, 60px) rotateZ(9deg)", offset: 0.45 },
      { transform: posTransform(last) }
    ], { duration: 950, easing: "cubic-bezier(.45,.05,.25,1)" });
    setTimeout(function () {
      el.classList.remove("is-flipped");
      el.style.zIndex = "0";
    }, 430);
    // 其余卡片同步上移一层
    order.forEach(function (ci, n) {
      if (ci !== topIndex) {
        var c = cards[ci];
        c.style.transform = posTransform(n);
        c.style.zIndex = String(10 - n);
        c.style.setProperty("--dim", String(n * 0.16));
        c.tabIndex = n === 0 ? 0 : -1;
      }
    });
    anim.onfinish = function () {
      el.style.transition = "";
      layout();
      dealing = false;
    };
  }

  deck.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flip();
      pauseAuto();
    } else if (e.key === "ArrowRight") {
      next();
      pauseAuto();
    }
  });
  document.getElementById("deck-flip").addEventListener("click", function () {
    flip();
    pauseAuto();
  });
  document.getElementById("deck-next").addEventListener("click", function () {
    next();
    pauseAuto();
  });

  // 指针倾斜：只改 deck 的 rotateX / rotateY
  var stage = document.getElementById("deck-stage");
  var tiltFrame = 0;
  var BASE_RX = 10;
  var BASE_RY = -16;
  stage.addEventListener("pointermove", function (e) {
    if (reduceMotion.matches || e.pointerType === "touch") {
      return;
    }
    var rect = stage.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width - 0.5;
    var y = (e.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(tiltFrame);
    tiltFrame = requestAnimationFrame(function () {
      deck.classList.add("is-tracking");
      deck.style.setProperty("--rx", (BASE_RX - y * 18).toFixed(2) + "deg");
      deck.style.setProperty("--ry", (BASE_RY + x * 30).toFixed(2) + "deg");
    });
    hovering = true;
  });
  stage.addEventListener("pointerleave", function () {
    cancelAnimationFrame(tiltFrame);
    deck.classList.remove("is-tracking");
    deck.style.removeProperty("--rx");
    deck.style.removeProperty("--ry");
    hovering = false;
  });

  // 自动演示：翻面看 Entitlements，再翻回、发到下一张
  var hovering = false;
  var autoTimer = 0;
  var autoStep = 0;
  var pausedUntil = 0;
  var heroVisible = true;

  function pauseAuto() {
    pausedUntil = Date.now() + 12000;
  }

  function autoTick() {
    if (reduceMotion.matches || document.hidden || !heroVisible || hovering || Date.now() < pausedUntil || dealing) {
      return;
    }
    var top = cards[order[0]];
    if (autoStep % 2 === 0) {
      top.classList.add("is-flipped");
    } else {
      next();
    }
    autoStep++;
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(autoTick, 3200);
  }

  // ---------- 锻造火星（仅深色主题，hero 可见且页面可见时运行） ----------
  var sparks = (function () {
    var canvas = document.getElementById("sparks");
    var ctx = canvas.getContext("2d");
    var parts = [];
    var raf = 0;
    var w = 0;
    var h = 0;
    var dpr = 1;
    var last = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(initial) {
      // 火星集中在右下方的「炉口」，与 forge-glow 对齐
      var wide = w < 980;
      var cx = wide ? w * 0.5 : w * 0.72;
      var spread = wide ? w * 0.45 : w * 0.3;
      return {
        x: cx + (Math.random() - 0.5) * 2 * spread,
        y: initial ? h * (0.35 + Math.random() * 0.65) : h + 8,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.35 + Math.random() * 0.9),
        r: 0.6 + Math.random() * 1.6,
        life: 0,
        max: 260 + Math.random() * 320,
        hue: 18 + Math.random() * 26,
        wob: Math.random() * Math.PI * 2
      };
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min((now - last) / 16.67, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.life += dt;
        p.wob += 0.03 * dt;
        p.x += (p.vx + Math.sin(p.wob) * 0.18) * dt;
        p.y += p.vy * dt;
        var k = p.life / p.max;
        if (k >= 1 || p.y < -10) {
          parts[i] = spawn(false);
          continue;
        }
        var a = (k < 0.1 ? k / 0.1 : 1 - (k - 0.1) / 0.9) * 0.9;
        ctx.fillStyle = "hsla(" + p.hue + ",100%," + (62 + (1 - k) * 18) + "%," + a.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 - k * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function shouldRun() {
      return root.dataset.theme === "dark" && !reduceMotion.matches && !document.hidden && heroVisible;
    }

    function sync() {
      if (shouldRun()) {
        if (!raf) {
          resize();
          if (!parts.length) {
            var count = w < 640 ? 34 : 70;
            for (var i = 0; i < count; i++) {
              parts.push(spawn(true));
            }
          }
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    window.addEventListener("resize", function () {
      if (raf) {
        resize();
      }
    });
    return { sync: sync };
  })();

  // ---------- 滚动渐入 ----------
  var revealObserver = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;

  function observeReveal(nodes) {
    nodes.forEach(function (el) {
      if (revealObserver && !reduceMotion.matches) {
        revealObserver.observe(el);
      } else {
        el.classList.add("is-in");
      }
    });
  }

  // ---------- 截图切换 ----------
  var shotImg = document.getElementById("shot-img");
  var shotTabs = document.getElementById("shot-tabs");
  var currentShot = "";

  function showShot(name) {
    if (name === currentShot) {
      return;
    }
    currentShot = name;
    shotTabs.querySelectorAll("button").forEach(function (b) {
      b.setAttribute("aria-selected", String(b.dataset.shot === name));
    });
    var base = "assets/screenshots/main-" + name;
    shotImg.srcset = base + "-800.webp 800w, " + base + "-1600.webp 1600w";
    shotImg.src = base + "-1600.webp";
  }

  shotTabs.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) {
      showShot(b.dataset.shot);
    }
  });

  // ---------- 下载：按芯片排序，并用 GitHub API 换成直链 ----------
  var release = null;

  function guessIntel() {
    try {
      var c = document.createElement("canvas");
      var gl = c.getContext("webgl");
      var info = gl && gl.getExtension("WEBGL_debug_renderer_info");
      var renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "";
      return /Intel|AMD|Radeon/i.test(renderer) && !/Apple/i.test(renderer);
    } catch (e) {
      return false;
    }
  }

  function preferIntel() {
    ["downloads", "downloads-end"].forEach(function (id) {
      var box = document.getElementById(id);
      var arm = box.querySelector('[data-arch="arm64"]');
      var intel = box.querySelector('[data-arch="x86_64"]');
      arm.className = "btn btn-ghost";
      intel.className = "btn btn-primary";
      box.insertBefore(intel, arm);
    });
  }

  function renderVersion() {
    var el = document.getElementById("version");
    el.textContent = release && release.tag_name ? " · " + t("ver.latest", { v: release.tag_name }) : "";
  }

  function loadRelease() {
    fetch("https://api.github.com/repos/" + REPO + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (data) {
        if (!data) {
          return;
        }
        release = data;
        var assets = data.assets || [];
        document.querySelectorAll("[data-arch]").forEach(function (a) {
          var arch = a.dataset.arch;
          var asset = assets.find(function (x) {
            return new RegExp("_" + arch + "\\.dmg$").test(x.name);
          });
          if (asset) {
            a.href = asset.browser_download_url;
            var small = a.querySelector("small");
            small.textContent = arch + " · " + (asset.size / 1048576).toFixed(1) + " MB";
          }
        });
        renderVersion();
      })
      .catch(function () {});
  }

  // ---------- 初始化 ----------
  var initialTheme = root.dataset.themePref || "system";

  document.getElementById("lang-select").addEventListener("change", function (e) {
    applyLang(e.target.value, true);
  });
  document.getElementById("theme-switch").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) {
      applyTheme(b.dataset.themeValue, true);
    }
  });
  darkQuery.addEventListener("change", function () {
    if (root.dataset.themePref === "system") {
      applyTheme("system", false);
    }
  });

  applyLang(detectLang(), false);
  applyTheme(initialTheme, false);
  observeReveal(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      sparks.sync();
    }).observe(document.querySelector(".hero"));
  }
  document.addEventListener("visibilitychange", function () {
    sparks.sync();
  });
  reduceMotion.addEventListener("change", function () {
    sparks.sync();
  });

  if (guessIntel()) {
    preferIntel();
  }
  startAuto();
  loadRelease();
})();
