---
title: "01 Mujoco入门与环境搭建"
description: "Mujoco入门与环境搭建"
pubDate: 2026-12-10
category: simulation
tags:
  - 资源汇总
  - 交互网站
  - mujoco
draft: false
featured: false
example: false
readingTime: "5 分钟"
---

本次主要是总结**Mujoco入门与环境搭建**，且是**在Windows**下开发环境搭建。主要包括以下几个步骤

## Miniconda 安装

下载链接：

**https://www.anaconda.com/docs/getting-started/installation**

选择miniconda

![安装包下载](https://fastly.jsdelivr.net/gh/bucketio/img16@main/2026/07/29/1785293722143-c01f2fa1-5a74-464a-a8f5-46782a9f2a44.png)

安装指导：

**https://www.anaconda.com/docs/getting-started/miniconda/install/windows-gui-install**

![官方安装步骤](https://fastly.jsdelivr.net/gh/bucketio/img18@main/2026/07/29/1785293766296-1654365e-9616-4004-a516-57f18370f9db.png)

现在这些流程或者步骤都没有什么好说的，自己看下官方的教材，不清楚的话问AI就可以了。

## conda 创建 Python 虚拟环境并激活

打开Anaconda Prompt,输入以下命令

```bash
conda create -n mujoco python=3.11
conda activate mujoco
```
![创建环境](https://fastly.jsdelivr.net/gh/bucketio/img5@main/2026/07/29/1785294121998-de409836-54fa-422a-98b7-2d19e2d5ef95.png)

通过这个命令你可以创建一个叫着**mujoco**的环境，当然你也可以不叫mujoco,什么名字都可以，最重要的就是一目了然，知道这个环境是干啥用的。比如我自己的的就叫Robot，

![激活环境](https://fastly.jsdelivr.net/gh/bucketio/img13@main/2026/07/29/1785294085249-cb4745bd-e529-4300-8128-16fb2badd700.png)

## MuJoCo 安装

安装方式很多，选择最简单的方式，

```python
pip install mujoco
```
![mujoco安装](https://fastly.jsdelivr.net/gh/bucketio/img1@main/2026/07/29/1785294180905-524d4b5a-bb98-468d-af49-8d153e1ed564.png)

## MuJoCo 测试

看下版本号是否安装成功，

```bash
python -c "import mujoco; print(mujoco.__version__)"
```
![Mujoco版本号](https://fastly.jsdelivr.net/gh/bucketio/img3@main/2026/07/29/1785294241358-e8afdb3c-c105-4049-98f8-a76842030ff6.png)

## Viewer 使用方法

关键东西Viewer,

![启动Viewer](https://fastly.jsdelivr.net/gh/bucketio/img4@main/2026/07/29/1785294279015-6285658b-b205-41bb-8d45-2823083693ea.png)

Viewer 也可以通过命令行独立运行：

```bash
python -m mujoco.viewer
```
![Viewer展示](https://fastly.jsdelivr.net/gh/bucketio/img7@main/2026/07/29/1785294376004-2ef52404-121f-486f-890e-736a76043c3a.png)

MuJoCo Viewer 是一个交互式 3D 可视化工具，部分快捷键操作：

| 操作 | 快捷键/鼠标 |
|------|-------------|
| 旋转视角 | 鼠标右键拖动 |
| 平移视角 | 鼠标中键拖动 / Shift+右键拖动 |
| 缩放 | 鼠标滚轮 |
| 暂停/继续仿真 | 空格键 |
| 退出 | ESC 键 |
| 重置仿真 | Ctrl+R |
| 双缓冲/实时切换 | Tab 键 |
| 显示/隐藏 UI | F1 键 |

## 第一个 MuJoCo 程序

让AI写一个简单的测试程序，运行的 Hello MuJoCo 程序，加载一个包含地面和小球的简单场景：

```bash
cd code
python 01_hello_mujoco.py
```
![简单效果](https://fastly.jsdelivr.net/gh/bucketio/img0@main/2026/07/29/1785294498178-170c29da-38c2-46e0-be79-74d91fea3e76.png)

程序功能：
- 从 XML 字符串创建 MuJoCo 模型
- 启动交互式 Viewer 窗口
- 小球在重力作用下自由落体到地面
- 实时显示物体位置

以上就是关于MuJoCo环境安装和测试，如果在过程中碰到问题，多问AI，肯定都能解决！

MuJoCo官方文档链接：

**https://mujoco.readthedocs.io/en/stable/overview.html**

以上就是个人的理解，如有错误，多多指教！

大概如此，仅供参考！