const fs = require('fs');
const path = require('path');

const appPath = path.join('c:/Users/Admin/Desktop/ЦВК/src/app.js');
let app = fs.readFileSync(appPath, 'utf8');

const newComponents = `
// ==============================================================
// DYNAMIC SECTIONS (Elections, Normative, Activity)
// ==============================================================

function renderElectionType(container, type) {
  const dataMap = cvkDatabase.timelines || {};
  const timelineData = dataMap[type] || [];
  
  // Mapping titles
  const titles = {
    president: { uk: "Президентські вибори", en: "Presidential Elections" },
    parliament: { uk: "Парламентські вибори", en: "Parliamentary Elections" },
    local: { uk: "Місцеві вибори", en: "Local Elections" },
    referendum: { uk: "Референдуми", en: "Referendums" }
  };
  
  const title = titles[type] ? titles[type][state.lang] : type;
  
  let html = \`
    <div style="max-width: 800px; margin: 0 auto; padding: 20px;">
      <h2 style="color: var(--primary); margin-bottom: 30px;"><i class="fa-solid fa-check-to-slot"></i> \${title}</h2>
      <div class="timeline-container" style="border-left: 3px solid var(--primary-light); padding-left: 20px; position: relative;">
  \`;
  
  if (timelineData.length === 0) {
    html += \`<p>\${t("underConstructionDesc")}</p>\`;
  } else {
    timelineData.forEach((item, idx) => {
      html += \`
        <div class="timeline-item" style="margin-bottom: 25px; position: relative;">
          <div style="position: absolute; left: -29px; top: 0; width: 15px; height: 15px; border-radius: 50%; background: var(--primary); border: 3px solid white;"></div>
          <div style="color: var(--primary); font-weight: bold; margin-bottom: 5px;">\${item.date}</div>
          <div style="background: var(--bg-white); padding: 15px; border-radius: var(--radius-md); box-shadow: var(--shadow); border: 1px solid var(--border);">
            <h4 style="margin: 0 0 10px 0; color: var(--text-dark);">\${item.title[state.lang]}</h4>
            <p style="margin: 0; color: var(--text); font-size: 0.95rem;">\${item.desc[state.lang]}</p>
          </div>
        </div>
      \`;
    });
  }
  
  html += \`</div></div>\`;
  container.innerHTML = html;
}

function renderNormativeBase(container, type) {
  const docs = (cvkDatabase.documents || []).filter(d => type === 'all' || d.type === type);
  
  const titles = {
    constitution: { uk: "Конституція України", en: "Constitution of Ukraine" },
    code: { uk: "Виборчий кодекс", en: "Electoral Code" },
    resolutions: { uk: "Постанови ЦВК", en: "CEC Resolutions" }
  };
  
  const title = titles[type] ? titles[type][state.lang] : "Документи";
  
  let html = \`
    <div style="max-width: 900px; margin: 0 auto; padding: 20px;">
      <h2 style="color: var(--primary); margin-bottom: 20px;"><i class="fa-solid fa-scale-balanced"></i> \${title}</h2>
      
      <div style="display: flex; gap: 10px; margin-bottom: 20px;">
        <input type="text" id="doc-search" placeholder="\${t("searchPlaceholder")}" style="flex:1; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-sm);">
      </div>
      
      <div id="docs-list" style="display: grid; gap: 15px;">
  \`;
  
  const renderDocs = (data) => {
    return data.map(doc => \`
      <div class="doc-card" style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-white); padding: 15px 20px; border-radius: var(--radius-md); border: 1px solid var(--border); box-shadow: var(--shadow-sm); transition: transform 0.2s;">
        <div>
          <h4 style="margin: 0 0 5px 0; color: var(--text-dark);">\${doc.title[state.lang] || doc.title}</h4>
          <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; gap: 15px;">
            <span><i class="fa-regular fa-calendar"></i> \${doc.date}</span>
            <span><i class="fa-solid fa-tag"></i> \${doc.tags ? doc.tags[state.lang] : ''}</span>
          </div>
        </div>
        <div>
          <button class="btn btn-secondary" style="padding: 8px 15px; display: flex; align-items: center; gap: 8px;">
            <i class="fa-solid fa-download"></i> \${doc.size || 'PDF'}
          </button>
        </div>
      </div>
    \`).join("");
  };
  
  html += renderDocs(docs);
  html += \`</div></div>\`;
  
  container.innerHTML = html;
  
  // Live Search
  const searchInput = container.querySelector('#doc-search');
  const docsList = container.querySelector('#docs-list');
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      const filtered = docs.filter(d => {
        const titleStr = (d.title[state.lang] || d.title || "").toLowerCase();
        return titleStr.includes(q);
      });
      docsList.innerHTML = renderDocs(filtered);
    });
  }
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
    const sessions = cvkDatabase.sessions || [];
    html += \`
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
            \${sessions.map(s => \`
              <tr style="border-bottom: 1px solid var(--border); transition: background 0.2s;" onmouseover="this.style.background='var(--bg-offset)'" onmouseout="this.style.background='transparent'">
                <td style="padding: 15px;"><strong>\${s.date}</strong><br><span style="color:var(--text-muted); font-size: 0.85rem;">\${s.time}</span></td>
                <td style="padding: 15px;">\${s.agenda[state.lang]}</td>
                <td style="padding: 15px;">\${s.protocol}</td>
                <td style="padding: 15px;">
                  <span style="padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; background: \${s.status === 'completed' ? '#dcfce7' : '#fef9c3'}; color: \${s.status === 'completed' ? '#166534' : '#854d0e'};">
                    \${s.status === 'completed' ? (state.lang === 'uk' ? 'Завершено' : 'Completed') : (state.lang === 'uk' ? 'Очікується' : 'Upcoming')}
                  </span>
                </td>
              </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>
    \`;
  } else if (type === 'reports') {
    const reports = cvkDatabase.reports || [];
    html += \`<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">\`;
    reports.forEach(r => {
      html += \`
        <div style="background: var(--bg-white); padding: 25px; border-radius: var(--radius-md); box-shadow: var(--shadow); border: 1px solid var(--border); display: flex; flex-direction: column;">
          <div style="font-size: 2.5rem; color: var(--primary-light); margin-bottom: 15px;"><i class="fa-solid fa-chart-pie"></i></div>
          <h3 style="margin: 0 0 10px 0; color: var(--text-dark);">\${r.title[state.lang]}</h3>
          <p style="color: var(--text); flex: 1;">\${r.desc[state.lang]}</p>
          <button class="btn btn-primary" style="margin-top: 15px; width: 100%;">
            <i class="fa-solid fa-file-pdf"></i> \${state.lang === 'uk' ? 'Завантажити PDF' : 'Download PDF'}
          </button>
        </div>
      \`;
    });
    html += \`</div>\`;
  }
  
  html += \`</div>\`;
  container.innerHTML = html;
}
`;

app = app.replace('// E. LEARNING PLATFORM & QUIZZES', newComponents + '\n// E. LEARNING PLATFORM & QUIZZES');

fs.writeFileSync(appPath, app, 'utf8');
console.log('App logic patched successfully.');
