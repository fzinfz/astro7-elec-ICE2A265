export interface LessonItem {
  id: string;
  step: number;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  zone: 'overview' | 'hot' | 'isolation' | 'cold' | 'practice';
  zoneLabel: string;
  components: string[];
  voltageHint: string;
}

export const LESSONS: LessonItem[] = [
  {
    id: 'overview',
    step: 0,
    slug: 'index',
    href: '/',
    title: '反激式开关电源全景与能量流向',
    shortTitle: '全景总览与纠偏',
    subtitle: '220VAC → 310VDC → 高频反激 → 低压直流，一图看懂全板分区与核心纠偏',
    zone: 'overview',
    zoneLabel: '全板总览',
    components: ['整机框图', '热地/冷地隔离带', '五大功能区', '原理勘误汇总'],
    voltageHint: '220VAC / 310VDC / 低压DC',
  },
  {
    id: 'emi',
    step: 1,
    slug: 'emi-protection',
    href: '/emi-protection',
    title: '输入保护与 EMI 滤波',
    shortTitle: '1. 输入保护与 EMI',
    subtitle: '保险丝、压敏电阻、NTC、共模电感与 X/Y 安规电容的防雷抗干扰防线',
    zone: 'hot',
    zoneLabel: '初级高压输入区',
    components: ['保险丝 F1', '蓝色压敏电阻 MOV', 'NTC 热敏电阻', '黄色共模电感', 'X/Y 安规电容'],
    voltageHint: '220VAC (峰值 311V)',
  },
  {
    id: 'rectifier',
    step: 2,
    slug: 'rectifier-filter',
    href: '/rectifier-filter',
    title: '全波桥式整流与 310V 高压滤波',
    shortTitle: '2. 整流与 310V 滤波',
    subtitle: '交流变脉动直流、400V+ 大电解电容平滑原理、纹波分析与安全放电规范',
    zone: 'hot',
    zoneLabel: '初级高压直流区',
    components: ['4脚整流桥 BD1', '400V/450V 主滤波电解电容', '放电水泥电阻'],
    voltageHint: '~310VDC (热地参考)',
  },
  {
    id: 'flyback',
    step: 3,
    slug: 'flyback-ice2a265',
    href: '/flyback-ice2a265',
    title: '核心反激变换（ICE2A265 + 变压器 + RCD）',
    shortTitle: '3. 反激核心与 RCD',
    subtitle: '耦合电感储能/释能机制、ICE2A265 DIP-8 逐脚解析、辅助绕组供电与漏感吸收',
    zone: 'hot',
    zoneLabel: '初级高频开关区',
    components: ['ICE2A265 (DIP-8)', 'MKB28-838 高频变压器', 'RCD 尖峰吸收', '辅助绕组供电'],
    voltageHint: 'Drain 脉冲 450V–600V+',
  },
  {
    id: 'secondary',
    step: 4,
    slug: 'secondary-rectification',
    href: '/secondary-rectification',
    title: '次级整流（肖特基 vs 快恢复）与 CLC 滤波',
    shortTitle: '4. 次级整流与滤波',
    subtitle: '彻底分清肖特基与快恢复二极管、CLC π型滤波抑纹波、电解电容 ESR 老化故障',
    zone: 'cold',
    zoneLabel: '次级低压输出区',
    components: ['散热片肖特基二极管', '高频低阻电解电容', '滤波电感 (CLC)', 'DC 输出插座'],
    voltageHint: '5V / 12V / 24V DC (冷地)',
  },
  {
    id: 'feedback',
    step: 5,
    slug: 'feedback-regulation',
    href: '/feedback-regulation',
    title: 'TL431 + 光耦反馈稳压与保护环路',
    shortTitle: '5. 反馈稳压与保护',
    subtitle: '跨隔离带负反馈控制逻辑（FB 拉低减占空比）、轻载降频至 21.5kHz 与多重保护',
    zone: 'isolation',
    zoneLabel: '跨隔离反馈区',
    components: ['TL431 基准源', 'PC817 线性光耦', '采样分压电阻', 'ICE2A265 FB/SoftS'],
    voltageHint: '2.5V 基准 / FB ~1.5–4.5V',
  },
  {
    id: 'diagnostics',
    step: 6,
    slug: 'safety-diagnostics',
    href: '/safety-diagnostics',
    title: '热冷地安全规范与万用表维修实战台',
    shortTitle: '6. 维修实战演练台',
    subtitle: '串灯泡防炸机法、热地与冷地隔离测量、5 大真实故障案例交互排故',
    zone: 'practice',
    zoneLabel: '综合维修实操',
    components: ['数字万用表模拟器', '串灯限流测试', '5大典型故障案例'],
    voltageHint: '热地/冷地严格区分',
  },
];

