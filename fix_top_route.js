const fs = require('fs');
let code = fs.readFileSync('./server.js', 'utf8');

// إزالة أي تكرارات سابقة للمسار لتنظيف الملف
code = code.replace(/app\.all\('\/api\/presale\/status'[\s\S]*?\);\n/g, '');
code = code.replace(/app\.post\('\/api\/presale\/status'[\s\S]*?\);\n/g, '');
code = code.replace(/app\.get\('\/api\/presale\/status'[\s\S]*?\);\n/g, '');

// إضافة المسار في الأسطر الأولى مباشرة بعد تعريف app
const target = 'const app = express();';
const patch = `
const app = express();

// Presale Status API Route (Top priority)
app.all('/api/presale/status', (req, res) => {
    return res.status(200).json({ 
        ok: true, 
        success: true, 
        status: 'active', 
        presale_url: 'https://oudjani4.github.io/hermez-presale/' 
    });
});
`;

if (code.includes(target)) {
    code = code.replace(target, patch);
    fs.writeFileSync('./server.js', code, 'utf8');
    console.log('Server fixed and route moved to top!');
} else {
    console.log('Target not found.');
}
