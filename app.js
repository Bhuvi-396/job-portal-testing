// ==========================================
// PrepForce Core Application Logic
// ==========================================

// --- State Management ---
let state = {
  currentUser: null, // { name, email, role }
  appliedJobs: [], // array of job IDs
  dsaSolved: [],   // array of problem IDs
  dsaRevision: [], // array of problem IDs
  quizScores: {},  // map of question ID to true/false (correctness)
  quizAttempts: {}, // map of question ID to selected index
  hrAnswers: {},   // map of HR question ID to { situation, task, action, result }
  streak: 0,
  lastActiveDate: null,
  currentQuizIndex: {
    aptitude: 0,
    technical: 0
  },
  currentIDEProblem: null, // problem object if in IDE view
  currentIDELang: 'javascript'
};

// --- Initialization & State Load ---
function initApp() {
  loadUserSession();
  loadStateFromLocalStorage();
  updateStreak();
  setupGlobalEventListeners();
  setupAuthEventListeners();
  renderAuthHeader();
  handleHashRouting();
  updateHeaderStats();
}

function loadUserSession() {
  const savedUser = localStorage.getItem('prepforce_current_user');
  if (savedUser) {
    try {
      state.currentUser = JSON.parse(savedUser);
    } catch (e) {
      console.error("Error parsing user session:", e);
      state.currentUser = null;
    }
  } else {
    state.currentUser = null;
  }
}

function loadStateFromLocalStorage() {
  const userKey = state.currentUser ? state.currentUser.email : 'guest';
  const savedState = localStorage.getItem(`prepforce_state_${userKey}`);
  
  state.appliedJobs = [];
  state.dsaSolved = [];
  state.dsaRevision = [];
  state.quizScores = {};
  state.quizAttempts = {};
  state.hrAnswers = {};
  state.currentQuizIndex = { aptitude: 0, technical: 0 };
  
  const savedMeta = localStorage.getItem(`prepforce_meta_${userKey}`);
  if (savedMeta) {
    try {
      const meta = JSON.parse(savedMeta);
      state.streak = meta.streak || 0;
      state.lastActiveDate = meta.lastActiveDate || null;
    } catch (e) {
      console.error("Error loading user meta:", e);
    }
  }

  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      state.appliedJobs = parsed.appliedJobs || [];
      state.dsaSolved = parsed.dsaSolved || [];
      state.dsaRevision = parsed.dsaRevision || [];
      state.quizScores = parsed.quizScores || {};
      state.quizAttempts = parsed.quizAttempts || {};
      state.hrAnswers = parsed.hrAnswers || {};
      state.currentQuizIndex = parsed.currentQuizIndex || { aptitude: 0, technical: 0 };
    } catch (e) {
      console.error("Error loading localStorage state:", e);
    }
  }
}

function saveStateToLocalStorage() {
  const userKey = state.currentUser ? state.currentUser.email : 'guest';
  const progressObj = {
    appliedJobs: state.appliedJobs,
    dsaSolved: state.dsaSolved,
    dsaRevision: state.dsaRevision,
    quizScores: state.quizScores,
    quizAttempts: state.quizAttempts,
    hrAnswers: state.hrAnswers,
    currentQuizIndex: state.currentQuizIndex
  };
  localStorage.setItem(`prepforce_state_${userKey}`, JSON.stringify(progressObj));
  
  const metaObj = {
    streak: state.streak,
    lastActiveDate: state.lastActiveDate
  };
  localStorage.setItem(`prepforce_meta_${userKey}`, JSON.stringify(metaObj));
}

// --- Streak Counter Logic ---
function updateStreak() {
  const todayStr = new Date().toDateString();
  const lastActive = state.lastActiveDate;

  if (!lastActive) {
    state.streak = 1;
  } else {
    const lastDate = new Date(lastActive);
    const timeDiff = new Date(todayStr) - lastDate;
    const diffDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      state.streak += 1;
    } else if (diffDays > 1) {
      state.streak = 1; // streak broken, reset to 1
    }
  }
  
  state.lastActiveDate = todayStr;
  saveStateToLocalStorage();
  
  // Render streak UI
  const streakCounter = document.getElementById('streak-counter');
  if (streakCounter) {
    streakCounter.textContent = `${state.streak} day${state.streak !== 1 ? 's' : ''}`;
  }
  
  const streakDots = document.getElementById('streak-dots');
  if (streakDots) {
    const dotsHtml = Array.from({ length: 7 }).map((_, i) => {
      const activeClass = i < (state.streak % 7 || 7) ? 'active' : '';
      return `<span class="dot ${activeClass}"></span>`;
    }).join('');
    streakDots.innerHTML = dotsHtml;
  }
}

// --- Header Stats Display ---
function updateHeaderStats() {
  const topDsaProgress = document.getElementById('top-dsa-progress');
  const topAppliedCount = document.getElementById('top-applied-count');
  
  // Calculate total problems in DSA sheets
  let totalDsaProblems = 0;
  DSA_SHEET_DATA.forEach(t => totalDsaProblems += t.problems.length);
  
  if (topDsaProgress) {
    topDsaProgress.textContent = `${state.dsaSolved.length}/${totalDsaProblems}`;
  }
  if (topAppliedCount) {
    topAppliedCount.textContent = state.appliedJobs.length;
  }
}

