import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import PageSeo from '../components/PageSeo';

/** 兜底 404，沿用本站 .page-intro / .cta 样式，不额外新增样式。 */
export default function NotFoundPage() {
  return (
    <>
      <PageSeo
        title="页面未找到 · 义信梨园"
        description="没有找到这个地址，请从首页重新进入义信梨园网站。"
        noindex
      />
      <PageIntro title="404 · 页面未找到" description="没有找到这个地址。" />
      <section className="wrap">
        <p>这个地址下没有内容，可能是链接过时了。可以回到首页重新查看梨园的介绍。</p>
        <Link className="cta" to="/">
          回到首页
        </Link>
      </section>
    </>
  );
}
