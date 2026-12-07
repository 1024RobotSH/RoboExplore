---
title: "阻抗控制基本原理"
description: "质量-阻尼-弹簧模型的交互控制"
category: control-theory
tags:
  - 阻抗控制
pubDate: 2026-11-30
order: 3
draft: false
featured: false
example: true
readingTime: "6 分钟"
---

阻抗控制通过期望质量、阻尼和刚度描述机器人末端与环境之间的力-位移关系。

## 工程意义

在机器人运动控制中，阻抗控制适用于接触、装配、康复和物理人机交互场景，核心是在轨迹跟踪与顺应性之间取得平衡。

力矩传感器提供的关节力矩或末端交互力信息，可用于评估接触状态并辅助调整期望阻抗参数；具体方案需结合机器人结构和传感器配置验证。
