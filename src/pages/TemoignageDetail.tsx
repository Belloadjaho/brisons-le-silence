import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, Quote, Loader2, Heart } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

type Temoignage = {
  id: string;
  title: string;
  content: string;
  city: string | null;
  display_mode: string;
  display_name: string | null;
  created_at: string;
};

function getDisplayName(t: Temoignage) {
  if (t.display_mode === 'anonymous') return 'Anonyme';
  if (t.display_name && t.display_name.trim() !== '') return t.display_name;
  return 'Anonyme';
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function TemoignageDetail() {
  const { id } = useParams();
  const [temoignage, setTemoignage] = useState<Temoignage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    fetch(`http://localhost:3000/api/testimonies/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Témoignage introuvable');
        return res.json();
      })
      .then((data: Temoignage) => setTemoignage(data))
      .catch(() => setError('Ce témoignage est introuvable ou n’est pas encore publié.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !temoignage) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <Quote className="w-10 h-10 text-primary/30 mx-auto mb-4" />
            <h1 className="font-heading font-bold text-2xl text-gray-900 mb-2">
              Témoignage introuvable
            </h1>
            <p className="text-gray-500 mb-6">{error}</p>
            <Link
              to="/temoignages"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition"
            >
              <ArrowLeft className="w-4 h-4" /> Retour aux témoignages
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Préparation des paramètres pour le don
  const isAnonymous =
    temoignage.display_mode === 'anonymous' ||
    !temoignage.display_name ||
    temoignage.display_name.trim() === '';

  const donUrl = `/don?title=${encodeURIComponent(
    temoignage.title
  )}&author=${encodeURIComponent(
    isAnonymous ? '' : temoignage.display_name || ''
  )}&anonymous=${isAnonymous ? '1' : '0'}`;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 py-12 lg:py-16 px-6 lg:px-10">
        <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden">
          {/* Barre orange à gauche */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>

          <div className="p-8 lg:p-12">
            {/* En-tête auteur */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                  {getDisplayName(temoignage).charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-heading font-bold text-gray-900 text-lg">
                    {getDisplayName(temoignage)}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-4 h-4 text-primary" />
                    {temoignage.city || 'Ville non précisée'} ·{' '}
                    {formatDate(temoignage.created_at)}
                  </p>
                </div>
              </div>
              <Quote className="w-8 h-8 text-gray-200 shrink-0" />
            </div>

            {/* Titre */}
            <h1 className="font-heading font-bold text-3xl lg:text-4xl text-gray-900 leading-tight mb-6">
              {temoignage.title}
            </h1>

            {/* Contenu complet */}
            <div className="text-gray-700 leading-relaxed whitespace-pre-line text-base lg:text-lg mb-10">
              {temoignage.content}
            </div>

            {/* Encart don doux */}
            <div className="mb-8 rounded-2xl bg-primary/5 border border-primary/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading font-bold text-gray-900 text-sm sm:text-base">
                    Cette histoire vous a touché·e ?
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                    Soutenez notre mission d’écoute et d’accompagnement.
                  </p>
                </div>
              </div>
              <Link
                to={donUrl}
                className="inline-flex items-center justify-center gap-2 bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary/90 transition shrink-0"
              >
                Faire un don <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
              <Link
                to="/temoignages"
                className="inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 font-semibold px-5 py-3 rounded-lg hover:bg-gray-50 transition"
              >
                <ArrowLeft className="w-4 h-4" /> Retour aux témoignages
              </Link>

              <Link
                to="/temoignages/nouveau"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-5 py-3 rounded-lg hover:bg-primary/90 transition"
              >
                Témoigner à mon tour <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}