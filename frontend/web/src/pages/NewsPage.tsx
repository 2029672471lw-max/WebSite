import PageIntro from '../components/PageIntro';
import PageSeo from '../components/PageSeo';
import { newsItems } from '../data/news';

export default function NewsPage() {
  return (
    <>
      <PageSeo
        title="梨园动态 · 义信梨园"
        description="从秋梨采收到田间课堂，看看这些年梨园和云山镇的变化。"
        path="/news"
      />
      <PageIntro title="梨园动态" description="从秋梨采收到田间课堂，看看这些年梨园和云山镇的变化。" />
      {/*
        刻意与原站一致：news.html 就是 .page-intro 的 <h1> 之后直接在 <article> 里写 <h3>，
        该 section 没有 h2，因此这里存在 h1 → h3 的层级跳级。
        改成 <h2> 会命中 site.css 的 h2{font-size:clamp(32px,4vw,60px)}，把卡片标题撑成巨字，
        破坏"逐像素还原原站"的验收项；补一个 h2 分节标题则要新增原文没有的文案。
        故此处保留 h3，不做 heading 层级"优化"。
      */}
      <section className="wrap news-list">
        {newsItems.map((item) => (
          <article key={item.id}>
            <small>{item.source}</small>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <a className="link" href={item.href} target="_blank" rel="noopener">
              阅读原文 ↗
            </a>
          </article>
        ))}
      </section>
    </>
  );
}
