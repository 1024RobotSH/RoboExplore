---
title: "02 MJCF模型构建"
description: "Mujoco模型构建"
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

MuJoCo 使用 MJCF（MuJoCo XML File Format）格式描述物理世界。MJCF 是一种基于 XML 的建模语言，通过标签定义刚体、关节、碰撞几何、执行器等组件。本课将带你从零开始构建你的第一个 MuJoCo 场景。

![模型描述文件](https://fastly.jsdelivr.net/gh/bucketio/img0@main/2026/07/29/1785308980099-8fa3da77-1b51-4e34-9063-6e9fbb09fe2f.png)

---

## MJCF 文件概述

MJCF 是 MuJoCo 的原生场景描述格式，文件扩展名为 `.xml`。每个 MJCF 文件的最外层标签都是 `<mujoco>`，内部按功能分为多个子标签：

- `<visual>` — 渲染相关的全局设置（光源、雾、天空盒等）
- `<asset>` — 资源定义（纹理、材质、网格等）
- `<worldbody>` — 物理世界的根节点，所有刚体和几何体都定义在这里
- `<actuator>` — 执行器（电机）定义
- `<sensor>` — 传感器定义
- `<keyframe>` — 关键帧定义

一个最简单的 MJCF 文件结构如下：

```xml
<mujoco model="模型名称">
  <visual>
    <!-- 渲染设置 -->
  </visual>
  <asset>
    <!-- 纹理和材质 -->
  </asset>
  <worldbody>
    <!-- 物理对象定义 -->
  </worldbody>
</mujoco>
```

`model` 属性是模型的标识名称，用于日志和错误提示。MuJoCo 推荐始终为每个模型命名。

---

## worldbody：物理世界根节点

`<worldbody>` 是整个物理场景的根容器。所有可见的、可碰撞的对象都必须定义在 `<worldbody>` 内部。MuJoCo 使用 **Z轴向上** 的坐标系约定：

- **X轴**：指向右侧
- **Y轴**：指向前方（屏幕内方向）
- **Z轴**：指向上方

这与许多工程软件（如 ROS）的约定一致。在世界坐标原点 `(0, 0, 0)` 处，通常放置一个地面平面。

```xml
<worldbody>
  <!-- 地面：z=0 处的一个无限大平面 -->
  <geom name="floor" size="0 0 0.05" type="plane"/>
  
  <!-- 光源 -->
  <light pos="0 0 3" dir="0 0 -1" directional="true"/>
</worldbody>
```

`worldbody` 内部可以直接放置 `<geom>`（几何体）、`<body>`（刚体）、`<light>`（光源）、`<camera>`（相机）等。

---

## body：定义刚体

`<body>` 标签定义一个刚体（rigid body）。刚体可以嵌套，子刚体的位置和姿态是相对于父刚体的局部坐标系定义的。

**重要属性：**

| 属性 | 说明 | 示例 |
|------|------|------|
| `name` | 刚体名称（可选但推荐） | `name="table"` |
| `pos` | 相对于父刚体的位置 (x, y, z) | `pos="0 0 0.5"` |
| `euler` | 欧拉角旋转 (roll, pitch, yaw) 单位：度 | `euler="0 0 45"` |
| `quat` | 四元数旋转 (w, x, y, z) | `quat="1 0 0 0"` |
| `axisangle` | 轴角旋转 (x, y, z, angle_deg) | `axisangle="0 0 1 90"` |

```xml
<!-- 父刚体：桌面 -->
<body name="table" pos="0 0 0.5">
  <geom type="box" size="0.5 0.5 0.05"/>
  
  <!-- 子刚体：桌面上的球，位置相对于桌面 -->
  <body name="ball" pos="0 0 0.1">
    <geom type="sphere" size="0.05"/>
  </body>
</body>
```

**刚体层级关系说明：**
- `table` 的绝对位置在世界坐标 `(0, 0, 0.5)`
- `ball` 是 `table` 的子刚体，其位置是相对于 `table` 的局部坐标。由于 `table` 在 z=0.5 且厚度 0.05，桌面顶面约在 z=0.525，所以 `ball` 的 pos="0 0 0.1" 使其初始位置略高于桌面，随后会在重力下落到桌面上。

注意：在 `worldbody` 直接下一级定义的 `<body>`，坐标系参照世界原点。

---

## geom：几何体

`<geom>` 定义刚体的视觉外观和碰撞形状。每个 `<body>` 可以包含一个或多个 `<geom>`。

**支持的几何类型（type）：**

| 类型 | size 参数 | 说明 |
|------|-----------|------|
| `plane` | `"x_size y_size 0.05"` | 无限大平面（前两个参数在MJCF >=2.0中已废弃，填0即可） |
| `sphere` | `"radius"` | 球体 |
| `box` | `"x_half y_half z_half"` | 立方体（半边长） |
| `cylinder` | `"radius half_height"` | 圆柱体 |
| `capsule` | `"radius half_height"` | 胶囊体（圆柱+两端半球） |
| `ellipsoid` | `"x_radius y_radius z_radius"` | 椭球体 |

**常用属性：**

| 属性 | 说明 | 示例 |
|------|------|------|
| `rgba` | 颜色 (r, g, b, a) 范围 0~1 | `rgba="0.8 0.2 0.2 1"` |
| `material` | 引用 `<asset>` 中定义的材质 | `material="groundplane"` |
| `mass` | 质量（kg），如不指定则由密度和体积自动计算 | `mass="1.0"` |
| `friction` | 摩擦系数 | `friction="0.5 0.005 0.0001"` |
| `contype` / `conaffinity` | 碰撞类型和碰撞亲和性，用于碰撞过滤 | `contype="1" conaffinity="1"` |

```xml
<!-- 红色球体 -->
<geom type="sphere" size="0.05" rgba="0.8 0.2 0.2 1"/>

<!-- 蓝色立方体 -->
<geom type="box" size="0.1 0.1 0.1" rgba="0.2 0.4 0.8 1"/>

<!-- 绿色圆柱 -->
<geom type="cylinder" size="0.05 0.1" rgba="0.2 0.8 0.3 1"/>

<!-- 使用材质的几何体 -->
<geom name="floor" size="0 0 0.05" type="plane" material="groundplane"/>
```

**重要提示：** `box` 和 `cylinder` 的 `size` 参数是半边长（half-size），所以 `size="0.1 0.1 0.1"` 的立方体实际边长是 `0.2 x 0.2 x 0.2`。

---

## joint：关节

`<joint>` 定义刚体之间的连接方式。关节必须定义在 `<body>` 内部，连接当前刚体和其父刚体。

**关节类型（type）：**

| 类型 | 自由度 | 说明 |
|------|--------|------|
| `free` | 6 DOF | 完全自由（平移+旋转），通常用于根刚体 |
| `ball` | 3 DOF | 球关节（3 个旋转自由度） |
| `hinge` | 1 DOF | 旋转关节（绕一个轴旋转） |
| `slide` | 1 DOF | 滑动关节（沿一个轴平移） |

**常用属性：**

| 属性 | 说明 | 示例 |
|------|------|------|
| `name` | 关节名称 | `name="shoulder_pan_joint"` |
| `type` | 关节类型 | `type="hinge"` |
| `axis` | 旋转/滑动轴（在父刚体坐标系中） | `axis="0 0 1"` |
| `pos` | 关节在父刚体中的位置 | `pos="0 0 0.5"` |
| `range` | 运动范围（弧度或米） | `range="-1.57 1.57"` |
| `limited` | 是否启用限位 | `limited="true"` |
| `damping` | 阻尼系数 | `damping="0.1"` |

```xml
<!-- 自由关节：刚体可以在空间中任意运动 -->
<body name="free_object" pos="0 0 1">
  <joint type="free"/>
  <geom type="sphere" size="0.1" rgba="0.8 0.2 0.8 1"/>
</body>

<!-- 旋转关节：绕 Z 轴旋转，限位 ±90 度 -->
<body name="door" pos="1 0 0.5">
  <joint name="hinge_joint" type="hinge" axis="0 0 1" range="-1.57 1.57" limited="true"/>
  <geom type="box" size="0.5 0.05 0.5" rgba="0.6 0.4 0.2 1"/>
</body>

<!-- 滑动关节：沿 X 轴平移，限位 0~0.5m -->
<body name="slider" pos="0 0 0.3">
  <joint name="slide_joint" type="slide" axis="1 0 0" range="0 0.5" limited="true"/>
  <geom type="box" size="0.1 0.1 0.05" rgba="0.3 0.7 0.7 1"/>
</body>
```

---

## actuator：执行器

`<actuator>` 标签定义驱动关节的电机/执行器。执行器与 `<worldbody>` 平级，通常写在 `worldbody` 之后。

**常用执行器类型：**

| 类型 | 说明 | 适用场景 |
|------|------|----------|
| `motor` | 通用电机（默认） | 大多数驱动场景 |
| `position` | 位置伺服电机 | 精确位置控制 |
| `velocity` | 速度伺服电机 | 速度控制 |
| `general` | 通用执行器 | 自定义力/力矩输出 |

**常用属性：**

| 属性 | 说明 | 示例 |
|------|------|------|
| `name` | 执行器名称 | `name="shoulder_motor"` |
| `joint` | 驱动的关节名称 | `joint="shoulder_pan_joint"` |
| `ctrlrange` | 控制范围 | `ctrlrange="-1 1"` |
| `forcerange` | 力/力矩输出范围 | `forcerange="-100 100"` |
| `kp` / `kv` | 位置/速度伺服增益，仅 `position`/`velocity` 类型 | `kp="100"` |
| `gear` | 传动比 | `gear="50"` |

```xml
<actuator>
  <!-- 位置伺服电机 -->
  <position name="joint1_motor" joint="joint_1" ctrlrange="-3.14 3.14"
            forcerange="-150 150" kp="100"/>

  <!-- 简单力矩电机 -->
  <motor name="joint2_motor" joint="joint_2" ctrlrange="-1 1"
         gear="50"/>
</actuator>
```

**关键概念：**
- `ctrlrange` 定义了控制信号的合法范围。在使用 `mj_data.ctrl` 发送控制指令时，MuJoCo 会自动钳制到此范围。
- `gear` 是传动比，实际施加的力 = ctrl * gear。
- `position` 类型执行器使用 `kp` 实现 PD 控制：力 = kp * (target_position - current_position) - kv * current_velocity。

---

## site：附着点与标记

`<site>` 是附加在刚体上的参考点/参考坐标系。它本身不参与物理仿真，常用于：
- 标记末端执行器位置（抓取点）
- 定义传感器安装位置
- 作为视觉标记（用 `rgba` 着色后会渲染为小球或小框）

**常用属性：**

| 属性 | 说明 | 示例 |
|------|------|------|
| `name` | Site 名称 | `name="grasp_point"` |
| `pos` | 在父刚体局部坐标系中的位置 | `pos="0 0 0.1"` |
| `size` | 渲染时的大小 | `size="0.01"` |
| `rgba` | 渲染颜色 | `rgba="1 0 0 1"` |
| `type` | 渲染形状 (sphere/box/cylinder) | `type="sphere"` |

```xml
<body name="tool_link" pos="0 0 0.8">
  <!-- 标记工具末端 -->
  <site name="tool_tip" pos="0 0 0.05" size="0.01" rgba="1 0 0 1" type="sphere"/>
  <geom type="cylinder" size="0.02 0.05" rgba="0.5 0.5 0.5 1"/>
</body>
```

在实践中，site 常用于机器人抓取任务 — 你可以通过 `mj_data.site_xpos` 获取 site 在世界坐标系中的位置，用于计算抓取点。

---

## camera 与 light：可视化元素

**Camera（相机）**

`<camera>` 定义渲染视点。可以定义多个相机，在 viewer 中按 `[` 和 `]` 切换。

```xml
<worldbody>
  <!-- 俯视相机 -->
  <camera name="top_view" pos="0 0 3" euler="0 0 0" mode="fixed"/>

  <!-- 45 度角观察相机 -->
  <camera name="angled_view" pos="2 -2 2" euler="45 0 45" mode="fixed"/>
</worldbody>
```

相机属性说明：

| 属性 | 说明 |
|------|------|
| `pos` | 相机位置 (x, y, z) |
| `euler` | 相机朝向（欧拉角，度） |
| `mode` | `"fixed"` 固定相机 / `"track"` 跟踪模式 / `"targetbody"` 跟踪刚体 |
| `fovy` | 垂直视场角（度），默认 45 |
| `target` | 跟踪模式下的目标点 |

**Light（光源）**

`<light>` 定义场景光源：

```xml
<worldbody>
  <!-- 方向光：模拟太阳光 -->
  <light name="sun" pos="0 0 3" dir="0 0 -1" directional="true"
         diffuse="0.8 0.8 0.8" specular="0.2 0.2 0.2"/>

  <!-- 点光源 -->
  <light name="spot" pos="2 2 2" directional="false"
         diffuse="0.5 0.5 0.5" attenuation="1 0 0.01"/>
</worldbody>
```

全局渲染设置在 `<visual>` 中：

```xml
<visual>
  <!-- 默认头灯光源 -->
  <headlight diffuse="0.6 0.6 0.6" ambient="0.1 0.1 0.1" specular="0 0 0"/>
  <!-- 大气雾效果 -->
  <rgba haze="0.15 0.25 0.35 1"/>
  <!-- 全局视角 -->
  <global azimuth="120" elevation="-20"/>
</visual>
```

---

## 整合运行：完整场景

将以上所有元素整合到一个完整的 MJCF 文件中。下面创建一个包含地面、桌子、球体、立方体和圆柱体的场景。

```xml
<mujoco model="full_scene">
  <visual>
    <headlight diffuse="0.6 0.6 0.6" ambient="0.1 0.1 0.1" specular="0 0 0"/>
    <rgba haze="0.15 0.25 0.35 1"/>
    <global azimuth="120" elevation="-20"/>
  </visual>

  <asset>
    <texture type="skybox" builtin="gradient" rgb1="0.3 0.5 0.7" rgb2="0 0 0"
             width="512" height="3072"/>
    <texture type="2d" name="groundplane" builtin="checker" mark="edge"
             rgb1="0.2 0.3 0.4" rgb2="0.1 0.2 0.3"
             markrgb="0.8 0.8 0.8" width="300" height="300"/>
    <material name="groundplane" texture="groundplane"
             texuniform="true" texrepeat="5 5" reflectance="0.2"/>
  </asset>

  <worldbody>
    <!-- 光源 -->
    <light name="sun" pos="0 0 3" dir="0 0 -1" directional="true"/>
    <light name="fill" pos="2 2 3" directional="false"
           diffuse="0.3 0.3 0.3" attenuation="0 0 0.01"/>

    <!-- 地面 -->
    <geom name="floor" size="0 0 0.05" type="plane" material="groundplane"/>

    <!-- 桌子 -->
    <body name="table" pos="0 0 0.5">
      <geom name="table_top" type="box" size="0.5 0.5 0.05" rgba="0.6 0.4 0.2 1"/>
    </body>

    <!-- 球体（带自由关节，会落到桌面上） -->
    <body name="ball" pos="0 0 1.2">
      <joint type="free"/>
      <geom name="ball_geom" type="sphere" size="0.08" rgba="0.9 0.1 0.1 1"/>
    </body>

    <!-- 立方体（带自由关节） -->
    <body name="block" pos="0.3 0.2 1.2">
      <joint type="free"/>
      <geom name="block_geom" type="box" size="0.06 0.06 0.06" rgba="0.1 0.3 0.9 1"/>
    </body>

    <!-- 固定相机 -->
    <camera name="overview" pos="2 -2 2" euler="45 0 45" mode="fixed"/>
  </worldbody>
</mujoco>
```

将此场景保存为 `full_scene.xml`，然后使用 Python 脚本加载运行：

```python
import mujoco
import mujoco.viewer
import time
from pathlib import Path

def main():
    xml_path = Path(__file__).parent / "scenes" / "full_scene.xml"
    model = mujoco.MjModel.from_xml_path(str(xml_path))
    data = mujoco.MjData(model)

    with mujoco.viewer.launch_passive(model, data) as viewer:
        while viewer.is_running():
            mujoco.mj_step(model, data)
            viewer.sync()
            time.sleep(0.001)

if __name__ == "__main__":
    main()
```

运行后，你会看到带重力仿真的 3D 场景，物体在重力作用下落到桌面上。

![完整场景](https://fastly.jsdelivr.net/gh/bucketio/img6@main/2026/07/29/1785309194725-31b616d1-ea69-4d99-ae73-71be16dc1384.png)

---

## 实战任务

主要是知道如何撰写xml文件，以及如何使用python加载运行。

比如官方例程，直接拷贝过来，就可以运行，
```xml
<mujoco>
  <worldbody>
    <light diffuse=".5 .5 .5" pos="0 0 3" dir="0 0 -1"/>
    <geom type="plane" size="1 1 0.1" rgba=".9 0 0 1"/>
    <body pos="0 0 1">
      <joint type="free"/>
      <geom type="box" size=".1 .2 .3" rgba="0 .9 0 1"/>
    </body>
  </worldbody>
</mujoco>
```

在conda环境终端，运行命令，

```bash
python -m mujoco.viewer --mjcf=./scenes/hello.xml
```
![官方示例1](https://fastly.jsdelivr.net/gh/bucketio/img15@main/2026/07/29/1785309076261-d5fc5a6e-b29a-41ea-94c4-dc6ca2a46bf1.png)

同样，运行官方的7自由度的示例，
```bash
python -m mujoco.viewer --mjcf=./scenes/example.xml
```

![官方示例2](https://fastly.jsdelivr.net/gh/bucketio/img5@main/2026/07/29/1785309131210-005ff48d-5c52-4ac1-816b-c13734b54587.png)

![示例动图](https://fastly.jsdelivr.net/gh/bucketio/img5@main/2026/07/29/1785309164595-8f669485-7e92-4413-8766-c80add1248c9.gif)

**提示：** 注意xml文件的路径即可，正确加载路径就行。

以上就是个人的理解，如有错误，多多指教！

大概如此，仅供参考！
