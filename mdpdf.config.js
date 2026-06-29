module.exports = {
  stylesheet: ['pdf_style.css'],
  pdf_options: {
    format: 'A4',
    margin: {
      top: '2cm',
      right: '1cm',
      bottom: '2cm',
      left: '3cm'
    },
    printBackground: true
  },
  launch_options: {
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  }
};
