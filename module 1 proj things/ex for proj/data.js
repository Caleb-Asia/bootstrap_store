/**
 * data.js
 * ModernTech Solutions – HR System Dummy Data
 * All data is static and used purely for front-end demonstration.
 */

// ─── DEPARTMENTS ─────────────────────────────────────────────────────────────
const DEPARTMENTS_DATA = [
  { name: 'Software Development', head: 'Michael Chen',    icon: 'bi bi-code-slash' },
  { name: 'Quality Assurance',    head: 'Priya Naidoo',    icon: 'bi bi-shield-check' },
  { name: 'Customer Support',     head: 'Linda Mokoena',   icon: 'bi bi-headset' },
  { name: 'Sales',                head: 'David Khumalo',   icon: 'bi bi-graph-up-arrow' },
  { name: 'Marketing',            head: 'Samantha du Plessis', icon: 'bi bi-megaphone' },
  { name: 'Human Resources',      head: 'Karen Botha',     icon: 'bi bi-person-badge' },
];

// ─── EMPLOYEES ────────────────────────────────────────────────────────────────
const EMPLOYEES_DATA = [
  {
    id: 'MT001', name: 'Michael Chen',        email: 'michael.chen@moderntech.co.za',
    phone: '021 555 0101', department: 'Software Development', position: 'Lead Developer',
    startDate: '2015-03-12', status: 'Active', salary: 72000, allowances: 8500,
    leaveBalance: 15,
    history: [
      { date: '2015-03-12', event: 'Joined as Junior Developer' },
      { date: '2018-06-01', event: 'Promoted to Senior Developer' },
      { date: '2021-01-15', event: 'Promoted to Lead Developer' },
    ]
  },
  {
    id: 'MT002', name: 'Priya Naidoo',        email: 'priya.naidoo@moderntech.co.za',
    phone: '021 555 0102', department: 'Quality Assurance',    position: 'QA Manager',
    startDate: '2016-07-04', status: 'Active', salary: 58000, allowances: 6000,
    leaveBalance: 12,
    history: [
      { date: '2016-07-04', event: 'Joined as QA Analyst' },
      { date: '2019-09-01', event: 'Promoted to Senior QA Analyst' },
      { date: '2022-02-01', event: 'Promoted to QA Manager' },
    ]
  },
  {
    id: 'MT003', name: 'Linda Mokoena',       email: 'linda.mokoena@moderntech.co.za',
    phone: '021 555 0103', department: 'Customer Support',     position: 'Support Lead',
    startDate: '2017-01-16', status: 'Active', salary: 38000, allowances: 3500,
    leaveBalance: 8,
    history: [
      { date: '2017-01-16', event: 'Joined as Support Agent' },
      { date: '2020-04-01', event: 'Promoted to Support Lead' },
    ]
  },
  {
    id: 'MT004', name: 'David Khumalo',       email: 'david.khumalo@moderntech.co.za',
    phone: '021 555 0104', department: 'Sales',                position: 'Sales Manager',
    startDate: '2014-05-20', status: 'Active', salary: 62000, allowances: 10000,
    leaveBalance: 18,
    history: [
      { date: '2014-05-20', event: 'Joined as Sales Executive' },
      { date: '2017-10-01', event: 'Promoted to Senior Sales Executive' },
      { date: '2020-06-01', event: 'Promoted to Sales Manager' },
    ]
  },
  {
    id: 'MT005', name: 'Samantha du Plessis', email: 'samantha.d@moderntech.co.za',
    phone: '021 555 0105', department: 'Marketing',            position: 'Marketing Director',
    startDate: '2013-11-01', status: 'Active', salary: 68000, allowances: 7500,
    leaveBalance: 20,
    history: [
      { date: '2013-11-01', event: 'Joined as Marketing Coordinator' },
      { date: '2016-03-01', event: 'Promoted to Marketing Manager' },
      { date: '2019-08-01', event: 'Promoted to Marketing Director' },
    ]
  },
  {
    id: 'MT006', name: 'Karen Botha',         email: 'karen.botha@moderntech.co.za',
    phone: '021 555 0106', department: 'Human Resources',      position: 'HR Manager',
    startDate: '2016-02-08', status: 'Active', salary: 52000, allowances: 5000,
    leaveBalance: 10,
    history: [
      { date: '2016-02-08', event: 'Joined as HR Officer' },
      { date: '2019-11-01', event: 'Promoted to HR Manager' },
    ]
  },
  {
    id: 'MT007', name: 'Sipho Dlamini',       email: 'sipho.dlamini@moderntech.co.za',
    phone: '021 555 0107', department: 'Software Development', position: 'Senior Developer',
    startDate: '2018-08-13', status: 'Active', salary: 65000, allowances: 6500,
    leaveBalance: 14,
    history: [
      { date: '2018-08-13', event: 'Joined as Mid-level Developer' },
      { date: '2021-05-01', event: 'Promoted to Senior Developer' },
    ]
  },
  {
    id: 'MT008', name: 'Aisha Patel',         email: 'aisha.patel@moderntech.co.za',
    phone: '021 555 0108', department: 'Software Development', position: 'Full Stack Developer',
    startDate: '2020-03-02', status: 'Active', salary: 52000, allowances: 5000,
    leaveBalance: 17,
    history: [
      { date: '2020-03-02', event: 'Joined as Junior Developer' },
      { date: '2022-07-01', event: 'Promoted to Full Stack Developer' },
    ]
  },
  {
    id: 'MT009', name: 'Thabo Sithole',       email: 'thabo.sithole@moderntech.co.za',
    phone: '021 555 0109', department: 'Quality Assurance',    position: 'QA Engineer',
    startDate: '2019-06-17', status: 'Active', salary: 42000, allowances: 3000,
    leaveBalance: 9,
    history: [
      { date: '2019-06-17', event: 'Joined as QA Trainee' },
      { date: '2021-01-01', event: 'Promoted to QA Engineer' },
    ]
  },
  {
    id: 'MT010', name: 'Fatima Osman',        email: 'fatima.osman@moderntech.co.za',
    phone: '021 555 0110', department: 'Customer Support',     position: 'Support Agent',
    startDate: '2021-09-01', status: 'Active', salary: 28000, allowances: 2000,
    leaveBalance: 16,
    history: [
      { date: '2021-09-01', event: 'Joined as Support Agent' },
    ]
  },
  {
    id: 'MT011', name: 'Rohan Pillay',        email: 'rohan.pillay@moderntech.co.za',
    phone: '021 555 0111', department: 'Sales',                position: 'Sales Executive',
    startDate: '2019-02-11', status: 'Active', salary: 35000, allowances: 8000,
    leaveBalance: 11,
    history: [
      { date: '2019-02-11', event: 'Joined as Sales Trainee' },
      { date: '2020-08-01', event: 'Promoted to Sales Executive' },
    ]
  },
  {
    id: 'MT012', name: 'Zanele Motaung',      email: 'zanele.motaung@moderntech.co.za',
    phone: '021 555 0112', department: 'Marketing',            position: 'Digital Marketer',
    startDate: '2020-11-23', status: 'Active', salary: 38000, allowances: 3000,
    leaveBalance: 13,
    history: [
      { date: '2020-11-23', event: 'Joined as Marketing Assistant' },
      { date: '2022-10-01', event: 'Promoted to Digital Marketer' },
    ]
  },
  {
    id: 'MT013', name: 'Andre van Wyk',       email: 'andre.vanwyk@moderntech.co.za',
    phone: '021 555 0113', department: 'Software Development', position: 'DevOps Engineer',
    startDate: '2017-05-08', status: 'Active', salary: 68000, allowances: 7000,
    leaveBalance: 6,
    history: [
      { date: '2017-05-08', event: 'Joined as Systems Administrator' },
      { date: '2020-01-01', event: 'Transitioned to DevOps Engineer' },
    ]
  },
  {
    id: 'MT014', name: 'Nomsa Zulu',          email: 'nomsa.zulu@moderntech.co.za',
    phone: '021 555 0114', department: 'Human Resources',      position: 'HR Officer',
    startDate: '2022-04-04', status: 'Active', salary: 32000, allowances: 2500,
    leaveBalance: 19,
    history: [
      { date: '2022-04-04', event: 'Joined as HR Officer' },
    ]
  },
  {
    id: 'MT015', name: 'James Lekota',        email: 'james.lekota@moderntech.co.za',
    phone: '021 555 0115', department: 'Sales',                position: 'Account Manager',
    startDate: '2018-10-29', status: 'Inactive', salary: 45000, allowances: 5000,
    leaveBalance: 0,
    history: [
      { date: '2018-10-29', event: 'Joined as Sales Executive' },
      { date: '2021-03-01', event: 'Promoted to Account Manager' },
      { date: '2024-05-01', event: 'Status changed to Inactive' },
    ]
  },
];

