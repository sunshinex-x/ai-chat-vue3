# chat-vue3

本项目基于 Vue3 + Vite，完整实现 AI 流式聊天页面，支持移动端适配、Markdown 渲染、代码高亮、输入禁用控制、流式输出等功能。

## 启动方法

```bash
npm run dev
```

## 主要特性
- 流式 AI 回复，发送/输入框禁用控制
- 支持 Markdown 格式和代码高亮
- 移动端适配，安全区域处理
- 聊天消息管理与滚动

## 目录结构
- `src/` 主要源码
- `.github/copilot-instructions.md` Copilot 指令
- `README.md` 项目说明

## 依赖
- Vue3
- Vite
- marked（Markdown 渲染）
- prismjs（代码高亮）

## 开发建议
如需扩展 AI 接口或优化性能，可参考原生实现思路。

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).
