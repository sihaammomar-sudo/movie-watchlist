import { NavLink, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Layout() {
  const { token, logout } = useAuthStore();

  return (
    <>
      <header>
        <nav aria-label="Main">
          <NavLink to="/">Home</NavLink> <NavLink to="/movies">Movies</NavLink>{' '}
          {token ? (
            <button type="button" onClick={logout}>Log out</button>
          ) : (
            <NavLink to="/login">Log in</NavLink>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}