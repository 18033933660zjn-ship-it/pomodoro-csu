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

// ==================== 周四 (2026-12-03) 三段已完成学业记录 (共 210m / 3h30m) ====================

// 1. 08:00 - 09:30 (90m): 思想汇报撰写
const thoughtReportTask = {
  id: 'task-thought-report-20261203',
  categoryId: 'cat-homework-custom',
  title: '日常研习: 思想汇报撰写完成 (90分钟)',
  completed: true,
  targetMinutes: 90,
  actualMinutes: 90,
  estimatedPomodoros: 3,
  completedPomodoros: 3,
  notes: '08:00-09:30 早间连续专注90分钟（达成日常研习日标 150%）：结合近期《习概》系统学习与个人实际感悟，高质量完成思想汇报全文撰写与修改。',
  createdAt: '2026-12-03T08:00:00.000+08:00',
  completedAt: '2026-12-03T09:30:00.000+08:00'
};

const thoughtReportLog = {
  id: 'log-20261203-thought-report',
  taskId: 'task-thought-report-20261203',
  taskTitle: '日常研习: 思想汇报撰写完成 (90分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: '2026-12-03T08:00:00.000+08:00',
  endTime: '2026-12-03T09:30:00.000+08:00',
  durationMinutes: 90,
  mode: 'pomodoro',
  isExtra: false,
  notes: '08:00-09:30 早间专注90分钟：认真完成思想汇报撰写与思想总结提升。'
};

// 2. 14:30 - 15:30 (60m): 习概第十七章学习与练习题完成
const polCh17Task = {
  id: 'task-pol-ch17-study-20261203',
  categoryId: 'cat-politics-innovation',
  title: '任务二: 习概第十七章研学与对应练习题 (60分钟)',
  completed: true,
  targetMinutes: 45,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '14:30-15:30 下午专注60分钟（达成任务二日标 133%）：系统学习《习概》第十七章核心理论体系，梳理关键考点并高质量完成对应章节练习题。',
  createdAt: '2026-12-03T14:30:00.000+08:00',
  completedAt: '2026-12-03T15:30:00.000+08:00'
};

const polCh17Log = {
  id: 'log-20261203-pol-ch17-study',
  taskId: 'task-pol-ch17-study-20261203',
  taskTitle: '任务二: 习概第十七章研学与配套练习题 (60分钟)',
  categoryId: 'cat-politics-innovation',
  categoryName: '任务二: 习概与双创导论',
  categoryColor: '#f59e0b',
  categoryIcon: 'BookOpen',
  startTime: '2026-12-03T14:30:00.000+08:00',
  endTime: '2026-12-03T15:30:00.000+08:00',
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '14:30-15:30 习概第17章深入学习与对应练习题完成（60分钟，达成任务二日标 133%）'
};

// 3. 19:00 - 20:00 (60m): 日常工作和PPT优化与完善
const pptWorkTask = {
  id: 'task-hw-ppt-polish-20261203',
  categoryId: 'cat-homework-custom',
  title: '日常工作与PPT排版优化完善 (60分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '19:00-20:00 晚间专注60分钟：系统推进日常学习事务整理，对汇报PPT内容结构、逻辑表达与版面细节进行全面优化和完善。',
  createdAt: '2026-12-03T19:00:00.000+08:00',
  completedAt: '2026-12-03T20:00:00.000+08:00'
};

const pptWorkLog = {
  id: 'log-20261203-hw-ppt-polish',
  taskId: 'task-hw-ppt-polish-20261203',
  taskTitle: '日常工作与PPT优化完善 (60分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: '2026-12-03T19:00:00.000+08:00',
  endTime: '2026-12-03T20:00:00.000+08:00',
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '19:00-20:00 晚间专注1小时：完成日常工作处理及PPT精修优化与完善。'
};

[thoughtReportTask, polCh17Task, pptWorkTask].forEach(t => upsertById(data.tasks, t, true));
[thoughtReportLog, polCh17Log, pptWorkLog].forEach(l => upsertById(data.timeLogs, l, true));

// 融合更新周四 (2026-12-03) 日度复盘（完整保留双球场运动与196g蛋白记录）
data.reflections['2026-12-03'] = {
  date: '2026-12-03',
  score: 5,
  mood: '🏸🏀📚 文武全满 350m · 思想汇报+习概17章+PPT+140m双场×196g蛋白',
  summary: '周四文武双线高效拉满！学术专注 210 分钟（3小时30分）+ 双球场实战 140 分钟，全天总高效产出达 350 分钟（5小时50分）！学业方面：早08:00-09:30完成思想汇报撰写(90m)，下午14:30-15:30攻克《习概》第17章及配套练习题(60m，达成率133%)，晚19:00-20:00完成日常工作与PPT优化完善(60m)。体能与营养方面：上午羽毛球双打60m+下午篮球对抗80m（TDEE~3,260kcal），全天摄入~196g蛋白(2.06g/kg)、总热量~2,540kcal，稳斩~640-800kcal减脂缺口！',
  achievements: [
    '日常研习 (思想汇报): 08:00-09:30 高质量完成思想汇报正文撰写 (90m)',
    '任务二 (习概第17章通关): 14:30-15:30 学习习概第17章并完成对应练习题 (60m，日标达成率 133%)',
    '日常工作与PPT完善: 19:00-20:00 对日常工作和PPT进行优化完善 (60m)',
    '羽毛球双打: 10:00-11:00 完成60分钟中等强度双打对抗',
    '篮球专项: 16:00-17:20 完成80分钟中等强度控球与对抗练习',
    '高蛋白闭环: 全天蛋白高达~196g(2.06g/kg)，钙与VD3协同补充，稳守~720kcal减脂缺口'
  ]
};

// Sort timeLogs descending by startTime
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Thursday (2026-12-03) study sessions!');
console.log('=== 2026-12-03 timeLogs ===');
console.log(
  data.timeLogs
    .filter(l => l.startTime && l.startTime.startsWith('2026-12-03'))
    .map(l => ({ id: l.id, cat: l.categoryId, title: l.taskTitle, start: l.startTime, end: l.endTime, dur: l.durationMinutes }))
);
