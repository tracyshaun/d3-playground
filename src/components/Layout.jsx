import { Link, NavLink, Outlet } from 'react-router-dom';

const navLinkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export function Layout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand">
          D3 Playground
        </Link>
        <nav className="nav">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/new" className={navLinkClass}>
            New experiment
          </NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
