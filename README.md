## 交互式反激式（Flyback）开关电源维修学习中文网站
共 7 个独立页面（1 个全景总览纠偏页 + 6 个技术知识点专页），支持 `localStorage` 学习进度追踪与交互仿真实验。

网站： https://flyback.relec.tech/

### 一、页面结构与交互实验内容（每个技术知识点 1 页）

1. **全景总览与纠偏** — [index.astro](src/pages/index.astro) & [BoardDiagram.astro](src/components/BoardDiagram.astro)
   - 对应实板的交互式 SVG 电路板分区图（输入/EMI、黑色 4 脚整流桥与银顶 400V+ 大电容、黄色 `MKB28-838` 变压器与 `ICE2A265`、黑色散热片肖特基与白插座、光耦与 `TL431`），支持播放能量流动画与高亮“热地/冷地”安规隔离带。
2. **知识点 1：输入保护与 EMI 滤波** — [emi-protection.astro](src/pages/emi-protection.astro)
   - Canvas 示波器实时对比正常 220VAC、高频共模/差模噪声抑制、1200V 雷击浪涌下压敏电阻（MOV）钳位与保险丝熔断联动状态。
3. **知识点 2：全波桥式整流与 310V 高压滤波** — [rectifier-filter.astro](src/pages/rectifier-filter.astro)
   - 交流输入/电容容值/负载功率可调的 310V 纹波示波器仿真（含单臂半波故障、电容失容故障）+ 4 脚整流桥二极管档万用表交互测判仪。
4. **知识点 3：核心反激变换（ICE2A265 + 变压器 + RCD 吸收）** — [flyback-ice2a265.astro](src/pages/flyback-ice2a265.astro)
   - 占空比与漏感可调的 $V_{DS}$ / $I_p$ / $I_s$ 波形仿真（对比 RCD 吸收开启/失效时是否突破 650V CoolMOS 耐压红线），以及 `ICE2A265`（DIP-8）逐脚点击电压与故障速查仪。
5. **知识点 4：次级整流（肖特基 vs 快恢复）与 CLC 滤波** — [secondary-rectification.astro](src/pages/secondary-rectification.astro)
   - 100kHz 下肖特基（MBR20100）、快恢复（HER204）与普通工频管（1N4007）反向恢复拖尾尖峰与功耗对比实验，以及次级电解电容 ESR 老化对输出纹波的影响仿真。
6. **知识点 5：TL431 + 光耦反馈稳压与保护环路** — [feedback-regulation.astro](src/pages/feedback-regulation.astro)
   - 负载电流、采样分压偏移调节及“光耦开路 / TL431 击穿”故障注入，实时观测 `Vout`、`Vref`、`I_LED`、`V_FB`、PWM 占空比（最高 72%）及轻载降频（100kHz → 最低 ~21.5kHz）变化。
7. **知识点 6：热冷地安全规范与万用表维修实战台** — [safety-diagnostics.astro](src/pages/safety-diagnostics.astro)
   - 涵盖 400V 电容安全放电、串联白炽灯防炸机法、5 大真实维修案例（保险炸黑、VCC 打嗝重启、空载正常带载掉电、光耦开路过压飙升、RCD 失效二次炸管），支持切换电阻/二极管/DC 电压档及“热地/冷地”黑表笔参考地进行模拟测量与排故诊断。

---

### 二、已自动修正的原笔记技术细节（汇总于 [curriculum.ts](src/data/curriculum.ts)）

1. **保险丝与压敏电阻顺序**：市电须**先经过保险丝 F1，后并联压敏电阻 MOV**，防止 MOV 击穿短路时直接炸毁前级铜箔或引起空开跳闸。
2. **“小瓷片电容”精确区分**：跨接初/次级安规隔离带的蓝色圆片是 **Y 安规电容**（抑制共模），跨接 L-N 的方形薄膜是 **X 电容**（抑制差模），普通低压瓷片电容绝不能替代安规电容。
3. **辅助绕组与 RCD 吸收细节**：MOS 关断时，除次级绕组释能外，初级侧**辅助绕组（VCC 绕组）**也同步整流供 `ICE2A265` 第 7 脚维持工作（UVLO 约 13.5V 开启 / 8.5V 关断）；RCD 吸收的是初级**漏感尖峰**，其中二极管必须用快恢复型（如 FR107），严禁误用 1N4007。
4. **肖特基 ≠ 快恢复，且次级常见 CLC 滤波**：`肖特基二极管`（低正向压降 0.3–0.55V、低耐压）与`快恢复二极管`（高耐压、压降 0.9–1.3V）物理结构不同，低压大电流次级整流优先用肖特基；次级多为 `电容—电感—电容` 组成的 **CLC（π 型）滤波**。
5. **FB 引脚负向拉低控制逻辑与降频下限**：`ICE2A265` 第 2 脚 FB 为“电压越低占空比越小，光耦开路导致 FB 被内部拉高而满占空比输出过压”；轻载降频最低钳位在约 **21.5kHz**，处于 20Hz–20kHz 人耳听觉上限之上以避免啸叫。

---

### 三、构建与校验结果
如需本地启动预览，可运行 `npm run dev` 或按项目 [AGENTS.md](AGENTS.md) 中的后台命令启动服务。