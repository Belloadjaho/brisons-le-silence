import {
  Phone, AlertTriangle, Shield, Heart, MessageCircle
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NUMEROS = [
  {
    numero: '117',
    nom: 'Police républicaine',
    desc: 'Danger immédiat, agression ou menace',
    icon: Shield,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    tel: '117',
  },
  {
    numero: '118',
    nom: 'Sapeurs-pompiers',
    desc: 'Urgence vitale, accident ou incendie',
    icon: AlertTriangle,
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
    tel: '118',
  },
  {
    numero: '112',
    nom: 'SAMU Bénin',
    desc: 'Urgence médicale et premiers secours',
    icon: Heart,
    iconBg: 'bg-red-100',
    iconColor: 'text-danger',
    tel: '112',
  },
  {
    numero: '+229 01 66 39 66 34',
    nom: 'Brisons le silence. Appeler ONG',
    desc: 'Écoute confidentielle et orientation',
    icon: MessageCircle,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    tel: '+2290166396634',
  },
];

const PLAN_SECURITE = [
  'Identifiez une personne de confiance et convenez d’un mot-code.',
  'Gardez vos documents essentiels dans un endroit accessible.',
  'Effacez votre historique si votre appareil est surveillé.',
];

export default function Urgence() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1">
        {/* ---------- EN-TÊTE ---------- */}
        <section className="bg-purple-50/60 py-16 lg:py-20 px-6 lg:px-10 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-bold tracking-widest text-secondary uppercase mb-4">
              Aide immédiate · Bénin
            </p>
            <h1 className="font-heading font-bold text-4xl lg:text-5xl leading-tight text-gray-900 mb-2">
              Vous êtes en danger ? <br />
              <span className="text-primary">Appelez maintenant.</span>
            </h1>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed mt-4">
              Ces numéros sont accessibles depuis le Bénin. Si vous le pouvez, éloignez-vous du danger avant d’appeler.
            </p>
          </div>
        </section>

        {/* ---------- BANNIÈRE DANGER IMMÉDIAT (hover glow) ---------- */}
        <section className="px-6 lg:px-10 -mt-4">
          <div className="max-w-5xl mx-auto bg-red-50 border border-red-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(220,38,38,0.15)] hover:border-red-300">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-red-100 text-danger flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-110">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-heading font-bold text-gray-900">
                  Danger immédiat
                </p>
                <p className="text-sm text-gray-600">
                  Ne confrontez pas l’agresseur. Rejoignez un lieu public ou une personne de confiance.
                </p>
              </div>
            </div>

            <a
              href="tel:117"
              className="bg-danger text-white font-semibold px-5 py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 shrink-0 shadow-sm"
            >
              <Phone className="w-4 h-4" /> Appeler le 117
            </a>
          </div>
        </section>

        {/* ---------- CARTES NUMÉROS (hover glow + zoom) ---------- */}
        <section className="py-12 px-6 lg:px-10">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            {NUMEROS.map((n) => {
              const Icon = n.icon;
              return (
                <div
                  key={n.numero}
                  className="group relative bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col justify-between gap-6 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-[0_0_30px_rgba(91,33,182,0.15)]"
                >
                  {/* Barre lumineuse en haut au survol */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${n.iconBg} ${n.iconColor} flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(91,33,182,0.25)]`}
                    >
                      <Icon className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-1">
                        Numéro d’urgence
                      </p>
                      <h3 className="font-heading font-bold text-lg text-gray-900 transition-colors duration-300 group-hover:text-primary">
                        {n.nom}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">{n.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <p className="font-heading font-bold text-2xl lg:text-3xl text-primary break-all transition-transform duration-300 group-hover:scale-105 origin-left">
                      {n.numero}
                    </p>
                    <a
                      href={`tel:${n.tel}`}
                      className="bg-secondary text-white text-sm font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 shrink-0 shadow-sm"
                    >
                      <Phone className="w-4 h-4" /> Appeler
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------- PLAN DE SÉCURITÉ ---------- */}
        <section className="pb-16 px-6 lg:px-10">
          <div className="max-w-5xl mx-auto bg-primary text-white rounded-3xl p-8 lg:p-12 grid lg:grid-cols-2 gap-10 items-center transition-all duration-300 hover:shadow-2xl">
            {/* Gauche */}
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-5 transition-transform duration-300 hover:scale-110">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="font-heading font-bold text-2xl lg:text-3xl leading-tight mb-4">
                Préparez votre plan de sécurité
              </h2>
              <p className="text-white/80 text-sm lg:text-base leading-relaxed">
                Quelques gestes simples peuvent vous aider à agir rapidement si la situation devient dangereuse.
              </p>
            </div>

            {/* Droite : étapes */}
            <div className="space-y-4">
              {PLAN_SECURITE.map((etape, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 pb-4 border-b border-white/15 last:border-0 last:pb-0 group/step"
                >
                  <div className="w-8 h-8 rounded-full bg-secondary text-white font-bold text-sm flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/step:scale-110">
                    {i + 1}
                  </div>
                  <p className="text-sm lg:text-base text-white/90 pt-1 transition-colors duration-300 group-hover/step:text-white">
                    {etape}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}