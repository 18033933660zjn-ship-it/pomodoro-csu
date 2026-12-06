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

// ==================== 1. 周五 (2026-12-04) 16:30-18:30 (120m): 日常工作完成 ====================
const friWorkTask = {
  id: 'task-hw-work-20261204',
  categoryId: 'cat-homework-custom',
  title: '日常作业与工作事务统筹完成 (120分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 120,
  estimatedPomodoros: 2,
  completedPomodoros: 4,
  notes: '16:30-18:30 下午至傍晚连续专注2小时（120分钟，日标达成率 200%）：系统处理并完成各项日常学习与工作事务。',
  createdAt: '2026-12-04T16:30:00.000+08:00',
  completedAt: '2026-12-04T18:30:00.000+08:00'
};

const friWorkLog = {
  id: 'log-20261204-hw-work',
  taskId: 'task-hw-work-20261204',
  taskTitle: '日常工作事务集中完成 (120分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: '2026-12-04T16:30:00.000+08:00',
  endTime: '2026-12-04T18:30:00.000+08:00',
  durationMinutes: 120,
  mode: 'pomodoro',
  isExtra: false,
  notes: '16:30-18:30 专注2小时（日标达成率 200%）：高效处理并完成日常工作与事务。'
};

// ==================== 2. 周六 (2026-12-05) 18:00-22:00 (240m): 日常工作、PPT/演讲稿完善及入党志愿书填写 ====================
const satWorkTask = {
  id: 'task-hw-work-party-20261205',
  categoryId: 'cat-homework-custom',
  title: '日常工作、PPT与演讲稿完善及入党志愿书填写 (240分钟)',
  completed: true,
  targetMinutes: 60,
  actualMinutes: 240,
  estimatedPomodoros: 2,
  completedPomodoros: 8,
  notes: '18:00-22:00 晚间连续高专注4小时（240分钟，日标达成率 400%）：全面梳理并解决日常工作与琐事，重点对汇报PPT与配套演讲稿进行深度精修完善，同时认真庄重完成《入党志愿书》填写。',
  createdAt: '2026-12-05T18:00:00.000+08:00',
  completedAt: '2026-12-05T22:00:00.000+08:00'
};

const satWorkLog = {
  id: 'log-20261205-hw-work-party',
  taskId: 'task-hw-work-party-20261205',
  taskTitle: '日常工作、PPT/演讲稿完善与入党志愿书填写 (240分钟)',
  categoryId: 'cat-homework-custom',
  categoryName: '日常作业与自主研习',
  categoryColor: '#06b6d4',
  categoryIcon: 'BookMarked',
  startTime: '2026-12-05T18:00:00.000+08:00',
  endTime: '2026-12-05T22:00:00.000+08:00',
  durationMinutes: 240,
  mode: 'pomodoro',
  isExtra: false,
  notes: '18:00-22:00 晚间专注4小时（240分钟，日标达成率 400%）：完成日常工作与琐事处理、PPT及演讲稿深度打磨完善，以及《入党志愿书》认真填写。'
};

[friWorkTask, satWorkTask].forEach(t => upsertById(data.tasks, t, true));
[friWorkLog, satWorkLog].forEach(l => upsertById(data.timeLogs, l, true));

// ==================== 3. 融合更新周五 (2026-12-04) 与周六 (2026-12-05) 日度复盘 ====================
data.reflections['2026-12-04'] = {
  date: '2026-12-04',
  score: 5,
  mood: '🦵💼 文武270m · 120kg×4×5深蹲+68kg夹腿 + 2h日常工作',
  summary: '周五下肢重装与日常工作双线稳健落地，全天累计高效产出 270 分钟（4小时30分）！中午12:00-14:00完成下肢重装容量训练(120m，深蹲140×1×2与120×4共5组+68kg夹腿+核心16组)；下午16:30-18:30集中专注2小时完成日常工作事务(120m，达成率200%)；19:00-19:30补30m低强度篮球投篮。饮食方面全天合计~192g蛋白(2.02g/kg)、~2,450kcal，稳守~650-800kcal净减脂缺口！',
  achievements: [
    '日常工作与事务: 16:30-18:30 集中专注2小时高效完成日常工作事务 (120m，日标达成率 200%)',
    '下肢容量巅峰: 深蹲140×1×2 + 5组120×4(3,880kg)，内收肌夹腿突破至68kg×8×2 (120m)',
    '晚间投篮校准: 19:00-19:30 完成30分钟低强度篮球投篮练习',
    '减脂保肌闭环: 全天高蛋白补给稳守净减脂缺口'
  ]
};

data.reflections['2026-12-05'] = {
  date: '2026-12-05',
  score: 5,
  mood: '🏋️‍♂️✍️ 文武375m · 上肢推拉+零碳牛肉 + 4h PPT演讲稿与入党志愿书',
  summary: '周六文武双线超级大满贯，全天高效总输出达 375 分钟（6小时15分钟）！中午12:40-15:00完成135分钟上肢推拉平衡与护腰核心训练（卧推双90kg×1、引体5×3、实力推40×8×3、高位下拉+平板死虫式），饮食精准收官零米饭双份嫩牛肉+西兰花(~173g蛋白、~775kcal缺口)；晚间18:00-22:00纯沉浸专注4小时（240分钟，达成率400%），一举完成日常工作与琐事处理、PPT与演讲稿深度打磨完善，以及《入党志愿书》工整填写！',
  achievements: [
    '日常工作与党团/展示攻坚: 18:00-22:00 专注4小时完成日常工作琐事、PPT与演讲稿完善及入党志愿书填写 (240m，日标达成率 400%)',
    '推拉平衡达标: 卧推双90kg×1+实力推40×8×3搭配引体5×3+高位下拉4组 (135m)',
    '核心护腰满分: 周五重蹲后周六用6组平板支撑+6组死虫式零伤护腰',
    '零碳晚餐闭环: 晚餐零米饭双份嫩牛肉+西兰花白菜(~345kcal)，全天~173g蛋白稳斩~775kcal缺口'
  ]
};

// Sort timeLogs descending by startTime
data.timeLogs.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

data.exportTime = new Date().toISOString();

fs.writeFileSync(storageFile, JSON.stringify(data, null, 2), 'utf8');
fs.writeFileSync(publicStorageFile, JSON.stringify(data, null, 2), 'utf8');

console.log('Successfully recorded Friday (12-04) and Saturday (12-05) work sessions!');
['2026-12-04', '2026-12-05'].forEach(d => {
  console.log(`=== ${d} timeLogs ===`);
  console.log(
    data.timeLogs
      .filter(l => l.startTime && l.startTime.startsWith(d))
      .map(l => ({ id: l.id, cat: l.categoryId, title: l.taskTitle, start: l.startTime, end: l.endTime, dur: l.durationMinutes }))
  );
});
