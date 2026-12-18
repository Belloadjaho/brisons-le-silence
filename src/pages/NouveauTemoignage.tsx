import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Quote, ShieldCheck, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

type DisplayMode = 'pseudonym' | 'real_name' | 'anonymous';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function NouveauTemoignage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [city, setCity] = useState('');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('pseudonym');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const token =
    localStorage.getItem('token') || sessionStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API}/api/testimonies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          content,
          city,
          display_mode: displayMode,
          display_name: displayMode === 'anonymous' ? null : displayName,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.sqlError || data.message || "Erreur lors de l'envoi.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError('Impossible de joindre le serveur.');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  const isNameRequired =
    displayMode === 'pseudonym' || displayMode === 'real_name';

  // ✅ ÉCRAN DE SUCCÈS
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-50/40 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9 text-green-600" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-gray-900 mb-3">
              Témoignage envoyé !
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">
              Merci de votre confiance. Votre récit a bien été reçu et sera relu par notre équipe avant publication.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/temoignages"
                className="bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition"
              >
                Voir les témoignages
              </Link>
              <Link
                to="/"
                className="border border-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-50/40 flex flex-col">
      <Header />

      <main className="flex-1 py-12 lg:py-16 px-6 lg:px-10">
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-0.5 bg-secondary"></span>
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              Un espace sûr
            </span>
          </div>
          <h1 className="font-heading font-bold text-4xl lg:text-5xl leading-tight text-primary mb-4">
            Votre histoire <br /> peut tout changer.
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Chaque témoignage aide à briser le silence et rappelle à une autre victime qu'elle n'est pas seule.
          </p>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-secondary px-6 py-4">
            <p className="text-primary font-semibold mb-1">
              « Parler a été le premier pas vers ma liberté. »
            </p>
            <p className="text-xs text-gray-500">— Témoignage anonyme</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-10">
          <div className="flex items-start gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shrink-0">
              <Quote className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl text-gray-900">
                Partager mon témoignage
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Prenez votre temps. Vous restez maître de votre récit.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Titre de votre témoignage
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Donnez un titre à votre histoire"
                required
                maxLength={150}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Votre histoire
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Écrivez ici, à votre rythme..."
                required
                rows={8}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 resize-y"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Ville <span className="text-gray-400 font-normal">(facultatif)</span>
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex. Cotonou"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Comment souhaitez-vous apparaître ?
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                <label
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border cursor-pointer transition ${
                    displayMode === 'pseudonym'
                      ? 'border-primary bg-primary/5 text-primary font-semibold'
                      : 'border-gray-200 text-gray-700 hover:border-primary/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="display_mode"
                    value="pseudonym"
                    checked={displayMode === 'pseudonym'}
                    onChange={() => setDisplayMode('pseudonym')}
                    className="accent-primary"
                  />
                  Pseudonyme
                </label>

                <label
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border cursor-pointer transition ${
                    displayMode === 'real_name'
                      ? 'border-primary bg-primary/5 text-primary font-semibold'
                      : 'border-gray-200 text-gray-700 hover:border-primary/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="display_mode"
                    value="real_name"
                    checked={displayMode === 'real_name'}
                    onChange={() => setDisplayMode('real_name')}
                    className="accent-primary"
                  />
                  Prénom uniquement
                </label>

                <label
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border cursor-pointer transition ${
                    displayMode === 'anonymous'
                      ? 'border-primary bg-primary/5 text-primary font-semibold'
                      : 'border-gray-200 text-gray-700 hover:border-primary/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="display_mode"
                    value="anonymous"
                    checked={displayMode === 'anonymous'}
                    onChange={() => setDisplayMode('anonymous')}
                    className="accent-primary"
                  />
                  Anonymat total
                </label>
              </div>

              {displayMode !== 'anonymous' && (
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    {displayMode === 'pseudonym'
                      ? 'Votre pseudonyme'
                      : 'Votre prénom'}
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={
                      displayMode === 'pseudonym'
                        ? 'Ex. Espoir, Afi…'
                        : 'Ex. Mireille'
                    }
                    required={isNameRequired}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              )}
            </div>

            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex gap-3">
              <ShieldCheck className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
              <div className="text-sm text-green-800">
                <p className="font-semibold">Vos données sont protégées.</p>
                <p>Les témoignages sont modérés avant publication.</p>
              </div>
            </div>

            {error && (
              <p className="text-sm text-danger bg-red-50 px-3 py-2 rounded">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition disabled:opacity-60"
            >
              {loading ? 'Envoi...' : 'Envoyer mon témoignage'}
              {!loading && <ArrowRight className="w-5 h-5" />}
            </button>

            <p className="text-center text-xs text-gray-500">
              Vous pouvez à tout moment demander la suppression de votre récit en{' '}
              <Link to="/urgence" className="text-primary hover:underline">
                nous contactant
              </Link>
              .
            </p>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}