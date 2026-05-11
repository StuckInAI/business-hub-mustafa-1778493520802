import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Employee } from '@/types';
import { User, Mail, Briefcase, Calendar } from 'lucide-react';
import styles from './EmployeesPage.module.css';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmployees();
  }, []);

  async function loadEmployees() {
    try {
      const { data, error } = await supabase.from('employees').select('*').order('full_name', { ascending: true });

      if (error) throw error;
      setEmployees(data || []);
    } catch (error) {
      console.error('Error loading employees:', error);
    } finally {
      setLoading(false);
    }
  }

  function getStatusColor(status: string) {
    switch (status) {
      case 'active':
        return 'var(--color-success)';
      case 'on_leave':
        return 'var(--color-warning)';
      case 'terminated':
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
            <h1 className={styles.title}>Employees</h1>
            <p className={styles.subtitle}>Manage employee records and information</p>
          </div>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading employees...</div>
        ) : employees.length === 0 ? (
          <div className={styles.empty}>
            <User size={48} />
            <p>No employees yet</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {employees.map((employee) => (
              <Link key={employee.id} to={`/employees/${employee.id}`} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.avatar}>{employee.full_name[0]?.toUpperCase()}</div>
                  <span
                    className={styles.badge}
                    style={{ backgroundColor: getStatusColor(employee.status) + '20', color: getStatusColor(employee.status) }}
                  >
                    {employee.status.replace('_', ' ')}
                  </span>
                </div>
                <h3 className={styles.name}>{employee.full_name}</h3>
                <p className={styles.position}>{employee.position}</p>
                <div className={styles.details}>
                  <div className={styles.detailItem}>
                    <Briefcase size={14} />
                    <span>{employee.department}</span>
                  </div>
                  <div className={styles.detailItem}>
                    <Mail size={14} />
                    <span>{employee.email}</span>
                  </div>
                  <div className={styles.detailItem}>
                    <Calendar size={14} />
                    <span>Hired {new Date(employee.hire_date).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}