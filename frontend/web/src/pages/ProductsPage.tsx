import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import PageIntro from '../components/PageIntro';
import PageSeo from '../components/PageSeo';

interface FactItem {
  readonly term: string;
  readonly detail: string;
}

const facts: readonly FactItem[] = [
  { term: '产地', detail: '山东青岛平度市云山镇' },
  {
    term: '成熟季',
    detail: '秋月梨通常在九月进入盛果期。具体采收时间随当年长势变化。',
  },
  {
    term: '鲜食',
    detail: '洗净后切块分享，也可以冷藏后再吃。切开的梨适合尽快食用。',
  },
];

interface GuideItem {
  readonly title: string;
  readonly description: string;
}

const guides: readonly GuideItem[] = [
  {
    title: '切开鲜食',
    description: '洗净后切成小块。刚切开时最容易尝到秋月梨的汁水和清甜，切好的果块尽快吃完。',
  },
  {
    title: '先吃有磕碰的',
    description:
      '把有轻微碰伤的梨单独放好，优先食用。挑选时可以先检查果蒂周围和果身有无破损。',
  },
  {
    title: '冷藏保存',
    description: '完整的梨可放进冰箱冷藏。食用前再清洗，留意果皮是否出现软烂。',
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageSeo
        title="臻选好梨 · 义信梨园"
        description="认识云山义信秋月梨，了解当季采收、挑选和保存。"
        path="/products"
      />
      <PageIntro title="臻选好梨" description="认识云山义信秋月梨，了解当季采收、挑选和保存。" />
      <section id="products">
        <div className="wrap split product-layout">
          <img
            className="feature-photo"
            src="/images/pear-cut.webp"
            loading="lazy"
            width="1536"
            height="1024"
            alt="金褐色秋月梨与切开的浅色果肉"
          />
          <div>
            <small>梨园产品</small>
            <h2>云山义信秋月梨</h2>
            <p>
              {'秋月梨的果形圆润，成熟时果皮呈黄褐色。义信梨园的秋月梨汁水充足、果肉细腻，吃起来清甜爽脆。'}
            </p>
            <dl className="facts">
              {facts.map((fact) => (
                <div key={fact.term}>
                  <dt>{fact.term}</dt>
                  <dd>{fact.detail}</dd>
                </div>
              ))}
            </dl>
            <p>
              {'挑梨时可以先看果皮是否完整，再留意果蒂周围有没有软烂或损伤。果皮上的小斑点常是果实的天然皮孔。买回家后，把有磕碰的梨挑出来先吃，整果可放在冰箱冷藏。'}
            </p>
          </div>
        </div>
      </section>
      <section className="wrap">
        <h2>带回家怎么吃</h2>
        <div className="grid">
          {guides.map((guide) => (
            <ArticleCard key={guide.title} title={guide.title} description={guide.description} />
          ))}
        </div>
        <Link className="link" to="/growing">
          看看梨从枝头到装箱要经过什么 →
        </Link>
      </section>
      <section className="feature-band">
        <div className="wrap">
          <h2>产地怎样筛选果品</h2>
          <div className="grid">
            <ArticleCard title="看果面与果肉" description="挑选时关注着色和果面完整度，并通过切果观察果肉是否出现异常。" />
            <ArticleCard title="测甜度与果重" description="2023 年版企业宣传册列出的筛选指标包括糖度 13 度以上、单果重 350 克以上，并允许一定比例的果实低于指标。" />
            <ArticleCard title="记录生产过程" description="园区将生产记录录入青岛市农产品质量安全追溯平台，便于关联生产信息。" />
          </div>
          <p>筛选指标来自企业历史材料，实际规格与检测结果以对应批次为准。</p>
          <Link className="link" to="/certificates">查看认证资料 →</Link>
        </div>
      </section>
    </>
  );
}
