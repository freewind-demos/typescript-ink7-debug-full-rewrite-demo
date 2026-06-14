# typescript-ink7-debug-full-rewrite-demo

## 简介

精准触发 Ink 7 **路径 H**：`render(..., { debug: true })` → 每帧 `stdout.write(fullStaticOutput + output)`，Static + dynamic **全量**重画，最易闪。

## 快速开始

```bash
pnpm install
pnpm start
```

tick 每 200ms +1，观察绿色 STATIC 与 dynamic 是否持续闪。

按 `q` 退出。

## 如何判断 Static 是否被刷新

1. **Command A 全选**或鼠标拖选绿色 STATIC 行，保持选区
2. 等 tick 每 200ms 更新
3. **选区反复消失** → Static 被重写（本 demo：`debug:true` 每帧全量写 stdout）
4. **选区保留** → Static 未重写

**本 demo 预期**：tick 期间选区几乎无法保持——最明显的对照 demo。

## 教程

debug 模式 bypass throttledLog / renderInteractiveFrame 的增量逻辑，适合调试布局，不适合 production CLI。

## 注意事项

- 本 demo 在 `render` 第二参写死 `{ debug: true }`
- 闪屏最明显，用于对比其它路径
