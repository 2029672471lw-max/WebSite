import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export interface MobileMenuState {
  readonly open: boolean;
  readonly toggle: () => void;
  readonly close: () => void;
}

/**
 * 还原原站 site.js 的移动端菜单行为：
 * #menu 按钮切换 nav.open 与 aria-expanded；点击品牌或任一导航链接后关闭；Esc 关闭。
 */
export function useMobileMenu(): MobileMenuState {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const close = useCallback((): void => {
    setOpen(false);
  }, []);

  const toggle = useCallback((): void => {
    setOpen((current) => !current);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        close();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [close]);

  // 路由变化后收起菜单（原站每次点击导航链接都会收起，这里额外覆盖浏览器前进/后退）。
  useEffect(() => {
    close();
  }, [pathname, hash, close]);

  return { open, toggle, close };
}
