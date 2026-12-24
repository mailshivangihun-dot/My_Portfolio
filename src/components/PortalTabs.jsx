import React, { useLayoutEffect, useRef, useState } from 'react';

/**
 * Dashboard section tabs with a single underline that slides to the active tab.
 *
 * tabs: [{ id, label, icon, count }]
 */
export default function PortalTabs({ tabs, activeTab, onChange }) {
  const navRef = useRef(null);
  // Null until measured, so the underline first appears in place without sliding in
  const [underline, setUnderline] = useState(null);

  // Tab widths change when counts or fonts load, so re-measure on resize too
  useLayoutEffect(() => {
    const nav = navRef.current;
    const measure = () => {
      const active = nav.querySelector('.portal-tab.active');
      if (active) setUnderline({ left: active.offsetLeft, width: active.offsetWidth });
    };

    measure();
    const observer = new ResizeObserver(measure);
    nav.querySelectorAll('.portal-tab').forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [activeTab]);

  return (
    <nav ref={navRef} className="portal-tabs" aria-label="Dashboard sections">
      {tabs.map(({ id, label, icon: Icon, count }) => (
        <button
          key={id}
          type="button"
          className={`portal-tab ${activeTab === id ? 'active' : ''}`}
          aria-current={activeTab === id ? 'true' : undefined}
          onClick={() => onChange(id)}
        >
          <Icon size={16} aria-hidden="true" />
          <span>{label}</span>
          <span className="portal-tab-count">{count}</span>
        </button>
      ))}
      {underline && (
        <span
          className="portal-tab-underline"
          style={{ width: underline.width, transform: `translateX(${underline.left}px)` }}
          aria-hidden="true"
        />
      )}
    </nav>
  );
}
