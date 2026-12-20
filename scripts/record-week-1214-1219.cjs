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

// 避开每日既有训练时段，安排下午90分钟整理日常学习
const schedule = [
  { date: '2026-12-14', label: '周一', start: '14:30', end: '16:00' },
  { date: '2026-12-15', label: '周二', start: '14:00', end: '15:30' },
  { date: '2026-12-16', label: '周三', start: '14:30', end: '16:00' },
  { date: '2026-12-17', label: '周四', start: '14:00', end: '15:30' },
  { date: '2026-12-18', label: '周五', start: '13:00', end: '14:30' },
  { date: '2026-12-19', label: '周六', start: '15:00', end: '16:30' }
];

for (const day of schedule) {
  const compactDate = day.date.replace(/-/g, '');
  const startTime = `${day.date}T${day.start}:00.000+08:00`;
  const endTime = `${day.date}T${day.end}:00.000+08:00`;
  const taskId = `task-hw-daily-study-${compactDate}`;

  upsertById(data.tasks, {
    id: taskId,
    categoryId: 'cat-homework-custom',
    title: '日常研习: 下午整理日常学习与笔记归档 (90分钟)',
    completed: true,
    targetMinutes: 60,
    actualMinutes: 90,
    estimatedPomodoros: 2,
    completedPomodoros: 3,
    notes: `${day.start}-${day.end} 下午专注90分钟（1.5小时，日标达成率 150%）：系统梳理、整理日常学习任务、课堂笔记与阶段复盘归档。`,
    createdAt: startTime,
    completedAt: endTime
  }, true);

  upsertById(data.timeLogs, {
    id: `log-${compactDate}-hw-daily-study`,
    taskId,
    taskTitle: '日常研习: 下午整理日常学习 (90分钟)',
    categoryId: 'cat-homework-custom',
    categoryName: '日常作业与自主研习',
    categoryColor: '#06b6d4',
    categoryIcon: 'BookMarked',
    startTime,
    endTime,
    durationMinutes: 90,
    mode: 'pomodoro',
    isExtra: false,
    notes: `${day.start}-${day.end} 下午专注90分钟：整理日常学习内容、梳理任务清单与知识归档。`
  }, true);

  const existing = data.reflections[day.date] || {
    date: day.date,
    score: 5,
    mood: '📚 下午90m整理日常学习',
    summary: '',
    achievements: []
  };

  const achLine = `日常研习 (整理日常学习): ${day.start}-${day.end} 下午专注整理日常学习与笔记归档 (90m，日标达成率 150%)`;
  const baseAch = (existing.achievements || []).filter(a => !a.includes('日常研习 (整理日常学习)'));

  const studyNote = `学业方面下午投入90分钟整理日常学习（达成日标150%）。`;
  let newSummary = existing.summary || '';
  if (!newSummary.includes('下午投入90分钟整理日常学习')) {
    newSummary = newSummary ? `${newSummary} ${studyNote}` : studyNote;
  }

  data.reflections[day.date] = {
    date: day.date,
    score: existing.score || 5,
    mood: existing.mood,
    summary: newSummary,
    achievements: [achLine, ...baseAch]
  };
}

// Sort timeLogs descending by startTime
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Dec 14 - Dec 19 (6 days x 90m = 540m) daily study organization!');
for (const day of schedule) {
  const dayLogs = data.timeLogs.filter(l => l.startTime && l.startTime.startsWith(day.date));
  const totalMin = dayLogs.reduce((acc, l) => acc + (l.durationMinutes || 0), 0);
  console.log(`${day.date} (${day.label}): ${dayLogs.length} logs, total=${totalMin}m ->`, dayLogs.map(l => `${l.taskTitle} [${l.startTime.slice(11,16)}-${l.endTime.slice(11,16)}]`));
}
