---
title: "How to Become a Robotics Engineer in 6 Months：原文资源汇总"
description: "整理 How to Become a Robotics Engineer in 6 Months 原文中的课程、工具、硬件与参考链接。"
category: robotics
tags:
  - 机器人
  - 学习路线
  - 国外博主
  - 资源汇总
pubDate: 2026-12-09
updatedDate: 2026-12-09
draft: false
featured: false
example: false
readingTime: "15 分钟"
related:
  - article:如何在-6-个月内成为机器人工程师
---

在上一篇文章中对内容进行了总结和介绍，原文中存在大量的学习资源，这篇文章对原文中提到的学习资源进行归纳和整理，比便于学习和下载。

## Month 1 — Electronics, the bench, and the tools you build everything with

**本月目标**：能够阅读原理图、搭建可工作的电路，并在电路不工作时找到故障点。

### Electronics Fundamentals（电子学基础）

- **Falstad Circuit Simulator**（免费在线电路模拟器）
  - 链接: <https://www.falstad.com/circuit/>
  - 说明: 带电子流动画和实时电压着色，让你"看到"电流移动，是建立直觉最快的方式。

- **Tinkercad Circuits（Autodesk）**（免费，需注册账号）
  - 链接: <https://www.tinkercad.com/circuits>
  - 说明: 唯一同时提供虚拟面包板、虚拟 Arduino 和虚拟万用表的模拟器，在购买元件前就能捕捉接线错误。

- **All About Circuits, "Lessons in Electric Circuits"**（免费开源 EE 教材）
  - 链接: <https://www.allaboutcircuits.com/textbook/>
  - 说明: 共六卷完整教科书，视频讲解含糊时的权威参考。

- **Afrotechmods Tutorials**（免费短视频）
  - 链接: <https://afrotechmods.com/tutorials/>
  - 说明: 按初/中/高级分类，节奏快、风格幽默。

- **Make: Electronics, 3rd edition — Charles Platt**（\$29.99，纸质书）
  - 链接: <https://www.makershed.com/products/make-electronics-3rd-edition-print>
  - 说明: 最适合零基础读者的单本纸质书，以"故意烧毁元件"来学习元件极限。

### The bench, the tools, and what everything costs（工具台与预算）

#### 入门套件

- **Elegoo UNO R3 Super Starter Kit**（\$42.99）
  - 链接: <https://www.elegoo.com/products/elegoo-uno-r3-super-starter-kit>
  - 说明: 性价比最高的入门套件，带预焊 LCD、电源模块和 22 课 PDF，大多数初学者课程都以此为基准。

- **Elegoo UNO Basic Starter Kit**（\$19.99）
  - 链接: <https://www.elegoo.com/products/elegoo-uno-basic-starter-kit>
  - 说明: 预算紧张时的最低真实起点，含 Uno 克隆板和基础无源元件。

- **SparkFun Inventor's Kit v4.1.2**（\$99.95）
  - 链接: <https://www.sparkfun.com/sparkfun-inventor-s-kit-v4-1-2.html>
  - 说明: 课程质量最好的套件，16 个电路、5 个项目，最终做出可运行的机器人；即使你买更便宜的套件，它的免费指南也值得一读。

#### 工具

- **Adafruit digital multimeter 9205B+**（\$17.50）
  - 链接: <https://www.adafruit.com/product/2034>
  - 说明: 支持电压、20A 电流、通断、电阻和电容，够用多年。

- **Pinecil V2 soldering iron**（\$25.99 社区价 / \$35.99 零售价）
  - 链接: <https://pine64.com/product/pinecil-smart-mini-portable-soldering-iron/>
  - 说明: USB-C 供电的恒温烙铁，兼容 TS100 和 Hakko T12 烙铁头，以玩具级价格提供真正的恒温控制。

#### 推荐采购渠道

- **AliExpress** — 最便宜，比其他渠道便宜 3-10 倍，缺点是发货 2-6 周、无售后。
- **Amazon** — 中价位、快速，首次购买套件的首选。
- **Elegoo 官方** — 从区域仓库发货，约一周到达。
- **Adafruit / SparkFun** — 价格高但值得，每个产品页都附完整教程和真实客服支持。
- **Seeed Studio / DFRobot** — 从中国发货，低-中价位，全球配送。
- **DigiKey / Mouser** — 用于按规格采购精确元件，有完整 datasheet，不适合买套件。
- **Pololu** — 国际发货，电机和驱动器的最佳来源。

