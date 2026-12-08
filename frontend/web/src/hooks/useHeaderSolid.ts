import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

/**
 * 还原原站 site.js 的顶栏行为：scrollY > 40 时给 <header> 加 solid 类。
 * 首次挂载立即执行一次，卸载时移除监听；监听为被动模式。
 */
export function useHeaderSolid(): RefObject<HTMLElement> {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) {
      return undefined;
    }

    const update = (): void => {
      header.classList.toggle('solid', window.scrollY > 40);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });

    return () => {
      window.removeEventListener('scroll', update);
    };
  }, []);

  return headerRef;
}
