---
title: "PPO 训练机器人步态的坑"
description: "机器人强化学习训练中的奖励、状态与稳定性问题"
pubDate: 2026-11-12
category: reinforcement-learning
tags:
  - PPO
  - Robotics
draft: false
featured: false
example: true
readingTime: "7 分钟"
---

机器人强化学习训练中的 PPO 步态任务容易受到奖励尺度、状态观测、并行环境和域随机化配置的影响。

## 优先检查的项目

先确认观测是否包含必要状态，再检查奖励是否稀疏且可解释，最后逐步增加域随机化与并行采样规模。
