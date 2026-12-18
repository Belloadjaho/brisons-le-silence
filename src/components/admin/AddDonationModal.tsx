import { useEffect, useState } from 'react';
import { X, Loader2, DollarSign, Upload, ImageIcon } from 'lucide-react';
import type { Testimony } from './TestimonyModal';

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
  token: string | null;
  adminName: string;
  testimonies: Testimony[];
};

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function AddDonationModal({
  open,
  onClose,
  onCreated,
  token,
  adminName,
  testimonies,
}: Props) {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('FCFA');
  const [destinationType, setDestinationType] = useState<'ong' | 'victime'>('victime');
  const [testimonyId, setTestimonyId] = useState('');
  const [donorName, setDonorName] = useState('');
  const [status, setStatus] = useState('confirme');
  const [note, setNote] = useState('');
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofPreview, setProofPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAmount('');
      setCurrency('FCFA');
      setDestinationType('victime');
      setTestimonyId('');
      setDonorName('');
      setStatus('confirme');
      setNote('');
      setProofFile(null);
      setProofPreview(null);
      setError('');
    }
  }, [open]);

  if (!open) return null;

  const handleFile = (file: File | null) => {
    setProofFile(file);
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setProofPreview(url);
    } else {
      setProofPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      setError('Veuillez saisir un montant valide.');
      return;
    }

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('amount', String(numericAmount));
      formData.append('currency', currency);
      formData.append('destination_type', destinationType);
      formData.append('testimony_id', destinationType === 'victime' ? testimonyId : '');
      formData.append('donor_name', donorName.trim());
      formData.append('status', status);
      formData.append('note', note.trim());
      formData.append('recorded_by', adminName);
      if (proofFile) formData.append('proof', proofFile);

      const res = await fetch(`${API}/api/admin/donations`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Erreur lors de l’enregistrement.');
      }

      onCreated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur serveur.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-lg text-gray-900">
                Ajouter un don
              </h2>
              <p className="text-xs text-gray-500">
                Enregistrement manuel d’un don reçu.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="bg-red-50 text-danger text-sm px-3 py-2 rounded-lg">
              {error}
            </div>
          )}

          {/* Montant + Devise */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                Montant *
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Ex: 5000"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                Devise
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm bg-white"
              >
                <option value="FCFA">FCFA</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

          {/* Destination */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
              Destination *
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDestinationType('victime')}
                className={`px-4 py-2.5 rounded-lg border-2 text-sm font-semibold transition ${
                  destinationType === 'victime'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-200 text-gray-600 hover:border-primary/40'
                }`}
              >
                Victime / Témoignage
              </button>
              <button
                type="button"
                onClick={() => {
                  setDestinationType('ong');
                  setTestimonyId('');
                }}
                className={`px-4 py-2.5 rounded-lg border-2 text-sm font-semibold transition ${
                  destinationType === 'ong'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-200 text-gray-600 hover:border-primary/40'
                }`}
              >
                ONG
              </button>
            </div>
          </div>

          {destinationType === 'victime' && (
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                Témoignage lié
              </label>
              <select
                value={testimonyId}
                onChange={(e) => setTestimonyId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm bg-white"
              >
                <option value="">— Aucun (victime spécifique) —</option>
                {testimonies
                  .filter((t) => t.status === 'approuve')
                  .map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
              </select>
            </div>
          )}

          {/* Donateur */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
              Donateur (nom / pseudo)
            </label>
            <input
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Ex: Marie D. (ou laisser vide pour anonyme)"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
            />
          </div>

          {/* Statut */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
              Statut
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm bg-white"
            >
              <option value="confirme">Confirmé</option>
              <option value="en_attente">En attente</option>
              <option value="annule">Annulé</option>
            </select>
          </div>

          {/* Note interne */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
              Note interne
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="Ex: Payé par MoMo le 17/12"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none"
            />
          </div>

          {/* Preuve de paiement */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
              Preuve de paiement (image ou PDF)
            </label>
            <label className="flex items-center gap-3 px-4 py-3 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary/50 cursor-pointer transition">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                {proofPreview ? (
                  <ImageIcon className="w-5 h-5" />
                ) : (
                  <Upload className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {proofFile ? proofFile.name : 'Cliquez pour ajouter une capture'}
                </p>
                <p className="text-xs text-gray-500">
                  JPG, PNG, WEBP ou PDF · 5 Mo max
                </p>
              </div>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => handleFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>

            {proofPreview && (
              <div className="mt-3 relative">
                <img
                  src={proofPreview}
                  alt="Aperçu de la preuve"
                  className="w-full max-h-48 object-contain rounded-lg border border-gray-200 bg-gray-50"
                />
                <button
                  type="button"
                  onClick={() => handleFile(null)}
                  className="absolute top-2 right-2 bg-white/90 backdrop-blur p-1.5 rounded-lg shadow hover:bg-white"
                  title="Retirer"
                >
                  <X className="w-4 h-4 text-danger" />
                </button>
              </div>
            )}
          </div>

          <p className="text-xs text-gray-500">
            Enregistré par : <strong>{adminName || 'Admin'}</strong>
          </p>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2.5 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 flex items-center gap-2"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {saving ? 'Enregistrement...' : 'Enregistrer le don'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}