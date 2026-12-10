'use strict';

/* ==========================================================================
   Megamp Battery Warranty Claims Dashboard
   Plain JavaScript. No libraries, no backend.

   Structure:
   1. Demo data (15 claims)
   2. Status rules
   3. Element references
   4. Small helpers (date, counts)
   5. Rendering (summary + table + empty state)
   6. Status updates + toast message
   7. Event listeners and start-up
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Demo data
   One array of objects is the only source of truth for the whole page.
   -------------------------------------------------------------------------- */
const claims = [
  {
    claimNo: 'MP-WC-2026-1041',
    serial: 'MPB48V100-2411-01842',
    model: 'Megamp LFP 48V 100Ah',
    city: 'Mysuru',
    date: '2026-11-02',
    status: 'New'
  },
  {
    claimNo: 'MP-WC-2026-1042',
    serial: 'MPB51V100-2411-01907',
    model: 'Megamp LFP 51.2V 100Ah',
    city: 'Bengaluru',
    date: '2026-11-04',
    status: 'Inspection'
  },
  {
    claimNo: 'MP-WC-2026-1043',
    serial: 'MPB48V150-2410-00455',
    model: 'Megamp LFP 48V 150Ah',
    city: 'Chennai',
    date: '2026-11-05',
    status: 'Approved'
  },
  {
    claimNo: 'MP-WC-2026-1044',
    serial: 'MPB60V030-2412-02138',
    model: 'Megamp LFP 60V 30Ah',
    city: 'Pune',
    date: '2026-11-07',
    status: 'Rejected'
  },
  {
    claimNo: 'MP-WC-2026-1045',
    serial: 'MPB51V100-2412-02061',
    model: 'Megamp LFP 51.2V 100Ah',
    city: 'Hyderabad',
    date: '2026-11-09',
    status: 'New'
  },
  {
    claimNo: 'MP-WC-2026-1046',
    serial: 'MPB48V100-2409-01190',
    model: 'Megamp LFP 48V 100Ah',
    city: 'Mysuru',
    date: '2026-11-11',
    status: 'Inspection'
  },
  {
    claimNo: 'MP-WC-2026-1047',
    serial: 'MPB72V040-2410-00773',
    model: 'Megamp LFP 72V 40Ah',
    city: 'Bengaluru',
    date: '2026-11-12',
    status: 'Approved'
  },
  {
    claimNo: 'MP-WC-2026-1048',
    serial: 'MPB60V030-2411-01984',
    model: 'Megamp LFP 60V 30Ah',
    city: 'Chennai',
    date: '2026-11-14',
    status: 'New'
  },
  {
    claimNo: 'MP-WC-2026-1049',
    serial: 'MPB48V150-2412-02015',
    model: 'Megamp LFP 48V 150Ah',
    city: 'Pune',
    date: '2026-11-16',
    status: 'Inspection'
  },
  {
    claimNo: 'MP-WC-2026-1050',
    serial: 'MPB51V100-2408-00812',
    model: 'Megamp LFP 51.2V 100Ah',
    city: 'Hyderabad',
    date: '2026-11-18',
    status: 'Rejected'
  },
  {
    claimNo: 'MP-WC-2026-1051',
    serial: 'MPB72V040-2412-02190',
    model: 'Megamp LFP 72V 40Ah',
    city: 'Mysuru',
    date: '2026-11-20',
    status: 'Approved'
  },
  {
    claimNo: 'MP-WC-2026-1052',
    serial: 'MPB48V100-2412-02236',
    model: 'Megamp LFP 48V 100Ah',
    city: 'Bengaluru',
    date: '2026-11-21',
    status: 'New'
  },
  {
    claimNo: 'MP-WC-2026-1053',
    serial: 'MPB60V030-2409-01247',
    model: 'Megamp LFP 60V 30Ah',
    city: 'Chennai',
    date: '2026-11-23',
    status: 'Inspection'
  },
  {
    claimNo: 'MP-WC-2026-1054',
    serial: 'MPB48V150-2411-01866',
    model: 'Megamp LFP 48V 150Ah',
    city: 'Pune',
    date: '2026-11-25',
    status: 'New'
  },
  {
    claimNo: 'MP-WC-2026-1055',
    serial: 'MPB51V100-2410-00694',
    model: 'Megamp LFP 51.2V 100Ah',
    city: 'Hyderabad',
    date: '2026-11-27',
    status: 'Approved'
  }
];

/* --------------------------------------------------------------------------
   2. Status rules
   A claim can only move forward. Approved and Rejected end the workflow.
   -------------------------------------------------------------------------- */
