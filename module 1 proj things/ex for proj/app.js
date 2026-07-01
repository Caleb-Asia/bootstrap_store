/**
 * app.js
 * ModernTech Solutions HR System – Vue 3 Application
 * All business logic, computed properties, and chart initialisation.
 */

const { createApp, ref, reactive, computed, watch, nextTick, onMounted } = Vue;

createApp({
  setup() {

    // ─── AUTH ───────────────────────────────────────────────────────────────
    const authenticated = ref(false);
    const auth = reactive({ username: '', password: '', error: '', loading: false });

    function login() {
      auth.error = '';
      if (!auth.username || !auth.password) {
        auth.error = 'Please enter your username and password.';
        return;
      }
      auth.loading = true;
      setTimeout(() => {
        auth.loading = false;
        // Hardcoded credentials (bonus: mock authentication)
        if (auth.username === 'admin' && auth.password === 'hr2024') {
          authenticated.value = true;
          nextTick(() => initDashboardCharts());
        } else {
          auth.error = 'Invalid username or password. Try admin / hr2024.';
        }
      }, 600);
    }

    function logout() {
      authenticated.value = false;
      auth.username = '';
      auth.password = '';
      page.value = 'dashboard';
    }

    // ─── NAVIGATION ─────────────────────────────────────────────────────────
    const page = ref('dashboard');
    const sidebarOpen = ref(false);

    const pageMeta = {
      dashboard:   { title: 'Dashboard',          subtitle: 'Overview of ModernTech HR operations' },
      employees:   { title: 'Employees',           subtitle: 'Manage all staff records centrally' },
      departments: { title: 'Departments',         subtitle: 'Department structure and headcount' },
      attendance:  { title: 'Attendance',          subtitle: 'Monthly attendance heatmap per employee' },
      leave:       { title: 'Leave Requests',      subtitle: 'Manage and action time-off requests' },
      payroll:     { title: 'Payroll',             subtitle: 'Automated payroll calculations and payslips' },
      reviews:     { title: 'Performance Reviews', subtitle: 'Quarterly performance tracking' },
      reports:     { title: 'Reports & Analytics', subtitle: 'Data-driven HR insights' },
    };
    const pageTitle    = computed(() => pageMeta[page.value]?.title    || '');
    const pageSubtitle = computed(() => pageMeta[page.value]?.subtitle || '');

    function nav(p) {
      page.value = p;
      sidebarOpen.value = false;
      nextTick(() => {
        if (p === 'dashboard') initDashboardCharts();
        if (p === 'reports')   initReportCharts();
      });
    }

    // ─── DATA ────────────────────────────────────────────────────────────────
    const employees    = ref([...EMPLOYEES_DATA]);
    const departments  = ref([...DEPARTMENTS_DATA]);
    const leaveRequests = ref([...LEAVE_DATA]);
    const reviews      = ref([...REVIEWS_DATA]);
    const upcomingEvents = ref([...UPCOMING_EVENTS]);

    // ─── UTILITIES ───────────────────────────────────────────────────────────
    const currentDate = new Date().toLocaleDateString('en-ZA', { weekday:'short', day:'numeric', month:'short', year:'numeric' });
    const currentPayMonth = new Date().toLocaleDateString('en-ZA', { month:'long', year:'numeric' });

    const AVATAR_COLORS = ['#00897B','#1565C0','#6A1B9A','#AD1457','#2E7D32','#E65100','#37474F','#4527A0'];
    function avatarColor(id) {
      const idx = id ? id.charCodeAt(id.length - 1) % AVATAR_COLORS.length : 0;
      return AVATAR_COLORS[idx];
    }
    function initials(name = '') {
      return name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
    }
    function empName(id)  { return employees.value.find(e => e.id === id)?.name || id; }
    function empDept(id)  { return employees.value.find(e => e.id === id)?.department || ''; }
    function formatCurrency(val) {
      return 'R ' + Number(val).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    function formatCurrencyShort(val) {
      if (val >= 1_000_000) return 'R' + (val/1_000_000).toFixed(1) + 'M';
      if (val >= 1_000)     return 'R' + (val/1_000).toFixed(0) + 'K';
      return 'R' + val;
    }

    const months = [
      { val: '2024-06', label: 'June 2024' },
      { val: '2024-07', label: 'July 2024' },
      { val: '2024-08', label: 'August 2024' },
      { val: '2024-09', label: 'September 2024' },
      { val: '2024-10', label: 'October 2024' },
      { val: '2024-11', label: 'November 2024' },
    ];

    // ─── DASHBOARD STATS ─────────────────────────────────────────────────────
    const presentToday   = computed(() => Math.round(employees.value.filter(e => e.status === 'Active').length * 0.94));
    const pendingLeave   = computed(() => leaveRequests.value.filter(l => l.status === 'Pending').length);
    const activeEmployees = computed(() => employees.value.filter(e => e.status === 'Active'));

    const totalPayroll    = computed(() => employees.value.reduce((s, e) => s + e.salary + e.allowances, 0));
    const totalDeductions = computed(() => employees.value.reduce((s, e) => s + e.tax + e.uif + e.pension, 0));
    const totalNetPay     = computed(() => employees.value.reduce((s, e) => s + e.netPay, 0));

    // ─── DEPARTMENT STATS ────────────────────────────────────────────────────
    const departmentStats = computed(() =>
      departments.value.map(dept => {
        const emps = employees.value.filter(e => e.department === dept.name);
        const avgSalary = emps.length ? Math.round(emps.reduce((s, e) => s + e.salary, 0) / emps.length) : 0;
        return { ...dept, count: emps.length, avgSalary };
      })
    );

    // ─── EMPLOYEE FILTERS ────────────────────────────────────────────────────
    const empSearch       = ref('');
    const empDeptFilter   = ref('');
    const empStatusFilter = ref('');

    const filteredEmployees = computed(() => {
      const q = empSearch.value.toLowerCase();
      return employees.value.filter(e =>
        (!q || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q) || e.id.toLowerCase().includes(q)) &&
        (!empDeptFilter.value   || e.department === empDeptFilter.value) &&
        (!empStatusFilter.value || e.status === empStatusFilter.value)
      );
    });

    // ─── LEAVE FILTERS ───────────────────────────────────────────────────────
    const leaveSearch       = ref('');
    const leaveStatusFilter = ref('');

    const filteredLeave = computed(() => {
      const q = leaveSearch.value.toLowerCase();
      return leaveRequests.value.filter(r =>
        (!q || empName(r.employeeId).toLowerCase().includes(q) || r.type.toLowerCase().includes(q)) &&
        (!leaveStatusFilter.value || r.status === leaveStatusFilter.value)
      );
    });

    // ─── PAYROLL FILTERS ─────────────────────────────────────────────────────
    const paySearch     = ref('');
    const payMonth      = ref('2024-11');
    const payDeptFilter = ref('');

    const filteredPayroll = computed(() => {
      const q = paySearch.value.toLowerCase();
      return employees.value.filter(e =>
        e.status === 'Active' &&
        (!q || e.name.toLowerCase().includes(q)) &&
        (!payDeptFilter.value || e.department === payDeptFilter.value)
      );
    });

    // ─── REVIEW FILTERS ──────────────────────────────────────────────────────
    const revSearch     = ref('');
    const revDeptFilter = ref('');

    const filteredReviews = computed(() => {
      const q = revSearch.value.toLowerCase();
      return reviews.value.filter(r =>
        (!q || empName(r.employeeId).toLowerCase().includes(q) || r.period.toLowerCase().includes(q) || r.comments.toLowerCase().includes(q)) &&
        (!revDeptFilter.value || empDept(r.employeeId) === revDeptFilter.value)
      );
    });

    // ─── ATTENDANCE ──────────────────────────────────────────────────────────
    const attSearch = ref('');
    const attMonth  = ref('2024-11');

    const filteredAttendance = computed(() => {
      const q = attSearch.value.toLowerCase();
      const [year, month] = attMonth.value.split('-').map(Number);
      return employees.value
        .filter(e => e.status === 'Active' && (!q || e.name.toLowerCase().includes(q)))
        .map(e => {
          const { days, summary } = generateAttendance(e, year, month);
          return { ...e, attendanceDays: days, attendanceSummary: summary };
        });
    });

    const attStats = computed(() => {
      const all = filteredAttendance.value;
      const present = all.reduce((s, e) => s + e.attendanceSummary.present, 0);
      const absent  = all.reduce((s, e) => s + e.attendanceSummary.absent,  0);
      const leave   = all.reduce((s, e) => s + e.attendanceSummary.leave,   0);
      const total   = present + absent;
      return { present, absent, leave, rate: total ? Math.round(present / total * 100) : 0 };
    });

    // ─── MODALS ──────────────────────────────────────────────────────────────
    const modal = reactive({ emp: false, viewEmp: false, leave: false, review: false, payslip: false, delete: false });

    // Employee form
    const empFormDefault = () => ({ id: null, name: '', email: '', phone: '', department: '', position: '', startDate: '', salary: '', allowances: 2000, status: 'Active' });
    const empForm   = reactive(empFormDefault());
    const formErrors = reactive({});

    function openEmpModal(emp = null) {
      Object.assign(empForm, emp ? { ...emp } : empFormDefault());
      Object.keys(formErrors).forEach(k => delete formErrors[k]);
      modal.emp = true;
    }

    function validateEmpForm() {
      Object.keys(formErrors).forEach(k => delete formErrors[k]);
      if (!empForm.name.trim())        formErrors.name       = 'Full name is required.';
      if (!empForm.email.trim())       formErrors.email      = 'Email is required.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(empForm.email)) formErrors.email = 'Please enter a valid email address.';
      if (!empForm.phone.trim())       formErrors.phone      = 'Phone number is required.';
      if (!empForm.department)         formErrors.department = 'Please select a department.';
      if (!empForm.position.trim())    formErrors.position   = 'Position is required.';
      if (!empForm.startDate)          formErrors.startDate  = 'Start date is required.';
      if (!empForm.salary || empForm.salary <= 0) formErrors.salary = 'Please enter a valid salary.';
      return Object.keys(formErrors).length === 0;
    }

    function saveEmployee() {
      if (!validateEmpForm()) return;
      const gross = Number(empForm.salary) + Number(empForm.allowances);
      let tax = gross > 10000 ? gross * 0.30 : gross * 0.21;
      const uif     = Math.min(Number(empForm.salary) * 0.01, 177.12);
      const pension = Number(empForm.salary) * 0.05;
      const netPay  = Math.round(gross - tax - uif - pension);
      tax = Math.round(tax);

      if (empForm.id) {
        // Edit
        const idx = employees.value.findIndex(e => e.id === empForm.id);
        if (idx > -1) employees.value[idx] = { ...employees.value[idx], ...empForm, salary: Number(empForm.salary), allowances: Number(empForm.allowances), tax, uif: Math.round(uif), pension: Math.round(pension), netPay };
        toast('Employee updated successfully.', 'success');
      } else {
        // Add new
        const newId = 'MT' + String(employees.value.length + 1).padStart(3, '0');
        employees.value.push({
          ...empForm, id: newId,
          salary: Number(empForm.salary), allowances: Number(empForm.allowances),
          tax, uif: Math.round(uif), pension: Math.round(pension), netPay,
          leaveBalance: 21,
          history: [{ date: empForm.startDate, event: `Joined as ${empForm.position}` }]
        });
        toast('New employee added successfully.', 'success');
      }
      modal.emp = false;
    }

    // View employee
    const selectedEmp = ref(null);
    function viewEmployee(emp) { selectedEmp.value = emp; modal.viewEmp = true; }

    // Delete
    const deleteTarget = ref(null);
    function confirmDelete(emp) { deleteTarget.value = emp; modal.delete = true; }
    function deleteEmployee() {
      employees.value = employees.value.filter(e => e.id !== deleteTarget.value.id);
      modal.delete = false;
      toast(`${deleteTarget.value.name} removed from the system.`, 'warning');
    }

    // Leave form
    const leaveFormDefault = () => ({ employeeId: '', type: '', startDate: '', endDate: '', reason: '' });
    const leaveForm   = reactive(leaveFormDefault());
    const leaveErrors = reactive({});

    function openLeaveModal() {
      Object.assign(leaveForm, leaveFormDefault());
      Object.keys(leaveErrors).forEach(k => delete leaveErrors[k]);
      modal.leave = true;
    }

    function validateLeaveForm() {
      Object.keys(leaveErrors).forEach(k => delete leaveErrors[k]);
      if (!leaveForm.employeeId) leaveErrors.employeeId = 'Please select an employee.';
      if (!leaveForm.type)       leaveErrors.type       = 'Please select a leave type.';
      if (!leaveForm.startDate)  leaveErrors.startDate  = 'Start date is required.';
      if (!leaveForm.endDate)    leaveErrors.endDate    = 'End date is required.';
      else if (leaveForm.endDate < leaveForm.startDate) leaveErrors.endDate = 'End date must be after start date.';
      return Object.keys(leaveErrors).length === 0;
    }

    function saveLeave() {
      if (!validateLeaveForm()) return;
      const start = new Date(leaveForm.startDate);
      const end   = new Date(leaveForm.endDate);
      const days  = Math.round((end - start) / 86400000) + 1;
      const newId = 'L' + String(leaveRequests.value.length + 1).padStart(3, '0');
      leaveRequests.value.unshift({ id: newId, ...leaveForm, days, status: 'Pending' });
      modal.leave = false;
      toast('Leave request submitted.', 'success');
    }

    function updateLeave(req, status) {
      req.status = status;
      toast(`Leave request ${status.toLowerCase()}.`, status === 'Approved' ? 'success' : 'warning');
    }
    function deleteLeave(req) {
      leaveRequests.value = leaveRequests.value.filter(l => l.id !== req.id);
      toast('Leave request removed.', 'warning');
    }

    // Review form
    const reviewFormDefault = () => ({ employeeId: '', period: '', reviewer: '', comments: '', scores: { performance: 4, teamwork: 4, communication: 4, initiative: 4 } });
    const reviewForm   = reactive(reviewFormDefault());
    const reviewErrors = reactive({});

    function openReviewModal() {
      Object.assign(reviewForm, reviewFormDefault());
      reviewForm.scores = { performance: 4, teamwork: 4, communication: 4, initiative: 4 };
      Object.keys(reviewErrors).forEach(k => delete reviewErrors[k]);
      modal.review = true;
    }

    function validateReviewForm() {
      Object.keys(reviewErrors).forEach(k => delete reviewErrors[k]);
      if (!reviewForm.employeeId) reviewErrors.employeeId = 'Please select an employee.';
      if (!reviewForm.period)     reviewErrors.period     = 'Review period is required.';
      if (!reviewForm.reviewer)   reviewErrors.reviewer   = 'Reviewer name is required.';
      return Object.keys(reviewErrors).length === 0;
    }

    function saveReview() {
      if (!validateReviewForm()) return;
      const vals = Object.values(reviewForm.scores);
      const overall = +(vals.reduce((s, v) => s + Number(v), 0) / vals.length).toFixed(1);
      const newId = 'R' + String(reviews.value.length + 1).padStart(3, '0');
      reviews.value.unshift({ id: newId, ...reviewForm, scores: { ...reviewForm.scores }, overall });
      modal.review = false;
      toast('Performance review saved.', 'success');
    }

    // Payslip
    const payslipEmp = ref(null);
    function openPayslip(emp) { payslipEmp.value = emp; modal.payslip = true; }
    function printPayslip() { window.print(); }

    // ─── TOAST NOTIFICATIONS ─────────────────────────────────────────────────
    const toasts = ref([]);
    function toast(message, type = 'success') {
      const id = Date.now();
      toasts.value.push({ id, message, type });
      setTimeout(() => { toasts.value = toasts.value.filter(t => t.id !== id); }, 3500);
    }

    // ─── CHARTS ──────────────────────────────────────────────────────────────
    const chartInstances = {};

    function destroyChart(id) {
      if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; }
    }

    const CHART_COLORS = {
      teal:      'rgba(0,191,165,0.85)',
      tealLight: 'rgba(0,191,165,0.15)',
      blue:      'rgba(25,118,210,0.8)',
      amber:     'rgba(249,168,37,0.8)',
      red:       'rgba(229,57,53,0.8)',
      purple:    'rgba(106,27,154,0.8)',
      green:     'rgba(46,125,50,0.8)',
    };

    function initDashboardCharts() {
      // Headcount trend
      destroyChart('headcount');
      const hcCtx = document.getElementById('headcountChart');
      if (hcCtx) {
        chartInstances['headcount'] = new Chart(hcCtx, {
          type: 'line',
          data: {
            labels: ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun'],
            datasets: [{
              label: 'Employees',
              data: [228, 230, 232, 233, 235, 235, 238, 240, 242, 244, 247, 250],
              borderColor: CHART_COLORS.teal,
              backgroundColor: CHART_COLORS.tealLight,
              fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: CHART_COLORS.teal,
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: false, min: 220 } } }
        });
      }

      // Dept doughnut
      destroyChart('dept');
      const deptCtx = document.getElementById('deptChart');
      if (deptCtx) {
        const deptCounts = DEPARTMENTS_DATA.map(d => EMPLOYEES_DATA.filter(e => e.department === d.name).length);
        chartInstances['dept'] = new Chart(deptCtx, {
          type: 'doughnut',
          data: {
            labels: DEPARTMENTS_DATA.map(d => d.name),
            datasets: [{
              data: deptCounts,
              backgroundColor: [CHART_COLORS.teal, CHART_COLORS.blue, CHART_COLORS.amber, CHART_COLORS.red, CHART_COLORS.purple, CHART_COLORS.green],
              borderWidth: 2, borderColor: '#fff',
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } }, cutout: '62%' }
        });
      }
    }

    function initReportCharts() {
      // Attendance rate per month
      destroyChart('attendance');
      const attCtx = document.getElementById('attendanceChart');
      if (attCtx) {
        chartInstances['attendance'] = new Chart(attCtx, {
          type: 'bar',
          data: {
            labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
            datasets: [{
              label: 'Attendance %',
              data: [96, 94, 95, 93, 97, 92, 94, 91, 95, 96, 93, 88],
              backgroundColor: CHART_COLORS.teal, borderRadius: 5,
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 80, max: 100, ticks: { callback: v => v + '%' } } } }
        });
      }

      // Payroll over time
      destroyChart('payroll');
      const payCtx = document.getElementById('payrollChart');
      if (payCtx) {
        chartInstances['payroll'] = new Chart(payCtx, {
          type: 'line',
          data: {
            labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
            datasets: [{
              label: 'Payroll (ZAR)',
              data: [2.1,2.1,2.15,2.15,2.18,2.18,2.2,2.22,2.22,2.25,2.25,2.28].map(v => v * 1_000_000),
              borderColor: CHART_COLORS.blue, backgroundColor: 'rgba(25,118,210,0.1)',
              fill: true, tension: 0.4, pointRadius: 4,
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => 'R' + (v/1_000_000).toFixed(1) + 'M' } } } }
        });
      }

      // Leave by type
      destroyChart('leaveType');
      const leaveCtx = document.getElementById('leaveTypeChart');
      if (leaveCtx) {
        const types = ['Annual Leave','Sick Leave','Family Responsibility','Study Leave','Unpaid Leave'];
        const counts = types.map(t => LEAVE_DATA.filter(l => l.type === t).length);
        chartInstances['leaveType'] = new Chart(leaveCtx, {
          type: 'pie',
          data: {
            labels: types,
            datasets: [{
              data: counts,
              backgroundColor: [CHART_COLORS.teal, CHART_COLORS.red, CHART_COLORS.amber, CHART_COLORS.blue, CHART_COLORS.purple],
              borderWidth: 2, borderColor: '#fff',
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } } }
        });
      }

      // Avg performance by dept
      destroyChart('perf');
      const perfCtx = document.getElementById('perfChart');
      if (perfCtx) {
        const deptNames = DEPARTMENTS_DATA.map(d => d.name);
        const scores = deptNames.map(dept => {
          const empIds = EMPLOYEES_DATA.filter(e => e.department === dept).map(e => e.id);
          const deptRevs = REVIEWS_DATA.filter(r => empIds.includes(r.employeeId));
          if (!deptRevs.length) return 0;
          return +(deptRevs.reduce((s, r) => s + r.overall, 0) / deptRevs.length).toFixed(1);
        });
        chartInstances['perf'] = new Chart(perfCtx, {
          type: 'bar',
          data: {
            labels: ['Dev','QA','Support','Sales','Marketing','HR'],
            datasets: [{
              label: 'Avg Score',
              data: scores,
              backgroundColor: [CHART_COLORS.teal, CHART_COLORS.blue, CHART_COLORS.amber, CHART_COLORS.red, CHART_COLORS.purple, CHART_COLORS.green],
              borderRadius: 5,
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 5 } } }
        });
      }
    }

    // ─── EXPOSE ──────────────────────────────────────────────────────────────
    return {
      // Auth
      authenticated, auth, login, logout,
      // Nav
      page, sidebarOpen, nav, pageTitle, pageSubtitle,
      // Data
      employees, departments, leaveRequests, reviews, upcomingEvents,
      // Utils
      currentDate, currentPayMonth, avatarColor, initials, empName, empDept,
      formatCurrency, formatCurrencyShort, months,
      // Stats
      presentToday, pendingLeave, activeEmployees,
      totalPayroll, totalDeductions, totalNetPay,
      departmentStats,
      // Employee
      empSearch, empDeptFilter, empStatusFilter, filteredEmployees,
      empForm, formErrors, openEmpModal, saveEmployee, viewEmployee, selectedEmp,
      deleteTarget, confirmDelete, deleteEmployee,
      // Leave
      leaveSearch, leaveStatusFilter, filteredLeave,
      leaveForm, leaveErrors, openLeaveModal, saveLeave, updateLeave, deleteLeave,
      // Attendance
      attSearch, attMonth, filteredAttendance, attStats,
      // Payroll
      paySearch, payMonth, payDeptFilter, filteredPayroll,
      payslipEmp, openPayslip, printPayslip,
      // Reviews
      revSearch, revDeptFilter, filteredReviews,
      reviewForm, reviewErrors, openReviewModal, saveReview,
      // Modals
      modal,
      // Toasts
      toasts,
    };
  }
}).mount('#app');
