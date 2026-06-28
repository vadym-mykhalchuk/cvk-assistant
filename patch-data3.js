const fs = require('fs');
const path = require('path');

const dataPath = path.join('c:/Users/Admin/Desktop/ЦВК/src/data.js');
let content = fs.readFileSync(dataPath, 'utf8');

let defaultDataMatch = content.match(/const\s+defaultData\s*=\s*(\{[\s\S]*?\n\});\n\nconst\s+cvkDatabase/);
if (!defaultDataMatch) {
    defaultDataMatch = content.match(/const\s+defaultData\s*=\s*(\{[\s\S]*?\]\n\});\n*const\s+cvkDatabase/);
}

if (defaultDataMatch) {
    let dataStr = defaultDataMatch[1];
    
    let obj;
    try {
        obj = eval('(' + dataStr + ')');
    } catch(e) {
        console.error("Eval failed", e);
        process.exit(1);
    }
    
    // Sort documents by date ascending
    obj.documents.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Re-assign numbers per year for resolutions
    let counters = {};
    obj.documents.forEach(doc => {
        if (doc.type === 'resolutions') {
            let year = doc.date.split('-')[0];
            if (!counters[year]) counters[year] = 1;
            let num = counters[year]++;
            doc.title.uk = "Постанова ЦВК №" + num;
            doc.title.en = "CEC Resolution No." + num;
        }
    });

    // Sort sessions by date ascending
    obj.sessions.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Re-assign protocol numbers per year
    let sessionCounters = {};
    obj.sessions.forEach(session => {
        let year = session.date.split('-')[0];
        if (!sessionCounters[year]) sessionCounters[year] = 1;
        let num = sessionCounters[year]++;
        session.protocol = "№" + num;
    });

    // Convert back to string
    let newObjStr = JSON.stringify(obj, null, 2);
    let newContent = content.replace(dataStr, newObjStr);
    fs.writeFileSync(dataPath, newContent, 'utf8');
    console.log("Chronological anomaly fixed successfully.");
} else {
    console.log("Could not match defaultData.");
}
