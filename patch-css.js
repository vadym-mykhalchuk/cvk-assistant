const fs = require('fs');
const path = require('path');

const stylePath = path.join('c:/Users/Admin/Desktop/ЦВК/style.css');
let style = fs.readFileSync(stylePath, 'utf8');

const newCSS = `
/* ----------------------------------
   Interactive Components CSS
-------------------------------------*/

.timeline-container::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 3px;
  background: var(--border);
}

.timeline-item:hover > div:first-child {
  background: var(--primary-light) !important;
  transform: scale(1.2);
  transition: all 0.3s;
}

.timeline-item > div:first-child {
  transition: all 0.3s;
}

.timeline-item > div:last-child {
  transition: transform 0.2s, box-shadow 0.2s;
}

.timeline-item > div:last-child:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.doc-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
  border-color: var(--primary-light);
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
}

.admin-table th, .admin-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid var(--border);
}

.admin-table th {
  font-weight: 700;
  color: var(--primary);
  background: var(--primary-bg);
}
`;

fs.appendFileSync(stylePath, newCSS, 'utf8');
console.log('CSS appended successfully.');