> 建议：第一单宁愿多花钱从 Amazon 或 Elegoo 官方买，让你几天内就能开始搭建，而不是苦等一个月。

### Soldering（焊接与万用表使用）

- **Adafruit Guide to Excellent Soldering**（免费）
  - 链接: <https://learn.adafruit.com/adafruit-guide-excellent-soldering>
  - 说明: 行业内公认的焊接参考，涵盖烙铁选型、焊接技巧、常见失败照片和安全注意事项。

- **SparkFun: How to Use a Multimeter**（免费）
  - 链接: <https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter>
  - 说明: 电压/电阻/电流/通断的正确讲解，包括烧保险丝后的处理——你一定会烧的。

### Python, the terminal and Git（编程与工具）

- **CS50P: Introduction to Programming with Python（Harvard）**（免费）
  - 链接: <https://cs50.harvard.edu/python/>
  - 说明: 比大多数入门课程更严谨，有习题和期末项目，结构设计让大多数人能坚持完成。

- **Python for Everybody（Coursera）**（免费旁听）
  - 链接: <https://www.coursera.org/specializations/python>
  - 说明: CS50P 觉得太陡时的最温和起点，授课老师是最擅长对初学者说话的讲师之一。

- **The Missing Semester of Your CS Education（MIT）**（免费）
  - 链接: <https://missing.csail.mit.edu/>
  - 说明: Shell、脚本和命令行流利度——大学课程普遍跳过的内容，机器人离不开命令行。

- **Learn Git Branching**（免费交互式）
  - 链接: <https://learngitbranching.js.org/>
  - 说明: 理解分支和合并的最佳可视化工具，这是 Git 最容易让人困惑的部分。

## Month 2 — Microcontrollers, motors and sensors, and your first moving robot

**本月目标**：搭建一台能运动、能感知环境、能自我修正的机器人。

### Arduino

- **Paul McWhorter, Arduino Lessons**（免费）
  - 链接: <https://toptechboy.com/arduino-lessons/>
  - 说明: 100+ 课，每节课后带作业，节奏慢，是零基础友好度最高的 Arduino 教程。

- **Arduino Built-in Examples**（官方免费）
  - 链接: <https://docs.arduino.cc/built-in-examples/>
  - 说明: IDE 内置可运行示例，最快从"装好了IDE"到"东西动起来"。

- **Arduino Official Docs, Learn section**（官方免费）
  - 链接: <https://docs.arduino.cc/learn/>
  - 说明: 数字/模拟 IO、PWM、I2C、SPI、UART 的权威参考，更适合当字典而非课程。

- **Arduino Project Hub**（免费）
  - 链接: <https://projecthub.arduino.cc/>
  - 说明: 6000+ 带接线和代码的项目，教程看完想自己搭东西时来这里找灵感。

### ESP32

- **Random Nerd Tutorials, Getting Started with ESP32**（免费）
  - 链接: <https://randomnerdtutorials.com/getting-started-with-esp32/>
  - 说明: 这个芯片上信号最高的免费教程库，附有 250+ 项目索引，几乎覆盖每个初学者失败的场景。

- **ESP-IDF Programming Guide（Espressif 官方）**（官方免费）
  - 链接: <https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/index.html>
  - 说明: 脱离 Arduino 层后的唯一真相来源，覆盖真正的工具链、menuconfig 和构建系统。

- **Arduino ESP32 Core documentation（Espressif 官方）**（官方免费）
  - 链接: <https://docs.espressif.com/projects/arduino-esp32/en/latest/>
  - 说明: Espressif 自己写的 Arduino 层 ESP32 文档，连接 Arduino 与 ESP-IDF 两层。

- **DroneBot Workshop ESP32 hub**（免费）
  - 链接: <https://dronebotworkshop.com/esp32-2/>
  - 说明: 重接线图的长文教程，视频配文字，涵盖 ESP-NOW、OTA 更新和低功耗模式。

#### 开发板价格（已验证）

- **ESP32-S3-DevKitC-1（Adafruit）** — \$15.95 — <https://www.adafruit.com/product/5312>
- **Classic ESP32 Dev Board（Adafruit）** — \$15.00 — <https://www.adafruit.com/product/3269>
- **Seeed XIAO ESP32-C3** — \$4.99 — <https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html>
- **通用 ESP32 克隆板（AliExpress）** — \$4 – \$9（市场价范围，未单独验证）

### Motors, drivers and actuation（电机与驱动）

