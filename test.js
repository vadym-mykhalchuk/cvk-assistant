fetch('https://vadimmikhalchuk2008-gif.github.io/cvk-assistant/')
  .then(r => r.text())
  .then(t => {
    const fs = require('fs');
    fs.writeFileSync('live-index.html', t);
  });
