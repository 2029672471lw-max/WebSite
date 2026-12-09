import { footer } from '../data/site';

/** 全站页脚（原站 footer#contact，同时作为「联系我们」锚点目标）。 */
export default function SiteFooter() {
  return (
    <footer id="contact">
      <div className="wrap bar">
        <div>
          <small>{footer.eyebrow}</small>
          <p>青岛义信生态农业科技有限公司<br />{footer.address}</p>
        </div>
        <a className="link" href={footer.mapHref} target="_blank" rel="noopener">
          {footer.mapLabel}
        </a>
        <a href={footer.backToTopHref}>{footer.backToTopLabel}</a>
      </div>
    </footer>
  );
}
