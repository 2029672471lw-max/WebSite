import { Link, NavLink } from 'react-router-dom';
import { contactNavItem, navItems } from '../data/navigation';
import { siteName } from '../data/site';
import { useHeaderSolid } from '../hooks/useHeaderSolid';
import { useMobileMenu } from '../hooks/useMobileMenu';
import LeafMark from './LeafMark';

export default function SiteHeader() {
  const headerRef = useHeaderSolid();
  const menu = useMobileMenu();

  return (
    <header ref={headerRef}>
      <div className="wrap bar">
        <Link className="brand" to="/" onClick={menu.close}>
          <LeafMark />
          {siteName}
        </Link>
        <button
          id="menu"
          type="button"
          aria-expanded={menu.open}
          aria-controls="nav"
          onClick={menu.toggle}
        >
          菜单 ☰
        </button>
        <nav
          id="nav"
          className={menu.open ? 'open' : undefined}
          aria-label="主导航"
          onClick={menu.close}
        >
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end>
              {item.label}
            </NavLink>
          ))}
          <Link to={contactNavItem.to}>{contactNavItem.label}</Link>
        </nav>
      </div>
    </header>
  );
}