// ─── PAYROLL CALCULATIONS ─────────────────────────────────────────────────────
// Apply South African-style tax tiers + UIF + pension to each employee record
EMPLOYEES_DATA.forEach(emp => {
  const gross = emp.salary + emp.allowances;
  // Simplified PAYE calculation (not exact SARS tables)
  let tax = 0;
  if (gross > 120000 / 12)       tax = gross * 0.38;
  else if (gross > 70000 / 12)   tax = gross * 0.30;
  else if (gross > 40000 / 12)   tax = gross * 0.21;
  else                           tax = gross * 0.18;
  const uif     = Math.min(emp.salary * 0.01, 177.12);  // UIF cap
  const pension = emp.salary * 0.05;
  emp.tax     = Math.round(tax);
  emp.uif     = Math.round(uif);
  emp.pension = Math.round(pension);
  emp.netPay  = Math.round(gross - tax - uif - pension);
});

// ─── LEAVE REQUESTS ──────────────────────────────────────────────────────────
const LEAVE_DATA = [
  { id: 'L001', employeeId: 'MT003', type: 'Sick Leave',            startDate: '2024-06-03', endDate: '2024-06-04', days: 2,  reason: 'Flu and fever',                    status: 'Approved' },
  { id: 'L002', employeeId: 'MT007', type: 'Annual Leave',          startDate: '2024-07-15', endDate: '2024-07-26', days: 10, reason: 'Family vacation',                  status: 'Approved' },
  { id: 'L003', employeeId: 'MT010', type: 'Family Responsibility',  startDate: '2024-08-01', endDate: '2024-08-01', days: 1,  reason: 'Child illness',                    status: 'Pending'  },
  { id: 'L004', employeeId: 'MT012', type: 'Study Leave',           startDate: '2024-08-12', endDate: '2024-08-14', days: 3,  reason: 'Varsity exams',                    status: 'Pending'  },
  { id: 'L005', employeeId: 'MT002', type: 'Annual Leave',          startDate: '2024-09-02', endDate: '2024-09-06', days: 5,  reason: 'Rest and recreation',              status: 'Approved' },
  { id: 'L006', employeeId: 'MT009', type: 'Sick Leave',            startDate: '2024-09-20', endDate: '2024-09-20', days: 1,  reason: 'Doctor appointment',               status: 'Approved' },
  { id: 'L007', employeeId: 'MT011', type: 'Annual Leave',          startDate: '2024-10-14', endDate: '2024-10-25', days: 10, reason: 'Wedding and honeymoon',            status: 'Pending'  },
  { id: 'L008', employeeId: 'MT001', type: 'Unpaid Leave',          startDate: '2024-05-06', endDate: '2024-05-07', days: 2,  reason: 'Personal matters',                 status: 'Denied'   },
  { id: 'L009', employeeId: 'MT004', type: 'Annual Leave',          startDate: '2024-12-23', endDate: '2024-12-31', days: 7,  reason: 'Festive season',                   status: 'Approved' },
  { id: 'L010', employeeId: 'MT008', type: 'Study Leave',           startDate: '2024-11-04', endDate: '2024-11-08', days: 5,  reason: 'AWS certification preparation',    status: 'Pending'  },
];

