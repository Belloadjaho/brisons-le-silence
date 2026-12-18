import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, CheckCircle2, XCircle, Clock } from 'lucide-react';
import AdminSidebar, { type AdminTab } from '../components/AdminSidebar';
import AddAdminModal from '../components/AddAdminModal';
import AdminOverview, { type Stats } from '../components/admin/AdminOverview';
import AdminTestimonies from '../components/admin/AdminTestimonies';
import AdminDonations from '../components/admin/AdminDonations';
import AdminUsers from '../components/admin/AdminUsers';
import AdminAdmins from '../components/admin/AdminAdmins';
import TestimonyModal, { type Testimony } from '../components/admin/TestimonyModal';

export type UserItem = {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at: string;
  is_blocked: number;
};

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type Toast = {
  message: string;
  type: 'success' | 'error' | 'pending';
};

function ToastIcon({ type }: { type: Toast['type'] }) {
  if (type === 'success') return <CheckCircle2 className="w-4 h-4" />;
  if (type === 'error') return <XCircle className="w-4 h-4" />;
  return <Clock className="w-4 h-4" />;
}

const toastStyles = {
  success: 'bg-green-600 text-white',
  error: 'bg-danger text-white',
  pending: 'bg-yellow-500 text-white',
};

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function Admin() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token') || sessionStorage.getItem('token');

  const [currentUser] = useState<StoredUser | null>(() => {
    const raw = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [admins, setAdmins] = useState<UserItem[]>([]);
  const [stats, setStats] = useState<Stats>({
    pending: 0,
    approved: 0,
    rejected: 0,
    totalTestimonies: 0,
    donationsTotal: 0,
    usersCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Testimony | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [showAddAdmin, setShowAddAdmin] = useState(false);

  useEffect(() => {
    // 🔒 Si pas connecté (ou pas admin) → redirection vers l'accueil
    if (!token || currentUser?.role !== 'admin') {
      navigate('/');
      return;
    }

    Promise.all([
      fetch(`${API}/api/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => (r.ok ? r.json() : Promise.reject('Erreur stats'))),
      fetch(`${API}/api/admin/testimonies`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => (r.ok ? r.json() : Promise.reject('Erreur témoignages'))),
      fetch(`${API}/api/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => (r.ok ? r.json() : Promise.reject('Erreur utilisateurs'))),
      fetch(`${API}/api/admin/admins`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((r) => (r.ok ? r.json() : Promise.reject('Erreur admins'))),
    ])
      .then(([statsData, testimoniesData, usersData, adminsData]) => {
        setStats(statsData);
        setTestimonies(testimoniesData);
        setUsers((usersData as UserItem[]).filter((u) => u.role !== 'admin'));
        setAdmins(adminsData);
      })
      .catch((err) => setError(typeof err === 'string' ? err : 'Erreur serveur.'))
      .finally(() => setLoading(false));
  }, [token, navigate, currentUser]);

  const showToast = (message: string, type: Toast['type'] = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const refreshStats = async () => {
    try {
      const res = await fetch(`${API}/api/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) setStats(await res.json());
    } catch {
      /* ignore */
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const res = await fetch(`${API}/api/admin/testimonies/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setTestimonies((prev) =>
          prev.map((t) => (t.id === id ? { ...t, status } : t))
        );
        setStats((prev) => {
          const old = testimonies.find((t) => t.id === id)?.status;
          let pending = prev.pending;
          let approved = prev.approved;
          let rejected = prev.rejected;

          if (old === 'en_attente') pending = Math.max(0, pending - 1);
          if (old === 'approuve') approved = Math.max(0, approved - 1);
          if (old === 'rejete') rejected = Math.max(0, rejected - 1);

          if (status === 'en_attente') pending += 1;
          if (status === 'approuve') approved += 1;
          if (status === 'rejete') rejected += 1;

          return {
            ...prev,
            pending,
            approved,
            rejected,
            totalTestimonies: approved,
          };
        });

        if (status === 'approuve') showToast('Témoignage approuvé', 'success');
        else if (status === 'rejete') showToast('Témoignage rejeté', 'error');
        else showToast('Témoignage remis en attente', 'pending');

        if (selected?.id === id) setSelected(null);
      }
    } catch {
      showToast('Erreur lors de la mise à jour.', 'error');
    }
  };

  const handleToggleBlock = async (u: UserItem) => {
    if (u.id === currentUser?.id) {
      showToast('Vous ne pouvez pas bloquer votre propre compte.', 'error');
      return;
    }

    const blocked = !u.is_blocked;
    try {
      const res = await fetch(`${API}/api/admin/users/${u.id}/block`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ blocked }),
      });

      if (res.ok) {
        if (u.role === 'admin') {
          setAdmins((prev) =>
            prev.map((a) =>
              a.id === u.id ? { ...a, is_blocked: blocked ? 1 : 0 } : a
            )
          );
        } else {
          setUsers((prev) =>
            prev.map((user) =>
              user.id === u.id ? { ...user, is_blocked: blocked ? 1 : 0 } : user
            )
          );
        }
        showToast(
          blocked ? 'Compte bloqué' : 'Compte débloqué',
          blocked ? 'error' : 'success'
        );
      }
    } catch {
      showToast('Erreur lors de la mise à jour.', 'error');
    }
  };

  const refreshAdmins = async () => {
    try {
      const res = await fetch(`${API}/api/admin/admins`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) setAdmins(await res.json());
    } catch {
      /* ignore */
    }
  };

  const pendingList = testimonies.filter((t) => t.status === 'en_attente');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5fb] flex">
      <AdminSidebar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        pendingCount={stats.pending}
      />

      <main className="flex-1 p-6 lg:p-10 overflow-y-auto pt-20 lg:pt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold tracking-widest text-primary uppercase mb-1">
              Tableau de bord
            </p>
            <h1 className="font-heading font-bold text-3xl text-gray-900">
              Bienvenue, {currentUser?.name || 'Admin'}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Voici ce qui demande votre attention aujourd'hui.
            </p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-danger px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {activeTab === 'overview' && (
          <AdminOverview
            stats={stats}
            pendingList={pendingList}
            onGoToTestimonies={() => setActiveTab('testimonies')}
            onOpenTestimony={setSelected}
            onStatusChange={handleStatusChange}
          />
        )}

        {activeTab === 'testimonies' && (
          <AdminTestimonies
            testimonies={testimonies}
            stats={stats}
            onOpenTestimony={setSelected}
          />
        )}

        {activeTab === 'donations' && (
          <AdminDonations
            token={token}
            adminName={currentUser?.name || 'Admin'}
            testimonies={testimonies}
            onToast={showToast}
            onStatsUpdated={refreshStats}
          />
        )}

        {activeTab === 'users' && (
          <AdminUsers users={users} onToggleBlock={handleToggleBlock} />
        )}

        {activeTab === 'admins' && (
          <AdminAdmins
            admins={admins}
            currentUser={currentUser}
            onAddAdmin={() => setShowAddAdmin(true)}
            onToggleBlock={handleToggleBlock}
          />
        )}
      </main>

      {selected && (
        <TestimonyModal
          testimony={selected}
          onClose={() => setSelected(null)}
          onStatusChange={handleStatusChange}
        />
      )}

      <AddAdminModal
        open={showAddAdmin}
        onClose={() => setShowAddAdmin(false)}
        onCreated={async () => {
          showToast('Administrateur créé avec succès', 'success');
          await refreshAdmins();
        }}
        token={token}
      />

      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold flex items-center gap-2 ${toastStyles[toast.type]}`}
        >
          <ToastIcon type={toast.type} /> {toast.message}
        </div>
      )}
    </div>
  );
}