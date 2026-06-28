const fs = require('fs');
const path = require('path');

const appPath = path.join('c:/Users/Admin/Desktop/ЦВК/src/app.js');
let app = fs.readFileSync(appPath, 'utf8');

// I will overwrite the exact implementation of renderNormativeBase and renderActivity
// by finding them in the file and replacing them.

const newFunctions = `
// --- Modal Logic ---
window.openGlobalModal = function(title, bodyHtml) {
  const overlay = document.getElementById('cvk-global-modal');
  const titleEl = document.getElementById('cvk-modal-title');
  const bodyEl = document.getElementById('cvk-modal-body');
  if(overlay && titleEl && bodyEl) {
    titleEl.innerText = title;
    bodyEl.innerHTML = bodyHtml;
    overlay.classList.add('active');
  }
};

window.closeGlobalModal = function() {
  const overlay = document.getElementById('cvk-global-modal');
  if(overlay) overlay.classList.remove('active');
};

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const closeBtn = document.getElementById('cvk-modal-close');
    const overlay = document.getElementById('cvk-global-modal');
    if(closeBtn) closeBtn.addEventListener('click', window.closeGlobalModal);
    if(overlay) {
      overlay.addEventListener('click', (e) => {
        if(e.target === overlay) window.closeGlobalModal();
      });
    }
    const dlBtn = document.getElementById('cvk-modal-download');
    if(dlBtn) {
      dlBtn.addEventListener('click', () => {
        const btnText = document.getElementById('cvk-modal-download-text');
        const orig = btnText.innerText;
        btnText.innerText = state.lang === 'uk' ? 'Завантаження...' : 'Downloading...';
        setTimeout(() => {
          btnText.innerText = orig;
          window.closeGlobalModal();
        }, 1500);
      });
    }
  }, 500);
});

// --- Pagination Helper ---
function renderPagination(totalItems, itemsPerPage, currentPage, containerId, renderCallback) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) return '';
  let html = '<div class="pagination-container">';
  
  html += \`<button class="pagination-btn" \${currentPage === 1 ? 'disabled' : ''} data-page="\${currentPage - 1}"><i class="fa-solid fa-chevron-left"></i></button>\`;
  
  // simple pagination display
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + 4);
  if (end - start < 4) { start = Math.max(1, end - 4); }
  
  for(let i=start; i<=end; i++) {
    html += \`<button class="pagination-btn \${i === currentPage ? 'active' : ''}" data-page="\${i}">\${i}</button>\`;
  }
  
  html += \`<button class="pagination-btn" \${currentPage === totalPages ? 'disabled' : ''} data-page="\${currentPage + 1}"><i class="fa-solid fa-chevron-right"></i></button>\`;
  html += '</div>';
  
  // We will attach listeners after rendering html
  setTimeout(() => {
    const container = document.getElementById(containerId);
    if(!container) return;
    const btns = container.querySelectorAll('.pagination-btn:not(:disabled)');
    btns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const page = parseInt(e.currentTarget.getAttribute('data-page'));
        renderCallback(page);
        // Scroll to top of list
        const listTop = document.getElementById(containerId).parentElement.offsetTop;
        window.scrollTo({top: listTop - 100, behavior: 'smooth'});
      });
    });
  }, 0);
  
  return html;
}

function renderNormativeBase(container, type) {
  let docs = (cvkDatabase.documents || []).filter(d => type === 'all' || d.type === type);
  
  const titles = {
    constitution: { uk: "Конституція України", en: "Constitution of Ukraine" },
    code: { uk: "Виборчий кодекс", en: "Electoral Code" },
    resolutions: { uk: "Постанови ЦВК", en: "CEC Resolutions" }
  };
  
  const title = titles[type] ? titles[type][state.lang] : (state.lang === 'uk' ? 'Документи' : 'Documents');
  
  // State for this view
  let currentPage = 1;
  const itemsPerPage = 10;
  let searchQuery = "";
  let sortOrder = "newest";
  let yearFilter = "all";
  
  // Extract unique years
  const years = [...new Set(docs.map(d => d.date.split('-')[0]))].sort().reverse();
  
  const renderView = () => {
    // Filter
    let filtered = docs.filter(d => {
      const q = searchQuery.toLowerCase();
      const titleMatch = (d.title[state.lang] || d.title || "").toLowerCase().includes(q);
      const tagMatch = d.tags && (d.tags[state.lang] || d.tags.uk || "").toLowerCase().includes(q);
      const yearMatch = yearFilter === 'all' || d.date.startsWith(yearFilter);
      return (titleMatch || tagMatch) && yearMatch;
    });
    
    // Sort
    filtered.sort((a,b) => {
      if(sortOrder === 'newest') return new Date(b.date) - new Date(a.date);
      if(sortOrder === 'oldest') return new Date(a.date) - new Date(b.date);
      if(sortOrder === 'az') return (a.title[state.lang]||a.title).localeCompare(b.title[state.lang]||b.title);
      return 0;
    });
    
    // Paginate
    const startIdx = (currentPage - 1) * itemsPerPage;
    const paginated = filtered.slice(startIdx, startIdx + itemsPerPage);
    
    const docsHtml = paginated.map((doc, idx) => {
      // Encode doc for modal click
      const safeDesc = encodeURIComponent(doc.text ? doc.text[state.lang] : '');
      const safeTitle = encodeURIComponent(doc.title[state.lang] || doc.title);
      return \`
      <div class="doc-card" style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-white); padding: 15px 20px; border-radius: var(--radius-md); border: 1px solid var(--border); box-shadow: var(--shadow-sm); transition: transform 0.2s;">
        <div>
          <h4 style="margin: 0 0 5px 0; color: var(--text-dark);">\${doc.title[state.lang] || doc.title}</h4>
          <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; gap: 15px;">
            <span><i class="fa-regular fa-calendar"></i> \${doc.date}</span>
            \${doc.tags ? \`<span><i class="fa-solid fa-tag"></i> \${doc.tags[state.lang] || doc.tags.uk}</span>\` : ''}
          </div>
        </div>
        <div>
          <button class="btn btn-secondary doc-dl-btn" data-title="\${safeTitle}" data-desc="\${safeDesc}" style="padding: 8px 15px; display: flex; align-items: center; gap: 8px;">
            <i class="fa-solid fa-download"></i> \${doc.size || 'PDF'}
          </button>
        </div>
      </div>
    \`}).join("");
    
    const listContainer = document.getElementById('docs-list');
    if(listContainer) {
      listContainer.innerHTML = docsHtml + renderPagination(filtered.length, itemsPerPage, currentPage, 'docs-list', (p) => { currentPage = p; renderView(); });
      
      // Bind modal buttons
      listContainer.querySelectorAll('.doc-dl-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const t = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
          const d = decodeURIComponent(e.currentTarget.getAttribute('data-desc'));
          window.openGlobalModal(t, \`<p>\${d || (state.lang === 'uk' ? 'Анотація відсутня' : 'No description')}</p><br><p style="color:var(--text-muted); font-size:0.9rem;"><i class="fa-solid fa-circle-info"></i> \${state.lang === 'uk' ? 'Повний текст доступний у PDF файлі.' : 'Full text available in PDF.'}</p>\`);
        });
      });
    }
  };
  
  let html = \`
    <div style="max-width: 900px; margin: 0 auto; padding: 20px;">
      <h2 style="color: var(--primary); margin-bottom: 20px;"><i class="fa-solid fa-scale-balanced"></i> \${title}</h2>
      
      <div class="filter-panel">
        <input type="text" id="doc-search" placeholder="\${t("searchPlaceholder")}" style="flex:1; min-width: 200px; padding: 10px; border: 1px solid var(--border); border-radius: var(--radius-sm);">
        <select id="doc-sort" class="filter-select">
          <option value="newest">\${state.lang === 'uk' ? 'Спочатку нові' : 'Newest first'}</option>
          <option value="oldest">\${state.lang === 'uk' ? 'Спочатку старі' : 'Oldest first'}</option>
          <option value="az">\${state.lang === 'uk' ? 'За алфавітом (А-Я)' : 'Alphabetical (A-Z)'}</option>
        </select>
        <select id="doc-year" class="filter-select">
          <option value="all">\${state.lang === 'uk' ? 'Усі роки' : 'All years'}</option>
          \${years.map(y => \`<option value="\${y}">\${y}</option>\`).join('')}
        </select>
      </div>
      
      <div id="docs-list" style="display: grid; gap: 15px;"></div>
    </div>
  \`;
  
  container.innerHTML = html;
  
  // Attach filter listeners
  document.getElementById('doc-search').addEventListener('input', (e) => { searchQuery = e.target.value; currentPage = 1; renderView(); });
  document.getElementById('doc-sort').addEventListener('change', (e) => { sortOrder = e.target.value; currentPage = 1; renderView(); });
  document.getElementById('doc-year').addEventListener('change', (e) => { yearFilter = e.target.value; currentPage = 1; renderView(); });
  
  renderView();
}

function renderActivity(container, type) {
  const titles = {
    sessions: { uk: "Засідання Комісії", en: "Commission Sessions" },
    reports: { uk: "Звіти діяльності", en: "Activity Reports" }
  };
  
  const title = titles[type] ? titles[type][state.lang] : type;
  
  let html = \`
    <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
      <h2 style="color: var(--primary); margin-bottom: 20px;"><i class="fa-solid fa-briefcase"></i> \${title}</h2>
  \`;
  
  if (type === 'sessions') {
    let sessions = cvkDatabase.sessions || [];
    
    // Add filter panel HTML
    html += \`
      <div class="filter-panel">
        <input type="text" id="session-search" placeholder="\${t("searchPlaceholder")}" style="flex:1; min-width: 200px; padding: 10px; border: 1px solid var(--border); border-radius: var(--radius-sm);">
        <select id="session-status" class="filter-select">
          <option value="all">\${state.lang === 'uk' ? 'Усі статуси' : 'All statuses'}</option>
          <option value="completed">\${state.lang === 'uk' ? 'Завершено' : 'Completed'}</option>
          <option value="upcoming">\${state.lang === 'uk' ? 'Очікується' : 'Upcoming'}</option>
          <option value="cancelled">\${state.lang === 'uk' ? 'Скасовано' : 'Cancelled'}</option>
        </select>
      </div>
      <div id="sessions-list"></div>
    </div>\`;
    container.innerHTML = html;
    
    let currentPage = 1;
    const itemsPerPage = 10;
    let searchQuery = "";
    let statusFilter = "all";
    
    const renderView = () => {
      let filtered = sessions.filter(s => {
        const q = searchQuery.toLowerCase();
        const agendaMatch = (s.agenda[state.lang] || s.agenda.uk || "").toLowerCase().includes(q);
        const protocolMatch = (s.protocol || "").toLowerCase().includes(q);
        const statusMatch = statusFilter === 'all' || s.status === statusFilter;
        return (agendaMatch || protocolMatch) && statusMatch;
      });
      
      // Sort newest first
      filtered.sort((a,b) => new Date(b.date) - new Date(a.date));
      
      const startIdx = (currentPage - 1) * itemsPerPage;
      const paginated = filtered.slice(startIdx, startIdx + itemsPerPage);
      
      let tableHtml = \`
        <div style="overflow-x: auto; background: var(--bg-white); border-radius: var(--radius-md); box-shadow: var(--shadow); border: 1px solid var(--border);">
          <table class="admin-table" style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: var(--primary-bg); color: var(--primary);">
                <th style="padding: 15px; text-align: left; border-bottom: 2px solid var(--border);">Дата / Час</th>
                <th style="padding: 15px; text-align: left; border-bottom: 2px solid var(--border);">Порядок денний</th>
                <th style="padding: 15px; text-align: left; border-bottom: 2px solid var(--border);">Протокол</th>
                <th style="padding: 15px; text-align: left; border-bottom: 2px solid var(--border);">Статус</th>
              </tr>
            </thead>
            <tbody>
      \`;
      
      paginated.forEach(s => {
        const statusMap = {
          completed: { uk: 'Завершено', en: 'Completed', bg: '#dcfce7', c: '#166534' },
          upcoming: { uk: 'Очікується', en: 'Upcoming', bg: '#fef9c3', c: '#854d0e' },
          cancelled: { uk: 'Скасовано', en: 'Cancelled', bg: '#fee2e2', c: '#991b1b' }
        };
        const st = statusMap[s.status] || statusMap.completed;
        const safeDesc = encodeURIComponent(s.desc ? s.desc[state.lang] : '');
        const safeTitle = encodeURIComponent(s.agenda[state.lang]);
        
        tableHtml += \`
          <tr class="session-row" data-title="\${safeTitle}" data-desc="\${safeDesc}" style="cursor:pointer; border-bottom: 1px solid var(--border); transition: background 0.2s;" onmouseover="this.style.background='var(--bg-offset)'" onmouseout="this.style.background='transparent'">
            <td style="padding: 15px;"><strong>\${s.date}</strong><br><span style="color:var(--text-muted); font-size: 0.85rem;">\${s.time}</span></td>
            <td style="padding: 15px; color: var(--primary); font-weight: 500;">\${s.agenda[state.lang]}</td>
            <td style="padding: 15px;">\${s.protocol}</td>
            <td style="padding: 15px;">
              <span style="padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; background: \${st.bg}; color: \${st.c};">\${st[state.lang]}</span>
            </td>
          </tr>
        \`;
      });
      
      tableHtml += \`</tbody></table></div>\`;
      
      const listContainer = document.getElementById('sessions-list');
      if(listContainer) {
        listContainer.innerHTML = tableHtml + renderPagination(filtered.length, itemsPerPage, currentPage, 'sessions-list', (p) => { currentPage = p; renderView(); });
        
        // Bind row clicks to modal
        listContainer.querySelectorAll('.session-row').forEach(row => {
          row.addEventListener('click', (e) => {
            const t = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
            const d = decodeURIComponent(e.currentTarget.getAttribute('data-desc'));
            window.openGlobalModal(t, \`<div style="padding: 10px; background: var(--primary-bg); border-radius: 8px; margin-bottom: 15px;"><strong>\${state.lang === 'uk' ? 'Опис засідання:' : 'Session Description:'}</strong></div><p>\${d || (state.lang === 'uk' ? 'Деталі відсутні' : 'No details')}</p>\`);
          });
        });
      }
    };
    
    document.getElementById('session-search').addEventListener('input', (e) => { searchQuery = e.target.value; currentPage = 1; renderView(); });
    document.getElementById('session-status').addEventListener('change', (e) => { statusFilter = e.target.value; currentPage = 1; renderView(); });
    
    renderView();
    
  } else if (type === 'reports') {
    const reports = cvkDatabase.reports || [];
    html += \`<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">\`;
    reports.forEach(r => {
      const safeTitle = encodeURIComponent(r.title[state.lang]);
      const safeDesc = encodeURIComponent(r.desc[state.lang]);
      html += \`
        <div style="background: var(--bg-white); padding: 25px; border-radius: var(--radius-md); box-shadow: var(--shadow); border: 1px solid var(--border); display: flex; flex-direction: column;">
          <div style="font-size: 2.5rem; color: var(--primary-light); margin-bottom: 15px;"><i class="fa-solid fa-chart-pie"></i></div>
          <h3 style="margin: 0 0 10px 0; color: var(--text-dark);">\${r.title[state.lang]}</h3>
          <p style="color: var(--text); flex: 1;">\${r.desc[state.lang]}</p>
          <button class="btn btn-primary doc-dl-btn" data-title="\${safeTitle}" data-desc="\${safeDesc}" style="margin-top: 15px; width: 100%;">
            <i class="fa-solid fa-file-pdf"></i> \${state.lang === 'uk' ? 'Переглянути PDF' : 'View PDF'}
          </button>
        </div>
      \`;
    });
    html += \`</div></div>\`;
    container.innerHTML = html;
    
    container.querySelectorAll('.doc-dl-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const t = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
        const d = decodeURIComponent(e.currentTarget.getAttribute('data-desc'));
        window.openGlobalModal(t, \`<p>\${d}</p><br><div style="text-align:center; padding: 20px; border: 2px dashed var(--border);"><i class="fa-solid fa-chart-line" style="font-size:3rem; color:var(--text-muted);"></i><br><br>\${state.lang === 'uk' ? 'Тут відображатиметься графік' : 'Chart will be displayed here'}</div>\`);
      });
    });
  }
}
`;

// Find the start and end of the old functions and replace them
const regex = /function renderNormativeBase[\s\S]*?function renderActivity[\s\S]*?\n\}/;
app = app.replace(regex, newFunctions);
fs.writeFileSync(appPath, app, 'utf8');
console.log('App patched successfully.');
