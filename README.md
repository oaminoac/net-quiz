<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/favicon.svg">
    <img alt="原神浓度测试" src="public/favicon.svg" width="96">
  </picture>
</p>

<h1 align="center">原神浓度测试 · 原学篇</h1>

<p align="center">
  <b>你究竟是真懂，还是在装懂？</b><br>
  <sub>不考抽卡、不考数值、不考每日委托 NPC 叫什么——只考剧情。</sub>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-source--available-lightgrey">
</p>

---

## 预览

| 首页 | 答题 | 结果 |
|:---:|:---:|:---:|
| ![landing](./screenshots/landing.png) | ![quiz](./screenshots/quiz.png) | ![result](./screenshots/result.png) |

> 截图占位——部署后替换 `./screenshots/` 下的三张图。

## 特性

- **先自评再答题**：做题前给自己打个 0–10 的预估分，结果页会算出"自评偏差"——角色还会锐评你的自知之明
- **30 道剧情考据题**：覆盖魔神战争、坎瑞亚、天理、愚人众、角色故事、世界观细节六个分类
- **七级段位体系**：从「刚出蒙德城」到「原学博士」，每一级都有角色口吻的定档评语
- **一键分享**：结果页生成带分数、段位、俏皮点评的分享文案，直接复制到聊天框
- **暗色 / 亮色主题**：暗色优先，acid green 为主色调；点击顶栏按钮一键切换
- **选项随机排列**：每次打开题目顺序不变，但每道题的四个选项会重新 shuffle
- **减少动效**：`prefers-reduced-motion` 下所有入场和交互动画自动关闭
- **零运行时依赖三个页面外的库**：React + ReactDOM，无路由库、无组件库、无状态管理库

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 构建生产版本到 dist/
npm run build

# 本地预览构建产物
npm run preview
```

## 项目结构

```
src/
├── main.tsx                 # React 挂载到 #root
├── App.tsx                  # 根组件：landing → quiz → result 三阶段状态机
├── types.ts                 # Phase、AnswerRecord 接口
├── index.css                # Tailwind 入口 + CSS 变量设计 tokens + 动画
├── data/
│   └── questions.ts         # 30 道题 × 6 个分类
└── components/
    ├── Header.tsx           # 固定顶栏
    ├── ThemeToggle.tsx      # 暗/亮主题切换，localStorage 持久化
    ├── LandingPage.tsx      # 首页：标语 + 自评滑块 + CTA
    ├── QuizPage.tsx         # 逐题展示：题干 → 选项 → 解析 → 进度条 → 下一题
    ├── ResultPage.tsx       # 百分制计分 + 段位匹配 + 自评偏差 + 分享
    └── CursorGlow.tsx       # 鼠标跟随渐变光晕（纯装饰）
```

## 架构

单页三阶段状态机，无路由库——`App` 维护 `phase` 枚举，按值互斥渲染对应页面组件。

```
                         ┌──────────┐
              onStart()  │          │  onRestart()
        ┌───────────────→│   QUIZ   │─────────────┐
        │                │          │              │
   ┌────┴─────┐          └────┬─────┘        ┌────┴──────┐
   │ LANDING  │               │              │  RESULT   │
   │          │               │ onFinish()   │           │
   │ 收集自评  │               └──────────────→│ 算分+分享  │
   └──────────┘                              └───────────┘
```

- **LandingPage** 收集自评 rating → `onStart(rating)`
- **QuizPage** 逐题作答，攒 `AnswerRecord[]` → `onFinish(records)`
- **ResultPage** 计分、匹配段位、计算偏差 → `onRestart()` 循环

子组件只通过 props 接收数据和回调，不直接操作父组件 state——标准 React 单向数据流。

## 评分体系

| 分数 | 段位 | 锐评画风 |
|:---:|---|---|
| 90+ | 🎓 原学博士 | 坎瑞亚、天理、降临者全理清——提瓦特历史系优秀毕业生 |
| 75–89 | 📜 剧情考据人 | 大部分细节都注意到了，能聊上一个小时不露怯 |
| 60–74 | ⚔️ 主线通关玩家 | 主线看完了，支线和世界任务还需补课 |
| 45–59 | ⏭️ 跳过剧情选手 | 疯狂点空格过剧情——重大设定已经在对话里了 |
| 30–44 | 🎨 二创入坑 | 角色认知来自同人图和短视频，建议主线从头补一遍 |
| 15–29 | ☁️ 云玩家 | 知道角色名字，听过战斗曲——但离真正了解差得远 |
| 0–14 | 🐣 刚出蒙德城 | 甚至可能不知道璃月在哪……谁不是从蒙德出发的呢？ |

> 结果页锐评文案从角色池（钟离、纳西妲、八重神子、阿贝多等）中随机抽取，贴合你的分数和自评偏差。

## 设计语言

- **暗色优先**，"蓝图网格"背景 + 等宽字体 + 大 tracking 的技术文档质感
- 色彩系统：`ink`（底色）→ `paper`（前景）→ `acid`（主强调色 `#c8f031`）→ `amber` / `azure` / `danger` 作为次级强调
- 亮色主题翻转 token 映射，通过 `[data-theme="light"]` 选择器切换
- 动画克制：淡入上浮 (`fadeUp`)、正确选项绿闪 (`answer-win`)、错误选项抖动 (`picked-ring`)——均在 `prefers-reduced-motion` 下停用

## 许可

代码及题目内容仅供学习交流。题目设定来自原神公开世界观资料。
