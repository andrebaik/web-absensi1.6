import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ConfirmDialog from '../common/ConfirmDialog';
import {
  LayoutDashboard, Users, BookOpen, Calendar, ClipboardList,
  BarChart2, Shield, Database, Home, GraduationCap, ChevronRight,
  LogOut, Menu, X, Building2, UserCog
} from 'lucide-react';

const adminNav = [
  { section: 'Dashboard', items: [{ to: '/admin', label: 'Dashboard', icon: LayoutDashboard }] },
  { section: 'Akademik', items: [
    { to: '/admin/mahasiswa', label: 'Data Mahasiswa', icon: GraduationCap },
    { to: '/admin/dosen', label: 'Data Dosen', icon: Users },
    { to: '/admin/mata-kuliah', label: 'Mata Kuliah', icon: BookOpen },
    { to: '/admin/ruangan', label: 'Ruangan', icon: Building2 },
    { to: '/admin/jadwal', label: 'Jadwal Kuliah', icon: Calendar },
  ]},
  { section: 'Absensi', items: [
    { to: '/admin/absensi', label: 'Data Absensi', icon: ClipboardList },
    { to: '/admin/rekap', label: 'Rekap Absensi', icon: BarChart2 },
  ]},
  { section: 'Sistem', items: [
    { to: '/admin/hak-akses', label: 'Hak Akses', icon: Shield },
    { to: '/admin/backup', label: 'Backup Data', icon: Database },
  ]},
];

const dosenNav = [
  { section: 'Dashboard', items: [{ to: '/dosen', label: 'Dashboard', icon: LayoutDashboard }] },
  { section: 'Akademik', items: [
    { to: '/dosen/jadwal', label: 'Jadwal Mengajar', icon: Calendar },
    { to: '/dosen/mahasiswa', label: 'Data Mahasiswa', icon: GraduationCap },
  ]},
  { section: 'Absensi', items: [
    { to: '/dosen/absensi', label: 'Input Absensi', icon: ClipboardList },
    { to: '/dosen/rekap', label: 'Rekap Absensi', icon: BarChart2 },
  ]},
];

const mahasiswaNav = [
  { section: 'Dashboard', items: [{ to: '/mahasiswa', label: 'Dashboard', icon: LayoutDashboard }] },
  { section: 'Perkuliahan', items: [
    { to: '/mahasiswa/jadwal', label: 'Jadwal Kuliah', icon: Calendar },
    { to: '/mahasiswa/absensi', label: 'Input Absensi', icon: ClipboardList },
    { to: '/mahasiswa/rekap', label: 'Rekap Absensi', icon: BarChart2 },
  ]},
];

export default function DashboardLayout({ children, title }) {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();

  const navMap = { admin: adminNav, dosen: dosenNav, mahasiswa: mahasiswaNav };
  const nav = navMap[user?.role] || [];
  const roleLabel = { admin: 'Administrator', dosen: 'Dosen', mahasiswa: 'Mahasiswa' };

  function handleLogout() {
    setShowLogoutConfirm(true);
  }

  function confirmLogout() {
    setShowLogoutConfirm(false);
    logout();
    navigate('/login');
  }

  function cancelLogout() {
    setShowLogoutConfirm(false);
  }

  const avatar = user?.name?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="layout">
      {/* Overlay */}
      <div className={`sidebar-overlay ${sidebarOpen ? '' : 'hidden'}`} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <h1>ASINETKW</h1>
          <span>Sistem Manajemen Kampus</span>
        </div>
        <div className="sidebar-role">
          <p>Login sebagai</p>
          <strong>{roleLabel[user?.role]}</strong>
        </div>
        <nav className="sidebar-nav">
          {nav.map(section => (
            <div key={section.section}>
              <div className="nav-section">{section.section}</div>
              {section.items.map(item => (
                <NavLink key={item.to} to={item.to} end={item.to.split('/').length <= 2}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}>
                  <item.icon size={16} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="btn-logout" onClick={handleLogout} style={{ width: '100%', justifyContent: 'center' }}>
            <LogOut size={15} /> Keluar
          </button>
        </div>
      </aside>

      {showLogoutConfirm && (
        <ConfirmDialog
          title="Konfirmasi Logout"
          message="Apakah Anda yakin ingin logout?"
          onConfirm={confirmLogout}
          onCancel={cancelLogout}
        />
      )}

      {/* Main */}

      <div className="main-content">
        <header className="navbar">
          <div className="navbar-left">
            <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <span className="navbar-title">{title}</span>
          </div>
          <div className="navbar-right">
            <div className="navbar-user">
              <div className="navbar-avatar">{avatar}</div>
              <div className="navbar-info">
                <p>{user?.name}</p>
                <span>{roleLabel[user?.role]}</span>
              </div>
            </div>
          </div>
        </header>
        <main className="page-body">
          {children}
        </main>
      </div>
    </div>
  );
}
