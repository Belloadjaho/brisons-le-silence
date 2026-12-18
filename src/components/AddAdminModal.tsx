import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, MessageCircle, DollarSign,
  Users, ShieldCheck, Menu, X, LogOut
} from 'lucide-react';
import logo from '../assets/logo.jpg';

export type AdminTab =
  | 'overview'
  | 'testimonies'
  | 'donations'
  | 'users'
  | 'admins';

type Props = {
  activeTab: AdminTab;
  onChangeTab: (tab: AdminTab) => void;
  pendingCount: number;
};

type NavContentProps = {
  activeTab: AdminTab;
  onSelect: (tab: AdminTab) => void;
  pendingCount: number;
};

function NavContent({ activeTab, onSelect, pendingCount }: NavContentProps) {
  return (
    <>
      <div className="flex items-center gap-3 mb-10">
        <div className="w-11 h-11 rounded-xl overflow-hidden bg-white border border-gray-100 flex items-center justify-center p-1">
          <img
            src={logo}
            alt="Logo Brisons le silence"
            className="w-full h-full object-contain"
          />
        </div>
        <span className="font-heading font-bold leading-tight text-primary">
          Brisons<br />
          <span className="text-secondary">le silence</span>
        </span>
      </div>

      <nav className="space-y-2 text-sm font-semibold">
        <button
          onClick={() => onSelect('overview')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            activeTab === 'overview'
              ? 'bg-primary/10 text-primary'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" /> Vue d'ensemble
        </button>

        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase pt-4 pb-1">
          Gestion
        </p>

        <button
          onClick={() => onSelect('testimonies')}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition ${
            activeTab === 'testimonies'
              ? 'bg-primary/10 text-primary'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <span className="flex items-center gap-3">
            <MessageCircle className="w-5 h-5" /> Témoignages
          </span>
          {pendingCount > 0 && (
            <span className="bg-secondary text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
              {pendingCount}
            </span>
          )}
        </button>

        <button
          onClick={() => onSelect('donations')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            activeTab === 'donations'
              ? 'bg-primary/10 text-primary'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <DollarSign className="w-5 h-5" /> Dons
        </button>

        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase pt-4 pb-1">
          Communauté
        </p>

        <button
          onClick={() => onSelect('users')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            activeTab === 'users'
              ? 'bg-primary/10 text-primary'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Users className="w-5 h-5" /> Utilisateurs
        </button>

        <button
          onClick={() => onSelect('admins')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
            activeTab === 'admins'
              ? 'bg-primary/10 text-primary'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <ShieldCheck className="w-5 h-5" /> Admins
        </button>
      </nav>
    </>
  );
}

export default function AdminSidebar({ activeTab, onChangeTab, pendingCount }: Props) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSelect = (tab: AdminTab) => {
    onChangeTab(tab);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <>
      {/* Sidebar desktop */}
      <aside className="w-64 bg-white border-r border-gray-100 flex-col p-6 shrink-0 hidden lg:flex min-h-screen">
        <div className="flex-1">
          <NavContent
            activeTab={activeTab}
            onSelect={handleSelect}
            pendingCount={pendingCount}
          />
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-red-50 hover:text-danger transition"
        >
          <LogOut className="w-5 h-5" /> Déconnexion
        </button>
      </aside>

      {/* Bouton burger mobile */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 bg-primary text-white p-3 rounded-xl shadow-lg"
        aria-label="Ouvrir le menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay mobile */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Drawer mobile */}
      <aside
        className={`lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-white p-6 overflow-y-auto z-50 shadow-2xl transition-transform duration-300 ease-out flex flex-col ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100"
            aria-label="Fermer le menu"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1">
          <NavContent
            activeTab={activeTab}
            onSelect={handleSelect}
            pendingCount={pendingCount}
          />
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-red-50 hover:text-danger transition"
        >
          <LogOut className="w-5 h-5" /> Déconnexion
        </button>
      </aside>
    </>
  );
}