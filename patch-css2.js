const fs = require('fs');
const path = require('path');

const stylePath = path.join('c:/Users/Admin/Desktop/ЦВК/style.css');
let style = fs.readFileSync(stylePath, 'utf8');

const modalCSS = `
/* ----------------------------------
   Global Modal & Pagination
-------------------------------------*/

.cvk-modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  backdrop-filter: blur(5px);
}

.cvk-modal-overlay.active {
  opacity: 1;
  pointer-events: all;
}

.cvk-modal {
  background: var(--bg-white);
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  border-radius: var(--radius-lg);
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  display: flex;
  flex-direction: column;
  transform: translateY(20px);
  transition: transform 0.3s ease;
}

.cvk-modal-overlay.active .cvk-modal {
  transform: translateY(0);
}

.cvk-modal-header {
  padding: 20px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cvk-modal-close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.2s;
}

.cvk-modal-close-btn:hover {
  color: var(--primary);
}

.cvk-modal-body {
  padding: 20px;
  overflow-y: auto;
  flex: 1;
  color: var(--text);
  line-height: 1.6;
}

.cvk-modal-footer {
  padding: 20px;
  border-top: 1px solid var(--border);
}

/* Pagination */
.pagination-container {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 30px;
}

.pagination-btn {
  background: var(--bg-white);
  border: 1px solid var(--border);
  color: var(--primary);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.pagination-btn:hover:not(:disabled) {
  background: var(--primary-light);
  color: white;
  border-color: var(--primary-light);
}

.pagination-btn.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Filter Panel */
.filter-panel {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  background: var(--bg-white);
  padding: 15px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  flex-wrap: wrap;
}

.filter-select {
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-body);
  color: var(--text-dark);
  min-width: 150px;
  font-size: 0.95rem;
}
`;

fs.appendFileSync(stylePath, modalCSS, 'utf8');
console.log('CSS appended successfully.');
