var SUPABASE_URL = "https://jeljzhpgylrnhqnlqzev.supabase.co";
var SUPABASE_KEY = "sb_publishable_-OBlbgt3uHz6TQjKFUyHTQ_iMOltg4Q";


// =============================================================================
// SECTION 2 — SCHOOL DROPDOWN LOGIC
// Keeps #school-name (the hidden input read by Supabase JS) in sync so
// getFormData() / validateForm() work unchanged.
// =============================================================================

(function initSchoolDropdown() {
  var schoolSelect = document.getElementById('school-select');
  var otherWrap    = document.getElementById('other-school-wrap');
  var schoolNameEl = document.getElementById('school-name');  // Supabase field — do not rename
  var checkBtn     = document.getElementById('check-btn');
  var availBadge   = document.getElementById('avail-badge');

  var registeredSchools = [
    'Wayzata High School','Minnetonka Senior High School','Eden Prairie High School',
    'Edina High School','Maple Grove Senior High School','Hopkins High School',
    'Shakopee High School','Chanhassen High School','Orono High School',
    'Osseo Senior High School','Robbinsdale Cooper High School',
    'Robbinsdale Armstrong High School','Spring Lake Park High School'
  ];

  function hideBadge() {
    availBadge.className  = 'avail-badge';
    availBadge.textContent = '';
  }
  function showBadge(ok, msg) {
    availBadge.textContent = msg;
    availBadge.className   = 'avail-badge ' + (ok ? 'available' : 'unavailable');
  }

  schoolSelect.addEventListener('change', function() {
    hideBadge();
    if (schoolSelect.value === '__other__') {
      otherWrap.classList.add('visible');
      schoolNameEl.value = '';
    } else {
      otherWrap.classList.remove('visible');
      schoolNameEl.value = schoolSelect.value;
    }
  });

  // Keep #school-name synced while student types their custom school
  schoolNameEl.addEventListener('input', function() { /* value already live */ });

  checkBtn.addEventListener('click', function() {
    var val = schoolSelect.value;
    if (!val) { showBadge(false, 'Please choose a school from the list first.'); return; }
    if (val === '__other__') {
      var custom = schoolNameEl.value.trim();
      if (!custom) { showBadge(false, 'Please type your school name in the field above.'); return; }
      showBadge(false, '"' + custom + '" is not yet registered. Ask your teacher to sign up at the teacher portal.');
      return;
    }
    if (registeredSchools.indexOf(val) !== -1) {
      showBadge(true, '✓ ' + val + ' is registered — teachers loaded below.');
    } else {
      showBadge(false, val + ' was not found in the system. Contact your teacher.');
    }
  });
}());


// =============================================================================
// SECTION 3 — TOPIC CATEGORY: LIVE PEER PANEL
// When a student picks a category, query student_global for existing
// submissions in that category and surface their main_issue titles.
// The panel connects the student form to the quiz and hub by showing
// what peers are already researching in real time.
// =============================================================================