// ─── PERFORMANCE REVIEWS ──────────────────────────────────────────────────────
const REVIEWS_DATA = [
  {
    id: 'R001', employeeId: 'MT001', period: 'Q1 2024', reviewer: 'Karen Botha',
    scores: { performance: 5, teamwork: 4, communication: 5, initiative: 5 },
    overall: 4.8,
    comments: 'Michael consistently exceeds expectations. The delivery of the patient management v3 module was exceptional, delivered on time and under budget. Outstanding technical leadership.',
  },
  {
    id: 'R002', employeeId: 'MT007', period: 'Q1 2024', reviewer: 'Michael Chen',
    scores: { performance: 4, teamwork: 5, communication: 4, initiative: 3 },
    overall: 4.0,
    comments: 'Sipho continues to produce reliable, high-quality code. Excellent collaborator and mentor to junior staff. Encouraged to take more initiative in proposing architectural improvements.',
  },
  {
    id: 'R003', employeeId: 'MT002', period: 'Q1 2024', reviewer: 'Karen Botha',
    scores: { performance: 5, teamwork: 4, communication: 5, initiative: 4 },
    overall: 4.5,
    comments: 'Priya has transformed the QA department's processes significantly. Defect escape rate reduced by 30%. Her structured approach to testing and attention to detail are exemplary.',
  },
  {
    id: 'R004', employeeId: 'MT004', period: 'Q1 2024', reviewer: 'Karen Botha',
    scores: { performance: 4, teamwork: 3, communication: 5, initiative: 5 },
    overall: 4.3,
    comments: 'David secured three major healthcare accounts this quarter, exceeding his targets by 22%. Strong client communication but should improve cross-departmental collaboration.',
  },
  {
    id: 'R005', employeeId: 'MT008', period: 'Q2 2024', reviewer: 'Michael Chen',
    scores: { performance: 4, teamwork: 4, communication: 3, initiative: 4 },
    overall: 3.8,
    comments: 'Aisha has shown strong growth since her promotion. Solid delivery on the telemedicine UI. Written communication could be clearer in technical documentation.',
  },
  {
    id: 'R006', employeeId: 'MT005', period: 'Q2 2024', reviewer: 'Karen Botha',
    scores: { performance: 5, teamwork: 5, communication: 5, initiative: 5 },
    overall: 5.0,
    comments: 'Samantha delivered an outstanding campaign for the international market launch. Her vision and execution were flawless. Consistently sets the standard for the entire marketing team.',
  },
];