- **DroneBot Workshop, Controlling DC Motors with the L298N**（免费）
  - 链接: <https://dronebotworkshop.com/dc-motors-l298n-h-bridge/>
  - 说明: DC 电机原理、PWM、H 桥内部和三个完整 sketch，最终做到用摇杆控制一台机器人小车。

- **SparkFun TB6612FNG Hookup Guide**（免费）
  - 链接: <https://learn.sparkfun.com/tutorials/tb6612fng-hookup-guide/all>
  - 说明: 实际应该使用的驱动器（而非 L298N）的引脚定义、接线和库。

- **DroneBot Workshop, Stepper Motors with Arduino**（免费）
  - 链接: <https://dronebotworkshop.com/stepper-motors-with-arduino/>
  - 说明: 单/双极、微步进、NEMA 选型、三种驱动的四个示例。

- **SimpleFOC documentation**（免费开源）
  - 链接: <https://docs.simplefoc.com/>
  - 说明: FOC（磁场定向控制）最清晰的免费解释，低成本进入无刷电机世界。

#### 硬件价格（已验证）

- **Adafruit DRV8833 motor driver** — \$5.95 — 最便宜好用的驱动 — <https://www.adafruit.com/product/3297>
- **SparkFun TB6612FNG breakout** — \$14.77 — L298N 的正确替代品 — <https://www.sparkfun.com/sparkfun-motor-driver-dual-tb6612fng-1a.html>
- **Pololu gearmotor with encoder assembly** — \$19.95 — 编码器接线已解决 — <https://www.pololu.com/product/3675>
- **Pololu A4988 stepper driver carrier** — \$8.95 — 步进电机驱动 — <https://www.pololu.com/product/1182>
- **FeeTech STS3215 smart servo** — \$31.71 — SO-101 开源机械臂使用的智能总线舵机 — <https://www.robotshop.com/products/feetech-12v-30kgcm-magnetic-encoding-servo-sts3215>

> **记住**：L298N 出现在每个教程里，但你**不应该用它**。它是过时的双极晶体管 H 桥，输出端会掉约 2V，发热且浪费电池。学会它只是因为教程都用它，之后立刻切换到 TB6612FNG 或 DRV8833。

### Sensors and reading the physical world（传感器与物理世界）

- **Adafruit BNO085 9-DoF IMU guide**（免费）
  - 链接: <https://learn.adafruit.com/adafruit-9-dof-orientation-imu-fusion-breakout-bno085/overview>
  - 说明: 片上完成传感器融合、直接输出四元数的 IMU——相当于"花钱绕过数学"。

- **Kalman and Bayesian Filters in Python — Roger Labbe**（免费 CC-BY）
  - 链接: <https://rlabbe.github.io/Kalman-and-Bayesian-Filters-in-Python/>
  - 说明: Jupyter notebook，代码可运行，覆盖 g-h、离散贝叶斯、KF、EKF、UKF、粒子滤波——目前最好的免费滤波教程。

- **MathWorks, Understanding Sensor Fusion and Tracking**（免费）
  - 链接: <https://www.mathworks.com/videos/series/understanding-sensor-fusion-and-tracking.html>
  - 说明: 六集短视频，从"什么是传感器融合"到 IMU + GPS 融合用于姿态估计，碰代码前先建立概念。

## Month 3 — Mechanical design, CAD and manufacturing your own parts

**本月目标**：在 CAD 中设计一个零件、制造它、并让它刚好能装上去。

### CAD

- **Onshape Learning Center, Fundamentals: CAD**（免费，需注册）
  - 链接: <https://learn.onshape.com/learning-paths/onshape-fundamentals-cad>
  - 说明: 唯一带可写进简历的证书的结构化免费 CAD 课程，还有机器人竞赛方向。注意：免费版所有文档公开。

- **Product Design Online, Learn Autodesk Fusion in 30 Days**（免费）
  - 链接: <https://productdesignonline.com/learn-autodesk-fusion-360-in-30-days-official-course/>
  - 说明: 30 天 30 个建模对象，最快从"没开过 CAD"到自信写参数化草图。

- **MangoJelly Solutions FreeCAD tutorials**（免费 YouTube）
  - 链接: <https://www.youtube.com/@MangoJellySolutions>
  - 说明: Maker 圈最好的 FreeCAD 老师，短平快的定向课程而非长篇大论。

- **Protolabs Network, Design for 3D printing**（免费）
  - 链接: <https://www.hubs.com/knowledge-base/design-for-3d-printing/>
  - 说明: CAD 的 DFM 另一半：壁厚、方向、公差、支撑、卡扣配合，以及 STL / 3MF / STEP 的区别。

