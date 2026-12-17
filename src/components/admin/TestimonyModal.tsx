import { XCircle, CheckCircle2 } from 'lucide-react';

export type Testimony = {
  id: string;
  title: string;
  content: string;
  city: string | null;
  display_mode: string;
  display_name: string | null;
  status: string;
  created_at: string;
  author_name: string | null;
  author_email: string | null;
};

type Props = {
  testimony: Testimony;
  onClose: () => void;
  onStatusChange: (id: string, status: string) => void;
};

export default function TestimonyModal({ testimony, onClose, onStatusChange }: Props) {
  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-6 border-b border-gray-100 shrink-0">
          <div>
            <p className="text-xs font-bold text-secondary uppercase mb-1">
              Témoignage complet
            </p>
            <h2 className="font-heading font-bold text-2xl text-gray-900">
              {testimony.title}
            </h2>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
              <span>{testimony.display_name || 'Anonyme'}</span>
              <span>·</span>
              <span>{testimony.city || 'Ville non précisée'}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 shrink-0"
          >
            <XCircle className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 custom-scroll">
          <div className="text-gray-700 whitespace-pre-line leading-relaxed">
            {testimony.content}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 justify-end p-6 border-t border-gray-100 shrink-0 bg-gray-50/50">
          <button
            onClick={() => onStatusChange(testimony.id, 'rejete')}
            className="flex items-center gap-1 px-4 py-2 rounded-lg border border-red-200 text-danger font-semibold hover:bg-red-50"
          >
            <XCircle className="w-4 h-4" /> Rejeter
          </button>
          <button
            onClick={() => onStatusChange(testimony.id, 'approuve')}
            className="flex items-center gap-1 px-4 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700"
          >
            <CheckCircle2 className="w-4 h-4" /> Approuver
          </button>
        </div>
      </div>
    </div>
  );
}