import { Outlet } from 'react-router-dom';
import { CommandPalette } from '../search/CommandPalette';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppShell() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-frame">
        <TopBar />
        <main className="app-main" id="main-content">
          <Outlet />
        </main>
        <footer className="app-footer">
          This is an unofficial fan project. Genshin Impact and related assets are property of
          HoYoverse/Cognosphere. This project is not affiliated with or endorsed by HoYoverse.
        </footer>
      </div>
      <CommandPalette />
    </div>
  );
}