export interface CorrectionItem {
  topic: string;
  originalNote: string;
  correctedFact: string;
  repairImpact: string;
  linkHref: string;
}

export const CORRECTIONS: CorrectionItem[] = [
  {
    topic: '1. 保险丝与压敏电阻的先后顺序',
    originalNote: '原文：“市电进入后，先由压敏电阻吸收高压尖峰”',
    correctedFact: '保险丝必须串联在最前端，压敏电阻（MOV）并联在保险丝之后。遭遇雷击或持续过压时 MOV 击穿短路，依靠前端保险丝迅速熔断切断电源。',
    repairImpact: '维修发现保险丝熔断发黑时，不可直接换新保险或短接通电，必须先测量压敏电阻与整流桥是否已击穿短路。',
    linkHref: '/emi-protection',
  },
  {
    topic: '2. “小瓷片电容”与安规电容（X/Y 电容）的区分',
    originalNote: '原文：“共模电感配合安规电容（图中小瓷片电容）组成 EMI 滤波器”',
    correctedFact: '跨接在火线 L 与零线 N 之间的黄色/灰色方形薄膜电容是 X 电容（抑制差模干扰）；跨接在初级与次级/地之间的蓝色高压圆片电容才是 Y 电容（抑制共模干扰）。普通低压瓷片电容绝不能替代安规电容！',
    repairImpact: 'Y 电容漏电会导致外壳麻手或次级带感应电；代换必须使用标有 Y1/Y2（耐压 250VAC~400VAC 安规认证）的专用电容。',
    linkHref: '/emi-protection',
  },
  {
    topic: '3. 变压器反激工作时的“辅助绕组”与 RCD 吸收对象',
    originalNote: '原文仅提到“次级二极管导通释放给输出端”，未区分主磁通与漏感',
    correctedFact: 'MOS 管关断时，不仅次级绕组释放能量，初级侧的【辅助绕组（VCC 绕组）】也同步整流为 ICE2A265 第 7 脚供电。此外，RCD 吸收的是初级【漏感】产生的高压尖峰，且其中二极管必须为快恢复型（如 FR107），绝不能用普通 1N4007。',
    repairImpact: '辅助绕组二极管或 VCC 滤波小电容失效是电源“打嗝/反复重启”的头号元凶；RCD 错用普通 1N4007 会导致芯片反复击穿炸裂。',
    linkHref: '/flyback-ice2a265',
  },
  {
    topic: '4. 肖特基二极管 ≠ 快恢复二极管，且滤波常为 CLC π 型',
    originalNote: '原文：“黑色散热片上的肖特基二极管（快恢复，用于次级整流）”及“LC滤波”',
    correctedFact: '肖特基二极管（金属-半导体势垒，压降仅 0.3~0.5V，耐压通常 ≤200V）与快恢复二极管（PN 结，压降约 0.9~1.3V，耐压可达 1000V）是两类不同器件。低压大电流次级优先用肖特基以降低发热。次级滤波多为“电容-电感-电容”组成的 CLC（π型）滤波。',
    repairImpact: '低压输出若误用普通二极管会严重发烫烧毁；次级电解电容鼓包或 ESR 升高会导致输出纹波暴增、带载掉电。',
    linkHref: '/secondary-rectification',
  },
  {
    topic: '5. ICE2A265 的 FB 负反馈极性与轻载降频限值',
    originalNote: '原文：“负载变重/电压跌落，光耦导通度变化，信号传回 FB 增大占空比”',
    correctedFact: '精确逻辑为负向拉低控制：电压跌落 → TL431 导通减弱 → 光耦电流减小 → ICE2A265 的 2 脚 FB 内部上拉使其电压【升高】→ 占空比增大（最高约 72%）。空载/轻载时 FB 电压降低，频率从 100kHz 线性降至最低约 21.5kHz（避开 20Hz–20kHz 人耳听觉区防止啸叫）。',
    repairImpact: '若光耦开路或无反馈，FB 电压被内部拉高，芯片进入最大占空比导致输出电压失控飙升甚至触发过压保护（OVP）。',
    linkHref: '/feedback-regulation',
  },
];
