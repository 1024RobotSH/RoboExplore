---
title: "MuJoCo 仿真环境搭建"
description: "建立可复现的 MuJoCo 机器人仿真环境"
pubDate: 2026-11-20
category: simulation
tags:
  - MuJoCo
  - Simulation
draft: false
featured: false
example: true
readingTime: "6 分钟"
---

本文介绍建立可复现 MuJoCo 仿真环境时需要确认的模型、运行参数和观测接口。

MuJoCo 也可用于具身智能研究中的策略评估，例如在一致的仿真条件下比较 VLA（视觉-语言-动作）模型的动作输出与机器人控制接口。

## 建立前检查

建议先确认模型单位、关节限位、执行器类型、仿真步长和观测量定义。
