import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import logo from '../assets/logo.jpg';

export default function Header() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [user, setUser] = useState<{ name: string; role: string } | null>(() => {
    const stored = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
    setMobileOpen(false);
    navigate('/');
    window.location.reload();
  };

  const closeMenu = () => setMobileOpen(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `transition ${
      isActive
        ? 'text-primary font-bold'
        : 'text-gray-700 hover:text-primary'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-3 rounded-lg transition ${
      isActive
        ? 'bg-primary/10 text-primary font-bold'
        : 'text-gray-800 hover:bg-gray-50'
    }`;

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0" onClick={closeMenu}>
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center p-1.5">
            <img src={logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-heading font-bold text-lg sm:text-xl text-gray-900 whitespace-nowrap">
            Brisons le <span className="text-primary">silence</span>
          </span>
        </Link>

        {/* Navigation desktop — onglet actif en violet, sans point */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold">
          <NavLink to="/" end className={navLinkClass}>
            Accueil
          </NavLink>
          <NavLink to="/temoignages" className={navLinkClass}>
            Témoignages
          </NavLink>
          <NavLink to="/urgence" className={navLinkClass}>
            Urgence
          </NavLink>
          <NavLink to="/don" className={navLinkClass}>
            Faire un don
          </NavLink>
        </nav>

        {/* Actions à droite (desktop) */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="text-sm font-semibold bg-primary/10 text-primary px-3 py-1.5 rounded-lg hover:bg-primary/20 transition"
                >
                  Espace Admin
                </Link>
              )}
              <span className="text-sm text-gray-700">
                Bonjour, <strong>{user.name}</strong>
              </span>
              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-gray-600 hover:text-danger flex items-center gap-1"
              >
                <LogOut className="w-4 h-4" /> Déconnexion
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-700 hover:text-primary transition"
            >
              Se connecter
            </Link>
          )}

          <button
            onClick={() => window.location.replace('https://www.google.com')}
            className="bg-danger text-white text-sm font-semibold px-4 py-2.5 rounded-lg flex items-center gap-2 hover:opacity-90 transition shadow-sm"
          >
            <LogOut className="w-4 h-4" /> Sortie rapide
          </button>
        </div>

        {/* Actions mobile/tablette */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => window.location.replace('https://www.google.com')}
            className="bg-danger text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg flex items-center gap-1.5 hover:opacity-90 transition shadow-sm"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden xs:inline">Sortie rapide</span>
          </button>

          <button
            onClick={() => setMobileOpen(true)}
            className="p-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition"
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Overlay mobile */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
      />

      {/* Drawer mobile */}
      <aside
        className={`lg:hidden fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-white z-50 shadow-2xl transition-transform duration-300 ease-out flex flex-col ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <span className="font-heading font-bold text-gray-900">Menu</span>
          <button
            onClick={closeMenu}
            className="p-2 rounded-lg hover:bg-gray-100"
            aria-label="Fermer le menu"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-5 space-y-1 text-base font-semibold">
          <NavLink to="/" end className={mobileNavLinkClass} onClick={closeMenu}>
            Accueil
          </NavLink>
          <NavLink to="/temoignages" className={mobileNavLinkClass} onClick={closeMenu}>
            Témoignages
          </NavLink>
          <NavLink to="/urgence" className={mobileNavLinkClass} onClick={closeMenu}>
            Urgence
          </NavLink>
          <NavLink to="/don" className={mobileNavLinkClass} onClick={closeMenu}>
            Faire un don
          </NavLink>

          <div className="border-t border-gray-100 my-4"></div>

          {user ? (
            <>
              <p className="px-3 py-2 text-sm text-gray-500">
                Connecté en tant que <strong className="text-gray-800">{user.name}</strong>
              </p>

              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={closeMenu}
                  className="block px-3 py-3 rounded-lg bg-primary/10 text-primary font-semibold"
                >
                  Espace Admin
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-3 rounded-lg text-danger font-semibold hover:bg-red-50 flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Déconnexion
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={closeMenu}
              className="block px-3 py-3 rounded-lg bg-primary text-white text-center font-semibold"
            >
              Se connecter
            </Link>
          )}
        </nav>
      </aside>
    </header>
  );
}