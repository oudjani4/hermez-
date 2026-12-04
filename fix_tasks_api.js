const fs = require('fs');
let serverCode = fs.readFileSync('./server.js', 'utf8');

// إضافة أو تحديث مسار جلب المهام لضمان إرجاع مهمة البري سيل دائماً
const taskRouteSnippet = `
app.get('/api/tasks', async (req, res) => {
    try {
        let defaultTasks = [
            { id: 'presale_channel', title: 'Join Presale Channel', reward: 5, url: 'https://oudjani4.github.io/hermez-presale/', active: true },
            { id: 'telegram_channel', title: 'Join Telegram Channel', reward: 3, url: 'https://t.me/', active: true }
        ];
        
        // محاولة جلب المهام من قاعدة البيانات إن وجدت
        try {
            const tasksModule = require('./modules/tasks');
            if (tasksModule && typeof tasksModule.listActiveTasks === 'function') {
                const dbTasks = await tasksModule.listActiveTasks();
                if (dbTasks && dbTasks.length > 0) {
                    defaultTasks = dbTasks;
                    if (!defaultTasks.some(t => t.id === 'presale_channel')) {
                        defaultTasks.push({ id: 'presale_channel', title: 'Join Presale Channel', reward: 5, url: 'https://oudjani4.github.io/hermez-presale/', active: true });
                    }
                }
            }
        } catch (e) {
            // استخدام المهام الافتراضية في حال خطأ قاعدة البيانات
        }

        return res.json({ ok: true, tasks: defaultTasks });
    } catch (err) {
        return res.status(500).json({ ok: false, error: err.message });
    }
});
`;

// إذا كان مسار المهام موجوداً مسبقاً، سنقوم بتحديثه أو إضافته في قمة الملف
if (!serverCode.includes("app.get('/api/tasks'")) {
    serverCode = serverCode.replace("const app = express();", "const app = express();\n" + taskRouteSnippet);
    fs.writeFileSync('./server.js', serverCode, 'utf8');
    console.log('Tasks API route added successfully!');
} else {
    console.log('Tasks API route already exists.');
}
