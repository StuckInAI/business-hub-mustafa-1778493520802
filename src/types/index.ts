export type UserRole = 'admin' | 'hr_staff' | 'recruiter' | 'client_company' | 'candidate' | 'employee';

export type User = {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  company_id?: string;
  two_factor_enabled: boolean;
  created_at: string;
  updated_at: string;
};

export type Job = {
  id: string;
  title: string;
  description: string;
  department: string;
  location: string;
  employment_type: 'full_time' | 'part_time' | 'contract' | 'internship';
  salary_min?: number;
  salary_max?: number;
  status: 'draft' | 'published' | 'closed';
  client_company_id?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type Candidate = {
  id: string;
  user_id?: string;
  full_name: string;
  email: string;
  phone?: string;
  resume_url?: string;
  current_job_title?: string;
  years_of_experience?: number;
  status: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  source: string;
  created_at: string;
  updated_at: string;
};

export type Application = {
  id: string;
  job_id: string;
  candidate_id: string;
  cover_letter?: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  stage: string;
  notes?: string;
  applied_at: string;
  updated_at: string;
};

export type Employee = {
  id: string;
  user_id: string;
  employee_number: string;
  full_name: string;
  email: string;
  phone?: string;
  department: string;
  position: string;
  manager_id?: string;
  hire_date: string;
  employment_type: 'full_time' | 'part_time' | 'contract';
  salary: number;
  status: 'active' | 'on_leave' | 'terminated';
  created_at: string;
  updated_at: string;
};

export type AttendanceRecord = {
  id: string;
  employee_id: string;
  date: string;
  check_in?: string;
  check_out?: string;
  work_type: 'office' | 'remote' | 'hybrid';
  hours_worked?: number;
  status: 'present' | 'absent' | 'late' | 'on_leave';
  notes?: string;
  created_at: string;
  updated_at: string;
};

export type LeaveRequest = {
  id: string;
  employee_id: string;
  leave_type: 'vacation' | 'sick' | 'personal' | 'unpaid';
  start_date: string;
  end_date: string;
  days_count: number;
  reason?: string;
  status: 'pending' | 'approved' | 'rejected';
  approved_by?: string;
  approved_at?: string;
  created_at: string;
  updated_at: string;
};

export type PayrollRecord = {
  id: string;
  employee_id: string;
  pay_period_start: string;
  pay_period_end: string;
  base_salary: number;
  bonuses: number;
  deductions: number;
  tax_amount: number;
  net_pay: number;
  status: 'draft' | 'processed' | 'paid';
  payment_date?: string;
  payslip_url?: string;
  created_at: string;
  updated_at: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration_hours: number;
  category: string;
  difficulty_level: 'beginner' | 'intermediate' | 'advanced';
  thumbnail_url?: string;
  content_url?: string;
  status: 'draft' | 'published' | 'archived';
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type CourseEnrollment = {
  id: string;
  course_id: string;
  user_id: string;
  enrolled_at: string;
  started_at?: string;
  completed_at?: string;
  progress_percentage: number;
  status: 'enrolled' | 'in_progress' | 'completed' | 'dropped';
  certificate_url?: string;
  updated_at: string;
};

export type Department = {
  id: string;
  name: string;
  description?: string;
  parent_department_id?: string;
  head_employee_id?: string;
  employee_count: number;
  created_at: string;
  updated_at: string;
};

export type Notification = {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  link?: string;
  created_at: string;
};