(function initCategoryPeers() {
  var categorySelect = document.getElementById('topic-category');
  var peersPanel     = document.getElementById('peers-panel');
  var peersInner     = document.getElementById('peers-inner');

  // Debounce so rapid changes don't fire multiple requests
  var debounceTimer = null;

  categorySelect.addEventListener('change', function() {
    var category = categorySelect.value;

    // Hide panel and clear if nothing selected
    if (!category) {
      peersPanel.classList.remove('visible');
      peersInner.innerHTML = '';
      return;
    }

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function() {
      loadPeers(category);
    }, 200);
  });

  async function loadPeers(category) {
    // Show panel immediately with loading state
    peersInner.innerHTML = buildHeader(category)
      + '<div class="peers-loading">'
      + '<div class="peers-spinner"></div>'
      + 'Checking what others are researching…'
      + '</div>';
    peersPanel.classList.add('visible');

    try {
      // Query student_global for submissions in this category.
      // We only fetch main_issue (no names/emails — student privacy preserved).
      // Limit to 20 most recent so the panel stays concise.
      var url = SUPABASE_URL
        + '/rest/v1/student_global'
        + '?select=main_issue'
        + '&category=eq.' + encodeURIComponent(category)
        + '&order=submitted_at.desc'
        + '&limit=20';

      var response = await fetch(url, {
        headers: {
          'apikey':        SUPABASE_KEY,
          'Authorization': 'Bearer ' + SUPABASE_KEY
        }
      });

      if (!response.ok) throw new Error('fetch failed');

      var rows = await response.json();

      // De-duplicate issues so the list shows unique topics
      var seen   = {};
      var unique = [];
      rows.forEach(function(r) {
        var key = (r.main_issue || '').trim().toLowerCase();
        if (key && !seen[key]) { seen[key] = true; unique.push(r.main_issue.trim()); }
      });

      peersInner.innerHTML = buildHeader(category) + buildList(unique);

    } catch (err) {
      // Silent fail — show a neutral message, don't expose errors to students
      peersInner.innerHTML = buildHeader(category)
        + '<div class="peers-empty">Could not load peer data right now.</div>';
      console.warn('Peer panel fetch error:', err.message);
    }
  }

  function buildHeader(category) {
    return '<div class="peers-panel-header">'
      + '<span class="peers-dot"></span>'
      + 'Others researching: ' + escPeers(category)
      + '</div>';
  }

  function buildList(items) {
    if (!items.length) {
      return '<div class="peers-empty">'
        + 'No submissions yet in this category — you could be the first! 🌱'
        + '</div>';
    }
    var li = items.map(function(issue) {
      return '<li>' + escPeers(issue) + '</li>';
    }).join('');
    return '<ul class="peers-list">' + li + '</ul>'
      + '<div class="peers-count">' + items.length + ' unique issue'
      + (items.length !== 1 ? 's' : '') + ' found</div>';
  }

  // Lightweight escaper for peer-sourced content
  function escPeers(str) {
    return String(str || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}());


// =============================================================================
// SECTION 4 — ON LOAD: POPULATE TEACHER DROPDOWN
// Reads display_name and id from the teachers table.
// Students only ever see the display_name — never username, password, or email.
// =============================================================================

async function loadTeachers() {
  try {
    var response = await fetch(
      SUPABASE_URL + '/rest/v1/teachers?select=id,display_name&order=display_name.asc',
      {
        headers: {
          'apikey':        SUPABASE_KEY,
          'Authorization': 'Bearer ' + SUPABASE_KEY
        }
      }
    );
    if (!response.ok) throw new Error('Could not load teachers');

    var teachers = await response.json();
    var select   = document.getElementById('teacher-select');
    select.innerHTML = '<option value="">— Select your teacher —</option>';
    teachers.forEach(function(teacher) {
      var option         = document.createElement('option');
      option.value       = teacher.id;
      option.textContent = teacher.display_name;
      select.appendChild(option);
    });
  } catch (err) {
    console.error('Teacher load error:', err.message);
    document.getElementById('teacher-select').innerHTML =
      '<option value="">— Could not load teachers —</option>';
  }
}

loadTeachers();


// =============================================================================
// SECTION 5 — HELPERS: TIMESTAMP AND REFERENCE CODE
// =============================================================================

function getFormattedTimestamp() {
  return new Date().toLocaleString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
    hour: 'numeric', minute: '2-digit'
  });
}

function getReferenceCode(name) {
  var now     = new Date();
  var slug    = name.trim().substring(0, 3).toUpperCase() || 'STU';
  var minutes = String(now.getMinutes()).padStart(2, '0');
  var seconds = String(now.getSeconds()).padStart(2, '0');
  return 'GA-' + slug + '-' + now.getFullYear() + '-' + minutes + seconds;
}


// =============================================================================
// SECTION 6 — GET FORM DATA
// Reads every field. topicCategory added alongside mainIssue.
// schoolName reads from #school-name (kept in sync by school dropdown logic).
// teacherName pulled from selected option text for display without extra DB call.
// =============================================================================

function getFormData() {
  var teacherSelect  = document.getElementById('teacher-select');
  var selectedOption = teacherSelect.options[teacherSelect.selectedIndex];

  return {
    studentName:        document.getElementById('student-name').value.trim(),
    schoolName:         document.getElementById('school-name').value.trim(),
    studentEmail:       document.getElementById('student-email').value.trim(),
    teacherId:          teacherSelect.value,
    teacherName:        selectedOption ? selectedOption.textContent : '',
    topicCategory:      document.getElementById('topic-category').value.trim(),
    mainIssue:          document.getElementById('main-issue').value.trim(),
    problem:            document.getElementById('problem').value.trim(),
    currentSourceTitle: document.getElementById('current-source-title').value.trim(),
    currentSourceLink:  document.getElementById('current-source-link').value.trim(),
    solution:           document.getElementById('solution').value.trim(),
    historyConnection:  document.getElementById('history-connection').value.trim(),
    historySourceTitle: document.getElementById('history-source-title').value.trim(),
    historySourceLink:  document.getElementById('history-source-link').value.trim(),
    finalArgument:      document.getElementById('final-argument').value.trim()
  };
}


// =============================================================================
// SECTION 7 — VALIDATE FORM
// =============================================================================

