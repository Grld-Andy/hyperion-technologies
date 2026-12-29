import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { NavItem } from '../../constants/navigation';

interface NavDropdownProps {
  item: NavItem;
  isActive: boolean;
  isOpen: boolean;
  onOpen: (key: string) => void;
  onScheduleClose: () => void;
  onToggle: (key: string) => void;
  onNavigate: () => void;
}

/**
 * Reproduces the mockup's dropdown behaviour: hover opens immediately, leaving
 * schedules a short close (so the pointer can cross the gap), and clicking the
 * trigger toggles it for keyboard/touch users.
 */
export function NavDropdown({
  item,
  isActive,
  isOpen,
  onOpen,
  onScheduleClose,
  onToggle,
  onNavigate,
}: NavDropdownProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onScheduleClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onScheduleClose]);

  const triggerClassName = `nav-item${isActive ? ' is-active' : ''}`;

  if (!item.children) {
    return (
      <Link to={item.to ?? '/'} className={triggerClassName} onClick={onNavigate}>
        {item.label}
      </Link>
    );
  }

  return (
    <div
      ref={containerRef}
      className="nav-group"
      onMouseEnter={() => onOpen(item.key)}
      onMouseLeave={onScheduleClose}
    >
      <button
        type="button"
        onClick={() => onToggle(item.key)}
        aria-expanded={isOpen}
        className={triggerClassName}
      >
        {item.label}
        <ChevronDown size={16} aria-hidden />
      </button>

      <div
        className={isOpen ? 'nav-menu is-open' : 'nav-menu'}
        inert={!isOpen}
      >
        {item.children.map((child) => (
          <Link
            key={child.to}
            to={child.to}
            onClick={onNavigate}
          >
            {child.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