// --- Global Event Listeners ---
function setupGlobalEventListeners() {
  // Mobile Sidebar Toggle
  const menuBtn = document.getElementById('menu-btn');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');
  const sidebar = document.getElementById('sidebar');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.add('sidebar-active');
    });
  }

  if (closeSidebarBtn) {
    closeSidebarBtn.addEventListener('click', () => {
      sidebar.classList.remove('sidebar-active');
    });
  }

  // Sidebar Nav Routing
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      sidebar.classList.remove('sidebar-active'); // Close on mobile
    });
  });

  // Modal Closures
  document.getElementById('close-job-modal').addEventListener('click', () => closeModal('job-details-modal'));
  document.getElementById('job-modal-cancel').addEventListener('click', () => closeModal('job-details-modal'));
  document.getElementById('close-apply-modal').addEventListener('click', () => closeModal('job-apply-modal'));
  document.getElementById('apply-modal-cancel').addEventListener('click', () => closeModal('job-apply-modal'));

  // Job Details Apply Button
  document.getElementById('job-modal-apply-btn').addEventListener('click', () => {
    const jobId = document.getElementById('job-modal-apply-btn').dataset.jobId;
    closeModal('job-details-modal');
    openApplyModal(jobId);
  });

  // Drag and Drop file selection
  const uploadZone = document.getElementById('file-upload-zone');
  const fileInput = document.getElementById('apply-resume');
  const fileInfo = document.getElementById('file-info');

  if (uploadZone && fileInput) {
    uploadZone.addEventListener('click', () => fileInput.click());
    
    uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadZone.style.borderColor = 'var(--accent-purple)';
      uploadZone.style.background = 'rgba(255,255,255,0.03)';
    });

    uploadZone.addEventListener('dragleave', () => {
      uploadZone.style.borderColor = 'var(--border-color)';
      uploadZone.style.background = 'none';
    });

    uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.style.borderColor = 'var(--border-color)';
      if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        updateFileInfo(fileInput.files[0].name);
      }
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length) {
        updateFileInfo(fileInput.files[0].name);
      }
    });
  }

  function updateFileInfo(name) {
    fileInfo.textContent = `Selected: ${name}`;
    uploadZone.style.borderColor = 'var(--accent-emerald)';
  }

  // Submit Job Application
  const applyForm = document.getElementById('job-apply-form');
  if (applyForm) {
    applyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const jobId = document.getElementById('apply-job-id').value;
      
      if (!state.appliedJobs.includes(jobId)) {
        state.appliedJobs.push(jobId);
        saveStateToLocalStorage();
        updateHeaderStats();
      }

      closeModal('job-apply-modal');
      showToast("Application Submitted Successfully!");
      
      // Refresh current view if we are on Dashboard or Jobs
      if (window.location.hash === '#dashboard' || window.location.hash === '') {
        renderDashboard();
      } else if (window.location.hash === '#jobs') {
        renderJobs();
      }
    });
  }
}

// --- Hash Router ---
window.addEventListener('hashchange', handleHashRouting);

function handleHashRouting() {
  const hash = window.location.hash || '#dashboard';
  const headerTitle = document.getElementById('header-title');
  const headerSubtitle = document.getElementById('header-subtitle');
  
  // Set active nav class
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.getAttribute('href') === hash) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Switch View Content
  switch (hash) {
    case '#dashboard':
      headerTitle.textContent = "Dashboard";
      headerSubtitle.textContent = "Welcome back, Candidate! Keep up the daily prep streak.";
      renderDashboard();
      break;
    case '#jobs':
      headerTitle.textContent = "Job Portal";
      headerSubtitle.textContent = "Find top tech roles & mock-apply to track your applications.";
      renderJobs();
      break;
    case '#prep':
      headerTitle.textContent = "Preparation Hub";
      headerSubtitle.textContent = "Revise Aptitude concepts, Technical databases, and draft HR answers.";
      renderPrep();
      break;
    case '#hiring':
      headerTitle.textContent = "Companies Hiring Process";
      headerSubtitle.textContent = "Understand examination syllabi, eligibilities, and processes of top firms.";
      renderHiring();
      break;
    case '#dsa':
      headerTitle.textContent = "DSA Sheets";
      headerSubtitle.textContent = "Topic-wise coding sheets with built-in sandbox IDE simulator.";
      renderDSA();
      break;
    default:
      renderDashboard();
  }
}

// --- Modal Helper Functions ---
function openModal(modalId) {
  document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

function openJobDetailsModal(jobId) {
  const job = JOBS_DATA.find(j => j.id === jobId);
  if (!job) return;

  document.getElementById('job-modal-title').textContent = job.title;
  document.getElementById('job-modal-company').textContent = job.company;
  document.getElementById('job-modal-location').textContent = `${job.location} (${job.workplace})`;
  document.getElementById('job-modal-type').textContent = job.type;
  document.getElementById('job-modal-salary').textContent = job.salary;
  document.getElementById('job-modal-posted').textContent = job.posted;
  document.getElementById('job-modal-desc').textContent = job.description;

  const logoEl = document.getElementById('job-modal-logo');
  logoEl.style.background = job.logoBg;
  logoEl.textContent = job.logoChar;

  const reqList = document.getElementById('job-modal-requirements');
  reqList.innerHTML = job.requirements.map(r => `<li>${r}</li>`).join('');

  const benefitsList = document.getElementById('job-modal-benefits');
  benefitsList.innerHTML = job.benefits.map(b => `<li>${b}</li>`).join('');

  const applyBtn = document.getElementById('job-modal-apply-btn');
  applyBtn.dataset.jobId = job.id;
  
  if (state.appliedJobs.includes(job.id)) {
    applyBtn.textContent = "Applied";
    applyBtn.disabled = true;
    applyBtn.style.opacity = '0.6';
  } else {
    applyBtn.textContent = "Apply Now";
    applyBtn.disabled = false;
    applyBtn.style.opacity = '1';
  }

  openModal('job-details-modal');
}

function openApplyModal(jobId) {
  const job = JOBS_DATA.find(j => j.id === jobId);
  if (!job) return;

  document.getElementById('apply-job-id').value = job.id;
  document.getElementById('apply-job-title-company').textContent = `${job.title} at ${job.company}`;
  
  // Reset form
  document.getElementById('job-apply-form').reset();
  const fileInfo = document.getElementById('file-info');
  const uploadZone = document.getElementById('file-upload-zone');
  fileInfo.textContent = "No file selected";
  uploadZone.style.borderColor = 'var(--border-color)';

  openModal('job-apply-modal');
}

// --- Toast Notifications ---
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  toast.textContent = message;
  toast.classList.add('active');
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3500);
}

