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

// ==================== 1. 周日 (2026-11-29) 晚间学术专注 (共 330m / 5.5h) ====================

const sunResearchTask = {
  id: 'task-research-ppt-20261129',
  categoryId: 'cat-research-advance',
  title: '任务四: 科研学习与学术PPT制作 (180分钟)',
  completed: true,
  targetMinutes: 180,
  actualMinutes: 180,
  estimatedPomodoros: 6,
  completedPomodoros: 6,
  notes: '17:00-20:00 周日傍晚至晚间连续深度专注3小时（180分钟）：开展科研核心内容研读、逻辑框架提炼与学术汇报PPT精心制作与排版。',
  createdAt: '2026-11-29T17:00:00.000+08:00',
  completedAt: '2026-11-29T20:00:00.000+08:00'
};

const sunResearchLog = {
  id: 'log-20261129-research-ppt',
  taskId: 'task-research-ppt-20261129',
  taskTitle: '任务四: 科研学习与学术PPT制作 (180分钟)',
  categoryId: 'cat-research-advance',
  categoryName: '任务四: 科研推进 (文献研读与论文写作)',
  categoryColor: '#ec4899',
  categoryIcon: 'FileText',
  startTime: '2026-11-29T17:00:00.000+08:00',
  endTime: '2026-11-29T20:00:00.000+08:00',
  durationMinutes: 180,
  mode: 'pomodoro',
  isExtra: false,
  notes: '科研学习与学术PPT制作（3小时深度专注）'
};

const sunIeltsTask = {
  id: 'task-ielts-study-20261129',
  categoryId: 'cat-ielts-research',
  title: '任务一: 英语核心词汇与综合读写学习 (90分钟)',
  completed: true,
  targetMinutes: 90,
  actualMinutes: 90,
  estimatedPomodoros: 3,
  completedPomodoros: 3,
  notes: '20:00-21:30 晚间连续专注90分钟（达成任务一日标 100%）：扎实推进英语核心词汇背写与综合读写训练。',
  createdAt: '2026-11-29T20:00:00.000+08:00',
  completedAt: '2026-11-29T21:30:00.000+08:00'
};

const sunIeltsLog = {
  id: 'log-20261129-ielts-study',
  taskId: 'task-ielts-study-20261129',
  taskTitle: '任务一: 英语核心词汇与综合读写学习 (90分钟)',
  categoryId: 'cat-ielts-research',
  categoryName: '任务一: 雅思基础突破 (200词背写 + 40句读写)',
  categoryColor: '#8b5cf6',
  categoryIcon: 'GraduationCap',
  startTime: '2026-11-29T20:00:00.000+08:00',
  endTime: '2026-11-29T21:30:00.000+08:00',
  durationMinutes: 90,
  mode: 'pomodoro',
  isExtra: false,
  notes: '晚间英语学习（90分钟，达成任务一日标 100%）'
};

const sunPolTask = {
  id: 'task-pol-ch9-13-review-20261129',
  categoryId: 'cat-politics-innovation',
  title: '任务二: 习概第九至十三章系统复习 (60分钟)',
  completed: true,
  targetMinutes: 45,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '21:30-22:30 晚间专注60分钟（达成任务二日标 133%）：系统串联复习《习概》第九章至第十三章核心理论考点与逻辑主线。',
  createdAt: '2026-11-29T21:30:00.000+08:00',
  completedAt: '2026-11-29T22:30:00.000+08:00'
};

const sunPolLog = {
  id: 'log-20261129-pol-ch9-13-review',
  taskId: 'task-pol-ch9-13-review-20261129',
  taskTitle: '任务二: 习概第九至十三章系统复习 (60分钟)',
  categoryId: 'cat-politics-innovation',
  categoryName: '任务二: 习概与双创导论',
  categoryColor: '#f59e0b',
  categoryIcon: 'BookOpen',
  startTime: '2026-11-29T21:30:00.000+08:00',
  endTime: '2026-11-29T22:30:00.000+08:00',
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '习概第9-13章系统串联复习（60分钟，达成任务二日标 133%）'
};

