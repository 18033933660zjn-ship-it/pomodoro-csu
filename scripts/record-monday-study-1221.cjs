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

const date = '2026-12-21';
const compactDate = '20261221';

// 15:00 - 17:00 (120m): 日常学习和工作安排
const task = {
  id: `task-hw-work-${compactDate}`,
  categoryId: 'cat-homework-custom',
  title: '日常研习: 下午日常学习与工作事务安排 (120分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 120,
  estimatedPomodoros: 2,
  completedPomodoros: 4,
  notes: '15:00-17:00 下午连续专注2小时（120分钟，日标达成率 200%）：系统推进日常学习任务整理与近期工作事务统筹安排。',
  createdAt: `${date}T15:00:00.000+08:00`,
  completedAt: `${date}T17:00:00.000+08:00`
};

const log = {
  id: `log-${compactDate}-hw-work`,
  taskId: task.id,
  taskTitle: '日常研习: 下午日常学习与工作安排 (120分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: `${date}T15:00:00.000+08:00`,
  endTime: `${date}T17:00:00.000+08:00`,
  durationMinutes: 120,
  mode: 'pomodoro',
  isExtra: false,
  notes: '15:00-17:00 下午专注2小时（日标达成率 200%）：集中完成日常学习整理与工作安排推进。'
};

upsertById(data.tasks, task, true);
upsertById(data.timeLogs, log, true);

// 融合更新周一 (2026-12-21) 日度复盘
const existing = data.reflections[date] || { date, score: 5, mood: '', summary: '', achievements: [] };
const studyAch = '日常研习 (学习与工作安排): 15:00-17:00 下午专注推进日常学习与工作安排 (120m，日标达成率 200%)';
const baseAch = (existing.achievements || []).filter(a => !a.includes('日常研习 (学习与工作安排)'));
const studyNote = '下午15:00-17:00专注投入120分钟完成日常学习与工作安排（达成日标200%）。';

let newSummary = existing.summary || '';
if (!newSummary.includes('15:00-17:00专注投入120分钟')) {
  newSummary = newSummary ? `${newSummary} ${studyNote}` : studyNote;
}

data.reflections[date] = {
  date,
  score: existing.score || 5,
  mood: '⚽📚 赛前休整 × 120m日常学习工作安排 · 163g蛋白闭环',
  summary: newSummary,
  achievements: [studyAch, ...baseAch]
};

// Sort timeLogs descending by startTime
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Monday (2026-12-21) 15:00-17:00 study & work session!');
console.log(
  data.timeLogs
    .filter(l => l.startTime && l.startTime.startsWith(date))
    .map(l => ({ id: l.id, cat: l.categoryId, title: l.taskTitle, start: l.startTime, end: l.endTime, dur: l.durationMinutes }))
);
