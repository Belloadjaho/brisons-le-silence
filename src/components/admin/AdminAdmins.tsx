import { Plus, ShieldCheck, Mail, Ban, Unlock } from 'lucide-react';
import type { UserItem, StoredUser } from '../../pages/Admin';

type Props = {
  admins: UserItem[];
  currentUser: StoredUser | null;
  onAddAdmin: () => void;
  onToggleBlock: (a: UserItem) => void;
};

export default function AdminAdmins({
  admins,
  currentUser,
  onAddAdmin,
  onToggleBlock,
}: Props) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h2 className="font-heading font-bold text-lg text-gray-900">
            Administrateurs
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Gestion des comptes ayant accès à l'espace admin.
          </p>
        </div>

        <button
          onClick={onAddAdmin}
          className="bg-primary text-white font-semibold px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition"
        >
          <Plus className="w-4 h-4" /> Ajouter un admin
        </button>
      </div>

      {admins.length === 0 ? (
        <p className="text-gray-500 text-sm py-6">Aucun administrateur.</p>
      ) : (
        <div className="divide-y divide-gray-100">
          {admins.map((a) => {
            const isMe = a.id === currentUser?.id;
            return (
              <div key={a.id} className="py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-heading font-bold text-gray-900 text-sm sm:text-base truncate">
                        {a.name}
                      </h3>
                      {isMe && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-primary text-white px-2 py-0.5 rounded-full">
                          Vous
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 flex items-center gap-1 truncate">
                      <Mail className="w-3 h-3 shrink-0" />
                      <span className="truncate">{a.email}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      a.is_blocked
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {a.is_blocked ? 'Bloqué' : 'Actif'}
                  </span>

                  {!isMe && (
                    <button
                      onClick={() => onToggleBlock(a)}
                      className={`flex items-center gap-1 text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg border transition ${
                        a.is_blocked
                          ? 'border-green-200 text-green-700 hover:bg-green-50'
                          : 'border-red-200 text-danger hover:bg-red-50'
                      }`}
                    >
                      {a.is_blocked ? (
                        <>
                          <Unlock className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Débloquer</span>
                        </>
                      ) : (
                        <>
                          <Ban className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Bloquer</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}