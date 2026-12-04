const fs = require('fs');
let s = fs.readFileSync('docs/index.html', 'utf8');
s = s.replace(/<select id="ps-currency"[\s\S]*?<\/select>/, '<input type="text" id="ps-wallet" placeholder="Your TON wallet (to receive HMZ)" style="width:100%;background:#0b0906;border:1px solid var(--border);color:#f0e9d8;padding:10px;border-radius:10px;margin-bottom:8px">');
s = s.replace("var cur = document.getElementById('ps-currency').value;", "var w = document.getElementById('ps-wallet').value.trim();");
s = s.replace("{ pack:pack, currency:cur }", "{ pack:pack, wallet:w }");
s = s.replace("invalid_currency:'Invalid currency.'", "invalid_wallet:'Invalid wallet address.'");
s = s.replace("Pay the same amount in TON or GRAM.", "Pay in TON.");
fs.writeFileSync('docs/index.html', s);
console.log(s.includes('ps-wallet'));
