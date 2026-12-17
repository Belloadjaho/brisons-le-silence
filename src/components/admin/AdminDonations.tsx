import { useEffect, useState } from 'react';
import {
  DollarSign, Plus, Trash2, Calendar, User, Target, Loader2,
  AlertTriangle, Eye, FileText, X
} from 'lucide-react';
import AddDonationModal from './AddDonationModal';
import type { Testimony } from './TestimonyModal';

export type Donation = {
  id: string;
  user_id: string | null;
  amount: string | number;
  currency: string;
  destination_type: string;
  testimony_id: string | null;
  status: string;
  note: string | null;
  recorded_by: string | null;
  created_at: string;
  donor_name?: string | null;
  testimony_title?: string | null;
  proof_url?: string | null;
};

type Props = {
  token: string | null;
  adminName: string;
  testimonies: Testimony[];
  onToast?: (message: string, type?: 'success' | 'error' | 'pending') => void;
  onStatsUpdated?: () => void;
};

export default function AdminDonations({
  token,
  adminName,
  testimonies,
  onToast,
  onStatsUpdated,
}: Props) {
  const [dons, setDons] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Donation | null>(null);
  const [preuveOuverte, setPreuveOuverte] = useState<string | null>(null);

  const fetchDons = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/admin/donations', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setDons(await res.json());
      }
    } catch {
      onToast?.('Erreur serveur lors du chargement des dons.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchDons();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const confirmAndDelete = async () => {
    if (!confirmDelete) return;
    const id = confirmDelete.id;
    setDeletingId(id);
    try {
      const res = await fetch(`http://localhost:3000/api/admin/donations/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setDons((prev) => prev.filter((d) => d.id !== id));
        onToast?.('Don supprimé.', 'success');
        onStatsUpdated?.();
        setConfirmDelete(null);
      } else {
        onToast?.('Erreur lors de la suppression.', 'error');
      }
    } catch {
      onToast?.('Erreur serveur.', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const total = dons
    .filter((d) => d.status === 'confirme')
    .reduce((sum, d) => sum + Number(d.amount || 0), 0);

  const formatDestination = (d: Donation) => {
    if (d.destination_type === 'ong') return 'ONG';
    if (d.testimony_title) return `Témoignage « ${d.testimony_title} »`;
    if (d.destination_type === 'victime') return 'Victime spécifique';
    return d.destination_type;
  };

  const isPdf = (url: string) => url.toLowerCase().endsWith('.pdf');

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="font-heading font-bold text-lg text-gray-900">
              Dons enregistrés
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Enregistrement manuel des dons reçus via WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1.5 rounded-full">
              Total confirmé : {total.toLocaleString('fr-FR')} FCFA
            </span>

            <button
              onClick={() => setShowAdd(true)}
              className="bg-primary text-white font-semibold px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition"
            >
              <Plus className="w-4 h-4" /> Ajouter un don
            </button>
          </div>
        </div>

        {/* Liste */}
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : dons.length === 0 ? (
          <div className="text-center py-12">
            <DollarSign className="w-10 h-10 text-primary/40 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">
              Aucun don enregistré pour l’instant.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-gray-400 border-b border-gray-100">
                  <th className="py-3 pr-4">Donateur</th>
                  <th className="py-3 pr-4">Montant</th>
                  <th className="py-3 pr-4">Destination</th>
                  <th className="py-3 pr-4">Statut</th>
                  <th className="py-3 pr-4">Enregistré par</th>
                  <th className="py-3 pr-4">Preuve</th>
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {dons.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50/60">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <User className="w-4 h-4" />
                        </div>
                        <span className="font-semibold text-gray-900">
                          {d.donor_name || 'Anonyme'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 font-semibold text-green-700 whitespace-nowrap">
                      {Number(d.amount).toLocaleString('fr-FR')} {d.currency || 'FCFA'}
                    </td>
                    <td className="py-3 pr-4 text-gray-700">
                      <span className="inline-flex items-center gap-1">
                        <Target className="w-3.5 h-3.5 text-primary" />
                        {formatDestination(d)}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          d.status === 'confirme'
                            ? 'bg-green-100 text-green-700'
                            : d.status === 'en_attente'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-xs text-gray-500">
                      {d.recorded_by || '—'}
                    </td>
                    <td className="py-3 pr-4">
                      {d.proof_url ? (
                        <button
                          onClick={() => setPreuveOuverte(d.proof_url || null)}
                          className="p-2 rounded-lg border border-primary/30 text-primary hover:bg-primary/5 transition"
                          title="Voir la preuve"
                        >
                          {isPdf(d.proof_url) ? (
                            <FileText className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(d.created_at).toLocaleDateString('fr-FR')}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => setConfirmDelete(d)}
                        className="p-2 rounded-lg border border-red-200 text-danger hover:bg-red-50"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AddDonationModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onCreated={async () => {
          onToast?.('Don enregistré avec succès', 'success');
          await fetchDons();
          onStatsUpdated?.();
        }}
        token={token}
        adminName={adminName}
        testimonies={testimonies}
      />

      {/* ---------- MODAL DE CONFIRMATION DE SUPPRESSION ---------- */}
      {confirmDelete && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-sm w-full shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-danger flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-gray-900">
                  Supprimer ce don ?
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Cette action est irréversible.
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Don de{' '}
              <strong>
                {Number(confirmDelete.amount).toLocaleString('fr-FR')}{' '}
                {confirmDelete.currency || 'FCFA'}
              </strong>{' '}
              par <strong>{confirmDelete.donor_name || 'Anonyme'}</strong>.
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirmDelete(null)}
                disabled={deletingId !== null}
                className="px-4 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 disabled:opacity-60"
              >
                Annuler
              </button>
              <button
                onClick={confirmAndDelete}
                disabled={deletingId !== null}
                className="px-4 py-2.5 rounded-lg bg-danger text-white font-semibold text-sm hover:opacity-90 disabled:opacity-60 flex items-center gap-2"
              >
                {deletingId && <Loader2 className="w-4 h-4 animate-spin" />}
                {deletingId ? 'Suppression...' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- MODALE PREUVE DE PAIEMENT ---------- */}
      {preuveOuverte && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setPreuveOuverte(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <h3 className="font-heading font-bold text-gray-900">
                Preuve de paiement
              </h3>
              <button
                onClick={() => setPreuveOuverte(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex items-center justify-center">
              {isPdf(preuveOuverte) ? (
                <iframe
                  src={`http://localhost:3000${preuveOuverte}`}
                  className="w-full h-[70vh] rounded-lg"
                  title="Preuve PDF"
                />
              ) : (
                <img
                  src={`http://localhost:3000${preuveOuverte}`}
                  alt="Preuve de paiement"
                  className="max-h-[75vh] rounded-lg object-contain"
                />
              )}
            </div>

            <div className="p-4 border-t border-gray-100 flex justify-end">
              <a
                href={`http://localhost:3000${preuveOuverte}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Ouvrir dans un nouvel onglet
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}