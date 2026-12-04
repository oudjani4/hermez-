const fs = require('fs');
let s = fs.readFileSync('modules/presale_routes.js', 'utf8');
s = s.replace("Number(req.body.pack), String(req.body.currency || '').toUpperCase())", "Number(req.body.pack), req.body.wallet)");
s = s.replace("' + r.order.pay_amount + ' ' + r.order.currency + '\\nMemo: ' + r.order.memo", "' + r.order.pay_amount + ' TON\\nMemo: ' + r.order.memo + '\\nWallet: ' + r.order.wallet");
fs.writeFileSync('modules/presale_routes.js', s);
console.log(s.includes('req.body.wallet'), s.includes('Wallet:'));
