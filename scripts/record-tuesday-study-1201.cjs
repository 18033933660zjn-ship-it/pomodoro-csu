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

// ==================== 周二 (2026-12-01) 学术专注记录 (共 200m / 3h20m) ====================

// 1. 10:00 - 11:30 (90m): 习概第15章学习与练习题完成
const polCh15Task = {
  id: 'task-pol-ch15-study-20261201',
  categoryId: 'cat-politics-innovation',
  title: '任务二: 习概第十五章深入研学与配套练习题 (90分钟)',
  completed: true,
  targetMinutes: 45,
  actualMinutes: 90,
  estimatedPomodoros: 2,
  completedPomodoros: 3,
  notes: '10:00-11:30 早间连续专注90分钟（达成任务二日标 200%）：系统研读《习概》第十五章核心理论考点，梳理重要命题并高质量完成配套练习题实战巩固。',
  createdAt: '2026-12-01T10:00:00.000+08:00',
  completedAt: '2026-12-01T11:30:00.000+08:00'
};

const polCh15Log = {
  id: 'log-20261201-pol-ch15-study',
  taskId: 'task-pol-ch15-study-20261201',
  taskTitle: '任务二: 习概第十五章研学与配套练习题 (90分钟)',
  categoryId: 'cat-politics-innovation',
  categoryName: '任务二: 习概与双创导论',
  categoryColor: '#f59e0b',
  categoryIcon: 'BookOpen',
  startTime: '2026-12-01T10:00:00.000+08:00',
  endTime: '2026-12-01T11:30:00.000+08:00',
  durationMinutes: 90,
  mode: 'pomodoro',
  isExtra: false,
  notes: '10:00-11:30 习概第15章深入学习与配套练习题完成（90分钟，达成任务二日标 200%）'
};

// 2. 14:00 - 15:20 (80m): 日常作业与自主研习
const hwTask = {
  id: 'task-hw-study-20261201',
  categoryId: 'cat-homework-custom',
  title: '日常作业与自主研习攻坚完成 (80分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 80,
  estimatedPomodoros: 2,
  completedPomodoros: 3,
  notes: '14:00-15:20 下午连续专注80分钟（达成日常作业日标 133%）：高效完成日常专业课程作业与自主专题研习任务。',
  createdAt: '2026-12-01T14:00:00.000+08:00',
  completedAt: '2026-12-01T15:20:00.000+08:00'
};

const hwLog = {
  id: 'log-20261201-hw-study',
  taskId: 'task-hw-study-20261201',
  taskTitle: '日常作业与自主研习完成 (80分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: '2026-12-01T14:00:00.000+08:00',
  endTime: '2026-12-01T15:20:00.000+08:00',
  durationMinutes: 80,
  mode: 'pomodoro',
  isExtra: false,
  notes: '14:00-15:20 高质量完成日常作业与自主研习（80分钟，达成日标 133%）'
};

// 3. 15:20 - 15:50 (30m): 阅读英文文献
const litTask = {
  id: 'task-research-lit-20261201',
  categoryId: 'cat-research-advance',
  title: '任务四: 英文学术文献精读与前沿研析 (30分钟)',
  completed: true,
  targetMinutes: 30,
  actualMinutes: 30,
  estimatedPomodoros: 1,
  completedPomodoros: 1,
  notes: '15:20-15:50 下午专注30分钟：沉浸精读英文前沿专业文献，提炼核心研究论点与实验设计方法，同步强化科研阅读与学术英语思维。',
  createdAt: '2026-12-01T15:20:00.000+08:00',
  completedAt: '2026-12-01T15:50:00.000+08:00'
};

const litLog = {
  id: 'log-20261201-research-lit',
  taskId: 'task-research-lit-20261201',
  taskTitle: '任务四: 英文学术文献阅读精析 (30分钟)',
  categoryId: 'cat-research-advance',
  categoryName: '任务四: 科研推进 (文献研读与论文写作)',
  categoryColor: '#ec4899',
  categoryIcon: 'FileText',
  startTime: '2026-12-01T15:20:00.000+08:00',
  endTime: '2026-12-01T15:50:00.000+08:00',
  durationMinutes: 30,
  mode: 'pomodoro',
  isExtra: false,
  notes: '15:20-15:50 英文学术文献精读与核心观点梳理（30分钟，科研与学术英语双促进）'
};

[polCh15Task, hwTask, litTask].forEach(t => upsertById(data.tasks, t, true));
[polCh15Log, hwLog, litLog].forEach(l => upsertById(data.timeLogs, l, true));

// 融合更新周二 (2026-12-01) 日度复盘（完整保留运动与营养记录）
data.reflections['2026-12-01'] = {
  date: '2026-12-01',
  score: 5,
  mood: '🏀📚 文武双全 290m · 习概15章+作业+英文文献+90m篮球+80g蛋白封神盘',
  summary: '周二全天学业专注 200 分钟（3小时20分）+ 篮球训练 90 分钟，总高效产出达 290 分钟（4小时50分）！上午10:00-11:30专注90m攻克《习概》第15章并完成配套练习题（日标达成率200%）；下午14:00-15:20专注80m完成日常作业与自主研习（达成率133%），15:20-15:50紧接着精读30m英文学术文献；随后完成90分钟中等强度篮球投篮对抗训练(消耗~700kcal)。饮食方面早4蛋白1蛋黄，午间食堂打出顶级80g蛋白四格盘(+2鱼油+5g肌酸)，晚间聚餐仍全天保持~158g蛋白(1.66g/kg)与~635-835kcal减脂缺口！',
  achievements: [
    '任务二 (习概第15章通关): 10:00-11:30 深入学习习概第15章并完成配套练习题 (90m，日标达成率 200%)',
    '日常作业与自主研习: 14:00-15:20 高质量完成日常作业与自主研习 (80m，日标达成率 133%)',
    '任务四 (英文文献精读): 15:20-15:50 沉浸阅读英文学术文献与方法梳理 (30m)',
    '篮球对抗训练: 下午完成 90 分钟中等强度投篮与对抗训练',
    '食堂选菜天花板: 午餐彻底避开高脂肥肉炸物，一盘吃出约80g纯优质蛋白',
    '社交控卡智慧: 早轻晚放策略，聚餐吃爽的同时仍保持~635-835kcal减脂缺口'
  ]
};

// 按开始时间倒序排列
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Tuesday (2026-12-01) study sessions!');
console.log('=== 2026-12-01 logs ===');
console.log(
  data.timeLogs
    .filter(l => l.startTime && l.startTime.startsWith('2026-12-01'))
    .map(l => ({ id: l.id, cat: l.categoryId, title: l.taskTitle, start: l.startTime, end: l.endTime, dur: l.durationMinutes }))
);
