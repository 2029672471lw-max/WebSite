import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PageSeo from '../components/PageSeo';
import TopicCard from '../components/TopicCard';
import { legacyHomeAnchors } from '../data/navigation';
import { hero, topics } from '../data/site';

export default function HomePage() {
  const navigate = useNavigate();
  const { hash } = useLocation();

  // 原站 site.js：旧版首页锚点（#about / #story / #products / …）跳到对应新页面，
  // 仅首页生效，且用 replace 不留历史记录。
  useEffect(() => {
    const target = legacyHomeAnchors[hash];

    if (target) {
      navigate(target, { replace: true });
    }
  }, [hash, navigate]);

  return (
    <>
      <PageSeo title="义信梨园 · 云山秋月梨" description={hero.description} path="/" />
      <div className="hero" id="home">
        <img id="cover" src={hero.cover.src} alt={hero.cover.alt} />
        <div className="wrap">
          <small>{hero.eyebrow}</small>
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>
          <Link className="cta" to={hero.primaryCta.to}>
            {hero.primaryCta.label}
          </Link>
          <Link className="link" to={hero.secondaryCta.to}>
            {hero.secondaryCta.label}
          </Link>
        </div>
      </div>
      <section className="feature-band">
        <div className="wrap split">
          <img className="feature-photo" src="/images/brochure/orchard-entrance.webp" width="1008" height="342" loading="lazy" alt="义信生态农业园区入口" />
          <div>
            <h2>从撞上村开始</h2>
            <p>青岛义信生态农业科技有限公司成立于 2017 年，在平度云山镇培育秋月梨。园区把梨树栽培、数字化田间管理和果品销售接在一起，也通过订单农业与周边果农合作。</p>
            <Link className="link" to="/about">看梨园如何发展 →</Link>
          </div>
        </div>
      </section>
      <section className="wrap">
        <h2>从产地到餐桌</h2>
        <div className="grid">
          {topics.map((topic) => (
            <TopicCard key={topic.to} topic={topic} />
          ))}
        </div>
      </section>
    </>
  );
}