### 3D printing

#### 打印机价格（已验证，2026 年 9 月）

- **Creality Ender-3 V3 SE** — \$199 — <https://store.creality.com/products/ender-3-v3-se-3d-printer>
- **Bambu Lab A1 mini** — \$219.99 — <https://www.bestbuy.com/product/bambu-lab-a1-mini-3d-printer-silver/CZTZV9ZGGV>
- **Bambu Lab A1** — \$299.99 — 256mm 打印床 — <https://www.bestbuy.com/product/bambu-lab-a1-3d-printer-silver/CZW2ZH33H4>
- **Creality K1C** — \$369 — 封闭腔、硬化喷嘴兼容碳纤维耗材 — <https://store.creality.com/products/k1c-3d-printer>
- **Bambu Lab P1S** — \$799 — 封闭 CoreXY，适合 ABS 和 ASA — <https://us.store.bambulab.com/products/p1s>

#### 打印资源

- **OrcaSlicer Calibration wiki**（免费）
  - 链接: <https://github.com/OrcaSlicer/OrcaSlicer/wiki/Calibration>
  - 说明: 温度/流量/压力提前/回抽/公差校准，按推荐顺序排列，想要零件能配合就必看。

- **Teaching Tech 3D Printer Calibration**（免费交互式）
  - 链接: <https://teachingtechyt.github.io/calibration.html>
  - 说明: 跨品牌的校准逐步引导，帮你一项一项走完每个校准。

- **CNC Kitchen**（免费 YouTube）
  - 链接: <https://www.youtube.com/@CNCKitchen>
  - 说明: 仪器化、可重复的强度测试——填充、壁厚、螺纹嵌件、方向，让打印方向从"玄学"变成"数据"。

- **Clearance and Tolerance 3D Printer Gauge**（免费 STL）
  - 链接: <https://www.printables.com/model/57067-clearance-and-tolerance-3d-printer-gauge>
  - 说明: 打印一次即可知道你的机器真实间隙，之后设计每个支架和轴承座都靠它。

#### 无法购买打印机时的替代方案

- **Fab Labs worldwide** — 约 2,875 个，按国家搜索 — <https://fablabs.io/labs>
- **Public library makerspaces** — 美国大部分地区免费或接近免费 — <https://action.everylibrary.org/how_to_find_a_makerspace_near_you>
- **Craftcloud** — 覆盖 95 国家的报价比较 — <https://craftcloud3d.com/>
- **JLC3DP** — 每部分 \$1.00 起（MJF 尼龙 / FDM），3 天完成 — <https://jlc3dp.com/>

### Actuators, transmissions（传动与间隙）

- **OpenCycloid 3D printed Open-Source Robotic Actuator**（Instructables）
  - 链接: <https://www.instructables.com/OpenCycloid-3D-printed-Open-Source-Robotic-Actuato/>
  - 说明: 摆线减速器参考构建，理解齿轮减速、间隙和扭矩密度的入门实践。

### Build a real robot arm（机械臂实战）

#### SO-101 开源机械臂

- **SO-101 官方 GitHub 仓库**
  - 链接: <https://github.com/TheRobotStudio/SO-ARM100>
  - 说明: 官方 BOM 已验证——leader + follower \$229.88 US，单 follower \$121.94（不含 3D 打印）。由 TheRobotStudio 和 Hugging Face 联合设计，支持 leader/follower 遥操作演示采集。

- **Seeed Studio SO-ARM101 Pro servo kit** — \$277.99 — 电机 + 控制板，不含打印件 — <https://www.seeedstudio.com/SO-ARM101-Low-Cost-AI-Arm-Kit-Pro-p-6427.html>
- **Seeed Studio SO-ARM101 printed parts set** — \$30.99 — 无打印机时购买 — <https://www.seeedstudio.com/SO-ARM101-3D-printed-Enclosure-p-6428.html>
- **Robonine SO-ARM101 complete kit** — \$349.00 — 从 Delaware 发货 — <https://robonine.com/shop/so-arm101-black-robotic-arm-kit/>
- **WowRobo via OpenELAB** — \$325.99（打印件 + 舵机）/ \$419.99（未组装全套）/ \$489.99（全套组装好） — <https://openelab.com/products/wowrobo-robotics-so-arm101-diykit>

#### 更便宜的替代方案

