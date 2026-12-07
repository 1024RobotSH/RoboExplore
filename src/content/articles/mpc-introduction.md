---
title: "模型预测控制 MPC 入门"
description: "理解 MPC 的基本原理与应用场景"
pubDate: 2026-12-04
updatedDate: 2026-12-04
category: control-theory
tags:
  - MPC
  - Control
  - Robotics
draft: false
featured: true
example: true
readingTime: "8 分钟"
related:
  - article:model-predictive-control
  - article:impedance-stiffness-adjustment
---

这篇文章用尽可能少的代码说明 MPC 的核心思想：用模型预测未来，用优化决定当下。

## 为什么需要 MPC

当系统存在多变量耦合、硬约束或时延，传统 PID 难以同时满足性能与安全要求。

```python
# 求解有限时域最优控制
for k in range(N):
    cost += state_cost(x[k]) + input_cost(u[k])
return u_sequence[0]
```

## 工程实现要点

求解器选择、预测时域长度与权重整定，是落地时最关键的三个变量。
