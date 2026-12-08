import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

/**
 * 全站骨架：body 的 id="top" 改挂在这里，供页脚「回到顶部 ↑」锚点使用。
 * 路由切换时回到顶部；目标带 hash 时滚到对应元素（原站是整页跳转，行为一致）。
 */
export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const anchor = hash ? document.getElementById(hash.slice(1)) : null;

    if (anchor) {
      anchor.scrollIntoView();
      return;
    }

    // 关掉 CSS 的 scroll-behavior:smooth，让换页瞬间到顶（与原站整页跳转一致），
    // 提高可访问性偏好不受影响——这里只临时覆盖一帧。
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousBehavior;
  }, [pathname, hash]);

  return (
    <div id="top">
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
