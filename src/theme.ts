export const FPS = 30;
export const DURATION_IN_FRAMES = 1140; // 38.0s @ 30fps
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const COLORS = {
  woodBase: '#4c2f16',
  woodMid: '#37200d',
  woodDark: '#1b0f06',
  paperCream: '#f3ebd8',
  paperWarm: '#e8dec5',
  paperCardboard: '#cfc3ab',
  paperCardboardSide: '#a99b82',
  paperCardboardTop: '#ded4be',
  navyCover: '#132b47',
  navyCoverDark: '#0b1b2e',
  goldFoil: '#d8a53c',
  goldLight: '#f2ca6b',
  inkDark: '#1c1510',
  inkMuted: '#5d5245',
  stampRed: '#d93829',
  // 5 signature tab/pillar accents matching the reference video
  green: '#1e7d5d',
  amber: '#d99126',
  coral: '#d94c26',
  blue: '#245aa8',
  purple: '#8c3178',
  // Backdrop coastal night palette
  skyTop: '#13313c',
  skyMid: '#1f515e',
  skyHorizon: '#4e7e7a',
  moonCream: '#f6ecc9',
  oceanDeep: '#193b4d',
  oceanMid: '#245268',
  mountainDark: '#1a2f38',
  mountainMid: '#2d4b52',
  cliffDark: '#232824',
};

export const FONT_SERIF =
  '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "SimSun", Georgia, serif';
export const FONT_SANS =
  '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif';
export const FONT_MONO =
  '"JetBrains Mono", "Cascadia Code", Consolas, monospace';

export interface PillarItem {
  id: string;
  label: string;
  color: string;
  icon: 'brain' | 'bolt' | 'eye' | 'code' | 'waves';
  side: 'left' | 'right';
}

export const PILLARS: PillarItem[] = [
  { id: 'reasoning', label: '深度推理', color: COLORS.green, icon: 'brain', side: 'left' },
  { id: 'speed', label: '极速响应', color: COLORS.amber, icon: 'bolt', side: 'right' },
  { id: 'multimodal', label: '原生多模态', color: COLORS.coral, icon: 'eye', side: 'left' },
  { id: 'agentic', label: '自主工程', color: COLORS.blue, icon: 'code', side: 'right' },
  { id: 'context', label: '超长上下文', color: COLORS.purple, icon: 'waves', side: 'left' },
];

export interface StagePanel {
  stage: string;
  latency: string;
  tag: string;
  tagColor: string;
  modality: string;
  theme: 'amber' | 'halftone' | 'pixel' | 'neon';
}

export const STAGE_PANELS: StagePanel[] = [
  {
    stage: '阶段 1',
    latency: '12ms',
    tag: '规划',
    tagColor: '#d99126',
    modality: '文本与代码',
    theme: 'amber',
  },
  {
    stage: '阶段 2',
    latency: '48ms',
    tag: '编码',
    tagColor: '#2c7fb8',
    modality: '图像与视觉',
    theme: 'halftone',
  },
  {
    stage: '阶段 3',
    latency: '120ms',
    tag: '调试',
    tagColor: '#1e7d5d',
    modality: '视频理解',
    theme: 'pixel',
  },
  {
    stage: '阶段 4',
    latency: '200ms',
    tag: '部署',
    tagColor: '#8c3178',
    modality: '音频与实时流',
    theme: 'neon',
  },
];

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export const SUBTITLES: SubtitleCue[] = [
  { start: 0,    end: 112,  text: '面对复杂任务，普通模型只给泛泛答案' },
  { start: 118,  end: 185,  text: '而 Neon 把能力拆解协同' },
  { start: 186,  end: 255,  text: '凝聚为多维立体智能引擎' },
  { start: 256,  end: 334,  text: '它会从五个维度同步展开' },
  { start: 336,  end: 420,  text: '首先是深度推理，构建全局逻辑' },
  { start: 421,  end: 493,  text: '毫秒级极速响应，拆解推进' },
  { start: 494,  end: 578,  text: '原生多模态融合，视听代码一体理解' },
  { start: 579,  end: 682,  text: '自主工程能力，规划编码部署一气呵成' },
  { start: 683,  end: 780,  text: '超长上下文记忆，让全局信息始终一致' },
  { start: 781,  end: 842,  text: '多维协同，往往能让模型' },
  { start: 843,  end: 912,  text: '产出远超平均的作品' },
  { start: 913,  end: 972,  text: '在算力不再稀缺的今天' },
  { start: 973,  end: 1037, text: '全栈架构意味着独特性' },
  { start: 1038, end: 1138, text: '也让 Gemini 4 Neon 脱颖而出' },
];
