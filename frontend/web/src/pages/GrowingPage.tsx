import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import PageIntro from '../components/PageIntro';
import PageSeo from '../components/PageSeo';

interface StepItem {
  readonly title: string;
  readonly description: string;
}

const steps: readonly StepItem[] = [
  {
    title: '把枝条引上水平网架',
    description:
      '秋月梨的果实沿枝条向两侧分布。园里用平行于地面的钢丝网架托住枝条，让果实尽量分布在接近的高度，能更均匀地晒到太阳。',
  },
  {
    title: '拉枝与修剪',
    description:
      '杨忠坚尝试把侧枝拉开，让它们与主干接近直角。枝条在架面上摊开后，果农更方便观察树形，也更容易伸手修剪。',
  },
  {
    title: '看土壤数据安排水肥',
    description:
      '园区会记录土壤温湿度、酸碱度以及光照等数据。这些数据能帮助果农判断什么时候浇水，并为施肥提供参考。',
  },
  {
    title: '采收、分拣与装箱',
    description:
      '九月进入盛果期后，果农采下成熟果实，再进行挑选和分装。采收季里，杨忠坚会跟进采摘、分拣和装箱。',
  },
];

export default function GrowingPage() {
  return (
    <>
      <PageSeo
        title="科技种植 · 义信梨园"
        description="从网架上的一根枝条，到采收季的一筐梨。"
        path="/growing"
      />
      <PageIntro title="科技种植" description="从网架上的一根枝条，到采收季的一筐梨。" />
      <section className="dark" id="tech">
        <div className="wrap">
          <small>科技种植</small>
          <h2>一颗梨怎么长成</h2>
          <div className="grid">
            {steps.map((step) => (
              <ArticleCard key={step.title} title={step.title} description={step.description} />
            ))}
          </div>
          <div className="harvest">
            <img
              className="feature-photo"
              src="/images/pear-harvest.webp"
              loading="lazy"
              width="1536"
              height="1024"
              alt="果农把摘下的梨轻轻放进周转筐"
            />
            <div>
              <h3>采下以后，怎样把梨送到下一站？</h3>
              <p>
                {'梨摘下来之后还要经过挑选和装箱。果皮的磕痕可能在搬运后才慢慢显出来，因此从采摘到装箱，每次挪动都要尽量轻拿轻放。'}
              </p>
              <p>
                {'采收季里，杨忠坚清早就到园里，跟进采摘、分拣和装箱，白天还要对接客户。这也是到了九月，园里格外忙碌的原因。'}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap">
        <h2>从观察到养护</h2>
        <div className="feature-intro">
          <div>
            <p>
              {'拉枝决定枝条往哪里长，修剪则帮助果农控制树冠的疏密。水平网架让果农能沿着架面观察挂果的位置，看到哪些枝条需要调整。'}
            </p>
          </div>
          <div>
            <p>
              {'土壤含水情况要结合长势一起看。智能监测提供变化记录，灌溉和施肥仍要根据果树阶段和田间情况安排。'}
            </p>
          </div>
        </div>
        <Link className="link" to="/products">
          回到秋月梨介绍 →
        </Link>
      </section>
      <section className="feature-band">
        <div className="wrap split">
          <figure className="brochure-figure">
            <img src="/images/brochure/field-monitoring.webp" width="903" height="508" loading="lazy" alt="多层土壤墒情传感器与太阳能气象站" />
            <figcaption>企业宣传册中的土壤墒情监测和小气候监测设备。</figcaption>
          </figure>
          <div>
            <h2>果园里的设备看什么</h2>
            <p>多层土壤传感器记录不同深度的含水变化，帮助果农判断水有没有到达根系所在的土层。气象站记录温湿度、雨量和风速，辅助安排巡园和灌溉。</p>
            <p>2023 年，园区推进数字农业建设，把远程虫情监测、环境监测和园区管理放进同一套工作流程。果农可以在手机或电脑上查看记录，再结合现场情况安排操作。</p>
          </div>
        </div>
      </section>
    </>
  );
}
