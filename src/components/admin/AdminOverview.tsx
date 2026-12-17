import {
  MessageCircle, DollarSign, Users, MapPin, Eye, X, Check,
} from 'lucide-react';
import type { Testimony } from './TestimonyModal';

export type Stats = {
  pending: number;
  approved: number;
  rejected: number;
  totalTestimonies: number;
  donationsTotal: number;
  usersCount: number;
};

type Props = {
  stats: Stats;
  pendingList: Testimony[];
  onGoToTestimonies: () => void;
  onOpenTestimony: (t: Testimony) => void;
  onStatusChange: (id: string, status: string) => void;
};

export default function AdminOverview({
  stats,
  pendingList,
  onGoToTestimonies,
  onOpenTestimony,
  onStatusChange,
}: Props) {
  return (
    <>
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-500">En attente</p>
            <p className="font-heading font-bold text-3xl text-gray-900">
              {stats.pending}
            </p>
          </div>
          <button
            onClick={onGoToTestimonies}
            className="text-xs font-semibold text-green-600 hover:underline"
          >
            À modérer
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-500">Dons enregistrés</p>
            <p className="font-heading font-bold text-2xl text-gray-900">
              {stats.donationsTotal.toLocaleString('fr-FR')} F
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-500">Témoignages total</p>
            <p className="font-heading font-bold text-3xl text-gray-900">
              {stats.totalTestimonies}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-bold text-lg text-gray-900">
            Témoignages à vérifier
          </h2>
          <span className="text-xs font-semibold bg-secondary/10 text-secondary px-3 py-1 rounded-full">
            {stats.pending} en attente
          </span>
        </div>

        {pendingList.length === 0 ? (
          <p className="text-gray-500 text-sm py-6">
            Aucun témoignage en attente pour le moment. 🎉
          </p>
        ) : (
          <div className="divide-y divide-gray-100">
            {pendingList.map((t) => (
              <div
                key={t.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">
                    {(t.display_name || 'A').charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-secondary uppercase">
                      Nouveau témoignage
                    </p>
                    <h3 className="font-heading font-bold text-gray-900 truncate">
                      {t.title}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                      <span>{t.display_name || 'Anonyme'}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {t.city || '—'}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onOpenTestimony(t)}
                    title="Lire le témoignage complet"
                    className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onStatusChange(t.id, 'rejete')}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg border border-red-200 text-danger text-sm font-semibold hover:bg-red-50"
                  >
                    <X className="w-4 h-4" /> Rejeter
                  </button>
                  <button
                    onClick={() => onStatusChange(t.id, 'approuve')}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg border border-green-200 text-green-700 text-sm font-semibold hover:bg-green-50"
                  >
                    <Check className="w-4 h-4" /> Approuver
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}