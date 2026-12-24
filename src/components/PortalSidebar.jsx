import React, { useEffect, useRef, useState } from 'react';
import { LogOut, Menu, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';

const COLLAPSED_KEY = 'shivangi_sidebar_collapsed';

function getSavedCollapsed() {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === 'true';
  } catch {
    return false;
  }
}

function PortalBrand() {
  return (
    <div className="portal-brand">
      <span className="portal-brand-logo">
        <img src="/sh-logo.png" alt="" />
      </span>
      <span className="portal-brand-text">
        <span className="portal-brand-name">Shivangi Hun</span>
        <span className="portal-brand-role">Practitioner portal</span>
      </span>
    </div>
  );
}

/**
 * Full-height portal navigation that can collapse to an icon strip. Below 900px it becomes an off-canvas menu
 * opened from a compact bar.
 *
 * navItems: [{ id, label, icon, count, countLabel }]
 */
export default function PortalSidebar({
  navItems,
  activePage,
  onNavigate,
  userEmail,
  onLogout,
  isOpen,
  onOpenChange,
}) {
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  // Desktop only; the CSS ignores it while the sidebar is an off-canvas menu
  const [isCollapsed, setIsCollapsed] = useState(getSavedCollapsed);

  const toggleCollapsed = () => {
    const next = !isCollapsed;
    setIsCollapsed(next);
    try {
      localStorage.setItem(COLLAPSED_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
  };

  // While the mobile menu is open: move focus in, close on Escape or when the
  // viewport grows to desktop size, and return focus to the menu button after.
  useEffect(() => {
    if (!isOpen) return undefined;

    const menuButton = menuButtonRef.current;
    const desktop = window.matchMedia('(min-width: 901px)');
    const close = () => onOpenChange(false);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') close();
    };

    closeButtonRef.current?.focus();
    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', close);
      menuButton?.focus();
    };
  }, [isOpen, onOpenChange]);

  return (
    <>
      <div className="portal-mobile-bar">
        <PortalBrand />
        <button
          ref={menuButtonRef}
          type="button"
          className="portal-icon-btn"
          onClick={() => onOpenChange(true)}
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls="portal-sidebar"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>

      {isOpen && (
        <div className="portal-sidebar-backdrop" onClick={() => onOpenChange(false)} />
      )}

      <aside
        id="portal-sidebar"
        className={`portal-sidebar ${isOpen ? 'open' : ''} ${isCollapsed ? 'collapsed' : ''}`}
        aria-label="Practitioner portal"
      >
        <div className="portal-sidebar-head">
          <PortalBrand />
          <button
            ref={closeButtonRef}
            type="button"
            className="portal-icon-btn portal-sidebar-close"
            onClick={() => onOpenChange(false)}
            aria-label="Close menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="portal-icon-btn portal-sidebar-toggle"
            onClick={toggleCollapsed}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!isCollapsed}
            aria-controls="portal-sidebar"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <PanelLeftOpen size={20} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={20} aria-hidden="true" />
            )}
          </button>
        </div>

        <nav className="portal-nav" aria-label="Portal navigation">
          {navItems.map(({ id, label, icon: Icon, count, countLabel }) => (
            <button
              key={id}
              type="button"
              className={`portal-nav-btn ${activePage === id ? 'active' : ''}`}
              aria-current={activePage === id ? 'page' : undefined}
              aria-label={`${label}, ${count} ${countLabel}`}
              title={isCollapsed ? label : undefined}
              onClick={() => {
                onNavigate(id);
                onOpenChange(false);
              }}
            >
              <Icon size={18} aria-hidden="true" />
              <span className="portal-nav-label">{label}</span>
              <span className={`portal-nav-count ${count === 0 ? 'zero' : ''}`} title={`${count} ${countLabel}`}>
                {count}
              </span>
            </button>
          ))}
        </nav>

        <div className="portal-sidebar-footer">
          <div className="portal-user">
            <span className="portal-user-avatar" aria-hidden="true">
              {(userEmail || 'S').charAt(0).toUpperCase()}
            </span>
            <span className="portal-user-email" title={userEmail || undefined}>
              {userEmail || 'Shivangi Hun'}
            </span>
          </div>
          <button
            type="button"
            className="portal-logout-btn"
            aria-label="Log out"
            title={isCollapsed ? 'Log out' : undefined}
            onClick={() => {
              onOpenChange(false);
              onLogout();
            }}
          >
            <LogOut size={16} aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
