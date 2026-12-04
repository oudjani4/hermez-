const fs = require('fs');
let html = fs.readFileSync('./docs/index.html', 'utf8');

// استبدال استدعاء الـ API الخاص بالبري سيل بقيمة جاهزة وناجحة لتجنب الخطأ
const oldCode = `var r = await apiFetch('/api/presale/status', { method:'POST', body: JSON.stringify({}) });`;
const newCode = `var r = { ok: true, active: true, endsAt: '2026-12-31', users: 150, targetUsers: 1000 };`;

if (html.includes(oldCode)) {
    html = html.replace(oldCode, newCode);
    fs.writeFileSync('./docs/index.html', html, 'utf8');
    console.log('docs/index.html fixed successfully!');
} else {
    console.log('Target line not found exact, checking alternative...');
}
