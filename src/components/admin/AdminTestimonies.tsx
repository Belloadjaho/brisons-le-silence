import { useState } from 'react';
import { CheckCircle2, XCircle, Eye } from 'lucide-react';
import type { Testimony } from './TestimonyModal';
import type { Stats } from './AdminOverview';

type Props = {
  testimonies: Testimony[];
  stats: Stats;
  onOpenTestimony: (t: Testimony) => void;
};

export default function AdminTestimonies({
  testimonies,
  stats,
  onOpenTestimony,
}: Props) {
  const [modFilter, setModFilter] = useState<'approuve' | 'rejete'>('approuve');
  const moderatedFiltered = testimonies.filter((t) => t.status === modFilter);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h2 className="font-heading font-bold text-lg text-gray-900">
          Témoignages modérés
        </h2>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setModFilter('approuve')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border transition ${
              modFilter === 'approuve'
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-green-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            Approuvés ({stats.approved})
          </button>
          <button
            onClick={() => setModFilter('rejete')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border transition ${
              modFilter === 'rejete'
                ? 'bg-danger text-white border-danger'
                : 'bg-white text-gray-600 border-gray-200 hover:border-red-400'
            }`}
          >
            <XCircle className="w-4 h-4" />
            Rejetés ({stats.rejected})
          </button>
        </div>
      </div>

      {moderatedFiltered.length === 0 ? (
        <p className="text-gray-500 text-sm py-6">
          {modFilter === 'approuve'
            ? 'Aucun témoignage approuvé pour l’instant.'
            : 'Aucun témoignage rejeté pour l’instant.'}
        </p>
      ) : (
        <div className="divide-y divide-gray-100">
          {moderatedFiltered.map((t) => (
            <div key={t.id} className="py-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">
                {(t.display_name || 'A').charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-bold text-gray-900 truncate">
                  {t.title}
                </h3>
                <p className="text-xs text-gray-500">
                  {t.display_name || 'Anonyme'} · {t.city || '—'}
                </p>
              </div>
              <span
                className={`flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full ${
                  t.status === 'approuve'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {t.status === 'approuve' ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Approuvé
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5" /> Rejeté
                  </>
                )}
              </span>
              <button
                onClick={() => onOpenTestimony(t)}
                className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                title="Lire le témoignage"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}