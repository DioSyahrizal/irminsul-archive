import { useLocation } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/characters': 'Character Archive',
  '/lore': 'Lore Library',
  '/favorites': 'Favorites',
};

export function TopBar() {
  const location = useLocation();
  const fallbackTitle = location.pathname.startsWith('/characters/')
    ? 'Character Entry'
    : location.pathname.startsWith('/lore/')
      ? 'Lore Entry'
      : 'Archive';

  const title = pageTitles[location.pathname] ?? fallbackTitle;

  return (
    <header className="topbar">
      <div>
        <span className="topbar-kicker">Leyline index</span>
        <h1>{title}</h1>
      </div>
      <button className="command-trigger" type="button" data-command-trigger>
        <span>Search archive</span>
        <kbd>Cmd K</kbd>
      </button>
    </header>
  );
}
