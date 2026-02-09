import { ComparisonItem, ColorPalette } from './types';

export const FULL_REPORT_TEXT = `
2025-2026年美国吊灯演变趋势深度研究报告
行业综述与市场范式转移: 在2025至2026年的周期内，美国室内照明市场，尤其是吊灯（Chandelier）细分领域，正在经历一场从“功能性工具”向“空间情感资产”的深刻变革。约91%的美国房主认为高质量的照明设计是家居整体审美不可或缺的组成部分，而高达75%的受访者将其视为装修决策中的首要因素。
设计美学的演进: 吊灯设计的视觉语言在2026年实现了从几何严谨性向流体叙事性的全面飞跃。被称为“情感极简主义”（Emotional Minimalism）的新流派崛起。设计不再追求完美的对称，而是拥抱自然界中的不规则性。
材质的叙事: 手工吹制玻璃在2026年重新夺回了高端照明市场的王座。每一件作品中的细微气泡、波纹或厚薄不均都被视为其独特身份的象征。生物亲和设计已从简单的绿色植物引入演变为更深层次的材质集成，如雪花石膏、胡桃木。
技术革命: 2026年的智能吊灯集成了AIoT技术，具备了实时感知、学习与决策的能力。“以人为本的照明”（HCL）成为标准，支持动态色温调节以适应生理节律。
色彩与表面处理: 2026年的色彩美学是对大自然的致敬。陈年黄铜、香槟金、软铁与炭黑统治市场。大地色系如粘土色、深森林绿、烟熏琥珀大受欢迎。
空间功能的演化: 吊灯打破传统界限，成为厨房岛台的“空间皇冠”，进入卫浴空间打造“度假村感”，并延伸至户外空间。
`;

export const COMPARISON_DATA: ComparisonItem[] = [
  {
    attribute: "形状逻辑 (Shape Logic)",
    past: "刚性几何、重复对称、直线型",
    future: "流体有机、不对称性、生物形态",
    reason: "缓解心理压力，追求自然连接"
  },
  {
    attribute: "视觉重量 (Visual Weight)",
    past: "沉重的金属框架、工业存在感",
    future: "轻盈、漂浮、细线结构与透明感",
    reason: "现代开放式布局对视野通透性的需求"
  },
  {
    attribute: "设计核心 (Core Design)",
    past: "形式服从功能 (Utility)",
    future: "形式承载情感 (Amenity)",
    reason: "住宅作为放松疗愈场所的社会功能转变"
  },
  {
    attribute: "艺术角色 (Artistic Role)",
    past: "辅助装饰、任务光源",
    future: "空间锚点、功能性艺术品",
    reason: "个性化表达与“多巴胺装饰”潮流"
  }
];

export const COLORS: ColorPalette[] = [
  { name: "Clay / Terracotta", hex: "#b66a50", description: "温暖、质朴、手工感" },
  { name: "Deep Forest Green", hex: "#2d4a3e", description: "宁静、深邃、自然呼应" },
  { name: "Smoked Amber", hex: "#dfb982", description: "怀旧、温馨、过滤光线" },
  { name: "Mushroom Taupe", hex: "#b2aba0", description: "高级感中性调、背景色" },
  { name: "Soft Charcoal", hex: "#36454F", description: "柔和消光、无侵略性" },
];

export const STATISTICS_DATA = [
  { name: "重视照明设计的房主", value: 91, fill: "#b66a50" },
  { name: "作为首要装修因素", value: 75, fill: "#dfb982" },
  { name: "展厅客流增长", value: 25, fill: "#2d4a3e" },
];
