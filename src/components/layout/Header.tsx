import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import mark from '../../assets/hyperion-mark.png';
import { navItems, routes } from '../../constants/navigation';
import { site } from '../../constants/site';
import { useTheme } from '../../hooks/useTheme';
import { WhatsAppAction } from '../ui/Action';
import { NavDropdown } from './NavDropdown';

const DROPDOWN_CLOSE_DELAY = 180;

export function Header() {
  const { mode, toggle } = useTheme();
  const { pathname } = useLocation();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  const openDropdown = useCallback((key: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenKey(key);
  }, []);

  const scheduleClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenKey(null), DROPDOWN_CLOSE_DELAY);
  }, []);

  const toggleDropdown = useCallback((key: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenKey((current) => (current === key ? null : key));
  }, []);

  // Any navigation closes whatever menu is open.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpenKey(null);
    setMobileOpen(false);
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const isItemActive = (key: string, to?: string, matches?: string[]) => {
    if (to && pathname === to) return true;
    if (key === 'programs' && pathname.startsWith(routes.certifications)) return true;
    return Boolean(matches?.some((m) => pathname === m));
  };

  return (
    <header className="header">
      <div className="header-in">
        <Link to={routes.home} className="brand">
          <span className="brand-mark">
            <img src={mark} alt="" />
          </span>
          <span className="brand-name">
            {site.wordmark}
            <small>{site.wordmarkSub}</small>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {navItems
            .filter((item) => item.key !== 'home')
            .map((item) => (
              <NavDropdown
                key={item.key}
                item={item}
                isActive={isItemActive(item.key, item.to, item.matches)}
                isOpen={openKey === item.key}
                onOpen={openDropdown}
                onScheduleClose={scheduleClose}
                onToggle={toggleDropdown}
                onNavigate={() => setOpenKey(null)}
              />
            ))}
        </nav>

        <div className="header-end">
          <button
            type="button"
            className="round"
            onClick={toggle}
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <span className="header-cta">
            <WhatsAppAction tone="blue">Talk to an advisor</WhatsAppAction>
          </span>
          <button
            type="button"
            className="round menu-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={mobileOpen ? 'fold mobile-fold is-open' : 'fold mobile-fold'} inert={!mobileOpen}>
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile">
          {navItems.map((item) =>
            item.to ? (
              <Link key={item.key} to={item.to} className="mobile-top">
                {item.label}
              </Link>
            ) : (
              <div key={item.key}>
                <span className="mobile-top">{item.label}</span>
                {item.children?.map((child) => (
                  <Link key={child.to} to={child.to}>
                    {child.label}
                  </Link>
                ))}
              </div>
            ),
          )}
          <WhatsAppAction />
        </nav>
      </div>
    </header>
  );
}
