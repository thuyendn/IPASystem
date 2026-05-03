import React from "react";
import { Icon } from "./Icon";

export function Sidebar({ items, activeSlug, onChange }) {
  return (
    <aside className="sidebar">
      <nav className="sidebar__nav">
        {items.map((item) => (
          <button
            key={item.slug}
            className={`nav-item${item.slug === activeSlug ? " nav-item--active" : ""}`}
            type="button"
            onClick={() => onChange(item.slug)}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
