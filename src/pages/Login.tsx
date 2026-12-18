import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import logo from '../assets/logo.jpg';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const state = location.state as { registered?: boolean } | null;
    if (state?.registered) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSuccess('Compte créé avec succès ! Connectez-vous maintenant.');
      const timer = setTimeout(() => setSuccess(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Email ou mot de passe incorrect.');
      } else {
        const storage = remember ? localStorage : sessionStorage;
        storage.setItem('token', data.token);
        storage.setItem('user', JSON.stringify(data.user));

        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }
    } catch {
      setError('Impossible de joindre le serveur.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* ---------- COLONNE GAUCHE (VIOLET) ---------- */}
      <div className="lg:w-[45%] bg-primary text-white p-8 lg:p-12 flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center p-1.5 shadow-sm overflow-hidden">
            <img src={logo} alt="Logo Brisons le silence" className="w-full h-full object-cover" />
          </div>
          <span className="font-heading font-bold text-xl">
            Brisons le <span className="text-secondary">silence</span>
          </span>
        </div>

        <div className="my-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-0.5 bg-secondary"></span>
            <span className="text-xs font-semibold tracking-widest text-secondary uppercase">
              Espace sécurisé
            </span>
          </div>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl leading-tight mb-6">
            Heureuse de vous revoir.
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            Connectez-vous pour retrouver votre espace personnel en toute confidentialité.
          </p>

          <div className="mt-10 bg-white/10 border border-white/20 rounded-xl p-5 flex gap-4">
            <ShieldCheck className="w-6 h-6 shrink-0 mt-1" />
            <div>
              <p className="font-semibold mb-1">Votre sécurité est notre priorité</p>
              <p className="text-sm text-white/75">
                Vos données sont chiffrées et ne seront jamais partagées.
              </p>
            </div>
          </div>
        </div>

        <p className="text-sm text-white/70">
          Besoin d'aide immédiate ? Appelez le <strong>117</strong>
        </p>
      </div>

      {/* ---------- COLONNE DROITE (BLANCHE) ---------- */}
      <div className="lg:w-[55%] bg-white p-8 lg:p-12 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-secondary"></span>
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              Se connecter
            </span>
          </div>
          <h1 className="font-heading font-bold text-3xl lg:text-4xl text-gray-900 mb-2">
            Accéder à mon espace
          </h1>
          <p className="text-gray-500 mb-8">
            Renseignez vos identifiants confidentiels.
          </p>

          {success && (
            <div className="mb-6 flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Adresse e-mail
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-primary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.com"
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-primary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Votre mot de passe"
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-primary"
                />
                Se souvenir de moi
              </label>
              <button type="button" className="text-primary font-semibold hover:underline">
                Mot de passe oublié ?
              </button>
            </div>

            {error && (
              <p className="text-sm text-danger bg-red-50 px-3 py-2 rounded">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition disabled:opacity-60"
            >
              {loading ? 'Connexion...' : 'Se connecter'}
              {!loading && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>

          <p className="text-center text-gray-600 mt-8">
            Vous n'avez pas encore de compte ?{' '}
            <Link to="/register" className="text-primary font-semibold hover:underline">
              S'inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}