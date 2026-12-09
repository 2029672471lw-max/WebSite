import { Link } from 'react-router-dom';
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
      <section className="feature-band">
        <div className="wrap">
          <h2>梨园发展纪事</h2>
          <div className="grid">
            <article><h3>2023 年 · 园区数字化</h3><p>义信与成都智棚农业合作推进数字农业建设。企业同年通过质量、环境和职业健康安全管理体系认证。</p></article>
            <article><h3>2024 年 · 青岛优品</h3><p>云山义信梨获评「青岛优品」。</p></article>
            <article><h3>2026 年 · 企业发展</h3><p>企业简介将青岛市农业产业化重点龙头企业列为这一年的发展记录。</p></article>
          </div>
          <Link className="link" to="/about">查看企业发展历程 →</Link>
        </div>
      </section>
      <section className="wrap news-list">
        <h2>媒体档案</h2>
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
