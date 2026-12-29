import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export function HomePage() {
  return <h1>Movie Watchlist</h1>;
}

export function LoginPage() {
  const [username, setUsername] = useState('');
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    login(username.trim());
    navigate('/movies');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Log in</h1>
      <label htmlFor="username">Username</label>
      <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <button type="submit" disabled={username.trim().length < 3}>Log in</button>
    </form>
  );
}

export function MoviesPage() {
  return (
    <>
      <h1>My movies</h1>
      <Link to="/movies/1">View movie 1</Link>
    </>
  );
}

export function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <h1>Movie {id}</h1>;
}

export function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <Link to="/">Go home</Link>
    </>
  );
}