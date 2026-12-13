const fs = require('fs');
const path = require('path');
const assert = require('assert/strict');
const now = new Date().toISOString();
const dates = ['2026-12-07', '2026-12-08'];
const backupDir = path.join('data', 'backups', 'health-correction-' + now.replace(/[:.]/g, '-'));
fs.mkdirSync(backupDir, { recursive: true });
const primary = '西班牙蹲5组×30秒；深蹲60kg×5、80kg×5、100kg×5、120kg×5×1组、140kg×1×1组、150kg×1×1组、120kg×4×4组（含递增组共38次、4010kg）；深蹲组间自重连续跳5×6，共30次；保加利亚分腿蹲每侧5组×6次，双手各15kg（总外负荷30kg）；内收肌54kg×8×1组、61kg×8×1组、68kg×8×3组；平板支撑6组×60秒；死虫式6组×20次。';
const meals = {
  '2026-12-07': '约08:30–09:00：暂按4蛋白1蛋黄理解，未额外计4个全蛋；12:00图1：鱼片、数份炒肉、番茄炒蛋、花菜、米饭和清汤，粗估900–1200kcal、蛋白55–80g；16:00图2：带皮白切鸡和一只深色烤/卤禽腿（具体品种未确认）、生菜、米饭，粗估800–1100kcal、蛋白45–65g；18:30：2蛋白和一杯奶（暂按原250mL低脂高钙奶）；午餐后1粒鱼油+5g肌酸。另吃2块各5g黑巧，共10g，暂按之前同款标签增加约46kcal。所有禽肉均未去皮。全天粗估2050–2650kcal、蛋白130–180g。',
  '2026-12-08': '09:00：4蛋白1蛋黄+一杯奶（暂按原250mL低脂高钙奶）；12:00图4：带皮带骨鸡块、数份炒肉、番茄炒蛋、米饭和两碗清汤，粗估900–1250kcal、蛋白60–85g；午餐后1粒鱼油+5g肌酸；19:20图3：兰州拉面大盘鸡拌面+额外一只鸡腿，另吃4蛋白2蛋黄（用户确认），整顿粗估1000–1450kcal、蛋白55–75g。另吃2块各5g黑巧，共10g，暂按之前同款标签增加约46kcal。所有禽肉均未去皮。全天粗估2200–3000kcal、蛋白140–185g。'
};
const sourceReport = '用户报告及后续澄清：12月7日约08:30–09:00早餐暂按4蛋白1蛋黄；10:30左右低强度足球30分钟；12:00图1午餐，随餐1粒鱼油和5g肌酸；16:00图2鸡肉米饭青菜餐；18:30两个蛋白和一杯奶。12月8日09:00四蛋白一蛋黄一杯奶；12:00图4午餐，随餐1粒鱼油和5g肌酸；17:00开始下肢训练，结束时间未知；19:20图3晚餐。图3确认是兰州拉面大盘鸡拌面加一只鸡腿，另吃4蛋白2蛋黄。两天每天各吃2块5g黑巧，每天10g；两天禽肉均未去皮。';
function makeRecord(date, old) {
  const today = date === '2026-12-08';
  return {
    id: 'ath-' + date, date,
    basketball: { modules: [], durationMinutes: 0, rpe: null, highIntensityJumps: null, decelerations: '未报告篮球训练', contactIntensity: null, notes: today ? '30次连续跳归力量训练，不计作篮球' : '足球单独记录于otherSports，不计作篮球' },
    strength: { phase: today ? '下肢力量与跳跃' : '未报告力量训练', primaryLifts: today ? primary : '未报告', plyometricsVolume: today ? '深蹲组间自重连续跳5×6，共30次' : '未报告', durationMinutes: today ? null : 0, notes: today ? '17:00开始，结束时间和总时长未知，不用19:20吃饭时间推算训练时长。下肢训练量较大；下次可先减少分腿蹲至每侧3组、核心各2–3组，并保留重蹲休息。动作深度、RPE/RIR和疼痛未报告。' : '10:30左右低强度足球30分钟，见otherSports。' },
    biomechanics: { ankleFootFeel: null, patellarTendonPain: null, hipSpineMobility: null, ankleFootNotes: '未报告，null表示未知', patellarTendonNotes: '未报告疼痛，不能推定无痛', hipSpineNotes: '未报告' },
    nutrition: {
      periWorkoutSupplements: '午餐后1粒鱼油+5g肌酸', proteinGPerKg: null, carbEnergyFeel: null, urineColorLevel: null, waterIntakeMl: null,
      supplementsDetail: '鱼油暂按之前SR产品；牛奶暂按之前250mL低脂高钙奶，未复核新标签。', mealsDetail: meals[date],
      estimateRanges: { caloriesKcal: today ? [2200, 3000] : [2050, 2650], proteinG: today ? [140, 185] : [130, 180] },
      chocolate: { pieces: 2, gramsPerPiece: 5, totalGrams: 10, caloriesKcalApprox: 46, fatGApprox: 3.6, labelAssumption: '暂按之前德芙零糖黑巧每100g含464kcal、脂肪36.2g折算，若换款应重算。', intakeTime: '未报告' },
      poultrySkinConsumed: true,
      estimateNotes: '照片粗估，按食物基本吃完，禽肉均带皮。原范围已允许带皮，不再凭空重复增加一笔鸡皮热量；本次在原热量范围基础上加约46kcal黑巧并取整。骨头可食比例、烹调油、面/饭重量仍不明。范围不是统计置信区间，未估算TDEE或净缺口。'
    },
    recovery: { bedTime: '', wakeTime: '', sleepDurationHours: null, deepSleepPerception: null, morningReadinessScore: null, cnsExcitement: null, sleepNotes: '睡眠、静息心率和主观恢复未报告，保留未知。' + (today ? '明日优先休息或轻活动，下一次重下肢和高冲击训练结合酸痛、疼痛与热身表现决定。' : '') },
    otherSports: today ? [] : [{ sport: '足球', startTimeApprox: '10:30', durationMinutes: 30, intensity: '低强度', source: '用户报告' }],
    sourceReport,
    dataQuality: { unreportedNumericValue: null, assumptions: ['昨天早餐暂按4蛋白1蛋黄', '两天牛奶每天各暂按250mL', '按图中食物基本吃完', '黑巧暂按之前同款标签'], confirmed: ['图3为大盘鸡拌面加一只鸡腿', '12月8日晚餐另吃4蛋白2蛋黄', '两天每天各吃2块5g黑巧，共10g/天', '两天禽肉均未去皮'], unknown: ['睡眠', '饮水', '疼痛', '体重是否仍95kg', '12月8日训练结束时间', '训练RPE/RIR'] },
    createdAt: old.createdAt || now, updatedAt: now
  };
}
const taskId = 'task-fit-20261207-football';
const logId = 'log-20261207-football';
for (const file of ['data/storage.json', 'public/storage.json']) {
  const original = fs.readFileSync(file, 'utf8');
  const before = JSON.parse(original);
  const d = JSON.parse(original);
  fs.writeFileSync(path.join(backupDir, path.dirname(file) + '-storage.json'), original, 'utf8');
  for (const date of dates) {
    assert(d.athleteRecords[date], 'Missing date ' + date);
    d.athleteRecords[date] = makeRecord(date, d.athleteRecords[date]);
    assert(!JSON.stringify(d.athleteRecords[date]).includes('?'), 'Unrepaired encoding');
  }
  const task = d.tasks.find(t => t.id === taskId);
  const log = d.timeLogs.find(l => l.id === logId);
  assert(task && log, 'Missing football entries');
  Object.assign(task, { title: '低强度足球30分钟', notes: '约10:30开始，持续30分钟；时段为用户近似时间。' });
  Object.assign(log, { taskTitle: '低强度足球30分钟', categoryName: '周末专项: 健身房高强度锻炼', notes: '用户报告10:30左右进行低强度足球30分钟；起止时间为近似值。' });
  d.exportTime = now;
  const restored = JSON.parse(JSON.stringify(d));
  for (const date of dates) restored.athleteRecords[date] = before.athleteRecords[date];
  restored.tasks = restored.tasks.map(t => t.id === taskId ? before.tasks.find(x => x.id === taskId) : t);
  restored.timeLogs = restored.timeLogs.map(l => l.id === logId ? before.timeLogs.find(x => x.id === logId) : l);
  restored.exportTime = before.exportTime;
  assert.deepStrictEqual(restored, before, 'Unrelated data changed');
  const output = JSON.stringify(d, null, 2);
  fs.writeFileSync(file, output, 'utf8');
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(file, 'utf8')), d);
  console.log(JSON.stringify({ file, chocolateGramsPerDay: 10, poultrySkinConsumed: true, unicodeVerified: d.athleteRecords[dates[1]].nutrition.mealsDetail.includes('大盘鸡'), unrelatedRecordsPreserved: true }));
}
