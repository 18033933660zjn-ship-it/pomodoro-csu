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

// ==================== 1. 周三 (2026-12-02) 已完成四段学术专注 (共 240m / 4.0h) ====================

// 1.1 10:30 - 11:30 (60m): 日常任务的统筹和安排
const hwPlanTask = {
  id: 'task-hw-plan-20261202',
  categoryId: 'cat-homework-custom',
  title: '日常任务统筹与全周期学业规划安排 (60分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '10:30-11:30 早上专注60分钟（日常任务日标达成率 100%）：系统梳理近期各科学习进度，统筹规划日常学习任务优先级与时间区块分配。',
  createdAt: '2026-12-02T10:30:00.000+08:00',
  completedAt: '2026-12-02T11:30:00.000+08:00'
};

const hwPlanLog = {
  id: 'log-20261202-hw-plan',
  taskId: 'task-hw-plan-20261202',
  taskTitle: '日常任务统筹与学业规划安排 (60分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: '2026-12-02T10:30:00.000+08:00',
  endTime: '2026-12-02T11:30:00.000+08:00',
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '10:30-11:30 早间专注1小时：完成日常任务的统筹梳理与阶段计划安排。'
};

// 1.2 15:00 - 16:00 (60m): 科研工作和PPT制作的安排
const researchPptTask = {
  id: 'task-research-ppt-20261202',
  categoryId: 'cat-research-advance',
  title: '任务四: 科研工作推进与学术PPT制作安排 (60分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '15:00-16:00 下午专注60分钟：梳理科研核心工作节点，规划并落实学术PPT框架设计、页面编排与内容要点搭建。',
  createdAt: '2026-12-02T15:00:00.000+08:00',
  completedAt: '2026-12-02T16:00:00.000+08:00'
};

const researchPptLog = {
  id: 'log-20261202-research-ppt',
  taskId: 'task-research-ppt-20261202',
  taskTitle: '任务四: 科研工作与PPT制作规划推进 (60分钟)',
  categoryId: 'cat-research-advance',
  categoryName: '任务四: 科研推进 (文献研读与论文写作)',
  categoryColor: '#ec4899',
  categoryIcon: 'FileText',
  startTime: '2026-12-02T15:00:00.000+08:00',
  endTime: '2026-12-02T16:00:00.000+08:00',
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '15:00-16:00 下午专注1小时：完成科研工作梳理与PPT制作结构安排及推进。'
};

// 1.3 16:30 - 17:30 (60m): 习概第十六章学习和练习题完成
const polCh16Task = {
  id: 'task-pol-ch16-study-20261202',
  categoryId: 'cat-politics-innovation',
  title: '任务二: 习概第十六章深入研学与配套练习题 (60分钟)',
  completed: true,
  targetMinutes: 45,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '16:30-17:30 下午专注60分钟（达成任务二日标 133%）：系统学习《习概》第十六章核心理论，梳理重大观点并高质量完成配套练习题巩固。',
  createdAt: '2026-12-02T16:30:00.000+08:00',
  completedAt: '2026-12-02T17:30:00.000+08:00'
};

const polCh16Log = {
  id: 'log-20261202-pol-ch16-study',
  taskId: 'task-pol-ch16-study-20261202',
  taskTitle: '任务二: 习概第十六章研学与配套练习题 (60分钟)',
  categoryId: 'cat-politics-innovation',
  categoryName: '任务二: 习概与双创导论',
  categoryColor: '#f59e0b',
  categoryIcon: 'BookOpen',
  startTime: '2026-12-02T16:30:00.000+08:00',
  endTime: '2026-12-02T17:30:00.000+08:00',
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '16:30-17:30 习概第16章深入学习与配套练习题完成（60分钟，达成任务二日标 133%）'
};

// 1.4 17:30 - 18:30 (60m): 英语视频学习
const ieltsVideoTask = {
  id: 'task-ielts-video-20261202',
  categoryId: 'cat-ielts-research',
  title: '任务一: 英语原声视频精听与语感学习 (60分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '17:30-18:30 傍晚专注60分钟：观看优质英文视频进行听力磨耳朵与地道表达积累，巩固英语视听理解与学术语感。',
  createdAt: '2026-12-02T17:30:00.000+08:00',
  completedAt: '2026-12-02T18:30:00.000+08:00'
};

