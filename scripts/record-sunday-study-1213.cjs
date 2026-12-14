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

const date = '2026-12-13';
const compactDate = '20261213';

// 1. 14:30 - 16:30 (120m): 推进科研
const researchTask = {
  id: `task-research-advance-${compactDate}`,
  categoryId: 'cat-research-advance',
  title: '任务四: 科研核心推进与文献研读写作 (120分钟)',
  completed: true,
  targetMinutes: 120,
  actualMinutes: 120,
  estimatedPomodoros: 4,
  completedPomodoros: 4,
  notes: '14:30-16:30 下午深度专注2小时（120分钟）：持续推进科研项目核心任务、文献精读梳理与学术写作论证。',
  createdAt: `${date}T14:30:00.000+08:00`,
  completedAt: `${date}T16:30:00.000+08:00`
};

const researchLog = {
  id: `log-${compactDate}-research-advance`,
  taskId: researchTask.id,
  taskTitle: '任务四: 科研推进 (120分钟)',
  categoryId: 'cat-research-advance',
  categoryName: '任务四: 科研推进 (文献研读与论文写作)',
  categoryColor: '#ec4899',
  categoryIcon: 'FileText',
  startTime: `${date}T14:30:00.000+08:00`,
  endTime: `${date}T16:30:00.000+08:00`,
  durationMinutes: 120,
  mode: 'pomodoro',
  isExtra: false,
  notes: '14:30-16:30 专注2小时科研推进：文献分析与论文研究工作深化。'
};

// 2. 16:30 - 17:30 (60m): 整理日常学习任务
const orgTask = {
  id: `task-hw-organize-${compactDate}`,
  categoryId: 'cat-homework-custom',
  title: '日常学习任务梳理与统筹整理 (60分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '16:30-17:30 下午专注1小时（60分钟）：系统梳理与整理日常学习任务、课程要点与阶段计划。',
  createdAt: `${date}T16:30:00.000+08:00`,
  completedAt: `${date}T17:30:00.000+08:00`
};

const orgLog = {
  id: `log-${compactDate}-hw-organize`,
  taskId: orgTask.id,
  taskTitle: '日常研习: 整理日常学习任务 (60分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: `${date}T16:30:00.000+08:00`,
  endTime: `${date}T17:30:00.000+08:00`,
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '16:30-17:30 专注60分钟：整理日常学习任务与笔记归档。'
};

// 3. 19:00 - 20:00 (60m): 修改PPT
const pptTask = {
  id: `task-hw-ppt-edit-${compactDate}`,
  categoryId: 'cat-homework-custom',
  title: '汇报PPT修改与版面精修完善 (60分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '19:00-20:00 晚间专注1小时（60分钟）：持续修改、精修与完善汇报PPT逻辑结构与视觉呈现。',
  createdAt: `${date}T19:00:00.000+08:00`,
  completedAt: `${date}T20:00:00.000+08:00`
};

const pptLog = {
  id: `log-${compactDate}-hw-ppt-edit`,
  taskId: pptTask.id,
  taskTitle: '日常研习: 修改完善PPT (60分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: `${date}T19:00:00.000+08:00`,
  endTime: `${date}T20:00:00.000+08:00`,
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '19:00-20:00 专注60分钟：修改PPT内容与排版细节优化。'
};

[researchTask, orgTask, pptTask].forEach(t => upsertById(data.tasks, t, true));
[researchLog, orgLog, pptLog].forEach(l => upsertById(data.timeLogs, l, true));

// 4. 融合更新周日 (2026-12-13) 日度复盘
const existing = data.reflections[date] || { date, score: 5, mood: '', summary: '', achievements: [] };
const studyAch = [
  '任务四 (科研推进): 14:30-16:30 深度推进科研工作与文献研读 (120m)',
  '日常研习 (任务整理): 16:30-17:30 系统整理日常学习任务 (60m)',
  '日常研习 (PPT修改): 19:00-20:00 精修完善汇报PPT (60m)'
];
const baseAch = (existing.achievements || []).filter(
  a => !a.includes('任务四 (科研推进)') && !a.includes('日常研习 (任务整理)') && !a.includes('日常研习 (PPT修改)')
);
const studyNote = '学业方面累计专注240分钟（4.0小时）：科研推进120m + 整理日常学习任务60m + 修改PPT 60m。';
let newSummary = existing.summary || '';
if (!newSummary.includes('学业方面累计专注240分钟')) {
  newSummary = newSummary ? `${newSummary} ${studyNote}` : studyNote;
}

data.reflections[date] = {
  date,
  score: 5,
  mood: '🍜📚 周日体能休整 × 240m学术推进（科研2h+任务整理1h+PPT1h）',
  summary: newSummary,
  achievements: [...studyAch, ...baseAch]
};

// Sort timeLogs descending by startTime
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Sunday (2026-12-13) 240m study sessions!');
console.log(
  data.timeLogs
    .filter(l => l.startTime && l.startTime.startsWith(date))
    .map(l => ({ id: l.id, cat: l.categoryId, title: l.taskTitle, start: l.startTime, end: l.endTime, dur: l.durationMinutes }))
);