// ==================== 2. 周一 (2026-11-30) 下午学术冲刺 (共 260m / 4h20m) ====================

const monResearchTask = {
  id: 'task-research-ppt-20261130',
  categoryId: 'cat-research-advance',
  title: '任务四: 科研学习、PPT继续完善与综合学习任务 (120分钟)',
  completed: true,
  targetMinutes: 120,
  actualMinutes: 120,
  estimatedPomodoros: 4,
  completedPomodoros: 4,
  notes: '14:00-16:00 下午连续专注2小时（120分钟）：深化科研文献研读，持续打磨完善学术PPT内容结构并完成衔接学习任务。',
  createdAt: '2026-11-30T14:00:00.000+08:00',
  completedAt: '2026-11-30T16:00:00.000+08:00'
};

const monResearchLog = {
  id: 'log-20261130-research-ppt',
  taskId: 'task-research-ppt-20261130',
  taskTitle: '任务四: 科研学习、PPT继续完善与综合学习任务 (120分钟)',
  categoryId: 'cat-research-advance',
  categoryName: '任务四: 科研推进 (文献研读与论文写作)',
  categoryColor: '#ec4899',
  categoryIcon: 'FileText',
  startTime: '2026-11-30T14:00:00.000+08:00',
  endTime: '2026-11-30T16:00:00.000+08:00',
  durationMinutes: 120,
  mode: 'pomodoro',
  isExtra: false,
  notes: '科研学习、PPT继续完善及延伸学习任务（2小时连续专注）'
};

const monPolTask = {
  id: 'task-pol-ch14-study-20261130',
  categoryId: 'cat-politics-innovation',
  title: '任务二: 习概第十四章研学与配套练习题 (60分钟)',
  completed: true,
  targetMinutes: 45,
  actualMinutes: 60,
  estimatedPomodoros: 2,
  completedPomodoros: 2,
  notes: '16:00-17:00 下午专注60分钟（达成任务二日标 133%）：系统学习《习概》第十四章核心理论，并完成配套章节练习题实战巩固。',
  createdAt: '2026-11-30T16:00:00.000+08:00',
  completedAt: '2026-11-30T17:00:00.000+08:00'
};

const monPolLog = {
  id: 'log-20261130-pol-ch14-study',
  taskId: 'task-pol-ch14-study-20261130',
  taskTitle: '任务二: 习概第十四章研学与配套练习题 (60分钟)',
  categoryId: 'cat-politics-innovation',
  categoryName: '任务二: 习概与双创导论',
  categoryColor: '#f59e0b',
  categoryIcon: 'BookOpen',
  startTime: '2026-11-30T16:00:00.000+08:00',
  endTime: '2026-11-30T17:00:00.000+08:00',
  durationMinutes: 60,
  mode: 'pomodoro',
  isExtra: false,
  notes: '习概第14章学习与配套练习题完成（60分钟，达成任务二日标 133%）'
};

const monIeltsTask = {
  id: 'task-ielts-study-20261130',
  categoryId: 'cat-ielts-research',
  title: '任务一: 英语核心词汇与综合研学 (80分钟)',
  completed: true,
  targetMinutes: 80,
  actualMinutes: 80,
  estimatedPomodoros: 3,
  completedPomodoros: 3,
  notes: '17:00-18:20 傍晚高专注80分钟：高效推进英语词汇背写与综合阅读听力训练，巩固日常英语产出。',
  createdAt: '2026-11-30T17:00:00.000+08:00',
  completedAt: '2026-11-30T18:20:00.000+08:00'
};

