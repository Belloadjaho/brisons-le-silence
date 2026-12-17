import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Quote, ArrowRight, Loader2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

type Temoignage = {
  id: number;
  title: string;
  content: string;
  city: string;
  display_mode: 'anonymous' | 'pseudonym' | 'real_name' | string;
  display_name: string | null;
  created_at: string;
};

// Formate une date ISO en français (ex: "12 juin 2025")
function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// Choisit le nom à afficher selon display_mode
function getDisplayName(t: Temoignage) {
  if (t.display_mode === 'anonymous') return 'Anonyme';
  if (t.display_name && t.display_name.trim() !== '') return t.display_name;
  return 'Anonyme';
}

export default function Temoignages() {
  const [temoignages, setTemoignages] = useState<Temoignage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [villeActive, setVilleActive] = useState('Toutes');

  useEffect(() => {
    fetch('http://localhost:3000/api/testimonies')
      .then((res) => {
        if (!res.ok) throw new Error('Erreur serveur');
        return res.json();
      })
      .then((data: Temoignage[]) => {
        setTemoignages(data);
      })
      .catch((err) => {
        console.error(err);
        setError('Impossible de charger les témoignages.');
      })
      .finally(() => setLoading(false));
  }, []);

  // Villes dynamiques : "Toutes" + villes uniques présentes dans les témoignages
  const villes = [
    'Toutes',
    ...Array.from(new Set(temoignages.map((t) => t.city).filter(Boolean))),
  ];

  const temoignagesFiltres =
    villeActive === 'Toutes'
      ? temoignages
      : temoignages.filter((t) => t.city === villeActive);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1">
        {/* ---------- EN-TÊTE ---------- */}
        <section className="bg-purple-50/60 py-16 lg:py-20 px-6 lg:px-10 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-6 h-0.5 bg-secondary"></span>
              <span className="text-xs font-semibold tracking-widest text-primary uppercase">
                Des voix qui comptent
              </span>
              <span className="w-6 h-0.5 bg-secondary"></span>
            </div>
            <h1 className="font-heading font-bold text-4xl lg:text-5xl leading-tight text-gray-900 mb-4">
              Leurs histoires, <span className="text-primary">leur courage.</span>
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Des récits authentiques, partagés pour reconstruire et donner de la force à celles qui en ont besoin.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mt-4 italic">
              Derrière chaque témoignage, il y a un chemin de courage. Ces récits sont partagés avec l'accord de leurs autrices.
            </p>
          </div>
        </section>

        {/* ---------- FILTRES + BOUTON TÉMOIGNER ---------- */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-6 lg:px-10 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {villes.map((ville) => (
                <button
                  key={ville}
                  onClick={() => setVilleActive(ville)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                    villeActive === ville
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-primary/50 hover:text-primary'
                  }`}
                >
                  {ville}
                </button>
              ))}
            </div>

            <Link
              to="/temoignages/nouveau"
              className="bg-primary text-white font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition w-full lg:w-auto"
            >
              Témoigner <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* ---------- LISTE DES TÉMOIGNAGES ---------- */}
        <section className="py-14 px-6 lg:px-10">
          <div className="max-w-6xl mx-auto">
            {/* Chargement */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
                <p>Chargement des témoignages…</p>
              </div>
            )}

            {/* Erreur */}
            {!loading && error && (
              <div className="text-center py-16 text-danger">
                <p>{error}</p>
              </div>
            )}

            {/* Liste */}
            {!loading && !error && temoignagesFiltres.length > 0 && (
              <div className="grid md:grid-cols-2 gap-6">
                {temoignagesFiltres.map((t) => (
                  <article
                    key={t.id}
                    className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-lg transition relative overflow-hidden"
                  >
                    {/* Barre orange à gauche */}
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>

                    {/* En-tête de la carte */}
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                          {getDisplayName(t).charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-heading font-bold text-gray-900">
                            {getDisplayName(t)}
                          </p>
                          <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-primary" />
                            {t.city} · {formatDate(t.created_at)}
                          </p>
                        </div>
                      </div>
                      <Quote className="w-6 h-6 text-gray-200" />
                    </div>

                    {/* Titre */}
                    <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                      {t.title}
                    </h3>

                    {/* Contenu tronqué */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {t.content.length > 200
                        ? `${t.content.slice(0, 200).trim()}…`
                        : t.content}
                    </p>

                    {/* Lien */}
                    <Link
                      to={`/temoignages/${t.id}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline"
                    >
                      Lire le témoignage <ArrowRight className="w-4 h-4" />
                    </Link>
                  </article>
                ))}
              </div>
            )}

            {/* État vide */}
            {!loading && !error && temoignagesFiltres.length === 0 && (
              <div className="text-center py-20 max-w-md mx-auto">
                <Quote className="w-10 h-10 text-primary/30 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
                  Aucun témoignage pour l'instant
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  {villeActive === 'Toutes'
                    ? "Sois la première à briser le silence. Ton histoire peut tout changer."
                    : `Aucun témoignage à ${villeActive} pour le moment.`}
                </p>
                <Link
                  to="/temoignages/nouveau"
                  className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition"
                >
                  Partager mon témoignage <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}