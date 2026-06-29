const markdownpdf = require("markdown-pdf");
const fs = require("fs");

const options = {
    cssPath: "pdf_style.css",
    paperFormat: "A4",
    paperBorder: {
        top: "2cm",
        bottom: "2cm",
        left: "3cm",
        right: "1cm"
    }
};

markdownpdf(options).from("Пояснювальна_записка.md").to("Пояснювальна_записка.pdf", function () {
  console.log("Done");
});
