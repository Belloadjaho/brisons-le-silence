import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  HeartHandshake, User, MessageCircle, ArrowRight,
  CheckCircle2, ShieldCheck, FileText, Quote, X
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import donImg from '../assets/don.jpg';

const WHATSAPP_NUMBER = '2290166396634';
const MONTANTS_PREDEFINIS = [1000, 5000, 10000];

type Destination = 'ong' | 'victime';

export default function Don() {
  const [searchParams] = useSearchParams();

  const testimonyTitle = searchParams.get('title') || '';
  const testimonyAuthor = searchParams.get('author') || '';
  const isAnonymousParam = searchParams.get('anonymous') === '1';
  const hasTestimony = Boolean(testimonyTitle);

  const [montantChoisi, setMontantChoisi] = useState<number | 'autre'>(5000);
  const [montantLibre, setMontantLibre] = useState('');
  const [destination, setDestination] = useState<Destination>(
    hasTestimony ? 'victime' : 'victime'
  );
  const [linkedTestimony, setLinkedTestimony] = useState(hasTestimony);

  useEffect(() => {
    if (hasTestimony) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDestination('victime');
      setLinkedTestimony(true);
    }
  }, [hasTestimony]);

  const montantEffectif =
    montantChoisi === 'autre' ? Number(montantLibre) || 0 : montantChoisi;
  const formatted = montantEffectif.toLocaleString('fr-FR');

  const handleWhatsApp = () => {
    const isLinkedAndVictim =
      destination === 'victime' && linkedTestimony && testimonyTitle;

    const destLabel =
      destination === 'ong'
        ? "Soutenir l'ONG (actions d'écoute et de protection)"
        : isLinkedAndVictim
          ? `Soutenir le témoignage « ${testimonyTitle} »`
          : 'Soutenir une victime spécifique';

    let contextLine = '';
    if (isLinkedAndVictim) {
      const authorPart =
        !isAnonymousParam && testimonyAuthor
          ? ` de ${testimonyAuthor}`
          : '';
      contextLine = `\n• Témoignage concerné : « ${testimonyTitle} »${authorPart}`;
    }

    const message = encodeURIComponent(
`Bonjour, je suis actuellement sur le site « Brisons le silence » et je souhaite effectuer un don.

Voici les détails de ma contribution :
• Montant : ${formatted} FCFA
• Destination : ${destLabel}${contextLine}

Merci de bien vouloir m'indiquer la procédure de paiement sécurisée ainsi que les modalités de traçabilité de ce don. Je reste disponible pour tout complément d'information.

Cordialement.`
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-purple-50/40 flex flex-col">
      <Header />

      <main className="flex-1">
        {/* ---------- EN-TÊTE ---------- */}
        <section className="py-14 lg:py-20 px-6 lg:px-10 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-bold tracking-widest text-secondary uppercase mb-4">
              Chaque geste compte
            </p>
            <h1 className="font-heading font-bold text-4xl lg:text-5xl leading-tight text-gray-900 mb-4">
              Votre don redonne <br />
              <span className="text-primary">du pouvoir d’agir.</span>
            </h1>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
              100 % de votre contribution finance l’écoute, la mise à l’abri et l’accompagnement des victimes.
            </p>
          </div>
        </section>

        {/* ---------- CONTENU 2 COLONNES ---------- */}
        <section className="px-6 lg:px-10 pb-20">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-start">
            {/* ================= COLONNE GAUCHE ================= */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-8">
              {/* 01 — Montant */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary font-heading font-bold text-sm flex items-center justify-center">
                    01
                  </div>
                  <h2 className="font-heading font-bold text-xl text-gray-900">
                    Choisissez un montant
                  </h2>
                </div>
                <p className="text-sm text-gray-500 mb-5 ml-12">
                  Même un petit don peut déclencher un grand changement.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {MONTANTS_PREDEFINIS.map((m) => {
                    const active = montantChoisi === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMontantChoisi(m)}
                        className={`relative p-4 rounded-xl border-2 text-center transition-all duration-200 hover:scale-105 hover:shadow-lg ${
                          active
                            ? 'border-primary bg-primary/5 shadow-md'
                            : 'border-gray-200 bg-white hover:border-primary/50'
                        }`}
                      >
                        <p
                          className={`font-heading font-bold text-lg ${
                            active ? 'text-primary' : 'text-gray-900'
                          }`}
                        >
                          {m.toLocaleString('fr-FR')}
                        </p>
                        <p className="text-xs text-gray-500">FCFA</p>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setMontantChoisi('autre')}
                    className={`relative p-4 rounded-xl border-2 text-center transition-all duration-200 hover:scale-105 hover:shadow-lg ${
                      montantChoisi === 'autre'
                        ? 'border-primary bg-primary/5 shadow-md'
                        : 'border-gray-200 bg-white hover:border-primary/50'
                    }`}
                  >
                    {montantChoisi === 'autre' && (
                      <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
                    )}
                    <p
                      className={`font-heading font-bold text-lg ${
                        montantChoisi === 'autre' ? 'text-primary' : 'text-gray-900'
                      }`}
                    >
                      Autre
                    </p>
                    <p className="text-xs text-gray-500">montant libre</p>
                  </button>
                </div>

                {montantChoisi === 'autre' && (
                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Montant libre
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={montantLibre}
                        onChange={(e) => setMontantLibre(e.target.value)}
                        placeholder="Ex. 25 000"
                        min={0}
                        className="w-full pl-4 pr-16 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500">
                        FCFA
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <hr className="border-gray-100" />

              {/* 02 — Destination */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary font-heading font-bold text-sm flex items-center justify-center">
                    02
                  </div>
                  <h2 className="font-heading font-bold text-xl text-gray-900">
                    Choisissez sa destination
                  </h2>
                </div>
                <p className="text-sm text-gray-500 mb-5 ml-12">
                  Vous décidez où votre aide aura le plus d’impact.
                </p>

                {/* Encart témoignage lié (uniquement si destination === 'victime') */}
                {hasTestimony && linkedTestimony && destination === 'victime' && (
                  <div className="mb-5 rounded-xl bg-primary/5 border border-primary/15 p-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-0.5">
                        Vous soutenez ce témoignage
                      </p>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        « {testimonyTitle} »
                      </p>
                      {!isAnonymousParam && testimonyAuthor && (
                        <p className="text-xs text-gray-500 mt-0.5">
                          Témoignage de {testimonyAuthor}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setLinkedTestimony(false);
                        setDestination('victime');
                      }}
                      title="Retirer ce témoignage (soutenir une victime sans lien)"
                      className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setDestination('ong');
                      setLinkedTestimony(false);
                    }}
                    className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 hover:scale-[1.03] hover:shadow-lg ${
                      destination === 'ong'
                        ? 'border-primary bg-primary/5 shadow-md'
                        : 'border-gray-200 bg-white hover:border-primary/50'
                    }`}
                  >
                    {destination === 'ong' && (
                      <CheckCircle2 className="w-4 h-4 text-primary absolute top-3 right-3" />
                    )}
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <p className="font-heading font-bold text-gray-900 mb-1">
                      Soutenir l’ONG
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Finance nos actions d’écoute et de protection.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDestination('victime')}
                    className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 hover:scale-[1.03] hover:shadow-lg ${
                      destination === 'victime'
                        ? 'border-primary bg-primary/5 shadow-md'
                        : 'border-gray-200 bg-white hover:border-primary/50'
                    }`}
                  >
                    {destination === 'victime' && (
                      <CheckCircle2 className="w-4 h-4 text-primary absolute top-3 right-3" />
                    )}
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                      <User className="w-5 h-5" />
                    </div>
                    <p className="font-heading font-bold text-gray-900 mb-1">
                      Soutenir une victime spécifique
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {linkedTestimony && testimonyTitle && destination === 'victime'
                        ? `Lié au témoignage « ${testimonyTitle} ».`
                        : 'Nous vous aiderons à choisir après le contact.'}
                    </p>
                  </button>
                </div>
              </div>

              {/* Bouton WhatsApp */}
              <button
                type="button"
                onClick={handleWhatsApp}
                disabled={montantEffectif <= 0}
                className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl px-5 py-4 flex items-center gap-3 transition-all duration-200 hover:scale-[1.02] active:scale-[0.99] shadow-lg shadow-green-500/20"
              >
                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-heading font-bold text-base sm:text-lg">
                    Continuer sur WhatsApp
                  </p>
                  <p className="text-xs text-white/90">
                    Don de {formatted} FCFA · Paiement sécurisé
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>

              <p className="flex items-center justify-center gap-2 text-xs text-gray-500 text-center">
                <ShieldCheck className="w-4 h-4 text-gray-400" />
                Vous échangerez avec un membre vérifié de notre équipe.
              </p>
            </div>

            {/* ================= COLONNE DROITE ================= */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Image + citation */}
              <div className="relative aspect-[4/3] overflow-hidden group">
                <img
                  src={donImg}
                  alt="Femme souriante"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-start gap-3 text-white">
                  <Quote className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                  <p className="font-heading font-bold text-base sm:text-lg leading-snug">
                    Votre aide devient une nouvelle chance.
                  </p>
                </div>
              </div>

              {/* Impact */}
              <div className="p-6 sm:p-8">
                <p className="text-xs font-bold tracking-widest text-secondary uppercase mb-2">
                  Votre impact
                </p>
                <h3 className="font-heading font-bold text-2xl text-gray-900 mb-6">
                  {formatted} FCFA, c’est par exemple…
                </h3>

                <ul className="space-y-4">
                  {[
                    {
                      title: 'Une séance d’écoute spécialisée',
                      desc: 'pour permettre à une victime d’être entendue.',
                    },
                    {
                      title: 'Un déplacement sécurisé',
                      desc: 'vers un centre d’accueil ou de soins.',
                    },
                    {
                      title: 'Un premier conseil juridique',
                      desc: 'pour comprendre ses droits et ses options.',
                    },
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0 transition-transform duration-200 hover:translate-x-1"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Transparence */}
              <div className="bg-purple-50 px-6 sm:px-8 py-5 flex items-start gap-3 border-t border-purple-100">
                <div className="w-10 h-10 rounded-xl bg-white text-primary flex items-center justify-center shrink-0 shadow-sm">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading font-bold text-gray-900 text-sm">
                    Transparence totale
                  </p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Un rapport d’impact est publié chaque trimestre.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}