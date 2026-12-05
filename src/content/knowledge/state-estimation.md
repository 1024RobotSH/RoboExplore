---
title: "状态估计与卡尔曼滤波"
description: "从噪声观测中估计系统状态"
category: control-theory
tags:
  - 状态估计
  - 卡尔曼滤波
pubDate: 2026-11-25
order: 2
draft: false
featured: false
example: true
readingTime: "7 分钟"
---

状态估计利用过程模型和传感器观测，为系统状态提供随时间更新的估计。

## 卡尔曼滤波

卡尔曼滤波在预测与观测之间按协方差权重融合信息，适用于线性高斯系统。
