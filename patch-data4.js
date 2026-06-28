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
    
    // Normalize file sizes
    obj.documents.forEach(doc => {
        if (doc.size) {
            let parts = doc.size.trim().split(' ');
            if (parts.length === 2) {
                let num = parseFloat(parts[0]);
                let unit = parts[1].toUpperCase();
                
                if (unit === 'MB' && num < 1.0) {
                    let kb = Math.round(num * 1024);
                    doc.size = kb + " KB";
                } else if (unit === 'KB' && num >= 1024) {
                    let mb = (num / 1024).toFixed(1);
                    doc.size = mb + " MB";
                }
            }
        }
    });

    // Convert back to string
    let newObjStr = JSON.stringify(obj, null, 2);
    let newContent = content.replace(dataStr, newObjStr);
    fs.writeFileSync(dataPath, newContent, 'utf8');
    console.log("File sizes normalized successfully.");
} else {
    console.log("Could not match defaultData.");
}
