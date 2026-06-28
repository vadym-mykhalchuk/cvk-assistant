const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dataPath = path.join('c:/Users/Admin/Desktop/ЦВК/src/data.js');
let dataContent = fs.readFileSync(dataPath, 'utf8');
const evalContent = dataContent.replace(/export \{[\s\S]*\};/g, '');

const sandbox = { window: {}, localStorage: { getItem: () => null, setItem: () => {} } };
const script = new vm.Script(evalContent + '; exportedData = defaultData;');
script.runInNewContext(sandbox);

const db = sandbox.exportedData;
const sections = db.faqList;

const newAiItems = sections.map(sec => {
  let kw = sec.titleUk.toLowerCase().replace(/[\?\,\.]/g, '').split(' ').filter(w => w.length > 2);
  let kwEn = sec.titleEn.toLowerCase().replace(/[\?\,\.]/g, '').split(' ').filter(w => w.length > 2);
  kw.push(sec.titleUk.toLowerCase().replace(/[\?\,\.]/g, ''));
  kwEn.push(sec.titleEn.toLowerCase().replace(/[\?\,\.]/g, ''));
  // adding additional keywords manually for important sections
  if (sec.titleUk.includes('вибори')) {
      kw.push('вибори');
      kw.push('референдум');
  }
  if (sec.titleUk.includes('право')) {
      kw.push('хто може голосувати');
      kw.push('чи можу я голосувати');
      kw.push('вік голосування');
  }
  
  return {
    keywords: [...new Set([...kw, ...kwEn])],
    uk: {
      reply: sec.contentUk,
      source: 'Інформаційна база ЦВК',
      actionBtn: 'about'
    },
    en: {
      reply: sec.contentEn,
      source: 'CEC Information Base',
      actionBtn: 'about'
    }
  };
});

// Since parsing and re-stringifying JS is hard, we replace the block using string manipulation
const startIndex = dataContent.indexOf('aiKnowledgeBase: [');
// Find the end of aiKnowledgeBase array.
// We count brackets.
let bracketCount = 0;
let endIndex = -1;
for (let i = startIndex + 17; i < dataContent.length; i++) {
    if (dataContent[i] === '[') bracketCount++;
    if (dataContent[i] === ']') {
        bracketCount--;
        if (bracketCount === 0) {
            endIndex = i;
            break;
        }
    }
}

const combined = [...db.aiKnowledgeBase, ...newAiItems];
// format the array beautifully
const replacement = 'aiKnowledgeBase: ' + JSON.stringify(combined, null, 4).replace(/"([^"]+)":/g, '$1:');

const newDataContent = dataContent.substring(0, startIndex) + replacement + dataContent.substring(endIndex + 1);

fs.writeFileSync(dataPath, newDataContent, 'utf8');
console.log('Successfully updated data.js');

// Now let's improve the matching logic in app.js
const appPath = path.join('c:/Users/Admin/Desktop/ЦВК/src/app.js');
let appContent = fs.readFileSync(appPath, 'utf8');

// Replace the simple matching with a better regex based matching
const oldMatchLogic = `        const match = cvkDatabase.aiKnowledgeBase.find(item => {
          return item.keywords.some(keyword => query.includes(keyword));
        });`;

const newMatchLogic = `        const lowerQuery = query.toLowerCase();
        let bestMatch = null;
        let maxMatchLength = 0;

        cvkDatabase.aiKnowledgeBase.forEach(item => {
          item.keywords.forEach(keyword => {
            const lowerKeyword = keyword.toLowerCase();
            // check for word boundaries for short keywords to prevent false positives, 
            // but for longer phrases simple inclusion is often enough.
            const regex = new RegExp(\`\\\\b\${lowerKeyword}\\\\b\`, 'i');
            if (lowerQuery.includes(lowerKeyword) || regex.test(lowerQuery)) {
               if (lowerKeyword.length > maxMatchLength) {
                   maxMatchLength = lowerKeyword.length;
                   bestMatch = item;
               }
            }
          });
        });
        const match = bestMatch;`;

if (appContent.includes(oldMatchLogic)) {
    appContent = appContent.replace(oldMatchLogic, newMatchLogic);
    fs.writeFileSync(appPath, appContent, 'utf8');
    console.log('Successfully updated app.js match logic');
} else {
    console.log('Could not find old match logic in app.js, maybe it is formatted differently');
}
