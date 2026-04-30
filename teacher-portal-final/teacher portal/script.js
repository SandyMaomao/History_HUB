// =====================================================
//  GLOBAL AWARENESS — TEACHER PORTAL
//  CodePen JavaScript Panel
//
//  REQUIRED: Add this in CodePen Settings > JS > Add External Script:
//  https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2
// =====================================================


// =============================================================================
// SECTION 1 — CONFIGURATION
// =============================================================================

var SUPABASE_URL = "https://jeljzhpgylrnhqnlqzev.supabase.co";
var SUPABASE_KEY = "sb_publishable_-OBlbgt3uHz6TQjKFUyHTQ_iMOltg4Q";


// =============================================================================
// SECTION 2 — SESSION STATE
// =============================================================================

var currentTeacher      = null;
var allSubmissions      = [];
var filteredSubmissions = [];


// =============================================================================
// SECTION 3 — VIEWS
// =============================================================================

function showView(id) {
  document.querySelectorAll('.view').forEach(function(v) {
    v.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// =============================================================================
// SECTION 4 — TOAST
// =============================================================================

function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(function() { t.classList.remove('show'); }, 3200);
}


// =============================================================================
// SECTION 5 — INLINE ERRORS
// =============================================================================

function showError(id, msg) {
  var el = document.getElementById(id);
  el.textContent = msg;
  el.classList.add('visible');
}

function clearError(id) {
  var el = document.getElementById(id);
  el.textContent = '';
  el.classList.remove('visible');
}


// =============================================================================
// SECTION 6 — SUPABASE FETCH HELPER
// =============================================================================

async function supabaseFetch(method, path, body) {
  var opts = {
    method: method,
    headers: {
      'apikey':        SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Content-Type':  'application/json',
      'Prefer':        method === 'POST' ? 'return=representation' : ''
    }
  };
  if (body) opts.body = JSON.stringify(body);

  var res  = await fetch(SUPABASE_URL + path, opts);
  if (res.status === 204) return null;
  var data = await res.json();
  if (!res.ok) throw new Error(data.message || data.error || 'Database error ' + res.status);
  return data;
}


// =============================================================================
// SECTION 7 — SUBMIT RESOURCE (no login required)
// Inserts into history_links table.
// =============================================================================

async function submitResource() {
  var category     = document.getElementById('category').value;
  var title        = document.getElementById('title').value.trim();
  var url          = document.getElementById('url').value.trim();
  var submitted_by = document.getElementById('submitted_by').value.trim();
  var btn          = document.getElementById('submitBtn');

  if (!category || !title || !url || !submitted_by) {
    showMessage('Please fill out all fields before submitting.', 'error');
    return;
  }

  btn.disabled = true;
  document.getElementById('btnText').textContent = 'Submitting…';

  try {
    var res = await fetch(SUPABASE_URL + '/rest/v1/history_links', {
      method: 'POST',
      headers: {
        'apikey':        SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type':  'application/json',
        'Prefer':        'return=minimal'
      },
      body: JSON.stringify({ category, title, url, submitted_by })
    });

    if (!res.ok) {
      var err = await res.json();
      throw new Error(err.message || 'Submission failed');
    }

    showMessage('Resource submitted! Thank you.', 'success');
    clearForm();

  } catch (err) {
    showMessage('Error: ' + err.message, 'error');
  }

  btn.disabled = false;
  document.getElementById('btnText').textContent = 'Submit Resource';
}

function showMessage(text, type) {
  var msg = document.getElementById('message');
  msg.textContent = text;
  msg.className = 'message ' + type;
}

function clearForm() {
  document.getElementById('category').value    = '';
  document.getElementById('title').value       = '';
  document.getElementById('url').value         = '';
  document.getElementById('submitted_by').value = '';
}


// =============================================================================
// SECTION 8 — LOGIN
// =============================================================================

document.getElementById('login-btn').addEventListener('click', async function() {
  var btn      = this;
  var username = document.getElementById('login-username').value.trim().toLowerCase();
  var password = document.getElementById('login-password').value;

  clearError('login-error');
  if (!username) { showError('login-error', 'Please enter your username.'); return; }
  if (!password) { showError('login-error', 'Please enter your password.'); return; }

  btn.disabled    = true;
  btn.textContent = 'Signing in…';

  try {
    var results = await supabaseFetch('GET',
      '/rest/v1/teachers?username=eq.' + encodeURIComponent(username) + '&select=*&limit=1'
    );

    if (!results || results.length === 0) {
      showError('login-error', 'Username not found. Check your username or create an account.');
      btn.disabled = false; btn.textContent = 'Sign In'; return;
    }

    var teacher = results[0];
    if (teacher.password !== password) {
      showError('login-error', 'Incorrect password. Please try again.');
      btn.disabled = false; btn.textContent = 'Sign In'; return;
    }

    currentTeacher = teacher;
    await loadDashboard();
    showToast('Welcome back, ' + teacher.display_name + '!');

  } catch (err) {
    showError('login-error', 'Could not sign in: ' + err.message);
  }

  btn.disabled    = false;
  btn.textContent = 'Sign In';
});

// Enter key triggers login
['login-username', 'login-password'].forEach(function(id) {
  document.getElementById(id).addEventListener('keydown', function(e) {
    if (e.key === 'Enter') document.getElementById('login-btn').click();
  });
});


// =============================================================================
// SECTION 9 — REGISTER
// =============================================================================

document.getElementById('register-btn').addEventListener('click', async function() {
  var btn         = this;
  var displayName = document.getElementById('reg-display-name').value.trim();
  var username    = document.getElementById('reg-username').value.trim().toLowerCase();
  var password    = document.getElementById('reg-password').value;
  var email       = document.getElementById('reg-email').value.trim();

  clearError('register-error');
  if (!displayName) { showError('register-error', 'Please enter your display name.'); return; }
  if (!username)    { showError('register-error', 'Please choose a username.'); return; }
  if (username.includes(' ')) { showError('register-error', 'Username cannot contain spaces.'); return; }
  if (!password)    { showError('register-error', 'Please choose a password.'); return; }
  if (password.length < 4) { showError('register-error', 'Password must be at least 4 characters.'); return; }

  btn.disabled    = true;
  btn.textContent = 'Creating account…';

  try {
    var existing = await supabaseFetch('GET',
      '/rest/v1/teachers?username=eq.' + encodeURIComponent(username) + '&select=id'
    );
    if (existing && existing.length > 0) {
      showError('register-error', 'That username is already taken. Please choose another.');
      btn.disabled = false; btn.textContent = 'Create Account'; return;
    }

    var newTeacher = await supabaseFetch('POST', '/rest/v1/teachers', {
      display_name: displayName,
      username:     username,
      password:     password,
      email:        email || null,
      email_digest: false,
      created_at:   new Date().toISOString()
    });

    currentTeacher = newTeacher[0];
    await loadDashboard();
    showToast('Welcome, ' + displayName + '! Your account has been created.');

  } catch (err) {
    showError('register-error', 'Could not create account: ' + err.message);
  }

  btn.disabled    = false;
  btn.textContent = 'Create Account';
});


// =============================================================================
// SECTION 10 — NAV BETWEEN VIEWS
// =============================================================================

document.getElementById('go-register-btn').addEventListener('click', function() {
  clearError('login-error');
  showView('view-register');
});

document.getElementById('go-login').addEventListener('click', function(e) {
  e.preventDefault();
  clearError('register-error');
  showView('view-landing');
});


// =============================================================================
// SECTION 11 — LOGOUT
// =============================================================================

document.getElementById('logout-btn').addEventListener('click', function() {
  currentTeacher      = null;
  allSubmissions      = [];
  filteredSubmissions = [];
  document.getElementById('login-username').value = '';
  document.getElementById('login-password').value = '';
  clearError('login-error');
  showView('view-landing');
});


// =============================================================================
// SECTION 12 — LOAD DASHBOARD
// =============================================================================

async function loadDashboard() {
  document.getElementById('dash-display-name').textContent = currentTeacher.display_name;
  updateDigestButton();
  showView('view-dashboard');

  document.getElementById('table-loading').style.display    = 'block';
  document.getElementById('results-table').style.display    = 'none';
  document.getElementById('no-results').style.display       = 'none';
  document.getElementById('no-search-results').style.display = 'none';
  document.getElementById('search-input').value             = '';

  try {
    var results = await supabaseFetch('GET',
      '/rest/v1/student_global?teacher_id=eq.' + currentTeacher.id + '&select=*&order=submitted_at.desc'
    );
    allSubmissions      = results || [];
    filteredSubmissions = allSubmissions;
    updateStats();
    renderTable(allSubmissions);
  } catch (err) {
    document.getElementById('table-loading').textContent = 'Could not load submissions: ' + err.message;
  }
}


// =============================================================================
// SECTION 13 — STATS
// =============================================================================

function updateStats() {
  var sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  var recent = allSubmissions.filter(function(s) {
    return s.submitted_at && new Date(s.submitted_at) >= sevenDaysAgo;
  }).length;

  var issues = new Set(allSubmissions.map(function(s) {
    return (s.main_issue || '').trim().toLowerCase();
  }).filter(Boolean));

  document.getElementById('stat-total').textContent  = allSubmissions.length;
  document.getElementById('stat-recent').textContent = recent;
  document.getElementById('stat-issues').textContent = issues.size;
}


// =============================================================================
// SECTION 14 — RENDER TABLE
// =============================================================================

function escHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderTable(subs) {
  var loading  = document.getElementById('table-loading');
  var table    = document.getElementById('results-table');
  var noRes    = document.getElementById('no-results');
  var noSearch = document.getElementById('no-search-results');
  var tbody    = document.getElementById('results-body');

  loading.style.display  = 'none';
  noRes.style.display    = 'none';
  noSearch.style.display = 'none';

  if (allSubmissions.length === 0) {
    table.style.display = 'none';
    noRes.style.display = 'block';
    return;
  }
  if (subs.length === 0) {
    table.style.display    = 'none';
    noSearch.style.display = 'block';
    return;
  }

  table.style.display = '';
  tbody.innerHTML = subs.map(function(sub) {
    var dateStr = sub.submitted_at
      ? new Date(sub.submitted_at).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' })
      : '—';
    var preview = (sub.main_issue || '—');
    if (preview.length > 52) preview = preview.substring(0, 52) + '…';
    var gi = allSubmissions.indexOf(sub);
    return '<tr>'
      + '<td><strong>' + escHtml(sub.student_name || '—') + '</strong>'
      +   '<div class="td-muted">' + escHtml(sub.student_email || '') + '</div></td>'
      + '<td>' + escHtml(preview) + '</td>'
      + '<td class="td-muted">' + dateStr + '</td>'
      + '<td><button class="btn-detail" onclick="openModal(' + gi + ')">View →</button></td>'
      + '</tr>';
  }).join('');
}


// =============================================================================
// SECTION 15 — SEARCH
// =============================================================================

document.getElementById('search-input').addEventListener('input', function() {
  var q = this.value.toLowerCase().trim();
  filteredSubmissions = q
    ? allSubmissions.filter(function(s) {
        return (s.student_name   || '').toLowerCase().includes(q)
            || (s.main_issue     || '').toLowerCase().includes(q)
            || (s.final_argument || '').toLowerCase().includes(q)
            || (s.student_email  || '').toLowerCase().includes(q);
      })
    : allSubmissions;
  renderTable(filteredSubmissions);
});


// =============================================================================
// SECTION 16 — MODAL
// =============================================================================

function openModal(index) {
  var sub = allSubmissions[index];
  if (!sub) return;

  var dateStr = sub.submitted_at
    ? new Date(sub.submitted_at).toLocaleString('en-US', {
        month:'long', day:'numeric', year:'numeric', hour:'numeric', minute:'2-digit'
      })
    : '—';

  function block(label, value) {
    return '<div class="detail-block">'
      + '<div class="detail-label">' + label + '</div>'
      + '<div class="detail-value">' + (value || '—') + '</div>'
      + '</div>';
  }

  document.getElementById('modal-title').textContent =
    (sub.student_name || 'Student') + ' — ' + (sub.main_issue || 'Submission');

  document.getElementById('modal-body').innerHTML =
    block('Student Name',    escHtml(sub.student_name)) +
    block('Email',           escHtml(sub.student_email || 'Not provided')) +
    block('Reference Code',  escHtml(sub.ref_code || '—')) +
    block('Submitted',       dateStr) +
    block('Main Issue',      escHtml(sub.main_issue)) +
    block('Problem',         escHtml(sub.problem)) +
    block('Current Source',
      '<strong>' + escHtml(sub.current_source_title || '') + '</strong><br>'
      + '<a href="' + escHtml(sub.current_source_link || '#') + '" target="_blank">'
      + escHtml(sub.current_source_link || '—') + '</a>') +
    block('Solution',                 escHtml(sub.solution)) +
    block('Historical Connection',    escHtml(sub.history_connection)) +
    block('Historical Source',
      '<strong>' + escHtml(sub.history_source_title || '') + '</strong><br>'
      + '<a href="' + escHtml(sub.history_source_link || '#') + '" target="_blank">'
      + escHtml(sub.history_source_link || '—') + '</a>') +
    block('Final Historical Argument', escHtml(sub.final_argument));

  document.getElementById('modal-overlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').style.display = 'none';
  document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});


// =============================================================================
// SECTION 17 — CSV EXPORT
// =============================================================================

document.getElementById('export-btn').addEventListener('click', function() {
  if (allSubmissions.length === 0) { showToast('No submissions to export yet.'); return; }

  var headers = [
    'Student Name','Student Email','Reference Code','Submitted At',
    'Main Issue','Problem','Current Source Title','Current Source Link',
    'Solution','Historical Connection','Historical Source Title',
    'Historical Source Link','Final Historical Argument'
  ];

  function cell(v) {
    var s = (v == null) ? '' : String(v);
    return '"' + s.replace(/"/g, '""') + '"';
  }

  var rows = allSubmissions.map(function(s) {
    return [
      cell(s.student_name),         cell(s.student_email),
      cell(s.ref_code),             cell(s.submitted_at),
      cell(s.main_issue),           cell(s.problem),
      cell(s.current_source_title), cell(s.current_source_link),
      cell(s.solution),             cell(s.history_connection),
      cell(s.history_source_title), cell(s.history_source_link),
      cell(s.final_argument)
    ].join(',');
  });

  var csv  = headers.map(cell).join(',') + '\r\n' + rows.join('\r\n');
  var blob = new Blob([csv], { type: 'text/csv' });
  var url  = URL.createObjectURL(blob);
  var link = document.createElement('a');
  var name = currentTeacher.display_name.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'');
  link.href = url; link.download = name + '-submissions.csv';
  document.body.appendChild(link); link.click();
  document.body.removeChild(link); URL.revokeObjectURL(url);
  showToast('CSV downloaded — ' + allSubmissions.length + ' submissions');
});


// =============================================================================
// SECTION 18 — EMAIL DIGEST TOGGLE
// =============================================================================

function updateDigestButton() {
  var btn    = document.getElementById('digest-toggle-btn');
  var status = document.getElementById('digest-status');
  if (currentTeacher.email_digest) {
    status.textContent = 'On';
    btn.classList.add('active');
    btn.title = 'Click to turn off weekly digest';
  } else {
    status.textContent = 'Off';
    btn.classList.remove('active');
    btn.title = 'Click to turn on weekly digest';
  }
}

document.getElementById('digest-toggle-btn').addEventListener('click', async function() {
  if (!currentTeacher.email) {
    showToast('Add an email address to your account to enable the digest.');
    return;
  }
  var btn    = this;
  var newVal = !currentTeacher.email_digest;
  btn.disabled = true;

  try {
    await supabaseFetch('PATCH',
      '/rest/v1/teachers?id=eq.' + currentTeacher.id,
      { email_digest: newVal }
    );
    currentTeacher.email_digest = newVal;
    updateDigestButton();
    showToast(newVal
      ? '📧 Weekly digest enabled — you\'ll receive a Monday morning summary.'
      : '📧 Weekly digest turned off.'
    );
  } catch (err) {
    showToast('Could not update digest setting. Please try again.');
  }
  btn.disabled = false;
});