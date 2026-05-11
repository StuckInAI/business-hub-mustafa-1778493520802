import DashboardLayout from '../components/layout/DashboardLayout';
import styles from './CandidateDetailsPage.module.css';

export default function CandidateDetailsPage() {
  return (
    <DashboardLayout>
      <div className={styles.container}>
        <h1 className={styles.title}>Candidate Details</h1>
        <p>Candidate details page coming soon</p>
      </div>
    </DashboardLayout>
  );
}