- **LeRobot stack in MuJoCo** — \$0 — 无法进口硬件时的替代，全部在 MuJoCo 仿真中运行 — （见 Month 6 LeRobot）
- **EEZYbotARM MK2（Thingiverse）** — \$50 – \$80 — 免费 STL，用 MG996R 舵机和打印件，学习连杆运动学 — <https://www.thingiverse.com/thing:1454048>
- **单个 SO-101 follower（自打印）** — \$122 — 失去遥操作但保留完整软件路径 — （同 SO-101 仓库）
- **Hiwonder xArm 1S** — \$199.99 — 最便宜带智能总线舵机的机械臂，可报告位置和电压 — <https://www.hiwonder.com/products/xarm-1s>

## Month 4 — ROS 2, simulation, and building robots the way companies do

**本月目标**：在 ROS 2 中构建一台机器人、仿真它，并让它自主建图导航。

### ROS 2 版本选择（无链接，说明文字）

- 当前 LTS（2026 年 9 月）：**Jazzy Jalisco**（EOL 2029）/ **Lyrical Luth**（EOL 2031）
- 推荐起点：**Jazzy**，Lyrical 太新，课程/书籍/YouTube 大多仍针对 Jazzy
- **ROS 1 已死**（Noetic 2025/05 结束），遇到 `catkin_make` / `roscore` / `rosrun` 立即关闭标签页

### ROS 2 Core Concepts

- **Official ROS 2 Tutorials**（官方免费）
  - 链接: <https://docs.ros.org/en/jazzy/Tutorials.html>
  - 说明: 围绕 nodes / topics / services / actions / parameters / launch / tf2 / URDF 的权威参考，参考级而非教学级，建议搭配视频教程使用。

- **The Construct**（免费层可用，付费 €39.97/月起）
  - 链接: <https://www.theconstruct.ai/>
  - 说明: 浏览器内 ROS 环境 + 仿真机器人，解决"装环境最痛苦"的问题——不用双系统、不用装一周、不用 GPU。免费层包含三门完整课程。

- **Edouard Renard, ROS 2 for Beginners, Level 1（Udemy）**（\$10 – \$20 打折时购买）
  - 链接: <https://www.udemy.com/course/ros2-for-beginners/>
  - 说明: Python + C++ 双语，13 小时，覆盖 nodes/packages/topics/services/自定义接口/parameters/launch files。**别用原价买，Udemy 几乎永远在打折。**

- **Articulated Robotics, Josh Newans**（免费）
  - 链接: <https://articulatedrobotics.xyz/tutorials/>
  - 说明: 最佳免费端到端教程：设计机器人→写 URDF→仿真→加 ros2_control→上 Raspberry Pi 加 LiDAR→SLAM→导航。对 ros2_control 的讲解是其他资源普遍做不好的。

- **MOGI-ROS**（免费 Apache 2.0）
  - 链接: <https://github.com/orgs/MOGI-ROS/repositories>
  - 说明: 完整大学一学期课程，ROS 2 Jazzy + Gazebo Harmonic，每周都有可运行代码，从 pub/sub 一直到 URDF、传感器、导航和 MoveIt 2 机械臂。

- **Automatic Addison**（免费）
  - 链接: <https://automaticaddison.com/tutorials/>
  - 说明: 按发行版组织的食谱式指南，已有 Lyrical 轨道。适合查"Jazzy 里怎么写 action"而不是找完整课程。

### URDF, TF and Describing a Robot

- **Articulated Robotics, Coordinate Transforms for Robotics**（免费）
  - 链接: <https://articulatedrobotics.xyz/category/coordinate-transforms-for-robotics>
  - 说明: 专门讲坐标变换的系列——这是大多数人理解 URDF 时的绊脚石。

- **Edouard Renard, Level 2: TF, URDF, RViz, Gazebo（Udemy）**（\$10 – \$20 打折时购买）
  - 链接: <https://www.udemy.com/course/ros2-tf-urdf-rviz-gazebo/>
  - 说明: 最佳 URDF 资源，覆盖 xacro 宏、robot_state_publisher、RViz 配置和 Gazebo 插件，最终做到带臂移动底盘。

- **Official URDF tutorial with robot_state_publisher**（官方免费）
  - 链接: <https://docs.ros.org/en/jazzy/Tutorials/Intermediate/URDF/Using-URDF-with-Robot-State-Publisher-cpp.html>
  - 说明: C++ / Python 双版本，官方标准走查。

### Simulation（仿真）

- **Gazebo documentation and tutorials**（免费）
  - 链接: <https://gazebosim.org/docs/latest/getstarted/>
  - 说明: 自建机器人、移动、SDF 世界、传感器、URDF 生成。当前推荐版本配对：Jazzy → Harmonic，Lyrical → Jetty。

