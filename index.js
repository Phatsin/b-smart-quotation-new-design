const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
    // ดึงชื่อไฟล์จาก argument (เช่น node index.js ex-1.html)
    const fileName = process.argv[2];

    if (!fileName) {
        console.error('❌ กรุณาระบุชื่อไฟล์ เช่น: node index.js ex-1.html');
        process.exit(1);
    }

    const htmlPath = path.join(__dirname, 'html', fileName);

    if (!fs.existsSync(htmlPath)) {
        console.error(`❌ ไม่พบไฟล์: ${htmlPath}`);
        process.exit(1);
    }

    console.log(`กำลังเริ่มแปลงไฟล์: ${fileName}...`);

    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    
    const htmlContent = fs.readFileSync(htmlPath, 'utf8');
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

    const pdfName = fileName.replace('.html', '.pdf');
    const outputDir = path.join(__dirname, 'pdf');
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

    await page.pdf({
        path: path.join(outputDir, pdfName),
        format: 'A4',
        printBackground: true,
        margin: { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' }
    });

    console.log(`✅ สำเร็จ! ไฟล์ PDF อยู่ที่: pdf/${pdfName}`);
    await browser.close();
})();
