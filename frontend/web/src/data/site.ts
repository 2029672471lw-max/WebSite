/** 首页 6 个栏目卡片（原站 index.html 的 .topic-card）。 */
export interface TopicCardData {
  readonly title: string;
  readonly description: string;
  readonly to: string;
}

/** 首页「从产地到餐桌」下方的六宫格。 */
export const topics: readonly TopicCardData[] = [
  {
    title: '走进梨园',
    description: '走进平度云山镇撞上村，了解杨忠坚建园和教果农种梨的经历。',
    to: '/about',
  },
  {
    title: '臻选好梨',
    description: '认识秋月梨的成熟季、口感和挑选保存方法。',
    to: '/products',
  },
  {
    title: '科技种植',
    description: '看看水平网架、环境监测和采收分拣怎么配合。',
    to: '/growing',
  },
  {
    title: '报告与证书',
    description: '逐张查看梨园的资质、信用和荣誉证书。',
    to: '/certificates',
  },
  {
    title: '梨园动态',
    description: '从建园故事到集中采收，按年份读梨园和云山镇的新闻。',
    to: '/news',
  },
  {
    title: '联系我们',
    description: '查找撞上村的位置，打开地图。',
    to: '#contact',
  },
];

/** 「走进梨园」页的数字条（.stats）。 */
export interface StatItem {
  readonly value: string;
  readonly label: string;
}

export const stats: readonly StatItem[] = [
  { value: '2016', label: '年建园' },
  { value: '300', label: '亩种植基地' },
  { value: '10,000+', label: '亩带动扩种' },
];

/** 首页首屏（原站 .hero）。 */
export interface HeroContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly cover: { readonly src: string; readonly alt: string };
  readonly primaryCta: { readonly label: string; readonly to: string };
  readonly secondaryCta: { readonly label: string; readonly to: string };
}

export const hero: HeroContent = {
  eyebrow: '山东青岛 · 平度云山',
  title: '义信梨园',
  description:
    '云山镇撞上村的秋月梨，在一排排水平网架下长大。跟着果农的脚步，看看一颗梨从枝头到装箱要经过哪些工序。',
  cover: { src: '/images/pear-illustration.webp', alt: '绿叶之间枝头挂着金黄的梨' },
  primaryCta: { label: '认识秋月梨', to: '/products' },
  secondaryCta: { label: '走进梨园 →', to: '/about' },
};

/** 全站页脚（原站 footer#contact）。 */
export interface FooterContent {
  readonly eyebrow: string;
  readonly address: string;
  readonly mapLabel: string;
  readonly mapHref: string;
  readonly backToTopLabel: string;
  readonly backToTopHref: string;
}

export const footer: FooterContent = {
  eyebrow: '联系我们 · 义信梨园',
  address: '山东省青岛市平度市云山镇撞上村',
  mapLabel: '在高德地图查看村庄　↗',
  mapHref: 'https://uri.amap.com/search?keyword=平度市云山镇撞上村',
  backToTopLabel: '回到顶部 ↑',
  backToTopHref: '#top',
};

/** 站点名，用于拼 <title>。 */
export const siteName = '义信梨园';
