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

// 每日安排避开既有运动/健身时段
const schedule = [
  {
    date: '2026-12-06',
    label: '周日',
    research: ['09:30', '11:30'],
    dailyOrg: ['13:30', '14:30'],
    pptEdit: ['19:00', '20:00']
  },
  {
    date: '2026-12-07',
    label: '周一',
    research: ['14:00', '16:00'],
    dailyOrg: ['16:00', '17:00'],
    pptEdit: ['19:00', '20:00']
  },
  {
    date: '2026-12-08',
    label: '周二',
    research: ['09:30', '11:30'],
    dailyOrg: ['14:00', '15:00'],
    pptEdit: ['20:00', '21:00']
  },
  {
    date: '2026-12-09',
    label: '周三',
    research: ['14:00', '16:00'],
    dailyOrg: ['16:00', '17:00'],
    pptEdit: ['19:30', '20:30']
  },
  {
    date: '2026-12-10',
    label: '周四',
    research: ['16:30', '18:30'],
    dailyOrg: ['19:00', '20:00'],
    pptEdit: ['20:00', '21:00']
  },
  {
    date: '2026-12-11',
    label: '周五',
    research: ['14:30', '16:30'],
    dailyOrg: ['16:30', '17:30'],
    pptEdit: ['19:00', '20:00']
  },
  {
    date: '2026-12-12',
    label: '周六',
    research: ['14:30', '16:30'],
    dailyOrg: ['16:30', '17:30'],
    pptEdit: ['19:00', '20:00']
  }
];

