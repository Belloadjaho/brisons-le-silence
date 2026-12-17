import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';

export default function Footer() {
  return (
    <footer className="bg-[#1a0b2e] text-white pt-12 sm:pt-16 pb-8 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Bloc principal */}
        <div className="grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Colonne 1 : Logo + phrase */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center p-1.5">
                <img src={logo} alt="Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-heading font-bold text-lg">
                Brisons le <span className="text-secondary">silence</span>
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              Écouter, protéger et accompagner pour que chaque voix puisse compter.
            </p>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <h4 className="font-heading font-bold mb-3 text-sm uppercase tracking-wider text-white/90">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/temoignages" className="hover:text-secondary transition">
                  Témoignages
                </Link>
              </li>
              <li>
                <Link to="/urgence" className="hover:text-secondary transition">
                  Numéros d'urgence
                </Link>
              </li>
              <li>
                <Link to="/don" className="hover:text-secondary transition">
                  Faire un don
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Votre espace */}
          <div>
            <h4 className="font-heading font-bold mb-3 text-sm uppercase tracking-wider text-white/90">
              Votre espace
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/login" className="hover:text-secondary transition">
                  Se connecter
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-secondary transition">
                  Créer un compte
                </Link>
              </li>
              <li>
                <Link to="/temoignages/nouveau" className="hover:text-secondary transition">
                  Témoigner
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Besoin d'aide */}
          <div>
            <h4 className="font-heading font-bold mb-3 text-sm uppercase tracking-wider text-white/90">
              Besoin d'aide ?
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                Police : <strong className="text-white">117</strong>
              </li>
              <li>
                Pompiers : <strong className="text-white">118</strong>
              </li>
            </ul>
          </div>
        </div>

        {/* Bas du footer */}
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-10 sm:mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-3 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Brisons le silence · Confidentialité · Conditions
          </p>
          <p className="text-white/50">
            Fait par <span className="font-semibold text-white/80">BELLO ROUFAI Bello E. A.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}