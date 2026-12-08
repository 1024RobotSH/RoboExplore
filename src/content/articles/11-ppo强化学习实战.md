---
title: "11 PPO强化学习实战"
description: "训练机械臂强化学习模型"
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

本课在前一课创建的Gymnasium 强化学习环境 `UR5eReachEnv` 的基础上[强化学习环境配置](/RoboExplore/articles/10-强化学习环境配置/)，使用Stable-Baselines3库中的 PPO（Proximal Policy Optimization）算法训练UR5e六自由度机械臂完成"到达目标点"任务。我们将学习算法配置、训练监控、模型评估与常见问题排查。

## Stable-Baselines3 简介

**什么是Stable-Baselines3？**

Stable-Baselines3（简称SB3）是一个基于 PyTorch 的强化学习算法库，提供了一系列可靠、经过充分测试的RL算法实现。它建立在OpenAI Gymnasium接口之上，与我们在上一节课中创建的 `UR5eReachEnv` 完全兼容。

![SB3简介](https://fastly.jsdelivr.net/gh/bucketio/img2@main/2026/09/02/1788336513748-079d4962-3dfd-42dc-85b3-b8779728bc41.png)

**SB3支持的算法：**

![SB3支持的算法](https://fastly.jsdelivr.net/gh/bucketio/img0@main/2026/09/02/1788336543769-50bcd1c9-d6c1-4b03-a39a-fe2df56b964d.png)

| 算法 | 类型 | 适用场景 |
|------|------|---------|
| PPO | On-Policy | 连续/离散控制，最通用的选择 |
| SAC | Off-Policy | 连续控制，采样效率高 |
| TD3 | Off-Policy | 连续控制，对超参数不敏感 |
| DQN | Off-Policy | 离散动作空间 |
| A2C | On-Policy | 连续/离散控制，比 PPO 简单但效果稍差 |
| DDPG | Off-Policy | 连续控制，较老的算法 |

**为什么选择 PPO？**

对于机械臂控制这类连续控制任务，PPO是目前工业界和学术界最广泛使用的算法之一。它稳定、易于调参，且在大多数连续控制基准测试中表现优异。

![PPO简介](https://fastly.jsdelivr.net/gh/bucketio/img8@main/2026/09/02/1788336564795-d9040a87-ce21-43a3-95bd-04bc09529299.png)

**安装：**

```bash
pip install stable-baselines3
pip install tensorboard   # 用于训练过程可视化
```

## PPO算法原理

**核心思想**

PPO是一种策略梯度（Policy Gradient）方法，其核心思想是：在更新策略时，限制新策略与旧策略之间的差异，避免"步子迈太大"导致训练崩溃。

**PPO-Clip目标函数：**

``` python
L(θ) = E[min(r_t(θ) * A_t, clip(r_t(θ), 1-ε, 1+ε) * A_t)]
```
![PPO-Clip目标函数](https://fastly.jsdelivr.net/gh/bucketio/img1@main/2026/09/02/1788336592028-e3e7edcb-a4c8-4686-9853-499f8b216024.png)

其中：
- `r_t(θ)` = 新策略概率 / 旧策略概率（概率比）
- `A_t` = 优势函数（Advantage Function），衡量某动作比平均水平好多少
- `ε` = clip 范围（通常 0.2），限制策略更新幅度

当 `r_t(θ)` 超出 `[1-ε, 1+ε]` 范围时，clip 操作阻止目标函数继续增长，从而限制更新步长。

**Actor-Critic架构：**

PPO使用Actor-Critic架构：

![Actor-Critic示意](https://fastly.jsdelivr.net/gh/bucketio/img4@main/2026/09/02/1788336629586-121c28ab-0add-40d8-b97a-ce4a0409037c.png)

- **Actor（策略网络）**：输入观测，输出动作分布（连续空间通常为高斯分布的均值）。对于UR5e，输入18维观测 → 输出6维动作（6 个关节的增量位置）。
- **Critic（价值网络）**：输入观测，输出状态价值V(s)的估计。用于计算优势函数A_t。

![Actor-Critic架构](https://fastly.jsdelivr.net/gh/bucketio/img2@main/2026/09/02/1788336652965-ea55360e-f5a2-4874-b924-592a32a9b993.png)

两个网络通常共享底层特征提取层（共享主干网络），在SB3的 `MlpPolicy` 中，Actor和Critic各有一个独立的MLP网络。

![Actor-Critic](https://fastly.jsdelivr.net/gh/bucketio/img15@main/2026/09/02/1788336672131-f3126999-bbca-437d-9ab3-dbfd12439349.png)

**PPO 训练流程：**

1. 使用当前策略与环境交互，收集N步的轨迹数据
2. 使用 Critic和GAE（Generalized Advantage Estimation）计算优势估计
3. 在收集的数据上进行多轮（n_epochs）小批量（batch_size）优化
4. 重复步骤 1-3，直到达到总训练步数

**为什么 PPO 适合机械臂控制：**

- 连续动作空间（6 个关节的连续角度增量）
- 高维观测（18 维，包含关节状态和末端位置）
- 需要稳定、平滑的控制策略
- PPO 的 clip 机制防止策略突变导致机械臂剧烈抖动

## 训练环境与超参数配置

**导入环境**

上次课创建的 `UR5eReachEnv` 位于 `Day10-强化学习环境/code/reach_env.py`，通过 `sys.path` 导入：

```python
import sys
from pathlib import Path

day10_path = Path(__file__).parent.parent.parent / "Day10-强化学习环境" / "code"
sys.path.insert(0, str(day10_path))

from reach_env import UR5eReachEnv
```

**环境接口回顾：**

| 属性 | 值 |
|------|-----|
| 观测空间 | Box(18,) = [qpos(6), qvel(6), ee_pos(3), target_pos(3)] |
| 动作空间 | Box(6,) = delta joint positions, 范围 [-0.1, 0.1] |
| 奖励函数 | 负距离 + 到达奖励 + 动作惩罚 |
| 最大步数 | 由环境定义 |

**PPO 超参数详解：**

| 参数 | 推荐值 | 含义 |
|------|--------|------|
| `learning_rate` | 3e-4 | 学习率。太大导致不稳定，太小收敛慢 |
| `n_steps` | 2048 | 每次策略更新前收集的步数。对于 50 步/episode 的任务，2048 步约等于 40 个 episode |
| `batch_size` | 64 | 小批量大小。每次梯度更新使用的样本数 |
| `n_epochs` | 10 | 每批数据上的训练轮数。10 是常用值，更多轮数可能过拟合 |
| `gamma` | 0.99 | 折扣因子。接近 1.0 意味着重视远期奖励 |
| `gae_lambda` | 0.95 | GAE λ 参数。控制偏差-方差的折衷 |
| `clip_range` | 0.2 | PPO clip 范围。标准值为 0.2 |
| `ent_coef` | 0.0 | 熵系数。增加探索，但设为 0 依赖其他探索机制 |
| `vf_coef` | 0.5 | 价值损失权重。0.5 是标准值 |
| `max_grad_norm` | 0.5 | 梯度裁剪。防止梯度爆炸 |

![相关参数定义](https://fastly.jsdelivr.net/gh/bucketio/img1@main/2026/09/02/1788336717123-0ed0f6f1-0b0a-4d4a-ac84-908d9e89c426.png)

**设备选择：**

```python
device="auto"  # 自动选择：有 CUDA 用 GPU，否则用 CPU
```

## 训练循环

**核心训练 API：**

```python
model = PPO("MlpPolicy", env, ...)
model.learn(
    total_timesteps=1_000_000,   # 总训练步数
    callback=[...],               # 回调函数列表
    progress_bar=True,            # 显示进度条
)
```

**训练步数的确定：**

对于本任务，推荐 1,000,000 步（1M steps）。换算：
- 每个episode最多50步（如果未提前终止）
- 每次更新收集2048步
- 总共约488次策略更新
- 约 20,000个episode

如果时间有限，100,000 步也可以获得初步结果。更多步数（3-5M）通常能获得更好的性能。

**Monitor包装器：**

```python
from stable_baselines3.common.monitor import Monitor

env = UR5eReachEnv()
env = Monitor(env)  # 记录 episode 长度和奖励
```

![Monitor](https://fastly.jsdelivr.net/gh/bucketio/img15@main/2026/09/02/1788336736771-7c7961f2-4272-46e8-8900-cb1ec7f0d030.png)

`Monitor` 包装器会记录每个 episode 的总奖励和步数，用于：
- 训练日志输出
- TensorBoard 可视化
- EvalCallback 评估

**回调函数：**

SB3 的回调机制允许在训练过程中插入自定义逻辑：

| 回调类型 | 功能 |
|----------|------|
| `CheckpointCallback` | 每隔 N 步保存模型 |
| `EvalCallback` | 定期在评估环境中测试模型 |
| `StopTrainingOnRewardThreshold` | 达到奖励阈值时提前停止 |
| 自定义回调 | 继承 `BaseCallback` 实现任意逻辑 |

```python
from stable_baselines3.common.callbacks import EvalCallback, CheckpointCallback

# 每 50000 步保存检查点
checkpoint_callback = CheckpointCallback(
    save_freq=50000,
    save_path="./ppo_models/",
    name_prefix="ur5e_ppo",
)

# 每 10000 步评估一次
eval_callback = EvalCallback(
    eval_env,
    best_model_save_path="./ppo_models/best/",
    log_path="./ppo_logs/",
    eval_freq=10000,
    n_eval_episodes=5,
    deterministic=True,
)
```

## TensorBoard监控

**启动TensorBoard：**

训练会在 `tensorboard_log` 指定的目录下生成日志文件。在另一个终端中启动：

```bash
tensorboard --logdir ./ppo_ur5e_tensorboard/
```
![TensorBoard](https://fastly.jsdelivr.net/gh/bucketio/img9@main/2026/09/02/1788336762019-25f8c7d7-be62-4490-b063-1b8fd2437766.png)

然后在浏览器中打开 
`http://localhost:6006`。

**关键指标解读：**

| 指标 | 含义 | 理想趋势 |
|------|------|---------|
| `rollout/ep_rew_mean` | 最近 100 个 episode 的平均总奖励 | 持续上升 |
| `rollout/ep_len_mean` | 最近 100 个 episode 的平均步数 | 稳定或下降（更快到达目标） |
| `train/value_loss` | 价值网络损失 | 下降并趋于稳定 |
| `train/policy_gradient_loss` | 策略梯度损失 | 波动但总体平稳 |
| `train/approx_kl` | 新旧策略的 KL 散度 | 保持在较低水平（<0.01） |
| `train/clip_fraction` | 被 clip 的样本比例 | 约 0.1-0.3 |
| `train/explained_variance` | 价值函数对回报的解释程度 | 接近 1.0（>0.8 算良好） |
| `eval/mean_reward` | 评估 episode 的平均奖励（来自 EvalCallback） | 持续上升 |

**诊断规则：**

- `ep_rew_mean` 不上升 → 学习率可能太小或奖励函数设计有问题
- `approx_kl` 持续过高（>0.02）→ 学习率可能太大
- `clip_fraction` 接近 1.0 → clip_range 可能太小
- `value_loss` 发散 → 降低学习率或调整 vf_coef
- `explained_variance` < 0.5 → 价值网络欠拟合，增加 n_epochs 或提高 vf_coef

## 模型保存与加载

**保存模型：**

```python
# 保存训练中的模型
model.save("./ppo_models/ur5e_ppo_50000_steps")

# 保存训练完成的最终模型
model.save("./ppo_models/ur5e_ppo_final")
```

SB3 会将模型保存为一个 `.zip` 文件，包含：
- 策略网络参数
- 价值网络参数
- 优化器状态（可从断点恢复训练）
- 超参数配置

**加载模型：**

```python
from stable_baselines3 import PPO

# 加载已训练的模型
model = PPO.load("./ppo_models/ur5e_ppo_final")

# 直接用于推理
action, _states = model.predict(observation, deterministic=True)
```

**从检查点恢复训练：**

```python
# 加载模型，继续训练
model = PPO.load("./ppo_models/ur5e_ppo_50000_steps", env=env)
model.learn(total_timesteps=500000)  # 继续训练 500k 步
```

**检查点管理建议：**

| 策略 | 说明 |
|------|------|
| 定期保存 | 每 50000 步保存一次，防止训练中断丢失进度 |
| 最佳模型 | EvalCallback 自动保存评估奖励最高的模型 |
| 版本命名 | 使用步数或日期作为后缀，如 `ur5e_ppo_v2_20260728` |
| 日志关联 | 保存路径与 TensorBoard 日志目录对应，方便回溯 |

## 模型评估

**评估指标：**

训练完成后，需要在多个随机目标上评估模型的泛化能力：

1. **成功率**：末端执行器距离目标 < 2cm 的 episode 比例。目标 > 90%
2. **平均距离**：所有 episode 最终距离的平均值
3. **平均奖励**：所有 episode 总奖励的平均值
4. **平均步数**：到达目标所需的平均步数

**确定性推理：**

评估时应使用确定性策略（`deterministic=True`），即直接输出均值，不加随机噪声：

```python
action, _states = model.predict(obs, deterministic=True)
```

**评估脚本结构：**

```python
for ep in range(n_episodes):
    obs, info = env.reset()
    for step in range(env.max_steps):
        action, _states = model.predict(obs, deterministic=True)
        obs, reward, terminated, truncated, info = env.step(action)
        if terminated or truncated:
            break
    # 记录结果
```

**可视化评估：**

可以在评估时临时开启渲染，观察机械臂的运动轨迹：

```python
env = UR5eReachEnv()
env.unwrapped.render_mode = "human"  # 如果环境支持
# 或者慢放运行，观察每个 step 的动作
```

## MuJoCo Viewer可视化评估

除了传统的数值评估，这次课还提供了 MuJoCo Viewer可视化模式，让你能够直观地观察训练好的策略如何控制机械臂运动。

**使用 `01_train_ppo.py --view` 观察策略：**

训练完成后，可以直接在 MuJoCo Viewer中查看模型的表现：

```bash
cd Day11-PPO强化学习/code
python 01_train_ppo.py --view
```

![开始训练](https://fastly.jsdelivr.net/gh/bucketio/img2@main/2026/09/02/1788336815590-cf3515b8-3aab-4e40-aab1-366d78462865.png)

![训练过程数据](https://fastly.jsdelivr.net/gh/bucketio/img8@main/2026/09/02/1788336830512-cba2ff58-b4b8-47ab-ac38-7c2a0dfef3b1.png)

![训练完成后展示](https://fastly.jsdelivr.net/gh/bucketio/img15@main/2026/09/02/1788336846936-914d9360-332c-442a-b07c-b8ba815351b6.png)

启动TensorBoard 查看训练曲线:

![训练曲线](https://fastly.jsdelivr.net/gh/bucketio/img17@main/2026/09/02/1788336866752-f0fb20a5-5b34-466d-8871-55e991dda7f2.png)

这个命令会：
1. 自动搜索已训练的模型文件（最终模型 → 最佳模型 → 检查点）
2. 如果找到模型，加载并在 MuJoCo Viewer中启动
3. 持续运行episode，展示PPO策略如何控制机械臂到达随机目标点
4. 控制台中实时显示：
   - 目标位置
   - 末端执行器当前位置
   - 距离信息
   - 每个episode的成功/超时状态
   - 累计成功率
5. 关闭Viewer窗口退出

如果未找到模型文件，脚本会打印帮助信息，提示先运行训练。

**使用 `02_evaluate.py --view` 可视化评估：**

评估脚本同样支持 Viewer 模式：

```bash
python 02_evaluate.py --view               # 默认 20 个 episode
python 02_evaluate.py --view --episodes 10 # 自定义 episode 数量
```

在 Viewer模式下，评估流程为：
1. 启动 MuJoCo Viewer，显示机械臂模型
2. 运行指定数量的评估 episode，每个episode使用不同的随机目标
3. 每个 episode 结束后在控制台显示：
   - EE 位置 vs 目标位置
   - 最终距离和奖励
   - 运行中的累计成功率
4. 所有 episode 完成后打印完整统计报告（成功率、距离分布、性能评级）
5. Viewer 保持打开，关闭窗口退出

**Viewer实现模式：**

这次课的MuJoCo Viewer使用"Viewer包裹Gymnasium环境"的模式：

```python
import mujoco.viewer

# 1. 创建环境（获取 model 和 data）
env = UR5eReachEnv()

# 2. 从环境中取出 MuJoCo 模型和数据
model = env.model
data = env.data

# 3. 启动被动 Viewer（只渲染，不推进物理）
viewer = mujoco.viewer.launch_passive(model, data)

# 4. 在 Viewer 循环中运行策略
obs, _ = env.reset()
while viewer.is_running():
    action, _ = model.predict(obs, deterministic=True)
    obs, reward, terminated, truncated, info = env.step(action)
    viewer.sync()  # 同步 Viewer 显示
    if terminated or truncated:
        obs, _ = env.reset()
```

关键设计决策：
- `launch_passive`：Viewer 只负责渲染，不推进物理仿真。物理由 `env.step()` 内部的 `mujoco.mj_step()` 推进。
- `viewer.sync()`：每次 step 后同步 Viewer，显示更新后的机械臂姿态。
- `viewer.is_running()`：检查用户是否关闭了窗口，用于安全退出循环。
- `show_left_ui=False, show_right_ui=False`：隐藏 MuJoCo 默认 UI，保持画面简洁。

**与 headless 评估的区别：**

| 特性 | headless 模式 | Viewer 模式 |
|------|-------------|------------|
| 渲染 | 无 | 实时 3D 渲染 |
| 速度 | 快（纯计算） | 受渲染帧率限制 |
| 适用场景 | 批量评估、CI/CD | 调试、演示、教学 |
| 输出 | 数值报告 | 视觉 + 数值报告 |

## 常见问题与排查

**问题 1：训练不收敛，reward不上升**

| 可能原因 | 解决方法 |
|----------|---------|
| 学习率太大 | 尝试 1e-4 或 5e-5 |
| 学习率太小 | 尝试 1e-3 并减小 n_steps |
| 奖励尺度不对 | 检查 reward 是否在合理范围（如 [-10, 10]）|
| 观测未归一化 | 使用 `VecNormalize` 包装器 |
| 网络容量不足 | 增大 `policy_kwargs=dict(net_arch=[256, 256])` |

**问题 2：探索不足，策略过早收敛到次优解**

| 可能原因 | 解决方法 |
|----------|---------|
| ent_coef=0，无熵正则 | 设置 `ent_coef=0.01` 并随时间衰减 |
| 动作空间太小 | 增大动作范围 |
| 目标采样范围不够 | 增大目标随机范围 |

**问题 3：动作抖动，控制不平滑**

| 可能原因 | 解决方法 |
|----------|---------|
| 动作空间范围太大 | 减小 delta_qpos 范围 |
| 训练不足 | 增加训练步数 |
| 网络太深导致过拟合 | 减小网络层数 |
| 缺少动作惩罚 | 在奖励函数中增加平滑性惩罚项 |

**问题 4：评估时性能远差于训练时**

| 可能原因 | 解决方法 |
|----------|---------|
| 过拟合到训练分布 | 增加目标随机范围，使用更多样的初始状态 |
| 使用了随机策略评估 | 确保 `deterministic=True` |
| 环境随机种子固定 | 确保每次 reset 的目标是不同的 |

**通用调试技巧：**

1. **从小规模开始**：先用 10000 步快速验证 pipeline 是否正常
2. **检查数据尺度**：确保观测各维度数值范围差异不大（归一化的重要性）
3. **简化问题**：先用固定的单一目标训练，验证算法是否有效
4. **对比基线**：使用纯随机策略作为性能下界——一个好的策略应远好于随机
5. **奖励曲线监控**：如果曲线持续振荡不上升，通常是学习率或奖励函数的问题

## 实践任务

1. 安装依赖：`pip install stable-baselines3 tensorboard`
2. 确保上次课的 `reach_env.py` 可正常导入
3. 运行训练脚本：`cd Day11-PPO强化学习/code && python 01_train_ppo.py`
4. 在另一个终端启动 TensorBoard 监控训练过程
5. 训练完成后，运行评估脚本：`python 02_evaluate.py`
6. 目标：在 1M 训练步数后，成功率 > 80%
7. 运行 `python 01_train_ppo.py --view`，在 MuJoCo Viewer 中观察训练好的策略
8. 运行 `python 02_evaluate.py --view`，在 Viewer 中观察完整评估过程并查看实时统计

**进阶挑战：**

- 调整超参数（学习率、n_steps、网络结构），对比不同配置的效果
- 尝试 SAC 算法替换 PPO，比较两者在相同步数下的性能
- 修改奖励函数，加入"到达时间"惩罚，训练更快到达目标的策略
- 使用 `VecNormalize` 包装观测，提升训练稳定性
- 在 Day12 的综合平台中集成训练好的 PPO 模型
- 在 `02_evaluate.py --view` 中尝试自定义 `--episodes` 参数进行不同规模的评估
- 对比 headless 评估和 Viewer 评估的速度差异，理解渲染开销

以上就是个人的理解，如有错误，多多指教！

大概如此，仅供参考！