- **MuJoCo**（免费开源）
  - 链接: <https://mujoco.readthedocs.io/en/stable/overview.html>
  - 说明: 最快最精确的接触动力学，CPU 优先无需 GPU，是 locomotion 和 manipulation 学习的研究标准。

- **NVIDIA Isaac Sim**（免费下载）
  - 链接: <https://docs.isaacsim.omniverse.nvidia.com/6.0.0/installation/requirements.html>
  - 说明: 照片级仿真 + 合成数据。**先读那个 requirements 链接再兴奋**——最低 RTX 4080 16GB VRAM，A100/H100 这种数据中心卡反而不支持。

> **决策框架**：先学 Gazebo（原生接 ROS 2 + 普通笔记本）→ 进 RL/仿人看 MuJoCo（仍无需 GPU）→ 有 RTX 硬件 + 明确目标才用 Isaac Sim / Isaac Lab。PyBullet 已无更新（2022 后），跳过。

### ros2_control

- **ros2_control documentation**（官方免费）
  - 链接: <https://control.ros.org/rolling/index.html>
  - 说明: URDF 对接驱动器：hardware interfaces / controller manager / xacro 里的 `<ros2_control>` 标签。这是大多数自学者从未接触过的话题，也是你最快与别人拉开差距的地方。

- **Articulated Robotics, ros2_control on real hardware**（免费）
  - 链接: <https://articulatedrobotics.xyz/tutorials/mobile-robot/applications/ros2_control-real/>
  - 说明: 仿真到真机过渡的唯一正确讲解。

### SLAM and Navigation

- **Nav2 Getting Started**（免费）
  - 链接: <https://docs.nav2.org/rolling/getting_started/index.html>
  - 说明: 五分钟内仿真启动 Nav2，附 VS Code dev container 消除所有安装痛苦。

- **Nav2 Tutorials**（免费）
  - 链接: <https://docs.nav2.org/rolling/tutorials/>
  - 说明: SLAM / keepout zones / speed limits / docking / GPS navigation / 自定义 planner/controller/BT node。

- **SLAM Toolbox**（免费开源）
  - 链接: <https://github.com/SteveMacenski/slam_toolbox>
  - 说明: 当前 ROS 2 主力 SLAM 库，同步/异步/终身/定位模式，多机器人支持。

- **RTAB-Map for ROS 2**（免费开源）
  - 链接: <https://github.com/introlab/rtabmap_ros>
  - 说明: RGB-D / 立体视觉 SLAM，适合有深度相机或想要 3D 地图时。

#### 实机硬件方案

- **\$0 方案** — Gazebo + 仿真 LiDAR，全部课程在此先完成。
- **DIY** — \$250 – \$450 — RPLIDAR C1 \$69 + Raspberry Pi 4/5 + 差速底盘 + 编码器 + 电机驱动 + 电池（学习效率最高，但最折腾）。
- **Hiwonder MentorPi M1** — \$299.99 — ROS 2 Humble on Pi 5，带 LiDAR 和深度相机 — <https://www.hiwonder.com/products/mentorpi-m1>
- **Waveshare UGV Rover ROS 2 kit** — \$534.99 — Pi 宿主机 + ESP32 实时控制，真实机器人架构 — <https://www.waveshare.com/ugv-rover-ros2-kit.htm>

## Month 5 — The maths that makes robots actually work

**本月目标**：理解并实现前四个月用过的库背后的控制与感知原理。

### Control Theory — starting with PID

- **Understanding PID Control（MATLAB Tech Talks / Brian Douglas）**（免费 7 集）
  - 链接: <https://www.mathworks.com/videos/series/understanding-pid-control.html>
  - 说明: PID 是什么、积分饱和、微分滤波、手动 vs 自动调参——从零到能让控制器本周就工作的最快路径。

- **Brian Douglas, Control System Lectures**（免费 YouTube 播放列表）
  - 链接: <https://www.youtube.com/@BrianBDouglas/playlists>
  - 说明: PID / 状态空间 / 鲁棒控制 / 无人机控制，直觉优先，适合没上过正规控制课的人。

- **The Fundamentals of Control Theory（Brian Douglas）**（免费 Creative Commons）
  - 链接: <https://engineeringmedia.com/books>
  - 说明: 视频的书面配套，连贯叙事而非零散课程。

