# DevSpace

一个纯静态的个人开发空间展示页，记录从第一行代码到项目部署的学习历程。

## 功能

- 终端风格首屏与「开发空间」项目卡片
- 深色 / 浅色主题切换，使用 `localStorage` 记住偏好
- 实时显示本地时间与日期
- 一键复制当前页面地址（不支持 Clipboard API 时自动回退）
- 响应式布局，适配移动端，并支持 `prefers-reduced-motion`

## 技术栈

原生 HTML5 + CSS3 + JavaScript（无框架、无外部资源）

## 文件结构

```
devspace/
├── index.html   # 页面结构
├── style.css    # 样式、主题变量与响应式规则
├── script.js    # 时钟、主题切换、复制地址交互
└── README.md
```

## 运行

直接用浏览器打开 `index.html` 即可。

也可以启动一个本地静态服务器：

```bash
python -m http.server 8000
```

然后访问 <http://localhost:8000>。

> 复制地址功能在 `localhost` 或 HTTPS 环境下使用 Clipboard API；通过普通 HTTP / IP 访问时会自动回退到 `execCommand`。

## 自定义

- **主题配色**：修改 `style.css` 中 `:root`（深色）和 `body.light`（浅色）的 CSS 变量
- **项目卡片**：编辑 `index.html` 中 `.cards` 区域的内容
- **文案与标题**：直接修改 `index.html` 中的对应文本