const ieltsVideoLog = {
  id: 'log-20261202-ielts-video',
  taskId: 'task-ielts-video-20261202',
  taskTitle: '任务一: 英语视频精听与语感学习 (60分钟)',
  categoryId: 'cat-ielts-research',
  categoryName: '任务一: 雅思基础突破 (200词背写 + 40句读写)',
  categoryColor: '#8b5cf6',
  categoryIcon: 'GraduationCap',
  startTime: '2026-12-02T17:30:00.000+08:00',
  endTime: '2026-12-02T18:30:00.000+08:00',
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '17:30-18:30 傍晚专注1小时：开展英语原声视频沉浸精听与口语语料积累。'
};

// ==================== 2. 今晚待办计划 (21:20 - 22:30, 70m · 尚未执行故暂不计入timeLogs) ====================
const eveningPptPlanTask = {
  id: 'task-ppt-polish-plan-20261202',
  categoryId: 'cat-research-advance',
  title: '晚间计划 (21:20-22:30): 学习任务PPT完善与排版优化',
  completed: false,
  targetMinutes: 70,
  actualMinutes: 0,
  estimatedPomodoros: 3,
  completedPomodoros: 0,
  dueDate: '2026-12-02 22:30',
  notes: '计划今日 21:20-22:30（70分钟）对下午及近期学习任务PPT进行深度完善、逻辑精修与视觉排版优化；完成后点击「记完成」或告知即可入账学时。',
  createdAt: '2026-12-02T21:15:00.000+08:00'
};

[hwPlanTask, researchPptTask, polCh16Task, ieltsVideoTask, eveningPptPlanTask].forEach(t =>
  upsertById(data.tasks, t, true)
);

[hwPlanLog, researchPptLog, polCh16Log, ieltsVideoLog].forEach(l =>
  upsertById(data.timeLogs, l, true)
);

// ==================== 3. 融合更新周三 (2026-12-02) 日度复盘 ====================
data.reflections['2026-12-02'] = {
  date: '2026-12-02',
  score: 5,
  mood: '🏊‍♂️📚 740m蝶泳排油 + 240m四线学术稳推（晚间PPT优化待启）',
  summary: '周三文武高效并行，截止目前已完成运动 40m + 学术专注 240m（4.0小时），总产出 280 分钟！早间08:30完成740m混合泳（首加40m蝶泳，40m），全天低脂鱼肉排油出色（脂肪仅~64.5g，稳守~440-540kcal缺口）。学业方面：10:30-11:30完成日常任务统筹安排(60m)，15:00-16:00推进科研工作与PPT制作安排(60m)，16:30-17:30攻克《习概》第16章及配套练习(60m，达成率133%)，17:30-18:30完成英语视频沉浸学习(60m)；21:20-22:30学习任务PPT完善优化已列入待办计划（70m）。',
  achievements: [
    '日常任务统筹: 10:30-11:30 系统统筹与规划日常学习任务安排 (60m，日标达成率 100%)',
    '任务四 (科研与PPT安排): 15:00-16:00 完成科研工作与学术PPT制作安排推进 (60m)',
    '任务二 (习概第16章通关): 16:30-17:30 学习习概第16章并完成配套练习题 (60m，日标达成率 133%)',
    '任务一 (英语视频精听): 17:30-18:30 观看英文原声视频强化听力与语感输入 (60m)',
    '泳姿新突破: 08:30-09:10 完成 600m蛙泳 + 100m自由泳 + 40m蝶泳 (740m)',
    '顶级鱼肉排油: 晚餐大量巴沙鱼/清蒸鱼+白切鸡+南瓜花菜，全天脂肪精准压至~64.5g'
  ]
};

// Sort timeLogs descending by startTime
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Wednesday (2026-12-02) completed sessions & planned PPT task!');
console.log('=== 2026-12-02 timeLogs ===');
console.log(
  data.timeLogs
    .filter(l => l.startTime && l.startTime.startsWith('2026-12-02'))
    .map(l => ({ id: l.id, cat: l.categoryId, title: l.taskTitle, start: l.startTime, end: l.endTime, dur: l.durationMinutes }))
);
console.log('=== 2026-12-02 pending tasks ===');
console.log(
  data.tasks
    .filter(t => !t.completed && t.createdAt && t.createdAt.startsWith('2026-12-02'))
    .map(t => ({ id: t.id, cat: t.categoryId, title: t.title, targetMinutes: t.targetMinutes, dueDate: t.dueDate }))
);