- **Control Bootcamp（Steve Brunton）**（免费 39 集）
  - 链接: <https://www.youtube.com/playlist?list=PLMrJAkhIeNNR20Mz-VpzgfQs5zrYi085m>
  - 说明: 进入状态空间 / 能控性 / 能观性 / LQR / 卡尔曼滤波的正确入口。

- **Feedback Systems（Åström and Murray）**（免费 PDF）
  - 链接: <https://fbswiki.org/wiki/index.php/Feedback_Systems:_An_Introduction_for_Scientists_and_Engineers>
  - 说明: Princeton 释放的严谨教材，想读"正经版本"时用它。

### State Space, LQR and MPC

- **Understanding Model Predictive Control（MATLAB Tech Talks）**（免费 7 集）
  - 链接: <https://www.mathworks.com/videos/series/understanding-model-predictive-control.html>
  - 说明: MPC 为什么用 / 自适应与非线性变体 / 如何跑得够快做实时。

- **Underactuated Robotics（Russ Tedrake / MIT）**（免费）
  - 链接: <https://underactuated.csail.mit.edu/index.html>
  - 说明: 从控制理论进入机器人——摆、车杆、行走、跑步、人形，DP / LQR / Lyapunov / 轨迹优化。免费笔记、免费 PDF 和讲座视频。

### Kinematics and Dynamics

- **Modern Robotics（Kevin Lynch / Northwestern）**（免费书籍 + 代码 + 视频）
  - 链接: <http://hades.mech.northwestern.edu/index.php/Modern_Robotics>
  - 说明: 标准教科书的免费预印本，加上 Python / MATLAB / Mathematica 伴侣库和完整视频讲座。使用 screw theory / product-of-exponentials 而非 DH 参数——更干净，也是现在的行业规范。

- **Modern Robotics Specialization（Coursera）**（免费旁听）
  - 链接: <https://www.coursera.org/specializations/modernrobotics>
  - 说明: 相同内容的六门结构化课程，有评分体系，需要截止日期才能逼自己完成的人选这个。

- **Robotics Toolbox for Python（Peter Corke）**（免费 MIT）
  - 链接: <https://github.com/petercorke/robotics-toolbox-python>
  - 说明: FK / Jacobian / 数值 IK / 轨迹生成 + 50+ 真实机器人模型（Franka / UR …），通过对真实机械臂跑代码来学习。

- **QUT Robot Academy（Peter Corke）**（免费）
  - 链接: <https://robotacademy.net.au>
  - 说明: 200+ 每集不到十分钟的视频，标注先修等级，DH 参数、Jacobian、位姿表示的最佳短平快解释。

### Perception and Computer Vision

- **FREE OpenCV Bootcamp**（OpenCV.org 官方免费）
  - 链接: <https://courses.opencv.org/courses/course-v1:OpenCV+Bootcamp+CV0/about>
  - 说明: 官方 2-3 小时课程，图像操作 / 滤波 / 边缘检测 / 跟踪 / DNN 模块，从这里开始比付费课程靠谱。

- **OpenCV Camera Calibration tutorial**（官方免费）
  - 链接: <https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html>
  - 说明: 带完整 Python 代码，棋盘格 → 去畸变 → 重投影误差。**每个机器人工程师必须能凭记忆做这件事。**

- **Cyrill Stachniss lectures（University of Bonn）**（免费大学讲座录像）
  - 链接: <https://www.ipb.uni-bonn.de/online-training-robotics/>
  - 说明: 移动感知 / 摄影测量 / SLAM，投影几何 / bundle adjustment / EKF / graph SLAM 的最佳免费来源。

- **Open3D point cloud tutorials**（免费）
  - 链接: <https://www.open3d.org/docs/release/tutorial/geometry/pointcloud.html>
  - 说明: 体素下采样 / 法向量估计 / ICP 配准 / 平面分割 / 聚类，Python 生态比 PCL 顺滑得多。

### Manipulation and MoveIt 2

- **MoveIt 2 Getting Started**（官方免费）
  - 链接: <https://moveit.picknik.ai/main/doc/tutorials/getting_started/getting_started.html>
  - 说明: 官方入口，文档推荐 Jazzy + Ubuntu 24.04 获得最佳体验。

- **Pick and Place with MoveIt Task Constructor**（官方免费）
  - 链接: <https://moveit.picknik.ai/main/doc/tutorials/pick_and_place_with_moveit_task_constructor/pick_and_place_with_moveit_task_constructor.html>
  - 说明: ROS 2 中最有用的操作教程：任务分阶段、抓取生成、IK、碰撞管理。

