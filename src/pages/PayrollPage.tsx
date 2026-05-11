import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { PayrollRecord, Employee } from '@/types';
import { DollarSign, Calendar, Download } from 'lucide-react';
import { format } from 'date-fns';
import styles from './PayrollPage.module.css';

type PayrollWithEmployee = PayrollRecord & { employee: Employee };

export default function PayrollPage() {
  const [records, setRecords] = useState<PayrollWithEmployee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPayrollRecords();
  }, []);

  async function loadPayrollRecords() {
    try {
      const { data, error } = await supabase
        .from('payroll_records')
        .select('*, employee:employees(*)')
        .order('pay_period_end', { ascending: false })
        .limit(50);

      if (error) throw error;
      setRecords(data || []);
    } catch (error) {
      console.error('Error loading payroll records:', error);
    } finally {
      setLoading(false);
    }
  }

  function getStatusColor(status: string) {
    switch (status) {
      case 'paid':
        return 'var(--color-success)';
      case 'processed':
        return 'var(--color-primary)';
      case 'draft':
        return 'var(--color-warning)';
      default:
        return 'var(--color-secondary)';
    }
  }

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Payroll Management</h1>
            <p className={styles.subtitle}>Process employee payroll and generate payslips</p>
          </div>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading payroll records...</div>
        ) : records.length === 0 ? (
          <div className={styles.empty}>
            <DollarSign size={48} />
            <p>No payroll records yet</p>
          </div>
        ) : (
          <div className={styles.recordsList}>
            {records.map((record) => (
              <div key={record.id} className={styles.recordCard}>
                <div className={styles.recordHeader}>
                  <div className={styles.employeeInfo}>
                    <h3 className={styles.employeeName}>{record.employee.full_name}</h3>
                    <p className={styles.employeePosition}>{record.employee.position}</p>
                  </div>
                  <span className={styles.badge} style={{ backgroundColor: getStatusColor(record.status) + '20', color: getStatusColor(record.status) }}>
                    {record.status}
                  </span>
                </div>

                <div className={styles.payPeriod}>
                  <Calendar size={16} />
                  <span>
                    {format(new Date(record.pay_period_start), 'MMM d')} - {format(new Date(record.pay_period_end), 'MMM d, yyyy')}
                  </span>
                </div>

                <div className={styles.amounts}>
                  <div className={styles.amountItem}>
                    <span>Base Salary</span>
                    <strong>${record.base_salary.toLocaleString()}</strong>
                  </div>
                  <div className={styles.amountItem}>
                    <span>Bonuses</span>
                    <strong>${record.bonuses.toLocaleString()}</strong>
                  </div>
                  <div className={styles.amountItem}>
                    <span>Deductions</span>
                    <strong className={styles.deduction}>-${record.deductions.toLocaleString()}</strong>
                  </div>
                  <div className={styles.amountItem}>
                    <span>Tax</span>
                    <strong className={styles.deduction}>-${record.tax_amount.toLocaleString()}</strong>
                  </div>
                  <div className={`${styles.amountItem} ${styles.netPay}`}>
                    <span>Net Pay</span>
                    <strong>${record.net_pay.toLocaleString()}</strong>
                  </div>
                </div>

                {record.payslip_url && (
                  <button className={styles.downloadButton}>
                    <Download size={16} />
                    Download Payslip
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}