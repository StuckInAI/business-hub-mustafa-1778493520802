import DashboardLayout from '../components/layout/DashboardLayout';
import styles from './EmployeeDetailsPage.module.css';

export default function EmployeeDetailsPage() {
  return (
    <DashboardLayout>
      <div className={styles.container}>
        <h1 className={styles.title}>Employee Details</h1>
        <p>Employee details page coming soon</p>
      </div>
    </DashboardLayout>
  );
}