- **Robotic Manipulation（Russ Tedrake / MIT）**（免费）
  - 链接: <https://manipulation.csail.mit.edu/>
  - 说明: 12 章打通硬件 / 运动学 / 感知 / 抓取 / 规划 / 控制，同时教授模型方法和学习方法——这正是行业现在的做法。

- **Contact-GraspNet（NVIDIA）**（免费代码）
  - 链接: <https://github.com/NVlabs/contact_graspnet>
  - 说明: 从深度图生成 6-DOF 抓取，被学习式抓取用作标准基线。

## Month 6 — Robot learning, specialisation, and becoming hireable

**本月目标**：选定一个方向，做一个作品集项目，开始投递简历。

### Part 1 — Modern Robot Learning

#### LeRobot

- **LeRobot documentation**（Hugging Face 官方免费）
  - 链接: <https://huggingface.co/docs/lerobot/index>
  - 说明: 覆盖完整 pipeline（teleoperate → record → train → deploy）和所有支持的机器人。

- **LeRobot repository**（免费 Apache 2.0）
  - 链接: <https://github.com/huggingface/lerobot>
  - 说明: GitHub 26k+ star，想知道策略实际怎么实现的就看这里。

- **Hugging Face Robotics Course**（免费，无需硬件）
  - 链接: <https://huggingface.co/learn/robotics-course/unit0/1>
  - 说明: 全程仿真环境 + 公开数据集，购买硬件前即可完整做完。每单元约 30-45 分钟。

- **SO-101 setup guide**（免费）
  - 链接: <https://huggingface.co/docs/lerobot/so101>
  - 说明: 针对 Month 3 造的那台机械臂的端口查找 / 电机设置 / 校准 / 录制命令。

#### Vision-Language-Action (VLA) Models

- **π₀ / π₀-FAST / π₀.₅（Physical Intelligence）**（Apache 2.0，权重公开）
  - 链接: <https://github.com/Physical-Intelligence/openpi>
  - 说明: 预训练在 10,000+ 小时机器人数据。仓库诚实声明：这些模型为他们自己的机器人开发，迁移效果不保证。

- **OpenVLA**（7B参数，完全开源）
  - 链接: <https://openvla.github.io/>
  - 说明: 训练在 970,000 个机器人 episode，开源 VLA 中文档最易读。

- **GR00T N1.7（NVIDIA）**（代码 Apache 2.0，权重 NVIDIA Open Model License）
  - 链接: <https://github.com/Nvidia/Isaac-GR00T>
  - 说明: 推理需 16GB+ VRAM。注意代码和权重是两种不同许可证。

- **SmolVLA（Hugging Face）**（紧凑型，为平价硬件设计）
  - 链接: <https://huggingface.co/lerobot/smolvla_base>
  - 说明: SO-101 微调首选，别一上来就追 7B 模型。

> **注**：RT-2（Google DeepMind）——历史地位重要，但无公开权重，读论文即可。

#### Reinforcement Learning for Robotics

- **MuJoCo Playground（Google DeepMind）**（免费 Apache 2.0）
  - 链接: <https://github.com/google-deepmind/mujoco_playground>
  - 说明: GPU 加速的 locomotion / manipulation / vision 环境 + 4 个 Colab 教程，比其他方案容易跑起来得多。**从这里开始。**

- **NVIDIA Isaac Lab**（免费 BSD-3）
  - 链接: <https://github.com/isaac-sim/IsaacLab>
  - 说明: 16 种机器人模型 + 30+ 预构建训练环境，集成 RSL RL / skrl / RL Games / SB。仿人 sim-to-real 行业标准，需要 RTX 硬件。

- **CS 285, Deep Reinforcement Learning（Sergey Levine / UC Berkeley）**（免费）
  - 链接: <https://rail.eecs.berkeley.edu/deeprlcourse>
  - 说明: 最佳 RL 课程，机器人研究者开课，全程机器人语境——模仿学习 / 策略梯度 / actor-critic / model-based / offline RL。

### Part 2 — Interviews（面试）

- **Glassdoor robotics engineer interview questions**
  - 链接: <https://www.glassdoor.com/Interview/robotics-engineer-interview-questions-SRCH_KO0,17.htm>
  - 说明: 1,721 个面试问题，来自 877 家公司。

> 数据来源：原文章源于**How to become a Robotics Engineer in 6 months (RESOURCES)**，所有链接与价格均按原文保留，实际访问前建议自行验证。*

以上就是个人的理解，如有错误，多多指教！

大概如此，仅供参考！