const monIeltsLog = {
  id: 'log-20261130-ielts-study',
  taskId: 'task-ielts-study-20261130',
  taskTitle: '任务一: 英语核心词汇与综合研学 (80分钟)',
  categoryId: 'cat-ielts-research',
  categoryName: '任务一: 雅思基础突破 (200词背写 + 40句读写)',
  categoryColor: '#8b5cf6',
  categoryIcon: 'GraduationCap',
  startTime: '2026-11-30T17:00:00.000+08:00',
  endTime: '2026-11-30T18:20:00.000+08:00',
  durationMinutes: 80,
  mode: 'pomodoro',
  isExtra: false,
  notes: '傍晚英语学习（80分钟）'
};

[
  sunResearchTask,
  sunIeltsTask,
  sunPolTask,
  monResearchTask,
  monPolTask,
  monIeltsTask
].forEach(t => upsertById(data.tasks, t, true));

[
  sunResearchLog,
  sunIeltsLog,
  sunPolLog,
  monResearchLog,
  monPolLog,
  monIeltsLog
].forEach(l => upsertById(data.timeLogs, l, true));

// ==================== 3. 融合更新周日 (2026-11-29) 与周一 (2026-11-30) 日度复盘 ====================

data.reflections['2026-11-29'] = {
  date: '2026-11-29',
  score: 5,
  mood: '🏀📚 文武拉满 415m · 百分单挑+科研PPT3h+英语+习概9-13章',
  summary: '周日文武超强输出，全天累计高效产出达 415 分钟（6小时55分钟）！上午11:00-12:30与队友打完85分钟中等强度篮球单挑百分（消耗~750-900kcal），饮食全天核准总热量~2,685kcal、蛋白~161g(1.69g/kg)、脂肪~127g，仍稳守~365-565kcal净减脂缺口；傍晚至晚间开启5.5小时连续学术马拉松：17:00-20:00沉浸专注3小时攻克科研学习与学术PPT制作(180m)，20:00-21:30圆满达成90分钟英语学习(达成率100%)，21:30-22:30高质完成习概第9-13章系统串联复习(60m，达成率133%)！',
  achievements: [
    '任务四 (科研学习与PPT制作): 17:00-20:00 深度专注3小时完成科研研读与学术PPT制作 (180m)',
    '任务一 (英语综合突破): 20:00-21:30 晚间高专注英语学习90分钟，日标达成率 100%',
    '任务二 (习概五章大串联复习): 21:30-22:30 系统复习第9-13章核心考点与理论脉络 (60m，达成率 133%)',
    '篮球体能大战: 11:00-12:30 连续完成85分钟篮球单挑百分大战',
    '微营养素升级: 整盒小番茄补足钾元素与维生素C，协同猪蹄胶原修复肌腱'
  ]
};

data.reflections['2026-11-30'] = {
  date: '2026-11-30',
  score: 5,
  mood: '🔥🥦 知行合一 310m · 背部补课+低脂排油+科研PPT+习概14章+英语',
  summary: '周一文武知行合一、全天高效总输出达 310 分钟（5小时10分钟）！上午10:00完美执行50分钟纯背部拉类补课（高位下拉+引体5×3+20kg划船左右各5×8+平板2×60s），下肢零冲击休整；饮食严控脂肪仅~56.5g、蛋白~144g(1.52g/kg)、总热量~1,735kcal，斩获~865-965kcal高质量减脂缺口；下午自习无缝接力260分钟（4小时20分钟）：14:00-16:00继续推进科研学习、完善PPT并完成配套学习任务(120m)，16:00-17:00攻克《习概》第14章新学与练习题(60m，达成率133%)，17:00-18:20扎实完成80分钟英语学习！',
  achievements: [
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

console.log('Successfully recorded Sun (11-29) and Mon (11-30) study sessions!');
['2026-11-29', '2026-11-30'].forEach(d => {
  console.log(`=== ${d} logs ===`);
  console.log(
    data.timeLogs
      .filter(l => l.startTime && l.startTime.startsWith(d))
      .map(l => ({ id: l.id, cat: l.categoryId, title: l.taskTitle, start: l.startTime, dur: l.durationMinutes }))
  );
});
