import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Candidate } from '../types';
import { User, Mail, Phone, Briefcase } from 'lucide-react';
import styles from './CandidatesPage.module.css';

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCandidates();
  }, []);

  async function loadCandidates() {
    try {
      const { data, error } = await supabase.from('candidates').select('*').order('created_at', { ascending: false });

      if (error) throw error;
      setCandidates(data || []);
    } catch (error) {
      console.error('Error loading candidates:', error);
    } finally {
      setLoading(false);
    }
  }

  function getStatusColor(status: string) {
    switch (status) {
      case 'hired':
        return 'var(--color-success)';
      case 'rejected':
        return 'var(--color-error)';
      case 'interview':
      case 'offer':
        return 'var(--color-primary)';
      default:
        return 'var(--color-secondary)';
    }
  }

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Candidates</h1>
            <p className={styles.subtitle}>Manage candidate profiles and applications</p>
          </div>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading candidates...</div>
        ) : candidates.length === 0 ? (
          <div className={styles.empty}>
            <User size={48} />
            <p>No candidates yet</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {candidates.map((candidate) => (
              <Link key={candidate.id} to={`/candidates/${candidate.id}`} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.avatar}>{candidate.full_name[0]?.toUpperCase()}</div>
                  <span
                    className={styles.badge}
                    style={{ backgroundColor: getStatusColor(candidate.status) + '20', color: getStatusColor(candidate.status) }}
                  >
                    {candidate.status}
                  </span>
                </div>
                <h3 className={styles.name}>{candidate.full_name}</h3>
                {candidate.current_job_title && <p className={styles.jobTitle}>{candidate.current_job_title}</p>}
                <div className={styles.details}>
                  <div className={styles.detailItem}>
                    <Mail size={14} />
                    <span>{candidate.email}</span>
                  </div>
                  {candidate.phone && (
                    <div className={styles.detailItem}>
                      <Phone size={14} />
                      <span>{candidate.phone}</span>
                    </div>
                  )}
                  {candidate.years_of_experience && (
                    <div className={styles.detailItem}>
                      <Briefcase size={14} />
                      <span>{candidate.years_of_experience} years experience</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
