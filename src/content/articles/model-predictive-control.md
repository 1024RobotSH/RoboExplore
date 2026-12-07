---
title: "模型预测控制（MPC）原理"
description: "理解预测模型、滚动优化与反馈校正"
category: control-theory
tags:
  - MPC
  - 控制理论
pubDate: 2026-12-04
updatedDate: 2026-12-04
order: 1
draft: false
featured: true
example: true
readingTime: "8 分钟"
related:
  - article:mpc-introduction
  - article:state-estimation
---

模型预测控制通过在线求解有限时域最优控制问题，利用系统模型预测未来状态，并在每个采样时刻滚动执行第一步控制量。

## 1. 预测模型

使用离散状态方程描述系统演化，预测时域 $N$ 决定优化问题的规模。

$$
x_{k+1} = A x_k + B u_k
$$

```python
# 离散状态空间模型
x[k + 1] = A @ x[k] + B @ u[k]
y[k] = C @ x[k] + D @ u[k]
```

## 2. 滚动优化

每步仅执行最优序列的第一个控制输入，下一时刻基于新观测重新求解，形成反馈校正。

## 3. 约束处理

可直接处理输入幅值、变化率与状态约束，这是 MPC 相对 PID 的关键优势。

在机器人运动规划中，模型预测控制还可将轨迹规划与执行约束放入同一滚动优化问题，并根据新的状态估计持续修正后续控制量。
