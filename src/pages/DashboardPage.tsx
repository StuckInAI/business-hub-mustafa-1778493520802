import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Users, Briefcase, Calendar, GraduationCap, TrendingUp, DollarSign } from 'lucide-react';
import styles from './DashboardPage.module.css';

type Stats = {
  totalJobs: number;
  totalCandidates: number;
  totalEmployees: number;
  totalCourses: number;
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({ totalJobs: 0, totalCandidates: 0, totalEmployees: 0, totalCourses: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const [jobsResult, candidatesResult, employeesResult, coursesResult] = await Promise.all([
        supabase.from('jobs').select('id', { count: 'exact', head: true }),
        supabase.from('candidates').select('id', { count: 'exact', head: true }),
        supabase.from('employees').select('id', { count: 'exact', head: true }),
        supabase.from('courses').select('id', { count: 'exact', head: true }),
      ]);

      setStats({
        totalJobs: jobsResult.count || 0,
        totalCandidates: candidatesResult.count || 0,
        totalEmployees: employeesResult.count || 0,
        totalCourses: coursesResult.count || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    { label: 'Active Jobs', value: stats.totalJobs, icon: Briefcase, color: '#2563eb' },
    { label: 'Total Candidates', value: stats.totalCandidates, icon: Users, color: '#10b981' },
    { label: 'Employees', value: stats.totalEmployees, icon: TrendingUp, color: '#f59e0b' },
    { label: 'Training Courses', value: stats.totalCourses, icon: GraduationCap, color: '#8b5cf6' },
  ];

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Welcome back, {user?.full_name}</h1>
          <p className={styles.subtitle}>Here's what's happening with your organization today.</p>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading statistics...</div>
        ) : (
          <>
            <div className={styles.statsGrid}>
              {statCards.map((stat) => {
                const IconComponent = stat.icon;
                return (
                  <div key={stat.label} className={styles.statCard}>
                    <div className={styles.statIcon} style={{ backgroundColor: stat.color + '20' }}>
                      <IconComponent style={{ color: stat.color }} size={24} />
                    </div>
                    <div className={styles.statContent}>
                      <p className={styles.statLabel}>{stat.label}</p>
                      <p className={styles.statValue}>{stat.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={styles.quickActions}>
              <h2 className={styles.sectionTitle}>Quick Actions</h2>
              <div className={styles.actionsGrid}>
                <a href="/jobs" className={styles.actionCard}>
                  <Briefcase size={24} />
                  <span>Post New Job</span>
                </a>
                <a href="/candidates" className={styles.actionCard}>
                  <Users size={24} />
                  <span>Review Candidates</span>
                </a>
                <a href="/attendance" className={styles.actionCard}>
                  <Calendar size={24} />
                  <span>Mark Attendance</span>
                </a>
                <a href="/payroll" className={styles.actionCard}>
                  <DollarSign size={24} />
                  <span>Process Payroll</span>
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
