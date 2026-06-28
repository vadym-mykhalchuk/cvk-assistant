const fs = require('fs');
const path = require('path');

const appPath = path.join('c:/Users/Admin/Desktop/ЦВК/src/app.js');
let app = fs.readFileSync(appPath, 'utf8');

// 1. Add imports and global chart state
app = app.replace('import { cvkDatabase } from "./data.js";', "import { cvkDatabase } from \"./data.js\";\nimport Chart from 'chart.js/auto';\n\nwindow.currentChart = null;");

// 2. Update closeGlobalModal to destroy chart
const oldCloseModal = `window.closeGlobalModal = function() {
  const overlay = document.getElementById('cvk-global-modal');
  if(overlay) overlay.classList.remove('active');
};`;

const newCloseModal = `window.closeGlobalModal = function() {
  const overlay = document.getElementById('cvk-global-modal');
  if(overlay) overlay.classList.remove('active');
  if(window.currentChart) {
    window.currentChart.destroy();
    window.currentChart = null;
  }
};`;

app = app.replace(oldCloseModal, newCloseModal);

// 3. Update the reports modal handler
const oldReportHandler = `    container.querySelectorAll('.doc-dl-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const t = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
        const d = decodeURIComponent(e.currentTarget.getAttribute('data-desc'));
        window.openGlobalModal(t, \`<p>\${d}</p><br><div style="text-align:center; padding: 20px; border: 2px dashed var(--border);"><i class="fa-solid fa-chart-line" style="font-size:3rem; color:var(--text-muted);"></i><br><br>\${state.lang === 'uk' ? 'Тут відображатиметься графік' : 'Chart will be displayed here'}</div>\`);
      });
    });`;

const newReportHandler = `    container.querySelectorAll('.doc-dl-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const t = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
        const d = decodeURIComponent(e.currentTarget.getAttribute('data-desc'));
        
        const chartHtml = \`
          <p>\${d}</p>
          <div style="margin-top: 20px; position: relative; height: 250px; width: 100%;">
            <canvas id="reportChartCanvas"></canvas>
          </div>
        \`;
        
        window.openGlobalModal(t, chartHtml);
        
        // Initialize Chart after modal is visible
        setTimeout(() => {
          const ctx = document.getElementById('reportChartCanvas');
          if(ctx) {
            if(window.currentChart) window.currentChart.destroy();
            window.currentChart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: [
                  state.lang === 'uk' ? '1-й Квартал' : 'Q1',
                  state.lang === 'uk' ? '2-й Квартал' : 'Q2',
                  state.lang === 'uk' ? '3-й Квартал' : 'Q3',
                  state.lang === 'uk' ? '4-й Квартал' : 'Q4'
                ],
                datasets: [{
                  label: state.lang === 'uk' ? 'Опрацьовано звернень' : 'Processed requests',
                  data: [1200, 1900, 3000, 5000].map(v => v + Math.floor(Math.random() * 1000)),
                  backgroundColor: '#0a3a8f',
                  borderRadius: 4
                }, {
                  label: state.lang === 'uk' ? 'Проведено засідань' : 'Sessions held',
                  data: [12, 19, 15, 25].map(v => v + Math.floor(Math.random() * 5)),
                  backgroundColor: '#fcd34d',
                  borderRadius: 4
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'bottom' }
                }
              }
            });
          }
        }, 100);
      });
    });`;

app = app.replace(oldReportHandler, newReportHandler);

fs.writeFileSync(appPath, app, 'utf8');
console.log('Chart logic patched successfully.');
