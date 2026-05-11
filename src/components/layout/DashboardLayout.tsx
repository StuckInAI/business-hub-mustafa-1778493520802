import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Home,
  Briefcase,
  Users,
  Calendar,
  DollarSign,
  Network,
  GraduationCap,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import styles from './DashboardLayout.module.css';

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Jobs', href: '/jobs', icon: Briefcase },
    { name: 'Candidates', href: '/candidates', icon: Users },
    { name: 'Employees', href: '/employees', icon: Users },
    { name: 'Attendance', href: '/attendance', icon: Calendar },
    { name: 'Payroll', href: '/payroll', icon: DollarSign },
    { name: 'Organogram', href: '/organogram', icon: Network },
    { name: 'Training', href: '/training', icon: GraduationCap },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className={styles.container}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.logo}>HR Platform</h2>
          <button onClick={() => setSidebarOpen(false)} className={styles.closeButton}>
            <X size={24} />
          </button>
        </div>

        <nav className={styles.nav}>
          {navigation.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <IconComponent size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>{user?.full_name?.[0]?.toUpperCase()}</div>
            <div className={styles.userDetails}>
              <p className={styles.userName}>{user?.full_name}</p>
              <p className={styles.userRole}>{user?.role?.replace('_', ' ')}</p>
            </div>
          </div>
          <button onClick={() => signOut()} className={styles.logoutButton}>
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <button onClick={() => setSidebarOpen(true)} className={styles.menuButton}>
            <Menu size={24} />
          </button>
        </header>
        <div className={styles.content}>{children}</div>
      </main>

      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}
    </div>
  );
}
