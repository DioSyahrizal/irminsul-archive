import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/', icon: 'I' },
  { label: 'Characters', path: '/characters', icon: 'C' },
  { label: 'Lore', path: '/lore', icon: 'L' },
  { label: 'Favorites', path: '/favorites', icon: '*' },
];

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <a className="brand-mark" href="#main-content">
        <span className="brand-sigil">IA</span>
        <span>
          <strong>Irminsul</strong>
          <small>Archive</small>
        </span>
      </a>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-note">
        <span>Prototype</span>
        <strong>Frontend codex shell</strong>
      </div>
    </aside>
  );
}