const NEXT_STATUSES = {
  New: ['Inspection'],
  Inspection: ['Approved', 'Rejected'],
  Approved: [],
  Rejected: []
};

const ACTION_LABELS = {
  Inspection: 'Start inspection',
  Approved: 'Approve',
  Rejected: 'Reject'
};

/* Maps each status to a CSS class for its badge and for its action button. */
const STATUS_CLASS = {
  New: 'new',
  Inspection: 'inspection',
  Approved: 'approved',
  Rejected: 'rejected'
};

const ACTION_CLASS = {
  Inspection: 'inspect',
  Approved: 'approve',
  Rejected: 'reject'
};

/* --------------------------------------------------------------------------
   3. Element references
   Look each element up once, then reuse it.
   -------------------------------------------------------------------------- */
const els = {
  countTotal: document.getElementById('countTotal'),
  countNew: document.getElementById('countNew'),
  countInspection: document.getElementById('countInspection'),
  countApproved: document.getElementById('countApproved'),
  countRejected: document.getElementById('countRejected'),
  claimsBody: document.getElementById('claimsBody'),
  searchInput: document.getElementById('searchInput'),
  clearSearch: document.getElementById('clearSearch'),
  statusFilter: document.getElementById('statusFilter'),
  resultCount: document.getElementById('resultCount'),
  tableWrap: document.getElementById('tableWrap'),
  emptyState: document.getElementById('emptyState'),
  clearFilters: document.getElementById('clearFilters'),
  toast: document.getElementById('toast'),
  sidebar: document.getElementById('sidebar'),
  sidebarOverlay: document.getElementById('sidebarOverlay'),
  menuButton: document.getElementById('menuButton')
};

/* --------------------------------------------------------------------------
   4. Helpers
   -------------------------------------------------------------------------- */

/**
 * Converts "2026-11-02" into "02 Nov 2026" without extra libraries.
 * @param {string} isoDate - date in YYYY-MM-DD format
 * @returns {string} readable date
 */
function formatDate(isoDate) {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = isoDate.split('-');
  const year = parts[0];
  const month = monthNames[Number(parts[1]) - 1];
  const day = parts[2];
  return day + ' ' + month + ' ' + year;
}

/**
 * Counts claims per status. Every count comes from the same array,
 * so the cards can never drift away from the table.
 * @param {Array<Object>} list - claims to count
 * @returns {{total: number, New: number, Inspection: number, Approved: number, Rejected: number}}
 */
function getCounts(list) {
  const counts = { total: list.length, New: 0, Inspection: 0, Approved: 0, Rejected: 0 };

  list.forEach(function (claim) {
    counts[claim.status] = counts[claim.status] + 1;
  });

  return counts;
}

/**
 * Returns the claims that match the current search text and status filter.
 * Search checks both the claim number and the serial number.
 * @returns {Array<Object>} visible claims
 */
function getFilteredClaims() {
  const searchTerm = els.searchInput.value.trim().toLowerCase();
  const selectedStatus = els.statusFilter.value;

  return claims.filter(function (claim) {
    const matchesSearch = searchTerm === '' ||
      claim.claimNo.toLowerCase().includes(searchTerm) ||
      claim.serial.toLowerCase().includes(searchTerm);

    const matchesStatus = selectedStatus === 'All' || claim.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });
}

/* --------------------------------------------------------------------------
   5. Rendering
   -------------------------------------------------------------------------- */

/** Writes the five summary numbers into the cards. */
function renderSummary() {
  const counts = getCounts(claims);

  els.countTotal.textContent = counts.total;
  els.countNew.textContent = counts.New;
  els.countInspection.textContent = counts.Inspection;
  els.countApproved.textContent = counts.Approved;
  els.countRejected.textContent = counts.Rejected;
}

/**
 * Builds the action buttons for one claim.
 * Terminal states get a plain "Closed" label instead of buttons.
 * @param {Object} claim
 * @returns {string} HTML string for the Action cell
 */
function createActionButtons(claim) {
  const nextStatuses = NEXT_STATUSES[claim.status];

  if (nextStatuses.length === 0) {
    return '<span class="terminal-note">Closed</span>';
  }

  return nextStatuses.map(function (status) {
    return '<button type="button" class="btn btn--' + ACTION_CLASS[status] + '" ' +
      'data-claim="' + claim.claimNo + '" data-status="' + status + '">' +
      ACTION_LABELS[status] +
      '</button>';
  }).join('');
}

