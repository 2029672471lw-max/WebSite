import { useEffect } from 'react';

export interface PageSeoProps {
  readonly title: string;
  readonly description: string;
  /** 该页对应的路由路径，用于生成 canonical 链接（相对当前域名）。 */
  readonly path?: string;
  /** 不希望被收录的页面（如 404）传 true。 */
  readonly noindex?: boolean;
}

/**
 * 按页设置 document.title、meta[name=description]、link[rel=canonical] 与 meta[name=robots]。
 * react-router 单页切换不会自动更新这些标签，故用 effect 处理。
 * canonical 与 robots 两个分支都写成「有就更新、没有就移除」的幂等逻辑：
 * 否则从 /certificates 客户端跳到没有 canonical 的页面时，会残留上一页的 canonical。
 */
export default function PageSeo({ title, description, path, noindex }: PageSeoProps) {
  useEffect(() => {
    document.title = title;

    let descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.name = 'description';
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.content = description;

    const canonicalTag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (path) {
      const link = canonicalTag ?? document.createElement('link');
      if (!canonicalTag) {
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = new URL(path, window.location.origin).href;
    } else if (canonicalTag) {
      canonicalTag.remove();
    }

    const robotsTag = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex) {
      const meta = robotsTag ?? document.createElement('meta');
      if (!robotsTag) {
        meta.name = 'robots';
        document.head.appendChild(meta);
      }
      meta.content = 'noindex';
    } else if (robotsTag) {
      robotsTag.remove();
    }
  }, [title, description, path, noindex]);

  return null;
}
