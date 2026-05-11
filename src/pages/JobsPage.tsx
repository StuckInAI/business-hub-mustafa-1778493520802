import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Job } from '@/types';
import { Briefcase, MapPin, Clock, DollarSign, Plus } from 'lucide-react';
import styles from './JobsPage.module.css';

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    try {
      const { data, error } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      console.error('Error loading jobs:', error);
    } finally {
      setLoading(false);
    }
  }

  function getStatusColor(status: string) {
    switch (status) {
      case 'published':
        return 'var(--color-success)';
      case 'draft':
        return 'var(--color-warning)';
      case 'closed':
        return 'var(--color-error)';
      default:
        return 'var(--color-secondary)';
    }
  }

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Job Openings</h1>
            <p className={styles.subtitle}>Manage job postings and track applications</p>
          </div>
          <button className={styles.createButton}>
            <Plus size={20} />
            Post New Job
          </button>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading jobs...</div>
        ) : jobs.length === 0 ? (
          <div className={styles.empty}>
            <Briefcase size={48} />
            <p>No jobs posted yet</p>
            <button className={styles.createButton}>
              <Plus size={20} />
              Post Your First Job
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {jobs.map((job) => (
              <Link key={job.id} to={`/jobs/${job.id}`} className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>{job.title}</h3>
                  <span className={styles.badge} style={{ backgroundColor: getStatusColor(job.status) + '20', color: getStatusColor(job.status) }}>
                    {job.status}
                  </span>
                </div>
                <p className={styles.department}>{job.department}</p>
                <p className={styles.description}>{job.description}</p>
                <div className={styles.metadata}>
                  <div className={styles.metaItem}>
                    <MapPin size={16} />
                    <span>{job.location}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <Clock size={16} />
                    <span>{job.employment_type.replace('_', ' ')}</span>
                  </div>
                  {job.salary_min && job.salary_max && (
                    <div className={styles.metaItem}>
                      <DollarSign size={16} />
                      <span>
                        ${job.salary_min.toLocaleString()} - ${job.salary_max.toLocaleString()}
                      </span>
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