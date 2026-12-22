<div align="center">
  <img src="./assets/logo.png" alt="SnapRecord Logo" width="84" height="84" />
  <h1>SnapRecord</h1>
  <p><strong>录屏、截图与桌面效率，一栏掌控。</strong></p>
  <p>一款专为 <strong>macOS</strong> 与 <strong>Windows</strong> 打造的一站式桌面录屏、专业截图、智能滚动长截图与桌面效率微件工具。</p>

  <p>
    <img src="https://img.shields.io/badge/Platform-macOS%20%C2%B7%20Windows-0a84ff?style=flat&labelColor=24292f" alt="Platform: macOS · Windows" />
  </p>

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/home-bar-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/home-bar-light.png" />
    <img src="./assets/screenshots/home-bar-dark.png" alt="SnapRecord 主控悬浮条" width="760" />
  </picture>
</div>

---

## 核心特性

### 1. 六大模式音视频录制
- **灵活捕获模式**：支持**全屏录制**（多显示器自由切换）、**区域录制**、**窗口录制**、**窗口局部区域录制**、**独立摄像头录制**与**纯声音录制**。
- **高规格输出**：支持 15 / 30 / 60 FPS 与标清 / 高清 / 超清多档画质（最高支持 4K 60FPS 原始像素输出）。
- **多轨音频混录**：系统扬声器内录与麦克风人声独立开关与采样率调节（16 / 32 / 48 kHz）。
- **丰富封装格式**：基于 [Mediabunny](https://github.com/Vanilagy/mediabunny) 输出 `MP4 / MKV / WebM / MOV / TS` 视频（支持录制完成后重封装为标准 MP4/MOV）及 `MP3 / WAV / OGG / AAC` 音频。
- **无打扰录制控制**：状态栏 / 任务栏原生计时条，支持随时暂停/恢复，并支持录制时自动隐藏自身界面。

### 2. 专业截图 & 智能滚动长截图
- **精准选区**：内置像素级放大镜与选区边框微调，支持多显示器无缝截屏。
- **智能滚动长截图**：支持纵向 / 横向的**手动滚动**与**自动滚动**拼接；基于 Web Worker 自研多带 ZNCC 匹配引擎，内置**吸顶栏智能检测去除**、全库重定位、跨空白断层桥接与实时缩略图增量预览。
- **灵活导出**：支持导出为 `PNG / JPG`、可选 PNG 截图阴影、一键复制到剪贴板或复制文件路径。

### 3. 截图与录屏双场景实时批注
- **全套矢量工具**：内置矩形、椭圆、直线、箭头、自由曲线、荧光高亮笔、步骤序号、文字、马赛克与模糊打码等 10+ 种标注工具。
- **高度可定制**：支持实线 / 虚线 / 波浪线、描边 / 填充切换、颜色与线宽调节，以及工具栏拖拽排序。
- **边录边画**：录屏过程中可通过快捷键一键呼出透明全屏画布实时圈注，支持鼠标穿透切换。

### 4. AI 虚拟背景与摄像头画中画
- **端侧 AI 抠像**：集成 MediaPipe 人像分割模型（`selfie_segmenter.tflite`），无需绿幕即可实时**背景虚化**或**虚拟背景替换**（内置办公室、客厅、自然风光预设，支持自定义图片）。
- **自由画中画**：可自由调整画中画宽高、圆角（圆形 / 圆角矩形）、边框粗细与颜色。

### 5. 桌面贴图（Pin）与高清预览
- **置顶贴图**：将任意截图一键置顶“钉”在屏幕最前方，支持自由拖拽、无级缩放与快捷复制，方便对照设计稿或文档。
- **全屏预览**：内置独立图片预览窗口，支持高清查看。

### 6. 桌面效率微件生态
- **智能剪贴板历史**：自动记录文本、图片与文件路径，支持按类型筛选、关键词搜索与键盘上下切换；按下快捷键自动在**输入光标 / 焦点位置**呼出，回车一键粘贴。
- **农历日历与日程提醒**：基于 `lunar-typescript` 支持公历、农历、二十四节气与传统节日，支持单次与周期重复提醒并独立弹窗提示。
- **原生状态栏系统监控**：Swift / C# 原生常驻 macOS 菜单栏与 Windows 任务栏，实时展示上下行网速、CPU、内存与 CPU 温度，支持纵向 / 横向双排版及颜色字号自定义。
- **实时天气预报**：自动定位城市常驻状态栏显示，点击展开实时气象、逐小时温度曲线与未来 7 天趋势预报。

### 7. 桌面级体验细节
- 深浅主题自由切换（支持自动跟随系统）。
- 全局快捷键自定义、开机自启与静默启动、托盘快捷操作。
- 内置基于静态清单（`version.json`）的自动更新检测、断点/超时保护与 SHA-256 完整性校验。

---

## 界面预览

### 多源录制准备面板
自由组合系统声音、麦克风与摄像头画中画，快速切换显示器、分辨率、目标帧率与清晰度。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/setup-demo-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/setup-demo-light.png" />
  <img src="./assets/screenshots/setup-demo-dark.png" alt="多源录制准备面板" />
</picture>

### 屏幕截图与实时标注
像素级选区微调、手动 / 自动滚动长截图，内置全套矢量标注工具与马赛克打码。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/screenshot-demo-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/screenshot-demo-light.png" />
  <img src="./assets/screenshots/screenshot-demo-dark.png" alt="屏幕截图与实时标注" />
</picture>

### 摄像头与 AI 虚拟背景
集成 MediaPipe 端侧人像分割，无需绿幕即可实时虚化或替换背景，自由定制画中画圆角与边框。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/camera-demo-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/camera-demo-light.png" />
  <img src="./assets/screenshots/camera-demo-dark.png" alt="摄像头画中画与 AI 虚拟背景" />
</picture>

### 原生状态栏系统监控
Swift / C# 原生常驻菜单栏与任务栏，实时展示上下行网速、CPU、内存与硬件温度。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/monitor-demo-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/monitor-demo-light.png" />
  <img src="./assets/screenshots/monitor-demo-dark.png" alt="原生状态栏系统监控" />
</picture>

### 智能剪贴板历史
自动归档文本、图片与文件路径，支持分类筛选与关键词检索，快捷键在输入光标处瞬时呼出。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/clipboard-showcase-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/clipboard-showcase-light.png" />
  <img src="./assets/screenshots/clipboard-showcase-dark.png" alt="智能剪贴板历史" />
</picture>

### 实时天气预报
状态栏常驻显示当前城市气温天气，点击展开逐小时平滑温度曲线与未来 7 天趋势联动预报。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/weather-showcase-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/weather-showcase-light.png" />
  <img src="./assets/screenshots/weather-showcase-dark.png" alt="实时天气与 7 日趋势预报" />
</picture>

### 农历日历与日程提醒
公历与农历、二十四节气、实时时钟天气一览无余，支持单次与周期重复待办弹窗提醒。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/calendar-view-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/calendar-view-light.png" />
  <img src="./assets/screenshots/calendar-view-dark.png" alt="农历日历与日程提醒" width="440" />
</picture>

---

## 默认快捷键

所有快捷键均可在应用内「偏好设置 -> 快捷键」中自定义：

| 功能 | macOS | Windows |
| --- | --- | --- |
| 开始 / 停止录制 | `Command + Shift + S` | `Ctrl + Shift + S` |
| 暂停 / 恢复录制 | `Command + Shift + P` | `Ctrl + Shift + P` |
| 开启 / 关闭录屏批注 | `Command + Shift + E` | `Ctrl + Shift + E` |
| 屏幕截图 | `Command + Shift + A` | `Alt + A` |
| 剪贴板历史 | `Command + Shift + C` | `Alt + C` |
| 农历日历 | `Command + Shift + L` | `Alt + L` |