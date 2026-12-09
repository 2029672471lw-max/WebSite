import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import PageIntro from '../components/PageIntro';
import PageSeo from '../components/PageSeo';
import StatBand from '../components/StatBand';

interface TimelineItem {
  readonly title: string;
  readonly description: string;
}

const timelineItems: readonly TimelineItem[] = [
  {
    title: '2016 年 · 建设种植基地',
    description: '在云山镇流转丘陵地，开始建设秋月梨园。',
  },
  {
    title: '2017 年 · 公司成立',
    description: '5 月 11 日，青岛义信生态农业科技有限公司成立。同年引进并培育秋月梨。',
  },
  {
    title: '2018 年 · 智慧农业园区',
    description: '联合农业研究和技术团队，探索智能灌溉、田间检测和精准施肥。',
  },
  {
    title: '2023 年 · 农事管理数字化',
    description: '与成都智棚农业合作推进数字农业建设，将设备监测和部分管理操作接入手机与电脑。',
  },
  {
    title: '把经验带到果农课堂',
    description: '杨忠坚举办公益培训，向周边果农分享技术。',
  },
];

const orchardArticles: readonly TimelineItem[] = [
  {
    title: '一年里的不同果季',
    description:
      '云山镇种的不只有秋月梨。大樱桃、蓝莓和草莓也在当地种植，不同果品陆续成熟。',
  },
  {
    title: '从基地到周边果园',
    description:
      '义信基地曾与当地六家合作社组建联合社，围绕种苗、生产资料、种植指导和果品收购开展合作，让周边果农也能接触到统一的种植和销售流程。',
  },
  {
    title: '田间也是课堂',
    description:
      '撞上村的草莓棚也开过田间课。技术人员在大棚里讲解补肥、灌溉和病虫害管理，村民可以对照实际长势提问。',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageSeo
        title="走进梨园 · 义信梨园"
        description="义信梨园位于青岛平度市云山镇撞上村。2016 年，曾从事果品贸易的杨忠坚在这里建起秋月梨种植基地，希望摸索出一套可供周边果农参考的种植办法。"
        path="/about"
      />
      <PageIntro title="走进梨园" description="山东省青岛市平度市云山镇撞上村" />
      <section id="about" className="wrap">
        <img
          className="orchard-photo"
          src="/images/orchard-view.webp"
          loading="lazy"
          width="1672"
          height="941"
          alt="网架下枝叶交错的梨园小径"
        />
        <div className="feature-intro">
          <div>
            <h2>从云山镇的丘陵说起</h2>
          </div>
          <div>
            <p>{'义信梨园位于青岛平度市云山镇撞上村。2016 年，曾从事果品贸易的杨忠坚在这里建起秋月梨种植基地，希望摸索出一套可供周边果农参考的种植办法。'}</p>
            <p>
              在园里抬头看，能看到枝条沿着钢丝网架向两侧伸展。到了收获季，果农分批采下成熟的梨，运到分拣处，完成挑选和装箱。
            </p>
          </div>
        </div>
        <StatBand />
        <p>
          <small style={{ letterSpacing: 0 }}>种植基地面积与带动扩种面积为 2022 年数据。</small>
        </p>
      </section>
      <section id="story">
        <div className="wrap split">
          <div>
            <small>园主故事</small>
            <h2>杨忠坚与他的梨园</h2>
            <p>
              从做果品贸易到自己管理梨园，杨忠坚遇到的问题从选果变成了如何养好一棵树。他把枝条拉开、引到网架上，再根据田间的观察调整种植方式。
            </p>
          </div>
          <dl className="timeline">
            {timelineItems.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="wrap">
        <h2>云山镇的果园与农户</h2>
        <div className="grid">
          {orchardArticles.map((article) => (
            <ArticleCard
              key={article.title}
              title={article.title}
              description={article.description}
            />
          ))}
        </div>
        <Link className="link" to="/news">
          查看云山镇与梨园的报道 →
        </Link>
      </section>
      <section className="feature-band">
        <div className="wrap split">
          <img className="feature-photo" src="/images/brochure/orchard-rows.webp" width="440" height="394" loading="lazy" alt="宣传册里的梨园树行和草地" />
          <div>
            <h2>订单农业怎样运转</h2>
            <p>公司和合作社把种植与收购衔接起来。种植前提供生产资料，生长季安排技术指导，到了采收期再衔接收购、储存和销售。</p>
            <p>这种合作让果农可以在种植阶段就了解收购要求，也让园区能和周边种植户共同安排采收与供货。</p>
          </div>
        </div>
      </section>
    </>
  );
}