function validateForm(data) {
  var required = [
    { key: 'studentName',        label: 'Your Full Name' },
    { key: 'schoolName',         label: 'School Name' },
    { key: 'studentEmail',       label: 'Your Email Address' },
    { key: 'teacherId',          label: 'Your Teacher' },
    { key: 'topicCategory',      label: 'Topic Category' },
    { key: 'mainIssue',          label: 'Main Global Issue' },
    { key: 'problem',            label: 'Describe the Problem' },
    { key: 'currentSourceTitle', label: 'Current Event Source — Title' },
    { key: 'currentSourceLink',  label: 'Current Event Source — Link' },
    { key: 'solution',           label: 'Your Proposed Solution' },
    { key: 'historyConnection',  label: 'Historical Example' },
    { key: 'historySourceTitle', label: 'Historical Source — Title' },
    { key: 'historySourceLink',  label: 'Historical Source — Link' },
    { key: 'finalArgument',      label: 'Your Final Argument' }
  ];

  var missing = required.filter(function(f) { return !data[f.key]; });
  if (missing.length > 0) {
    var labels = missing.map(function(f) { return f.label; }).join('\n• ');
    showError('Please complete these required fields:\n• ' + labels);
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.studentEmail)) {
    showError('Please enter a valid email address.');
    return false;
  }
  return true;
}

