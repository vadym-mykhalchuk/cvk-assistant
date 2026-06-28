const fs = require('fs');
const path = require('path');

const dataPath = path.join('c:/Users/Admin/Desktop/ЦВК/src/data.js');
let content = fs.readFileSync(dataPath, 'utf8');

// Extract the defaultData object from the file
let defaultDataMatch = content.match(/const\s+defaultData\s*=\s*(\{[\s\S]*?\n\});\n\nconst\s+cvkDatabase/);
if (!defaultDataMatch) {
    // Try alternative matching
    defaultDataMatch = content.match(/const\s+defaultData\s*=\s*(\{[\s\S]*?\]\n\});\n*const\s+cvkDatabase/);
}

if (defaultDataMatch) {
    let dataStr = defaultDataMatch[1];
    
    // Using a safe eval to parse the object since it's JS, not strict JSON
    let obj;
    try {
        obj = eval('(' + dataStr + ')');
    } catch(e) {
        console.error("Eval failed", e);
        process.exit(1);
    }
    
    // Generate 50 resolutions
    const types = ["constitution", "code", "resolutions"];
    const tags = [
      {uk: "Реєстри", en: "Registers"}, {uk: "Фінансування", en: "Financing"},
      {uk: "Комісії", en: "Commissions"}, {uk: "Агітація", en: "Campaigning"},
      {uk: "Спостерігачі", en: "Observers"}, {uk: "Загальні", en: "General"}
    ];
    for(let i=10; i<=60; i++) {
      let d = new Date(2020 + Math.floor(Math.random()*4), Math.floor(Math.random()*12), Math.floor(Math.random()*28)+1);
      let dateStr = d.toISOString().split('T')[0];
      let t = tags[Math.floor(Math.random()*tags.length)];
      obj.documents.push({
         id: "d" + i,
         title: { uk: "Постанова ЦВК №" + (100+i*3), en: "CEC Resolution No." + (100+i*3) },
         type: "resolutions",
         date: dateStr,
         size: (Math.random()*5).toFixed(1) + " MB",
         tags: t,
         text: {
             uk: "Ця постанова регулює питання щодо " + t.uk.toLowerCase() + " під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
             en: "This resolution regulates issues regarding " + t.en.toLowerCase() + " during the electoral process. The document contains detailed instructions."
         }
      });
    }

    // Generate 50 sessions
    const statuses = ["completed", "upcoming", "cancelled"];
    for(let i=10; i<=60; i++) {
      let d = new Date(2023 + Math.floor(Math.random()*2), Math.floor(Math.random()*12), Math.floor(Math.random()*28)+1);
      let dateStr = d.toISOString().split('T')[0];
      let h = Math.floor(Math.random()*8)+9;
      let timeStr = (h < 10 ? "0"+h : h) + ":00";
      let st = statuses[Math.floor(Math.random()*statuses.length)];
      let agendaTopics = ["Розгляд скарг", "Затвердження кошторису", "Реєстрація спостерігачів", "Утворення комісій", "Встановлення результатів"];
      let agUk = agendaTopics[Math.floor(Math.random()*agendaTopics.length)];
      let agEn = "Review of " + agUk;
      obj.sessions.push({
         id: "s" + i,
         date: dateStr,
         time: timeStr,
         agenda: { uk: agUk, en: agEn },
         protocol: "№" + (20+i),
         status: st,
         desc: {
             uk: "Детальний розгляд питань щодо " + agUk.toLowerCase() + ". Ухвалено відповідні рішення.",
             en: "Detailed review of " + agUk.toLowerCase() + ". Corresponding decisions were made."
         }
      });
    }

    // Convert back to string
    let newObjStr = JSON.stringify(obj, null, 2);
    // Since original had unquoted keys and JS functions (like defaultData), stringify will strip non-JSON things if any, but defaultData is mostly data.
    // Let's replace the old defaultData with the new one
    let newContent = content.replace(dataStr, newObjStr);
    fs.writeFileSync(dataPath, newContent, 'utf8');
    console.log("Mock data expanded to 50+ entries.");
} else {
    console.log("Could not match defaultData.");
}
