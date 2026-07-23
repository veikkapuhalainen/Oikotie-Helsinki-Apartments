import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Header.css";

const GoogleGlyph = () => (
  <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

const ChevronDown = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

function initialsFor(user) {
  const source = user?.user_metadata?.full_name || user?.email || "?";
  return source.trim().charAt(0).toUpperCase();
}

export default function Header() {
  const { user, signInWithGoogle, signOut, loading, configured } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return (
    <header className="app-header">
      <Link to="/" className="app-brand" aria-label="Oikotie-Haku etusivu">
        <svg
          className="app-brand__mark"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V10.5Z" />
        </svg>
        <span className="app-title">Oikotie-Haku</span>
      </Link>

      <nav className="app-nav" aria-label="Päänavigaatio">
        <NavLink to="/" end className="app-nav__link">
          Etusivu
        </NavLink>
        {user && (
          <>
            <NavLink to="/favorites" className="app-nav__link">
              Suosikit
            </NavLink>
            <NavLink to="/saved-searches" className="app-nav__link">
              Tallennetut haut
            </NavLink>
          </>
        )}
      </nav>

      <div className="app-header__auth">
        {loading ? (
          <span className="auth-placeholder" aria-hidden="true" />
        ) : user ? (
          <div className="user-menu" ref={menuRef}>
            <button
              type="button"
              className="user-menu__trigger"
              onClick={() => setMenuOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
            >
              <span className="user-menu__avatar" aria-hidden="true">
                {initialsFor(user)}
              </span>
              <span className="user-menu__email">{user.email}</span>
              <ChevronDown />
            </button>
            {menuOpen && (
              <div className="user-menu__panel" role="menu">
                <div className="user-menu__caption">Kirjautunut sisään</div>
                <div className="user-menu__email-full">{user.email}</div>
                <button
                  type="button"
                  className="user-menu__signout"
                  onClick={() => {
                    setMenuOpen(false);
                    signOut();
                  }}
                >
                  Kirjaudu ulos
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="signin-btn"
            onClick={signInWithGoogle}
            disabled={!configured}
            title={
              configured
                ? "Kirjaudu sisään Googlella"
                : "Supabase ei ole konfiguroitu. Lisää VITE_SUPABASE_URL ja VITE_SUPABASE_ANON_KEY."
            }
          >
            <GoogleGlyph />
            <span>Kirjaudu Googlella</span>
          </button>
        )}
      </div>
    </header>
  );
}
