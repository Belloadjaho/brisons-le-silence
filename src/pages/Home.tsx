import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Heart, ShieldCheck, Phone, Quote, Lock
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero from '../assets/hero.jpg';

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    const rawUser = localStorage.getItem('user') || sessionStorage.getItem('user');

    if (token && rawUser) {
      try {
        const user = JSON.parse(rawUser);
        if (user.role === 'admin') {
          navigate('/admin', { replace: true });
        }
      } catch {
        /* ignore */
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1">
        {/* ---------- HERO ---------- */}
        <section className="bg-gradient-to-br from-white via-white to-purple-50 py-16 lg:py-24 px-6 lg:px-10">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold tracking-widest text-primary uppercase">
                  Votre voix compte
                </span>
              </div>
              <h1 className="font-heading font-bold text-4xl lg:text-6xl leading-tight text-gray-900 mb-6">
                Aucune victime ne devrait{' '}
                <span className="text-primary">souffrir en silence.</span>
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Un espace sûr pour témoigner, être écoutée et retrouver le chemin vers une vie libre de toute violence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/temoignages/nouveau"
                  className="bg-primary text-white font-semibold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
                >
                  Témoigner en sécurité <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/don"
                  className="bg-secondary text-white font-semibold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
                >
                  <Heart className="w-5 h-5" /> Faire un don
                </Link>
              </div>

              <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-primary" /> 100% confidentiel
                </span>
                <span className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" /> Écoute bienveillante
                </span>
                <span className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" /> Données protégées
                </span>
              </div>
            </div>

            <div className="relative group">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={hero}
                  alt="Femme au foulard, symbole de résilience"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-5 py-3 border border-gray-100">
                <p className="text-2xl font-heading font-bold text-primary">+ 1240</p>
                <p className="text-xs text-gray-500">personnes accompagnées</p>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 max-w-xs border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">Vous n'êtes pas seule.</p>
                  <p className="text-xs text-gray-500">Nous vous croyons. Nous sommes là.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- BANDE VIOLETTE CHIFFRES ---------- */}
        <section className="bg-primary text-white py-12 px-6 lg:px-10">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:text-left">
            <div>
              <p className="font-heading font-bold text-4xl mb-1">24h/24</p>
              <p className="text-white/75 text-sm">Une écoute disponible</p>
            </div>
            <div>
              <p className="font-heading font-bold text-4xl mb-1">12</p>
              <p className="text-white/75 text-sm">Centres partenaires</p>
            </div>
            <div>
              <p className="font-heading font-bold text-4xl mb-1">98%</p>
              <p className="text-white/75 text-sm">Des récits anonymisés</p>
            </div>
            <div>
              <p className="font-heading font-bold text-2xl leading-tight">
                Vous n'êtes <span className="text-secondary">pas seule.</span>
              </p>
            </div>
          </div>
        </section>

        {/* ---------- NOTRE MISSION ---------- */}
        <section className="py-20 px-6 lg:px-10 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="w-6 h-0.5 bg-secondary"></span>
                <span className="text-xs font-semibold tracking-widest text-primary uppercase">
                  Notre mission
                </span>
              </div>
              <h2 className="font-heading font-bold text-3xl lg:text-5xl text-gray-900 leading-tight">
                Transformer le silence <br /> en force collective.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="group relative p-8 rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_25px_rgba(91,33,182,0.15)] overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-[0_0_15px_rgba(91,33,182,0.3)]">
                  <Quote className="w-7 h-7 text-primary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-3 transition-colors duration-300 group-hover:text-primary">
                  Libérer la parole
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Un espace modéré et bienveillant pour raconter son histoire sans jugement.
                </p>
              </div>

              <div className="group relative p-8 rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_25px_rgba(91,33,182,0.15)] overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-[0_0_15px_rgba(91,33,182,0.3)]">
                  <ShieldCheck className="w-7 h-7 text-primary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-3 transition-colors duration-300 group-hover:text-primary">
                  Protéger et orienter
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Des ressources fiables et des contacts locaux pour agir en toute sécurité.
                </p>
              </div>

              <div className="group relative p-8 rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_25px_rgba(91,33,182,0.15)] overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-[0_0_15px_rgba(91,33,182,0.3)]">
                  <Heart className="w-7 h-7 text-primary transition-transform duration-300 group-hover:scale-125" />
                </div>
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-3 transition-colors duration-300 group-hover:text-primary">
                  Soutenir concrètement
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Chaque don finance un accompagnement psychologique, juridique ou matériel.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- TÉMOIGNAGE VEDETTE ---------- */}
        <section className="py-20 px-6 lg:px-10 bg-purple-50/60">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Quote className="w-6 h-6 text-primary" />
            </div>
            <blockquote className="font-heading font-bold text-2xl lg:text-3xl text-gray-900 leading-snug mb-6">
              « Le jour où j'ai parlé, j'ai compris que le courage n'était pas de ne plus avoir peur,
              mais de ne plus laisser la peur décider. »
            </blockquote>
            <p className="text-sm text-gray-500 mb-6">
              — Témoignage anonyme, Cotonou
            </p>
            <Link
              to="/temoignages"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              Découvrir d'autres histoires <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* ---------- CTA FINAL + CARTE URGENCE COLLÉE ---------- */}
        <section className="bg-primary text-white pt-20 pb-28 px-6 lg:px-10 text-center relative">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold tracking-widest text-white/80 uppercase mb-4">
              Ensemble, brisons le silence.
            </p>
            <h2 className="font-heading font-bold text-3xl lg:text-5xl leading-tight mb-8">
              Votre histoire peut aider <br /> une autre personne à parler.
            </h2>
            <Link
              to="/temoignages/nouveau"
              className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300"
            >
              Partager mon témoignage <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="absolute bottom-6 right-6 lg:right-10">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500">Besoin d'aide maintenant ?</p>
                <p className="font-heading font-bold text-lg text-gray-900">Appelez le 117</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}