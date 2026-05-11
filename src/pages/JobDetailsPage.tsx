import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Job, Application, Candidate } from '@/types';
import { MapPin, Clock, DollarSign, Calendar, User } from 'lucide-react';
import styles from './JobDetailsPage.module.css';

type ApplicationWithCandidate = Application & { candidate: Candidate };

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [applications, setApplications] = useState<ApplicationWithCandidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadJobDetails(id);
    }
  }, [id]);

  async function loadJobDetails(jobId: string) {
    try {
      const { data: jobData, error: jobError } = await supabase.from('jobs').select('*').eq('id', jobId).single();

      if (jobError) throw jobError;
      setJob(jobData);

      const { data: applicationsData, error: applicationsError } = await supabase
        .from('applications')
        .select('*, candidate:candidates(*)')
        .eq('job_id', jobId)
        .order('applied_at', { ascending: false });

      if (applicationsError) throw applicationsError;
      setApplications(applicationsData || []);
    } catch (error) {
      console.error('Error loading job details:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className={styles.loading}>Loading job details...</div>
      </DashboardLayout>
    );
  }

  if (!job) {
    return (
      <DashboardLayout>
        <div className={styles.error}>Job not found</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>{job.title}</h1>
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
          </div>
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Job Description</h2>
            <p className={styles.description}>{job.description}</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Applications ({applications.length})</h2>
            {applications.length === 0 ? (
              <p className={styles.empty}>No applications yet</p>
            ) : (
              <div className={styles.applicationsList}>
                {applications.map((application) => (
                  <div key={application.id} className={styles.applicationCard}>
                    <div className={styles.applicationHeader}>
                      <div className={styles.candidateInfo}>
                        <User size={24} />
                        <div>
                          <p className={styles.candidateName}>{application.candidate.full_name}</p>
                          <p className={styles.candidateEmail}>{application.candidate.email}</p>
                        </div>
                      </div>
                      <span
                        className={styles.statusBadge}
                        style={{
                          backgroundColor:
                            application.status === 'hired'
                              ? 'var(--color-success)'
                              : application.status === 'rejected'
                              ? 'var(--color-error)'
                              : 'var(--color-warning)',
                        }}
                      >
                        {application.status}
                      </span>
                    </div>
                    <div className={styles.applicationMeta}>
                      <div className={styles.metaItem}>
                        <Calendar size={14} />
                        <span>Applied {new Date(application.applied_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}