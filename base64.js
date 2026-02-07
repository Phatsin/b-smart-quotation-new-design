const fs = require('fs');
const path = require('path');

/**
 * ฟังก์ชันแปลงรูปภาพเป็น Data URI (Base64)
 * @param {string} filePath - Path ของไฟล์รูปภาพ
 * @returns {string} - สตริงที่พร้อมใส่ใน <img src="...">
 */
function getBase64Image(filePath) {
    // อ่านนามสกุลไฟล์เพื่อกำหนด Mime Type (png, jpg, jpeg)
    const ext = path.extname(filePath).replace('.', '').toLowerCase();
    const mimeType = ext === 'jpg' ? 'jpeg' : ext;
    
    // อ่านไฟล์เป็น Buffer
    const bitmap = fs.readFileSync(filePath);
    
    // แปลงเป็น Base64 String
    const base64str = Buffer.from(bitmap).toString('base64');
    
    return `data:image/${mimeType};base64,${base64str}`;
}

// วิธีเรียกใช้
try {
    const imagePath = path.join(__dirname, 'images', 'logo.png');
    const imgData = getBase64Image(imagePath);
    
    console.log('--- Copy โค้ดด้านล่างนี้ไปใส่ใน src ของ <img> ---');
    console.log(imgData);
} catch (err) {
    console.error('❌ ไม่พบไฟล์รูปภาพ:', err.message);
}