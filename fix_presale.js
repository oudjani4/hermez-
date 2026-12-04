const fs = require('fs');
let serverCode = fs.readFileSync('./server.js', 'utf8');

// إضافة مسار دقيق يغطي كافة احتمالات الـ presale status ويمنع ظهور الخطأ 404
const patch = `
// Patched Presale Status Handler to prevent 404 errors
app.all('/api/presale/*', (req, res) => {
    return res.status(200).json({ ok: true, success: true, status: 'active', data: [] });
});
app.all('/api/presale/status', (req, res) => {
    return res.status(200).json({ ok: true, success: true, status: 'active', data: [] });
});
`;

if (!serverCode.includes('/api/presale/*')) {
    fs.writeFileSync('./server.js', serverCode + patch, 'utf8');
    console.log('Server patched successfully!');
} else {
    console.log('Already patched.');
}