function showError(message) {
  var el = document.getElementById('form-error');
  el.textContent = message;
  el.classList.add('visible');
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearError() {
  var el = document.getElementById('form-error');
  el.textContent = '';
  el.classList.remove('visible');
}


// =============================================================================
// SECTION 8 — SAVE TO SUPABASE
// Inserts into student_global. Uses 'category' column — matches topic check page.
// All existing field names preserved exactly.
// =============================================================================

async function saveToSupabase(data, refCode) {
  var response = await fetch(SUPABASE_URL + '/rest/v1/student_global', {
    method: 'POST',
    headers: {
      'apikey':        SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Content-Type':  'application/json',
      'Prefer':        'return=minimal'
    },
    body: JSON.stringify({
      teacher_id:           parseInt(data.teacherId),
      student_name:         data.studentName,
      school_name:          data.schoolName,
      student_email:        data.studentEmail,
      category:             data.topicCategory,       // matches 'category' column in topic check page
      main_issue:           data.mainIssue,
      problem:              data.problem,
      current_source_title: data.currentSourceTitle,
      current_source_link:  data.currentSourceLink,
      solution:             data.solution,
      history_connection:   data.historyConnection,
      history_source_title: data.historySourceTitle,
      history_source_link:  data.historySourceLink,
      final_argument:       data.finalArgument,
      ref_code:             refCode,
      submitted_at:         new Date().toISOString()
    })
  });

  if (!response.ok) {
    var errText = await response.text();
    throw new Error('Could not save submission: ' + errText);
  }
}


// =============================================================================
// SECTION 9 — BUILD FINAL SUBMISSION HTML
// category shown in the Current Issue Analysis block alongside mainIssue.
// All other blocks unchanged.
// =============================================================================

function buildFinalHTML(data, timestamp, refCode) {
  return '<div class="review-block">'
    + '<h3>Student Information</h3>'
    + row('Student',   data.studentName)
    + row('School',    data.schoolName)
    + row('Email',     data.studentEmail)
    + row('Teacher',   data.teacherName)
    + row('Submitted', timestamp)
    + row('Reference', refCode)
    + '</div>'

    + '<div class="review-block">'
    + '<h3>Current Issue Analysis</h3>'
    + row('Category',   data.topicCategory)
    + rowLong('Main Issue', data.mainIssue)
    + rowLong('Problem',    data.problem)
    + rowLong('Current Source',
        '<strong>' + esc(data.currentSourceTitle) + '</strong><br>'
        + '<a href="' + esc(data.currentSourceLink) + '" target="_blank">'
        + esc(data.currentSourceLink) + '</a>')
    + '</div>'

    + '<div class="review-block">'
    + '<h3>Proposed Response</h3>'
    + rowLong('Solution', data.solution)
    + '</div>'

    + '<div class="review-block">'
    + '<h3>Historical Connection</h3>'
    + rowLong('Historical Example', data.historyConnection)
    + rowLong('Historical Source',
        '<strong>' + esc(data.historySourceTitle) + '</strong><br>'
        + '<a href="' + esc(data.historySourceLink) + '" target="_blank">'
        + esc(data.historySourceLink) + '</a>')
    + '</div>'

    + '<div class="review-block">'
    + '<h3>Final Historical Argument</h3>'
    + rowLong('Argument', data.finalArgument)
    + '</div>';
}

function row(label, value) {
  return '<div class="review-row">'
    + '<div class="review-key">' + label + '</div>'
    + '<div class="review-val">' + esc(value) + '</div>'
    + '</div>';
}

function rowLong(label, value) {
  return '<div class="review-row stack">'
    + '<div class="review-key">' + label + '</div>'
    + '<div class="review-val long">' + value + '</div>'
    + '</div>';
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}


// =============================================================================
// SECTION 10 — SHOW SUBMITTED VIEW
// =============================================================================

async function showSubmittedView(data) {
  var timestamp = getFormattedTimestamp();
  var refCode   = getReferenceCode(data.studentName);

  document.getElementById('submission-timestamp').textContent = timestamp;
  document.getElementById('submission-code').textContent      = refCode;
  document.getElementById('final-output').innerHTML = buildFinalHTML(data, timestamp, refCode);

  document.getElementById('form-view').style.display      = 'none';
  document.getElementById('submitted-view').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  try {
    await saveToSupabase(data, refCode);
    console.log('Saved to student_global ✓');
  } catch (err) {
    console.error('Supabase save error:', err.message);
  }
}


// =============================================================================
// SECTION 11 — EDIT BUTTON
// =============================================================================

document.getElementById('edit-btn').addEventListener('click', function() {
  document.getElementById('submitted-view').style.display = 'none';
  document.getElementById('form-view').style.display      = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// =============================================================================
// SECTION 12 — GENERATE / SUBMIT BUTTON
// =============================================================================

document.getElementById('generate-btn').addEventListener('click', async function() {
  var btn  = this;
  var data = getFormData();

  clearError();
  if (!validateForm(data)) return;

  btn.disabled    = true;
  btn.textContent = 'Submitting…';

  await showSubmittedView(data);

  btn.disabled    = false;
  btn.textContent = '✦ Review & Submit';
});


// =============================================================================
// SECTION 13 — DOWNLOAD BUTTON
// Includes category in the downloaded HTML file.
// =============================================================================

document.getElementById('download-btn').addEventListener('click', function() {
  var data = getFormData();
  if (!validateForm(data)) return;

  var timestamp = getFormattedTimestamp();
  var refCode   = getReferenceCode(data.studentName);

  var html = '<!DOCTYPE html>'
    + '<html lang="en"><head><meta charset="UTF-8">'
    + '<title>Global Awareness Submission</title>'
    + '<style>'
    + 'body{font-family:Georgia,serif;max-width:820px;margin:40px auto;padding:20px;'
    +      'line-height:1.6;color:#2b2118;background:#f8f2e8;}'
    + 'h1{font-size:1.5rem;color:#4a3421;margin-bottom:4px;}'
    + '.meta{border:1px solid #b8913a;background:#fffaf1;padding:16px;margin-bottom:24px;}'
    + '.meta p{margin:4px 0;font-size:0.9rem;}'
    + '.block{border-left:4px solid #b8913a;background:#fffdf8;padding:14px 18px;margin-bottom:14px;}'
    + '.label{font-weight:bold;text-transform:uppercase;font-size:0.78rem;color:#6a543e;margin-bottom:5px;}'
    + 'a{color:#6b4b1f;word-break:break-word;}'
    + '</style></head><body>'
    + '<h1>Global Awareness Submission</h1>'
    + '<div class="meta">'
    + '<p><strong>Student:</strong> '   + esc(data.studentName)   + '</p>'
    + '<p><strong>School:</strong> '    + esc(data.schoolName)    + '</p>'
    + '<p><strong>Email:</strong> '     + esc(data.studentEmail)  + '</p>'
    + '<p><strong>Teacher:</strong> '   + esc(data.teacherName)   + '</p>'
    + '<p><strong>Submitted:</strong> ' + timestamp               + '</p>'
    + '<p><strong>Reference:</strong> ' + refCode                 + '</p>'
    + '</div>'
    + block('Topic Category',        data.topicCategory)
    + block('Main Issue',            data.mainIssue)
    + block('Problem',               data.problem)
    + block('Current Source',        data.currentSourceTitle + ' — ' + data.currentSourceLink)
    + block('Proposed Solution',     data.solution)
    + block('Historical Connection', data.historyConnection)
    + block('Historical Source',     data.historySourceTitle + ' — ' + data.historySourceLink)
    + block('Final Argument',        data.finalArgument)
    + '</body></html>';

  function block(label, value) {
    return '<div class="block"><div class="label">' + label + '</div><div>' + esc(value) + '</div></div>';
  }

  var blob     = new Blob([html], { type: 'text/html' });
  var url      = URL.createObjectURL(blob);
  var link     = document.createElement('a');
  var safeName = data.studentName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

  link.href     = url;
  link.download = safeName + '-global-awareness.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
});