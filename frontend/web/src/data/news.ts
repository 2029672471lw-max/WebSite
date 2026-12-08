/** 一条媒体报道（原站 news.html 的 article，共 5 条）。 */
export interface NewsItem {
  readonly id: string;
  /** 原站 <small> 里的「媒体 · 日期」。 */
  readonly source: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
}

/** 顺序与原站完全一致（由新到旧）。 */
export const newsItems: readonly NewsItem[] = [
  {
    id: 'qingdao-daily-2026-09-21',
    source: '青岛日报 · 2026 年 9 月 21 日',
    title: '平度义信秋月梨：集中采收正当时',
    summary:
      '义信基地进入集中采收期，果农在网架下摘梨装筐，随后分拣、装车。文章还介绍了基地怎样把侧枝固定在网架上。',
    href: 'https://epaper.qingdaonews.com/qdrb/html/2026-09/21/content_144594_3858749.htm',
  },
  {
    id: 'qingdaonews-2025-09-29',
    source: '青岛新闻网 · 2025 年 9 月 29 日',
    title: '平度：金秋迎佳节，税惠助团圆',
    summary: '从云山镇和旧店镇的秋收现场，了解当地秋月梨种植和销售旺季。',
    href: 'https://news.qingdaonews.com/wap/2025-09/29/content_23692066.htm',
  },
  {
    id: 'qingdao-daily-2024-01-20',
    source: '青岛日报 · 2024 年 1 月 20 日',
    title: '以主题教育成果赋能乡村全面振兴',
    summary: '文章走进撞上村的草莓大棚，记录农业技术人员怎样给种植户讲解水肥管理和病虫害防治。',
    href: 'https://epaper.qingdaonews.com/qdrb/html/2024-01/20/content_144590_279574.htm',
  },
  {
    id: 'bandao-2023-09-22',
    source: '半岛新闻 · 2023 年 9 月 22 日',
    title: '秋梨挂满枝头，果农甜到心头',
    summary: '从义信种植基地的网架、水肥管理谈到当地合作社如何共同提供技术指导和收购服务。',
    href: 'https://news.bandao.cn/a/1695370564826628.html',
  },
  {
    id: 'qingdao-daily-2022-10-14',
    source: '青岛日报 · 2022 年 10 月 14 日',
    title: '平度“梨王”的故事',
    summary: '梳理杨忠坚从事果品贸易、在云山建园，以及改进拉枝修剪方法和开展果农培训的过程。',
    href: 'https://www.dailyqd.com/guanhai/216140_1.html',
  },
];
