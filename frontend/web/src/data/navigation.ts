/** 导航项。`to` 为 react-router 路径，可带 hash。 */
export interface NavItem {
  readonly label: string;
  readonly to: string;
}

/** 顶部主导航（原站 6 个页面，激活项由 NavLink 输出 aria-current="page"）。 */
export const navItems: readonly NavItem[] = [
  { label: '首页', to: '/' },
  { label: '走进梨园', to: '/about' },
  { label: '臻选好梨', to: '/products' },
  { label: '科技种植', to: '/growing' },
  { label: '报告与证书', to: '/certificates' },
  { label: '梨园动态', to: '/news' },
];

/**
 * 「联系我们」在原站是指向页脚锚点的链接（不是独立页面），
 * 原站也不会给它 aria-current，故用 Link 而非 NavLink。
 * href 保持原站的 `#contact`：页脚在每个路由都渲染，相对锚点在任何页面都成立。
 */
export const contactNavItem: NavItem = { label: '联系我们', to: '#contact' };

/**
 * 旧版首页的栏目锚点，仍需跳到对应的新页面（原站 site.js 中的 legacyPages）。
 * 仅首页生效。
 */
export const legacyHomeAnchors: Readonly<Record<string, string>> = {
  '#about': '/about',
  '#story': '/about#story',
  '#products': '/products',
  '#tech': '/growing',
  '#certificates': '/certificates',
  '#news': '/news',
};