// ─── UPCOMING EVENTS (dashboard widget) ──────────────────────────────────────
const UPCOMING_EVENTS = [
  { id: 'MT007', name: 'Sipho Dlamini',       event: '🎂 Birthday',        date: 'Jul 3'  },
  { id: 'MT003', name: 'Linda Mokoena',        event: '🎉 7-Year Anniversary', date: 'Jul 16' },
  { id: 'MT011', name: 'Rohan Pillay',         event: '🎂 Birthday',        date: 'Jul 22' },
  { id: 'MT005', name: 'Samantha du Plessis',  event: '🎉 11-Year Anniversary', date: 'Aug 1'  },
  { id: 'MT014', name: 'Nomsa Zulu',           event: '🎉 2-Year Anniversary', date: 'Aug 4'  },
];

// ─── ATTENDANCE GENERATION ────────────────────────────────────────────────────
/**
 * Generates a month's worth of attendance cells for a given employee.
 * Returns an array of day objects with type: 'day-present' | 'day-absent' | 'day-leave' | 'day-weekend' | 'day-future'
 */
function generateAttendance(emp, year, month) {
  const daysInMonth = new Date(year, month, 0).getDate();
  const today = new Date();
  const days = [];
  let present = 0, absent = 0, leave = 0;

  // Find approved leave ranges for this employee
  const empLeave = LEAVE_DATA.filter(l =>
    l.employeeId === emp.id && ['Approved','Pending'].includes(l.status)
  );

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month - 1, d);
    const dayOfWeek = date.getDay();
    const isFuture = date > today;
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const dateStr = date.toISOString().split('T')[0];

    if (isFuture) {
      days.push({ type: 'day-future', label: 'Future', weekend: false });
    } else if (isWeekend) {
      days.push({ type: 'day-weekend', label: 'Weekend', weekend: true });
    } else {
      // Check if on leave
      const onLeave = empLeave.some(l => dateStr >= l.startDate && dateStr <= l.endDate);
      if (onLeave) {
        days.push({ type: 'day-leave', label: 'On Leave', weekend: false });
        leave++;
      } else {
        // Randomise presence with 90% probability (seeded by emp id + day)
        const seed = (emp.id.charCodeAt(3) + d * 7) % 10;
        const isAbsent = seed === 0 && !onLeave;
        if (isAbsent) {
          days.push({ type: 'day-absent', label: 'Absent', weekend: false });
          absent++;
        } else {
          days.push({ type: 'day-present', label: 'Present', weekend: false });
          present++;
        }
      }
    }
  }
  return { days, summary: { present, absent, leave } };
}