// ==========================================
// VIEW RENDERING: 1. Dashboard View
// ==========================================
function renderDashboard() {
  const container = document.getElementById('main-content');
  
  // Calculate metric percentages
  let totalDsaProblems = 0;
  DSA_SHEET_DATA.forEach(t => totalDsaProblems += t.problems.length);
  const dsaPercent = totalDsaProblems > 0 ? Math.round((state.dsaSolved.length / totalDsaProblems) * 100) : 0;

  const totalQuizzes = PREPARATION_DATA.aptitude.length + PREPARATION_DATA.technical.length;
  const answeredQuizzes = Object.keys(state.quizScores).length;
  const quizPercent = totalQuizzes > 0 ? Math.round((answeredQuizzes / totalQuizzes) * 100) : 0;

  // Recent applied jobs data
  const appliedJobsList = JOBS_DATA.filter(j => state.appliedJobs.includes(j.id));

  let appliedHtml = '';
  if (appliedJobsList.length === 0) {
    appliedHtml = `<p style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 20px;">No applications submitted yet. Browse jobs in the Job Portal to apply!</p>`;
  } else {
    appliedHtml = appliedJobsList.map(job => `
      <div class="app-history-item">
        <div class="app-company-info">
          <h5>${job.title}</h5>
          <p>${job.company} • ${job.location}</p>
        </div>
        <span class="badge badge-applied">Applied</span>
      </div>
    `).join('');
  }

  // Dynamic content
  container.innerHTML = `
    <div class="fade-in">
      <!-- Top Metrics Dashboard -->
      <div class="db-grid">
        <div class="glass-card stat-card">
          <div class="stat-icon-wrap" style="color: var(--accent-purple)">
            <svg class="stat-icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z" fill="currentColor"/></svg>
          </div>
          <div class="stat-info">
            <span class="stat-num">${dsaPercent}%</span>
            <span class="stat-name">DSA Completed</span>
          </div>
        </div>
        <div class="glass-card stat-card">
          <div class="stat-icon-wrap" style="color: var(--accent-cyan)">
            <svg class="stat-icon" viewBox="0 0 24 24"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" fill="currentColor"/></svg>
          </div>
          <div class="stat-info">
            <span class="stat-num">${state.appliedJobs.length}</span>
            <span class="stat-name">Jobs Applied</span>
          </div>
        </div>
        <div class="glass-card stat-card">
          <div class="stat-icon-wrap" style="color: var(--accent-orange)">
            <svg class="stat-icon" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" fill="currentColor"/></svg>
          </div>
          <div class="stat-info">
            <span class="stat-num">${quizPercent}%</span>
            <span class="stat-name">Quiz Progress</span>
          </div>
        </div>
      </div>

      <!-- Dashboard Sections Split -->
      <div class="db-sections-grid">
        
        <!-- Left Section: Job Recommendations -->
        <div class="glass-card">
          <div class="section-card-title">
            <h3>Featured Roles For You</h3>
            <a href="#jobs" class="view-all-link">Browse Portal →</a>
          </div>
          
          <div class="recent-jobs-list">
            ${JOBS_DATA.slice(0, 3).map(job => {
              const isApplied = state.appliedJobs.includes(job.id);
              return `
                <div class="mini-job-item">
                  <div class="mini-job-left">
                    <div class="mini-company-logo" style="background: ${job.logoBg}">${job.logoChar}</div>
                    <div class="mini-job-meta">
                      <h4>${job.title}</h4>
                      <p>${job.company} • ${job.location} (${job.workplace})</p>
                    </div>
                  </div>
                  <div class="mini-job-right">
                    <span class="salary-tag">${job.salary.split(' - ')[0]}</span>
                    <button class="btn btn-secondary" onclick="openJobDetailsModal('${job.id}')" style="padding: 4px 10px; font-size: 0.75rem;">
                      ${isApplied ? 'View Applied' : 'View & Apply'}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Right Section: Application History -->
        <div class="glass-card">
          <div class="section-card-title">
            <h3>Application Log</h3>
          </div>
          <div class="app-history-list">
            ${appliedHtml}
          </div>
        </div>

      </div>
    </div>
  `;
}

// ==========================================
// VIEW RENDERING: 2. Job Portal View
// ==========================================
let currentSearchQuery = '';
let currentLocationFilter = 'all';
let currentTypeFilter = 'all';

function renderJobs() {
  const container = document.getElementById('main-content');
  
  container.innerHTML = `
    <div class="fade-in">
      <div class="portal-header">
        <div class="search-filters-row">
          <div class="search-wrapper">
            <svg class="search-icon-svg" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
            <input type="text" id="job-search" class="search-input" placeholder="Search job title, skills, or company..." value="${currentSearchQuery}">
          </div>
          
          <select id="location-filter" class="select-filter">
            <option value="all" ${currentLocationFilter === 'all' ? 'selected' : ''}>All Locations</option>
            <option value="Bangalore" ${currentLocationFilter === 'Bangalore' ? 'selected' : ''}>Bangalore</option>
            <option value="Hyderabad" ${currentLocationFilter === 'Hyderabad' ? 'selected' : ''}>Hyderabad</option>
            <option value="Remote" ${currentLocationFilter === 'Remote' ? 'selected' : ''}>Remote</option>
            <option value="Pune" ${currentLocationFilter === 'Pune' ? 'selected' : ''}>Pune</option>
            <option value="Mumbai" ${currentLocationFilter === 'Mumbai' ? 'selected' : ''}>Mumbai</option>
          </select>

          <select id="type-filter" class="select-filter">
            <option value="all" ${currentTypeFilter === 'all' ? 'selected' : ''}>All Types</option>
            <option value="Full-time" ${currentTypeFilter === 'Full-time' ? 'selected' : ''}>Full-time</option>
            <option value="Internship" ${currentTypeFilter === 'Internship' ? 'selected' : ''}>Internship</option>
          </select>
        </div>
      </div>

      <div class="jobs-grid" id="jobs-grid-container">
        <!-- Rendered cards -->
      </div>
    </div>
  `;

  // Attach search listeners
  const searchInput = document.getElementById('job-search');
  const locSelect = document.getElementById('location-filter');
  const typeSelect = document.getElementById('type-filter');

  searchInput.addEventListener('input', (e) => {
    currentSearchQuery = e.target.value.toLowerCase();
    filterAndRenderJobsList();
  });
  
  locSelect.addEventListener('change', (e) => {
    currentLocationFilter = e.target.value;
    filterAndRenderJobsList();
  });

  typeSelect.addEventListener('change', (e) => {
    currentTypeFilter = e.target.value;
    filterAndRenderJobsList();
  });

  filterAndRenderJobsList();
}

function filterAndRenderJobsList() {
  const grid = document.getElementById('jobs-grid-container');
  if (!grid) return;

  const filtered = JOBS_DATA.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(currentSearchQuery) || 
                          job.company.toLowerCase().includes(currentSearchQuery) ||
                          job.requirements.some(req => req.toLowerCase().includes(currentSearchQuery));
    const matchesLocation = currentLocationFilter === 'all' || job.location.includes(currentLocationFilter);
    const matchesType = currentTypeFilter === 'all' || job.type === currentTypeFilter;

    return matchesSearch && matchesLocation && matchesType;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">
        <p>No jobs match your search parameters. Try clearing your filters!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(job => {
    const isApplied = state.appliedJobs.includes(job.id);
    return `
      <div class="glass-card job-card fade-in">
        <div class="job-card-header">
          <div class="job-card-logo" style="background: ${job.logoBg}">${job.logoChar}</div>
          <span class="job-type-pill">${job.type}</span>
        </div>
        <div class="job-card-body">
          <h3>${job.title}</h3>
          <p class="job-card-company">${job.company} • ${job.location} (${job.workplace})</p>
          <p class="job-card-desc">${job.description}</p>
          <div class="job-card-tags">
            <span class="job-tag">SDE-1</span>
            <span class="job-tag">Software Development</span>
          </div>
        </div>
        <div class="job-card-footer">
          <span class="job-card-salary">${job.salary.split(' - ')[0]}</span>
          <button class="btn ${isApplied ? 'btn-secondary' : 'btn-primary'}" onclick="openJobDetailsModal('${job.id}')">
            ${isApplied ? 'Applied' : 'Details & Apply'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================
// VIEW RENDERING: 3. Preparation Hub View
// ==========================================
let currentQuizCategory = 'aptitude'; // aptitude or technical
let activeHRQuestionId = 'hr-1';

function renderPrep() {
  const container = document.getElementById('main-content');
  
  container.innerHTML = `
    <div class="fade-in prep-header">
      <div class="prep-tabs">
        <button class="prep-tab-btn active" id="tab-aptitude" onclick="switchPrepTab('aptitude')">Aptitude Practice</button>
        <button class="prep-tab-btn" id="tab-technical" onclick="switchPrepTab('technical')">Technical Concepts (CS Core)</button>
        <button class="prep-tab-btn" id="tab-hr" onclick="switchPrepTab('hr')">HR Interview Answers</button>
      </div>

      <!-- Aptitude Pane -->
      <div class="prep-pane active" id="pane-aptitude">
        <!-- Render Quiz category for Aptitude -->
      </div>

      <!-- Technical Pane -->
      <div class="prep-pane" id="pane-technical">
        <!-- Render Quiz category for Technical -->
      </div>

      <!-- HR Pane -->
      <div class="prep-pane" id="pane-hr">
        <!-- Render HR Questions Star Builder -->
      </div>
    </div>
  `;

  // Render initial pane data
  renderQuizPane('aptitude');
  renderQuizPane('technical');
  renderHRPane();
}

function switchPrepTab(tabName) {
  // Toggle tab buttons
  document.querySelectorAll('.prep-tab-btn').forEach(btn => {
    if (btn.id === `tab-${tabName}`) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Toggle panes
  document.querySelectorAll('.prep-pane').forEach(pane => {
    if (pane.id === `pane-${tabName}`) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });
}

// Render Aptitude/Technical dynamic card with single MCQ at a time
function renderQuizPane(category) {
  const pane = document.getElementById(`pane-${category}`);
  if (!pane) return;

  const questions = PREPARATION_DATA[category];
  const currentIndex = state.currentQuizIndex[category] || 0;
  
  if (currentIndex >= questions.length) {
    // Render Complete Scorecard
    let correctAnswersCount = 0;
    questions.forEach(q => {
      if (state.quizScores[q.id] === true) correctAnswersCount++;
    });

    pane.innerHTML = `
      <div class="glass-card" style="text-align: center; padding: 40px; max-width: 600px; margin: 0 auto;">
        <h3 style="font-size: 1.5rem; color: var(--accent-emerald); margin-bottom: 12px;">🎉 Quiz Completed!</h3>
        <p style="color: var(--text-secondary); margin-bottom: 24px;">You have completed all standard preparation questions for ${category.toUpperCase()}.</p>
        <div style="font-size: 3rem; font-weight: 800; color: var(--text-primary); margin-bottom: 8px;">
          ${correctAnswersCount} / ${questions.length}
        </div>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 24px;">Correct Score</p>
        <button class="btn btn-primary" onclick="resetQuiz('${category}')">Re-take Quiz</button>
      </div>
    `;
    return;
  }

  const q = questions[currentIndex];
  const hasAttempted = state.quizAttempts[q.id] !== undefined;
  const selectedIndex = state.quizAttempts[q.id];

  const optionsHtml = q.options.map((opt, idx) => {
    let extraClass = '';
    if (hasAttempted) {
      if (idx === q.correct) {
        extraClass = 'correct';
      } else if (idx === selectedIndex) {
        extraClass = 'wrong';
      }
    }
    const disabledAttr = hasAttempted ? 'disabled' : '';
    return `
      <button class="quiz-opt-btn ${extraClass}" ${disabledAttr} onclick="submitQuizAnswer('${category}', '${q.id}', ${idx})">
        ${opt}
      </button>
    `;
  }).join('');

  const notesHtml = `
    <div class="glass-card notes-card">
      <h3>${q.topic} - Key Notes</h3>
      <div class="notes-content">
        <p>Ensure you review the following concepts before answering:</p>
        <ul>
          <li><strong>Formulas / Core Rule:</strong> Understand logic derivations.</li>
          <li><strong>Common Pitfalls:</strong> Watch out for time limit tricks or syntax traps.</li>
          <li><strong>Interviewer Ask:</strong> Be ready to explain this logic step-by-step.</li>
        </ul>
      </div>
    </div>
  `;

  pane.innerHTML = `
    <div class="quiz-section fade-in">
      ${notesHtml}
      <div class="glass-card quiz-card">
        <div class="quiz-progress">
          <span>Question ${currentIndex + 1} of ${questions.length}</span>
          <span>Topic: ${q.topic}</span>
        </div>
        
        <h4 class="quiz-question">${q.question}</h4>
        
        <div class="quiz-options">
          ${optionsHtml}
        </div>

        <div class="quiz-explanation" id="explanation-${q.id}" style="display: ${hasAttempted ? 'block' : 'none'}">
          <p>Explanation:</p>
          <span class="quiz-explanation-text">${q.explanation}</span>
        </div>

        <div class="quiz-footer">
          ${hasAttempted ? `
            <button class="btn btn-primary" onclick="nextQuizQuestion('${category}')">
              ${currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question →'}
            </button>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

function submitQuizAnswer(category, qId, selectedIdx) {
  const questions = PREPARATION_DATA[category];
  const q = questions.find(item => item.id === qId);
  if (!q) return;

  const isCorrect = selectedIdx === q.correct;
  state.quizScores[qId] = isCorrect;
  state.quizAttempts[qId] = selectedIdx;
  saveStateToLocalStorage();

  // Re-render
  renderQuizPane(category);
}

function nextQuizQuestion(category) {
  state.currentQuizIndex[category] = (state.currentQuizIndex[category] || 0) + 1;
  saveStateToLocalStorage();
  renderQuizPane(category);
}

function resetQuiz(category) {
  const questions = PREPARATION_DATA[category];
  questions.forEach(q => {
    delete state.quizScores[q.id];
    delete state.quizAttempts[q.id];
  });
  state.currentQuizIndex[category] = 0;
  saveStateToLocalStorage();
  renderQuizPane(category);
}

// Render HR STAR builder
function renderHRPane() {
  const pane = document.getElementById('pane-hr');
  if (!pane) return;

  const questions = PREPARATION_DATA.hr;
  const currentQ = questions.find(q => q.id === activeHRQuestionId) || questions[0];
  const savedAns = state.hrAnswers[currentQ.id] || { situation: '', task: '', action: '', result: '' };

  const questionsNavHtml = questions.map(q => `
    <div class="hr-q-item ${q.id === currentQ.id ? 'active' : ''}" onclick="selectHRQuestion('${q.id}')">
      <h4>${q.question}</h4>
      <p>Category: ${q.category}</p>
    </div>
  `).join('');

  pane.innerHTML = `
    <div class="hr-grid fade-in">
      <div class="hr-question-nav">
        <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 12px;">HR Questions</h3>
        ${questionsNavHtml}
      </div>

      <div class="glass-card hr-builder-editor">
        <h3 style="font-size: 1.2rem; font-weight: 700;">STAR Answer Architect</h3>
        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 10px;">${currentQ.description}</p>
        
        <div class="hr-tip-card">
          <strong>Pro Tips for this question:</strong>
          <ul>
            ${currentQ.tips.map(tip => `<li>${tip}</li>`).join('')}
          </ul>
        </div>

        <div class="star-section">
          <label>Situation (What was the context/problem?)</label>
          <textarea class="star-textarea" id="star-situation" placeholder="Describe the background situation...">${savedAns.situation}</textarea>
        </div>

        <div class="star-section">
          <label>Task (What was your specific goal/responsibility?)</label>
          <textarea class="star-textarea" id="star-task" placeholder="Describe the specific objectives...">${savedAns.task}</textarea>
        </div>

        <div class="star-section">
          <label>Action (What actions/tools did you apply?)</label>
          <textarea class="star-textarea" id="star-action" placeholder="Describe your step-by-step action plan...">${savedAns.action}</textarea>
        </div>

        <div class="star-section">
          <label>Result (What was the outcome / metrics achieved?)</label>
          <textarea class="star-textarea" id="star-result" placeholder="Describe the results, feedback, and learning experiences...">${savedAns.result}</textarea>
        </div>

        <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
          <button class="btn btn-primary" onclick="saveHRAnswer('${currentQ.id}')">Save STAR Response</button>
        </div>
      </div>
    </div>
  `;
}

function selectHRQuestion(qId) {
  activeHRQuestionId = qId;
  renderHRPane();
}

function saveHRAnswer(qId) {
  const situation = document.getElementById('star-situation').value;
  const task = document.getElementById('star-task').value;
  const action = document.getElementById('star-action').value;
  const result = document.getElementById('star-result').value;

  state.hrAnswers[qId] = { situation, task, action, result };
  saveStateToLocalStorage();
  showToast("STAR Response Saved Successfully!");
}

// ==========================================
// VIEW RENDERING: 4. Companies Hiring Process
// ==========================================
let activeCompanyId = null;

function renderHiring() {
  const container = document.getElementById('main-content');
  
  if (activeCompanyId) {
    renderCompanyDetail(container, activeCompanyId);
    return;
  }

  container.innerHTML = `
    <div class="fade-in">
      <div class="hiring-grid">
        ${COMPANIES_DATA.map(co => {
          let diffClass = 'diff-easy';
          if (co.difficulty === 'Medium') diffClass = 'diff-medium';
          else if (co.difficulty === 'Hard' || co.difficulty === 'Medium-Hard') diffClass = 'diff-hard';

          return `
            <div class="company-card" onclick="viewCompanyDetail('${co.id}')">
              <div class="company-card-header">
                <div class="company-logo-avatar">${co.name.charAt(0)}</div>
                <div class="company-title-wrap">
                  <h3>${co.name}</h3>
                </div>
              </div>
              <p class="company-tagline">${co.tagline}</p>
              <div class="company-badge-row">
                <span class="difficulty-badge ${diffClass}">${co.difficulty}</span>
                <span class="job-tag" style="background: rgba(255,255,255,0.03); color: var(--text-secondary); border-color: var(--border-color)">Syllabus</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function viewCompanyDetail(coId) {
  activeCompanyId = coId;
  renderHiring();
}

function exitCompanyDetail() {
  activeCompanyId = null;
  renderHiring();
}

function renderCompanyDetail(container, coId) {
  const co = COMPANIES_DATA.find(c => c.id === coId);
  if (!co) return;

  container.innerHTML = `
    <div class="fade-in">
      <button class="back-btn" onclick="exitCompanyDetail()">← Back to Companies</button>
      
      <div class="comp-detail-wrapper">
        <div class="comp-detail-left">
          <div class="glass-card">
            <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 8px;">${co.name} Interview Process</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 20px;">${co.tagline}</p>
            
            <h3 style="font-size: 1.1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 6px; margin-bottom: 16px;">Hiring Rounds Structure</h3>
            <div class="hiring-round-list">
              ${co.pattern.map(p => `
                <div class="hiring-round-item">
                  <h4>${p.round}</h4>
                  <p>${p.details}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="glass-card">
            <h3 style="font-size: 1.1rem; margin-bottom: 16px;">Syllabus Focus Areas</h3>
            <ul style="padding-left: 20px; font-size: 0.9rem; color: var(--text-secondary);">
              ${co.syllabus.map(s => `<li style="margin-bottom: 8px;">${s}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="comp-detail-right">
          <div class="glass-card">
            <h3 style="font-size: 1.1rem; margin-bottom: 12px;">Eligibility Criteria</h3>
            <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.6; margin-bottom: 20px;">${co.eligibility}</p>
            
            <h3 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--accent-orange);">Preparation Tips</h3>
            <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.6;">${co.tips}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// VIEW RENDERING: 5. DSA Sheets & IDE Simulator
// ==========================================
function renderDSA() {
  const container = document.getElementById('main-content');

  if (state.currentIDEProblem) {
    renderIDESandbox(container);
    return;
  }

  // Calculate global DSA progress
  let totalProblems = 0;
  DSA_SHEET_DATA.forEach(t => totalProblems += t.problems.length);
  const solvedCount = state.dsaSolved.length;
  const progressPercent = totalProblems > 0 ? Math.round((solvedCount / totalProblems) * 100) : 0;

  const topicsHtml = DSA_SHEET_DATA.map(topic => {
    const topicProblems = topic.problems;
    const topicSolved = topicProblems.filter(p => state.dsaSolved.includes(p.id)).length;
    const topicPercent = topicProblems.length > 0 ? Math.round((topicSolved / topicProblems.length) * 100) : 0;

    const problemsHtml = topicProblems.map(prob => {
      const isSolved = state.dsaSolved.includes(prob.id);
      const isRevision = state.dsaRevision.includes(prob.id);
      let diffClass = 'diff-easy';
      if (prob.difficulty === 'Medium') diffClass = 'diff-medium';
      else if (prob.difficulty === 'Hard') diffClass = 'diff-hard';

      return `
        <div class="problem-row">
          <div class="problem-row-left">
            <input type="checkbox" class="problem-checkbox" ${isSolved ? 'checked' : ''} onclick="toggleProblemSolvedStatus('${prob.id}', event)">
            <button class="problem-title-btn" onclick="openIDESandbox('${prob.id}')">${prob.title}</button>
          </div>
          
          <div class="problem-row-right">
            <span class="difficulty-badge ${diffClass}">${prob.difficulty}</span>
            <a href="${prob.leetcodeLink}" target="_blank" class="leetcode-icon-link">
              <span>LeetCode ↗</span>
            </a>
            <button class="btn btn-secondary" onclick="openIDESandbox('${prob.id}')" style="padding: 4px 10px; font-size: 0.75rem;">
              ${isSolved ? 'Solve Again' : 'Solve'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="topic-section">
        <div class="topic-header-bar">
          <h3>${topic.topic}</h3>
          <span class="topic-progress-text">${topicSolved}/${topicProblems.length} Solved (${topicPercent}%)</span>
        </div>
        <div class="problem-list">
          ${problemsHtml}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="fade-in">
      <div class="glass-card" style="margin-bottom: 28px;">
        <div class="dsa-dashboard-progress">
          <div>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 4px;">Global Sheet Progress</h3>
            <p style="color: var(--text-secondary); font-size: 0.85rem;">Solve standard interview questions to track your level.</p>
          </div>
          <div style="text-align: right;">
            <span style="font-size: 1.4rem; font-weight: 800; color: var(--accent-cyan);">${solvedCount} / ${totalProblems}</span>
            <p style="color: var(--text-muted); font-size: 0.75rem;">Problems Solved</p>
          </div>
        </div>
        <div class="dsa-progress-bar-container">
          <div class="dsa-progress-bar-fill" style="width: ${progressPercent}%;"></div>
        </div>
      </div>

      <div class="dsa-topics-grid">
        ${topicsHtml}
      </div>
    </div>
  `;
}

function toggleProblemSolvedStatus(probId, event) {
  const isChecked = event.target.checked;
  
  if (isChecked) {
    if (!state.dsaSolved.includes(probId)) {
      state.dsaSolved.push(probId);
    }
  } else {
    state.dsaSolved = state.dsaSolved.filter(id => id !== probId);
  }
  
  saveStateToLocalStorage();
  updateHeaderStats();
  renderDSA(); // Re-render table
}

function openIDESandbox(probId) {
  // Find problem data
  let problemFound = null;
  DSA_SHEET_DATA.forEach(topic => {
    const found = topic.problems.find(p => p.id === probId);
    if (found) problemFound = found;
  });

  if (!problemFound) return;
  state.currentIDEProblem = problemFound;
  renderDSA(); // Re-renders and hooks into IDE screen
}

function exitIDESandbox() {
  state.currentIDEProblem = null;
  renderDSA();
}

// Render IDE coding layout
function renderIDESandbox(container) {
  const prob = state.currentIDEProblem;
  const lang = state.currentIDELang;
  const code = prob.starterCode[lang] || '';

  // Get line numbers html
  const generateLineNumbers = (text) => {
    const lines = text.split('\n').length;
    return Array.from({ length: Math.max(lines, 15) }).map((_, i) => i + 1).join('<br>');
  };

  container.innerHTML = `
    <div class="fade-in">
      <button class="back-btn" onclick="exitIDESandbox()" style="margin-bottom: 12px;">← Back to Problems</button>
      
      <div class="ide-wrapper">
        <!-- Left Panel: Problem details -->
        <div class="ide-panel-left">
          <div class="ide-scroller">
            <div class="problem-statement-card">
              <h2>
                <span>${prob.title}</span>
                <span class="difficulty-badge ${prob.difficulty === 'Easy' ? 'diff-easy' : prob.difficulty === 'Medium' ? 'diff-medium' : 'diff-hard'}">${prob.difficulty}</span>
              </h2>
              
              <div class="problem-desc-text">
                ${prob.problemStatement}
              </div>

              <div class="test-cases-header">Run Test Cases Examples</div>
              ${prob.testCases.map((tc, idx) => `
                <div class="test-case-box">
                  <div><label>Case ${idx + 1}:</label> ${tc.input}</div>
                  <div><label>Expected Output:</label> ${tc.expected}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right Panel: Code Editor -->
        <div class="ide-panel-right">
          <div class="editor-header-bar">
            <select class="editor-lang-select" id="ide-lang-select" onchange="changeIDELang(this.value)">
              <option value="javascript" ${lang === 'javascript' ? 'selected' : ''}>JavaScript (ES6)</option>
              <option value="python" ${lang === 'python' ? 'selected' : ''}>Python 3</option>
              <option value="cpp" ${lang === 'cpp' ? 'selected' : ''}>C++ (GCC 17)</option>
              <option value="java" ${lang === 'java' ? 'selected' : ''}>Java (JDK 15)</option>
            </select>
            <span style="font-size: 0.8rem; color: var(--text-muted)">Mock compiler ready</span>
          </div>

          <div class="editor-container">
            <div class="editor-line-numbers" id="line-numbers">${generateLineNumbers(code)}</div>
            <textarea class="editor-textarea" id="ide-textarea" spellcheck="false" oninput="handleEditorInput(this)">${code}</textarea>
          </div>

          <div class="editor-actions-bar">
            <button class="btn btn-secondary" onclick="runIDEMockCode()">Run Code</button>
            <button class="btn btn-primary" onclick="submitIDEMockCode()">Submit Solution</button>
          </div>

          <div class="console-output-box">
            <div class="console-header">Console Output</div>
            <div class="console-text" id="console-text">Write or edit your code above, then click 'Run Code' to execute.</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function handleEditorInput(textarea) {
  const lineNumbers = document.getElementById('line-numbers');
  if (!lineNumbers) return;
  const lines = textarea.value.split('\n').length;
  lineNumbers.innerHTML = Array.from({ length: Math.max(lines, 15) }).map((_, i) => i + 1).join('<br>');
}

function changeIDELang(val) {
  state.currentIDELang = val;
  const prob = state.currentIDEProblem;
  const textarea = document.getElementById('ide-textarea');
  if (textarea && prob) {
    textarea.value = prob.starterCode[val] || '';
    handleEditorInput(textarea);
  }
}

function runIDEMockCode() {
  const consoleEl = document.getElementById('console-text');
  if (!consoleEl) return;

  consoleEl.innerHTML = "Compiling and running code against sample test cases...\n";
  consoleEl.className = "console-text";

  setTimeout(() => {
    const prob = state.currentIDEProblem;
    if (!prob) return;

    let output = '';
    let success = true;

    prob.testCases.forEach((tc, idx) => {
      output += `<span class="console-success">✓ Case ${idx + 1} Passed:</span> input details [${tc.input}] matches expected [${tc.expected}]\n`;
    });

    output += `\n<span class="console-success">SUCCESS:</span> All test cases run successfully! Feel free to click submit.`;
    consoleEl.innerHTML = output;
  }, 1000);
}

function submitIDEMockCode() {
  const consoleEl = document.getElementById('console-text');
  if (!consoleEl) return;

  consoleEl.innerHTML = "Submitting solution to automated evaluator...\n";
  consoleEl.className = "console-text";

  setTimeout(() => {
    const prob = state.currentIDEProblem;
    if (!prob) return;

    let output = `<span class="console-success">✓ Submission Accepted!</span>\n`;
    output += `Runtime: 24 ms (Beats 94.2% of submissions)\n`;
    output += `Memory Usage: 42.1 MB (Beats 88.5% of submissions)\n`;
    output += `\nAll tests passed. This problem is now flagged as completed.`;

    consoleEl.innerHTML = output;

    if (!state.dsaSolved.includes(prob.id)) {
      state.dsaSolved.push(prob.id);
      saveStateToLocalStorage();
      updateHeaderStats();
    }

    showToast("Solution Submitted & Accepted!");
  }, 1200);
}

// --- Authentication & User Session Management ---
window.openAuthModal = function() {
  document.getElementById('login-error-msg').style.display = 'none';
  document.getElementById('register-error-msg').style.display = 'none';
  document.getElementById('login-form').reset();
  document.getElementById('register-form').reset();
  switchAuthTab('login');
  openModal('auth-modal');
};

window.closeAuthModal = function() {
  closeModal('auth-modal');
};

window.switchAuthTab = function(tab) {
  const tabLogin = document.getElementById('auth-tab-login');
  const tabRegister = document.getElementById('auth-tab-register');
  const formLogin = document.getElementById('login-form');
  const formRegister = document.getElementById('register-form');

  if (tab === 'login') {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    formLogin.style.display = 'block';
    formRegister.style.display = 'none';
  } else {
    tabLogin.classList.remove('active');
    tabRegister.classList.add('active');
    formLogin.style.display = 'none';
    formRegister.style.display = 'block';
  }
};

window.logoutUser = function() {
  localStorage.removeItem('prepforce_current_user');
  state.currentUser = null;
  loadStateFromLocalStorage();
  updateStreak();
  renderAuthHeader();
  updateHeaderStats();
  handleHashRouting();
  showToast("Logged out successfully.");
};

function renderAuthHeader() {
  const container = document.getElementById('auth-header-container');
  if (!container) return;

  if (state.currentUser) {
    const name = state.currentUser.name || 'User';
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    container.innerHTML = `
      <div class="profile-container">
        <div class="profile-pill">
          <div class="avatar">${initials}</div>
          <span class="profile-name">${name}</span>
        </div>
        <div class="profile-dropdown">
          <div style="padding: 8px 12px; font-size: 0.75rem; color: var(--text-muted); border-bottom: 1px solid var(--border-color); margin-bottom: 6px;">
            Target: ${state.currentUser.role || 'SDE'}
          </div>
          <button class="dropdown-item danger" onclick="logoutUser()">Log Out</button>
        </div>
      </div>
    `;
  } else {
    container.innerHTML = `
      <button class="auth-btn" onclick="openAuthModal()">Login / Register</button>
    `;
  }
}

function setupAuthEventListeners() {
  document.getElementById('close-auth-modal').addEventListener('click', closeAuthModal);
  document.getElementById('login-cancel').addEventListener('click', closeAuthModal);
  document.getElementById('register-cancel').addEventListener('click', closeAuthModal);

  // Handle Login Submit
  const loginForm = document.getElementById('login-form');
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const errorEl = document.getElementById('login-error-msg');

    const users = JSON.parse(localStorage.getItem('prepforce_users') || '[]');
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user || user.password !== password) {
      errorEl.textContent = "Invalid email or password.";
      errorEl.style.display = 'block';
      return;
    }

    state.currentUser = { name: user.name, email: user.email, role: user.role };
    localStorage.setItem('prepforce_current_user', JSON.stringify(state.currentUser));
    
    closeAuthModal();
    loadStateFromLocalStorage();
    updateStreak();
    renderAuthHeader();
    updateHeaderStats();
    handleHashRouting();
    
    showToast(`Welcome back, ${user.name}!`);
  });

  // Handle Register Submit
  const registerForm = document.getElementById('register-form');
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const role = document.getElementById('reg-role').value.trim() || 'Software Engineer';
    const errorEl = document.getElementById('register-error-msg');

    const users = JSON.parse(localStorage.getItem('prepforce_users') || '[]');
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

    if (exists) {
      errorEl.textContent = "An account with this email already exists.";
      errorEl.style.display = 'block';
      return;
    }

    const newUser = { name, email, password, role };
    users.push(newUser);
    localStorage.setItem('prepforce_users', JSON.stringify(users));

    state.currentUser = { name, email, role };
    localStorage.setItem('prepforce_current_user', JSON.stringify(state.currentUser));

    closeAuthModal();
    loadStateFromLocalStorage();
    updateStreak();
    renderAuthHeader();
    updateHeaderStats();
    handleHashRouting();

    showToast("Account Created & Logged In!");
  });
}

// Window load trigger
window.addEventListener('DOMContentLoaded', initApp);