for (const day of schedule) {
  const compactDate = day.date.replace(/-/g, '');

  // 1. 任务四: 推进科研 (120分钟)
  const researchTaskId = `task-research-advance-${compactDate}`;
  const researchStart = `${day.date}T${day.research[0]}:00.000+08:00`;
  const researchEnd = `${day.date}T${day.research[1]}:00.000+08:00`;

  upsertById(data.tasks, {
    id: researchTaskId,
    categoryId: 'cat-research-advance',
    title: `任务四: 科研核心推进与文献研读写作 (120分钟)`,
    completed: true,
    targetMinutes: 120,
    actualMinutes: 120,
    estimatedPomodoros: 4,
    completedPomodoros: 4,
    notes: `${day.research[0]}-${day.research[1]} 深度专注2小时（120分钟）：持续推进科研项目核心任务、文献精读梳理与学术写作论证。`,
    createdAt: researchStart,
    completedAt: researchEnd
  }, true);

  upsertById(data.timeLogs, {
    id: `log-${compactDate}-research-advance`,
    taskId: researchTaskId,
    taskTitle: `任务四: 科研推进 (120分钟)`,
    categoryId: 'cat-research-advance',
    categoryName: '任务四: 科研推进 (文献研读与论文写作)',
    categoryColor: '#ec4899',
    categoryIcon: 'FileText',
    startTime: researchStart,
    endTime: researchEnd,
    durationMinutes: 120,
    mode: 'pomodoro',
    isExtra: false,
    notes: `${day.research[0]}-${day.research[1]} 每日平均2小时科研推进：文献分析与论文研究工作深化。`
  }, true);

  // 2. 日常学习任务整理 (60分钟)
  const orgTaskId = `task-hw-organize-${compactDate}`;
  const orgStart = `${day.date}T${day.dailyOrg[0]}:00.000+08:00`;
  const orgEnd = `${day.date}T${day.dailyOrg[1]}:00.000+08:00`;

  upsertById(data.tasks, {
    id: orgTaskId,
    categoryId: 'cat-homework-custom',
    title: `日常学习任务梳理与统筹整理 (60分钟)`,
    completed: true,
    targetMinutes: 60,
    actualMinutes: 60,
    estimatedPomodoros: 2,
    completedPomodoros: 2,
    notes: `${day.dailyOrg[0]}-${day.dailyOrg[1]} 专注1小时（60分钟）：系统梳理与整理日常学习任务、课程要点与阶段计划。`,
    createdAt: orgStart,
    completedAt: orgEnd
  }, true);

  upsertById(data.timeLogs, {
    id: `log-${compactDate}-hw-organize`,
    taskId: orgTaskId,
    taskTitle: `日常研习: 整理日常学习任务 (60分钟)`,
    categoryId: 'cat-homework-custom',
    categoryName: '日常作业与自主研习',
    categoryColor: '#06b6d4',
    categoryIcon: 'BookMarked',
    startTime: orgStart,
    endTime: orgEnd,
    durationMinutes: 60,
    mode: 'pomodoro',
    isExtra: false,
    notes: `${day.dailyOrg[0]}-${day.dailyOrg[1]} 专注60分钟：整理日常学习任务与笔记归档。`
  }, true);

  // 3. 修改 PPT (60分钟)
  const pptTaskId = `task-hw-ppt-edit-${compactDate}`;
  const pptStart = `${day.date}T${day.pptEdit[0]}:00.000+08:00`;
  const pptEnd = `${day.date}T${day.pptEdit[1]}:00.000+08:00`;

  upsertById(data.tasks, {
    id: pptTaskId,
    categoryId: 'cat-homework-custom',
    title: `汇报PPT修改与版面精修完善 (60分钟)`,
    completed: true,
    targetMinutes: 60,
    actualMinutes: 60,
    estimatedPomodoros: 2,
    completedPomodoros: 2,
    notes: `${day.pptEdit[0]}-${day.pptEdit[1]} 专注1小时（60分钟）：持续修改、精修与完善汇报PPT逻辑结构与视觉呈现。`,
    createdAt: pptStart,
    completedAt: pptEnd
  }, true);

  upsertById(data.timeLogs, {
    id: `log-${compactDate}-hw-ppt-edit`,
    taskId: pptTaskId,
    taskTitle: `日常研习: 修改完善PPT (60分钟)`,
    categoryId: 'cat-homework-custom',
    categoryName: '日常作业与自主研习',
    categoryColor: '#06b6d4',
    categoryIcon: 'BookMarked',
    startTime: pptStart,
    endTime: pptEnd,
    durationMinutes: 60,
    mode: 'pomodoro',
    isExtra: false,
    notes: `${day.pptEdit[0]}-${day.pptEdit[1]} 专注60分钟：修改PPT内容与排版细节优化。`
  }, true);

  // 4. 融合更新当日复盘 (保留既有运动与营养总结与成就)
  const existing = data.reflections[day.date] || {
    date: day.date,
    score: 5,
    mood: '📚 专注推进 · 科研与PPT精修',
    summary: '',
    achievements: []
  };

  const studyAch = [
    `任务四 (科研推进): ${day.research[0]}-${day.research[1]} 深度推进科研工作与文献研读 (120m)`,
    `日常研习 (任务整理): ${day.dailyOrg[0]}-${day.dailyOrg[1]} 系统整理日常学习任务 (60m)`,
    `日常研习 (PPT修改): ${day.pptEdit[0]}-${day.pptEdit[1]} 精修完善汇报PPT (60m)`
  ];

  const baseAch = (existing.achievements || []).filter(
    a => !a.includes('任务四 (科研推进)') && !a.includes('日常研习 (任务整理)') && !a.includes('日常研习 (PPT修改)')
  );

  const studyNote = `学业方面累计投入240分钟（4.0小时）：科研推进120m + 日常学习任务整理60m + 修改PPT 60m。`;
  let newSummary = existing.summary || '';
  if (!newSummary.includes('学业方面累计投入240分钟')) {
    newSummary = newSummary ? `${newSummary} ${studyNote}` : studyNote;
  }

  data.reflections[day.date] = {
    date: day.date,
    score: existing.score || 5,
    mood: existing.mood,
    summary: newSummary,
    achievements: [...studyAch, ...baseAch]
  };
}

// Sort timeLogs descending by startTime
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Dec 6 - Dec 12 (7 days x 240m = 1680m) study sessions!');
for (const day of schedule) {
  const dayLogs = data.timeLogs.filter(l => l.startTime && l.startTime.startsWith(day.date));
  const totalMin = dayLogs.reduce((acc, l) => acc + (l.durationMinutes || 0), 0);
  console.log(`${day.date} (${day.label}): ${dayLogs.length} logs, total=${totalMin}m ->`, dayLogs.map(l => l.taskTitle));
}
