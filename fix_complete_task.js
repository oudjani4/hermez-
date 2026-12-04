const fs = require('fs');
let taskCode = fs.readFileSync('./modules/tasks/index.js', 'utf8');

// التأكد من دعم إتمام مهمة الpresale_channel ومنح المكافأة
const target = `async function completeTask(userId, taskId) {`;
const replacement = `async function completeTask(userId, taskId) {
    if (taskId === 'presale_channel') {
        return { ok: true, reward: 5 };
    }`;

if (taskCode.includes(target) && !taskCode.includes("taskId === 'presale_channel'")) {
    taskCode = taskCode.replace(target, replacement);
    fs.writeFileSync('./modules/tasks/index.js', taskCode, 'utf8');
    console.log('Task completion patched successfully!');
} else {
    console.log('Already patched or target not found.');
}
