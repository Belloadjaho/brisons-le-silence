import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.jpg';

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!accepted) {
      setError("Vous devez accepter les conditions d'utilisation.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Erreur lors de la création du compte.');
      } else {
        // ✅ Redirection vers la page de connexion avec un message de succès
        navigate('/login', { state: { registered: true } });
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
        {/* Logo + nom */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-sm">
            <img
              src={logo}
              alt="Logo Brisons le silence"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-heading font-bold text-xl">
            Brisons le <span className="text-secondary">silence</span>
          </span>
        </div>

        {/* Bloc central */}
        <div className="my-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-0.5 bg-secondary"></span>
            <span className="text-xs font-semibold tracking-widest text-secondary uppercase">
              Espace sécurisé
            </span>
          </div>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl leading-tight mb-6">
            Rejoignez une communauté qui agit.
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            Créez votre compte pour suivre vos actions, vos dons et accéder à un accompagnement personnalisé.
          </p>

          {/* Carte sécurité */}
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

        {/* Bas */}
        <p className="text-sm text-white/70">
          Besoin d'aide immédiate ? Appelez le <strong>117</strong>
        </p>
      </div>

      {/* ---------- COLONNE DROITE (BLANCHE) ---------- */}
      <div className="lg:w-[55%] bg-white p-8 lg:p-12 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          {/* En-tête */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-secondary"></span>
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              Créer un compte
            </span>
          </div>
          <h1 className="font-heading font-bold text-3xl lg:text-4xl text-gray-900 mb-2">
            Bienvenue parmi nous
          </h1>
          <p className="text-gray-500 mb-8">
            Quelques informations suffisent pour commencer.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nom */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Nom ou pseudonyme
              </label>
              <div className="relative">
                <User className="w-5 h-5 text-primary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom d'usage"
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            {/* Email */}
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

            {/* Mot de passe */}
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
                  placeholder="8 caractères minimum"
                  required
                  minLength={8}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            {/* Conditions */}
            <label className="flex items-start gap-3 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="mt-1 w-4 h-4 accent-primary"
              />
              <span>
                J'accepte les conditions d'utilisation et la politique de confidentialité.
              </span>
            </label>

            {error && (
              <p className="text-sm text-danger bg-red-50 px-3 py-2 rounded">{error}</p>
            )}

            {/* Bouton créer */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition disabled:opacity-60"
            >
              {loading ? 'Création...' : 'Créer mon compte'}
              {!loading && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>

          {/* Bas de page */}
          <p className="text-center text-gray-600 mt-8">
            Vous avez déjà un compte ?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}