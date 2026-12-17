import { Mail, Ban, Unlock } from 'lucide-react';
import type { UserItem } from '../../pages/Admin';

type Props = {
  users: UserItem[];
  onToggleBlock: (u: UserItem) => void;
};

export default function AdminUsers({ users, onToggleBlock }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading font-bold text-lg text-gray-900">
          Utilisateurs inscrits
        </h2>
        <span className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">
          {users.length} compte{users.length > 1 ? 's' : ''}
        </span>
      </div>

      {users.length === 0 ? (
        <p className="text-gray-500 text-sm py-6">
          Aucun utilisateur inscrit pour l’instant.
        </p>
      ) : (
        <div className="divide-y divide-gray-100">
          {users.map((u) => (
            <div key={u.id} className="py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">
                  {u.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-bold text-gray-900 text-sm sm:text-base truncate">
                    {u.name}
                  </h3>
                  <p className="text-xs text-gray-500 flex items-center gap-1 truncate">
                    <Mail className="w-3 h-3 shrink-0" />
                    <span className="truncate">{u.email}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    u.is_blocked
                      ? 'bg-red-100 text-red-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {u.is_blocked ? 'Bloqué' : 'Actif'}
                </span>

                <button
                  onClick={() => onToggleBlock(u)}
                  className={`flex items-center gap-1 text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg border transition ${
                    u.is_blocked
                      ? 'border-green-200 text-green-700 hover:bg-green-50'
                      : 'border-red-200 text-danger hover:bg-red-50'
                  }`}
                >
                  {u.is_blocked ? (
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
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}