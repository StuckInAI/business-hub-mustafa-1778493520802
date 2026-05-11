import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import { AttendanceRecord } from '../types';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import styles from './AttendancePage.module.css';

export default function AttendancePage() {
  const { user } = useAuth();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [clockedIn, setClockedIn] = useState(false);
  const [todayRecord, setTodayRecord] = useState<AttendanceRecord | null>(null);

  useEffect(() => {
    loadAttendanceRecords();
  }, []);

  async function loadAttendanceRecords() {
    try {
      const { data, error } = await supabase
        .from('attendance_records')
        .select('*')
        .order('date', { ascending: false })
        .limit(30);

      if (error) throw error;
      setRecords(data || []);

      const today = format(new Date(), 'yyyy-MM-dd');
      const todayRec = data?.find((r) => r.date === today);
      setTodayRecord(todayRec || null);
      setClockedIn(!!todayRec?.check_in && !todayRec?.check_out);
    } catch (error) {
      console.error('Error loading attendance:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleClockIn() {
    try {
      const now = new Date();
      const today = format(now, 'yyyy-MM-dd');
      const time = format(now, 'HH:mm:ss');

      const { error } = await supabase.from('attendance_records').insert({
        employee_id: user?.id || '',
        date: today,
        check_in: time,
        work_type: 'office',
        status: 'present',
      });

      if (error) throw error;
      loadAttendanceRecords();
    } catch (error) {
      console.error('Error clocking in:', error);
    }
  }

  async function handleClockOut() {
    if (!todayRecord) return;

    try {
      const now = new Date();
      const time = format(now, 'HH:mm:ss');

      const { error } = await supabase.from('attendance_records').update({ check_out: time }).eq('id', todayRecord.id);

      if (error) throw error;
      loadAttendanceRecords();
    } catch (error) {
      console.error('Error clocking out:', error);
    }
  }

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Attendance</h1>
            <p className={styles.subtitle}>Track your work hours and attendance</p>
          </div>
        </div>

        <div className={styles.clockSection}>
          <div className={styles.clockCard}>
            <Clock size={48} />
            <h2 className={styles.clockTitle}>{clockedIn ? 'Currently Clocked In' : 'Ready to Start'}</h2>
            <p className={styles.clockTime}>{format(new Date(), 'HH:mm:ss')}</p>
            {!clockedIn ? (
              <button onClick={handleClockIn} className={styles.clockButton}>
                <CheckCircle size={20} />
                Clock In
              </button>
            ) : (
              <button onClick={handleClockOut} className={`${styles.clockButton} ${styles.clockOutButton}`}>
                <XCircle size={20} />
                Clock Out
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading attendance records...</div>
        ) : (
          <div className={styles.recordsSection}>
            <h2 className={styles.sectionTitle}>Recent Attendance</h2>
            {records.length === 0 ? (
              <div className={styles.empty}>
                <Calendar size={48} />
                <p>No attendance records yet</p>
              </div>
            ) : (
              <div className={styles.recordsList}>
                {records.map((record) => (
                  <div key={record.id} className={styles.recordCard}>
                    <div className={styles.recordDate}>
                      <Calendar size={20} />
                      <span>{format(new Date(record.date), 'EEEE, MMMM d, yyyy')}</span>
                    </div>
                    <div className={styles.recordDetails}>
                      <div className={styles.recordTime}>
                        <span>Check In:</span>
                        <strong>{record.check_in || 'N/A'}</strong>
                      </div>
                      <div className={styles.recordTime}>
                        <span>Check Out:</span>
                        <strong>{record.check_out || 'N/A'}</strong>
                      </div>
                      <div className={styles.recordTime}>
                        <span>Work Type:</span>
                        <strong>{record.work_type}</strong>
                      </div>
                      <span
                        className={styles.statusBadge}
                        style={{
                          backgroundColor:
                            record.status === 'present' ? 'var(--color-success)' : record.status === 'absent' ? 'var(--color-error)' : 'var(--color-warning)',
                        }}
                      >
                        {record.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
