const fs = require('fs');
const path = require('path');

const storageFile = path.resolve(__dirname, '../data/storage.json');
const publicStorageFile = path.resolve(__dirname, '../public/storage.json');
const data = JSON.parse(fs.readFileSync(storageFile, 'utf8'));

if (!Array.isArray(data.tasks)) data.tasks = [];
if (!Array.isArray(data.timeLogs)) data.timeLogs = [];
if (!data.reflections) data.reflections = {};

function upsertById(arr, item, insertToFront = false) {
  const idx = arr.findIndex(x => x.id === item.id);
  if (idx >= 0) arr[idx] = item;
  else if (insertToFront) arr.unshift(item);
  else arr.push(item);
}

// 1. Task: 日常学习作业 (19:00-20:40, 100m)
const hwTask = {
  id: 'task-hw-study-20261130',
  categoryId: 'cat-homework-custom',
  title: '日常研习: 日常学习作业攻坚完成 (100分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 100,
  estimatedPomodoros: 2,
  completedPomodoros: 3,
  notes: '19:00-20:40 晚间连续专注100分钟（日常作业日标达成率 167%）：高质量完成日常学习各项作业任务。',
  createdAt: '2026-11-30T19:00:00.000+08:00',
  completedAt: '2026-11-30T20:40:00.000+08:00'
};

// 2. TimeLog: 日常作业 (19:00-20:40, 100m)
const hwLog = {
  id: 'log-20261130-hw-study',
  taskId: 'task-hw-study-20261130',
  taskTitle: '日常作业: 日常学习作业完成 (100分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: '2026-11-30T19:00:00.000+08:00',
  endTime: '2026-11-30T20:40:00.000+08:00',
  durationMinutes: 100,
  mode: 'pomodoro',
  isExtra: false,
  notes: '19:00-20:40 晚间专注100分钟（达成日标 167%）：高效完成日常学习作业。'
};

upsertById(data.tasks, hwTask, true);
upsertById(data.timeLogs, hwLog, true);

// 3. Update Reflection for 2026-11-30
data.reflections['2026-11-30'] = {
  date: '2026-11-30',
  score: 5,
  mood: '🔥🥦 知行合一 410m · 背部补课+低脂排油+科研PPT+习概14章+英语+作业',
  summary: '周一文武知行合一、全天高效总输出跃升至 410 分钟（6小时50分钟）！上午10:00完美执行50分钟纯背部拉类补课（高位下拉+引体5×3+20kg划船左右各5×8+平板2×60s），下肢零冲击休整；饮食严控脂肪仅~56.5g、蛋白~144g(1.52g/kg)、总热量~1,735kcal，斩获~865-965kcal高质量减脂缺口；下午至晚间学术自习火力全开累计 360 分钟（6.0小时）：14:00-16:00科研学习与PPT完善(120m)，16:00-17:00习概第14章及练习题(60m，达成率133%)，17:00-18:20英语学习(80m)，19:00-20:40高质量完成日常学习作业(100m，达成率167%)！',
  achievements: [
    '日常作业与自主研习: 19:00-20:40 高效完成日常学习作业 (100m，日标达成率 167%)',
    '任务四 (科研与PPT继续完善): 14:00-16:00 科研学习、学术PPT继续打磨及学习任务推进 (120m)',
    '任务二 (习概第14章新学与练习): 16:00-17:00 完成习概第14章核心学习与配套习题巩固 (60m，达成率 133%)',
    '任务一 (英语稳健推进): 17:00-18:20 傍晚专注80分钟英语词汇与读写训练',
    '精准背部补课: 10:00-10:50 完成高位下拉+引体+20kg单臂划船(5×8)+平板支撑 (50m)',
    '低脂排油满分: 脂肪由周末130g大幅回落至~56.5g，13:07无糖美式+小番茄排钠，稳守高净缺口'
  ]
};

// Sort timeLogs descending by startTime
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Monday 11-30 evening daily homework (100m)!');
console.log('=== 2026-11-30 logs ===');
console.log(
  data.timeLogs
    .filter(l => l.startTime && l.startTime.startsWith('2026-11-30'))
    .map(l => ({ id: l.id, cat: l.categoryId, title: l.taskTitle, start: l.startTime, dur: l.durationMinutes }))
);