/** Draws the table rows for the filtered claims, or the empty state. */
function renderTable() {
  const visibleClaims = getFilteredClaims();

  els.claimsBody.innerHTML = visibleClaims.map(function (claim) {
    return '<tr>' +
      '<td data-label="Claim No."><span class="claim-no">' + claim.claimNo + '</span></td>' +
      '<td data-label="Serial No."><span class="serial">' + claim.serial + '</span></td>' +
      '<td data-label="Battery Model">' + claim.model + '</td>' +
      '<td data-label="City">' + claim.city + '</td>' +
      '<td data-label="Date">' + formatDate(claim.date) + '</td>' +
      '<td data-label="Status"><span class="badge badge--' + STATUS_CLASS[claim.status] + '">' +
        claim.status + '</span></td>' +
      '<td data-label="Action"><div class="actions">' + createActionButtons(claim) + '</div></td>' +
      '</tr>';
  }).join('');

  els.resultCount.textContent = 'Showing ' + visibleClaims.length + ' of ' + claims.length + ' claims';

  const isEmpty = visibleClaims.length === 0;
  els.emptyState.hidden = !isEmpty;
  els.tableWrap.hidden = isEmpty;
}

/* --------------------------------------------------------------------------
   6. Status updates and messages
   -------------------------------------------------------------------------- */
let toastTimer = null;

/**
 * Shows a short message at the bottom right of the screen.
 * @param {string} message
 * @param {string} [type] - "success" or "error"
 */
function showToast(message, type) {
  const toastType = type || 'success';

  els.toast.textContent = message;
  els.toast.className = 'toast toast--' + toastType + ' is-visible';

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    els.toast.classList.remove('is-visible');
  }, 3200);
}

/**
 * Moves one claim to a new status, then refreshes counts and rows.
 * The guard stops any jump that the workflow does not allow.
 * @param {string} claimNo
 * @param {string} newStatus
 */
function updateClaimStatus(claimNo, newStatus) {
  const claim = claims.find(function (item) {
    return item.claimNo === claimNo;
  });

  if (!claim) {
    showToast('Claim ' + claimNo + ' was not found.', 'error');
    return;
  }

  if (!NEXT_STATUSES[claim.status].includes(newStatus)) {
    showToast('Claim ' + claimNo + ' cannot move from ' + claim.status + ' to ' + newStatus + '.', 'error');
    return;
  }

  claim.status = newStatus;

  renderSummary();
  renderTable();
  showToast('Claim ' + claimNo + ' is now ' + newStatus + '.');
}

/* --------------------------------------------------------------------------
   7. Events and start-up
   -------------------------------------------------------------------------- */

/** One listener on the table body handles every action button (event delegation). */
function handleTableClick(event) {
  const button = event.target.closest('button[data-claim]');

  if (!button) {
    return;
  }

  updateClaimStatus(button.dataset.claim, button.dataset.status);
}

/** Shows or hides the small clear button inside the search field. */
function handleSearchInput() {
  els.clearSearch.hidden = els.searchInput.value.trim() === '';
  renderTable();
}

function handleClearSearch() {
  els.searchInput.value = '';
  handleSearchInput();
  els.searchInput.focus();
}

function handleClearFilters() {
  els.searchInput.value = '';
  els.statusFilter.value = 'All';
  handleSearchInput();
}

/* Sidebar (mobile only) */
function openSidebar() {
  els.sidebar.classList.add('is-open');
  els.sidebarOverlay.classList.add('is-visible');
  els.menuButton.setAttribute('aria-expanded', 'true');
}

function closeSidebar() {
  els.sidebar.classList.remove('is-open');
  els.sidebarOverlay.classList.remove('is-visible');
  els.menuButton.setAttribute('aria-expanded', 'false');
}

function isSidebarOpen() {
  return els.sidebar.classList.contains('is-open');
}

/** The other sidebar links are visual only in this demo. */
function handleNavClick(event) {
  const item = event.target.closest('.nav__item');

  if (!item || item.classList.contains('is-active')) {
    return;
  }

  showToast(item.dataset.section + ' is not part of this demo.', 'error');
  closeSidebar();
}

function init() {
  renderSummary();
  renderTable();

  els.searchInput.addEventListener('input', handleSearchInput);
  els.statusFilter.addEventListener('change', renderTable);
  els.claimsBody.addEventListener('click', handleTableClick);
  els.clearSearch.addEventListener('click', handleClearSearch);
  els.clearFilters.addEventListener('click', handleClearFilters);

  els.menuButton.addEventListener('click', function () {
    if (isSidebarOpen()) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  els.sidebarOverlay.addEventListener('click', closeSidebar);
  els.sidebar.addEventListener('click', handleNavClick);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeSidebar();
    }
  });
}

init();
