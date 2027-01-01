'use strict';
/* Dies — Nulla dies sine linea. 하루도 빠짐없이, 한 줄씩. */

const VERSION = '1.42.0';
const KEY = 'dies.v1';
const TKEY = 'dies.timer';
const PARTS = ['가슴', '등', '하체', '어깨', '팔', '복근', '유산소', '기타'];
const EQUIPS = ['바벨', '덤벨', '머신', '케이블', '맨몸', '기타'];
const PCOLOR = { 하체: '#3987e5', 가슴: '#d95926', 등: '#199e70', 어깨: '#c98500', 팔: '#9085e9', 복근: '#e24d8b' };
const TYPES = { weight: '무게×횟수', bodyweight: '맨몸', assist: '어시스트', cardio: '유산소' };
const FIELDS = { weight: ['w', 'r'], bodyweight: ['w', 'r'], assist: ['w', 'r'], cardio: ['t', 'd'] };
const HEAD = { weight: ['kg', '회'], bodyweight: ['+kg', '회'], assist: ['보조kg', '회'], cardio: ['분', 'km'] };
const SEED = [
  ['벤치프레스', '가슴', 'weight'], ['인클라인 벤치프레스', '가슴', 'weight'], ['덤벨 벤치프레스', '가슴', 'weight'],
  ['인클라인 덤벨 프레스', '가슴', 'weight'], ['체스트 프레스 머신', '가슴', 'weight'], ['펙덱 플라이', '가슴', 'weight'],
  ['케이블 크로스오버', '가슴', 'weight'], ['디클라인 케이블 크로스오버', '가슴', 'weight'], ['딥스', '가슴', 'bodyweight'], ['푸시업', '가슴', 'bodyweight'],
  ['덤벨 풀오버', '가슴', 'weight'], ['덤벨 플라이', '가슴', 'weight'], ['스미스 머신 벤치프레스', '가슴', 'weight'],
  ['인클라인 프레스 머신', '가슴', 'weight'], ['어시스트 딥스', '가슴', 'assist'], ['인클라인 덤벨 플라이', '가슴', 'weight'],
  ['데드리프트', '등', 'weight'], ['바벨 로우', '등', 'weight'], ['랫풀다운', '등', 'weight'],
  ['시티드 로우', '등', 'weight'], ['원암 덤벨 로우', '등', 'weight'], ['티바 로우', '등', 'weight'],
  ['풀업', '등', 'bodyweight'], ['친업', '등', 'bodyweight'], ['백 익스텐션', '등', 'bodyweight'], ['어시스트 풀업', '등', 'assist'],
  ['중상부 바벨 로우', '등', 'weight'], ['암 풀다운', '등', 'weight'], ['원암 케이블 하이로우', '등', 'weight'],
  ['시티드 로우 머신', '등', 'weight'], ['맥그립 시티드 로우', '등', 'weight'], ['와이드 그립 시티드 로우', '등', 'weight'],
  ['와이드 맥그립 시티드 로우', '등', 'weight'], ['원암 시티드 로우', '등', 'weight'], ['원암 시티드 로우 머신', '등', 'weight'],
  ['하이로우 머신', '등', 'weight'], ['원암 하이로우 머신', '등', 'weight'],
  ['와이드 맥그립 랫풀다운', '등', 'weight'], ['언더 그립 랫풀다운', '등', 'weight'],
  ['스쿼트', '하체', 'weight'], ['레그 프레스', '하체', 'weight'], ['루마니안 데드리프트', '하체', 'weight'],
  ['레그 익스텐션', '하체', 'weight'], ['레그 컬', '하체', 'weight'], ['런지', '하체', 'weight'],
  ['불가리안 스플릿 스쿼트', '하체', 'weight'], ['힙 쓰러스트', '하체', 'weight'], ['카프 레이즈', '하체', 'weight'],
  ['원 레그 익스텐션', '하체', 'weight'], ['힙 어덕션', '하체', 'weight'], ['V스쿼트', '하체', 'weight'],
  ['오버헤드 프레스', '어깨', 'weight'], ['덤벨 숄더 프레스', '어깨', 'weight'], ['사이드 레터럴 레이즈', '어깨', 'weight'],
  ['리어 델트 플라이', '어깨', 'weight'], ['페이스 풀', '어깨', 'weight'],
  ['리어 델트 플라이 머신', '어깨', 'weight'], ['케이블 사이드 레터럴 레이즈', '어깨', 'weight'], ['케이블 리어 델트 플라이', '어깨', 'weight'],
  ['바벨 컬', '팔', 'weight'], ['덤벨 컬', '팔', 'weight'], ['해머 컬', '팔', 'weight'],
  ['케이블 푸시다운', '팔', 'weight'], ['오버헤드 트라이셉스 익스텐션', '팔', 'weight'],
  ['로프 푸시다운', '팔', 'weight'], ['케이블 오버헤드 익스텐션', '팔', 'weight'], ['케이블 킥백', '팔', 'weight'],
  ['라잉 트라이셉스 익스텐션', '팔', 'weight'], ['케이블 해머 컬', '팔', 'weight'],
  ['크런치', '복근', 'bodyweight'], ['행잉 레그 레이즈', '복근', 'bodyweight'], ['케이블 크런치', '복근', 'weight'],
  ['러닝머신', '유산소', 'cardio'], ['실내 사이클', '유산소', 'cardio'], ['천국의 계단', '유산소', 'cardio'],
  ['로잉머신', '유산소', 'cardio'], ['야외 러닝', '유산소', 'cardio'],
];

/* 세부 부위. 색은 고정이고, 팔은 이두(파랑)·삼두(주황)·전완(초록) 계열로 묶는다 */
const SUBS = {
  가슴: { 윗가슴: '#3987e5', 중간가슴: '#d95926', 아랫가슴: '#199e70', 전거근: '#c98500' },
  등: { 광배근: '#3987e5', '중하부 승모근': '#d95926', '상부 승모근': '#199e70', 척추기립근: '#c98500' },
  하체: { 앞허벅지: '#3987e5', 뒤허벅지: '#d95926', 엉덩이: '#199e70', 내전근: '#c98500', 외전근: '#9085e9', 종아리: '#e24d8b' },
  어깨: { 전면: '#3987e5', 측면: '#d95926', 후면: '#199e70' },
  팔: { '이두 장두': '#3987e5', '이두 단두': '#9cc6f5', '삼두 장두': '#d95926', '삼두 외측두': '#f09a75', '삼두 내측두': '#f8cdb9', 전완근: '#199e70' },
  복근: { 윗배: '#3987e5', 아랫배: '#d95926', 옆구리: '#199e70' },
};
/* 기본 종목이 쓰는 곳: '주로 / 보조'. 종목 수정에서 고르면 그 값(x.sub)이 먼저다 */
const SUB_SEED = `
중간가슴: 벤치프레스, 덤벨 벤치프레스, 체스트 프레스 머신, 펙덱 플라이, 푸시업, 덤벨 플라이, 스미스 머신 벤치프레스
중간가슴 / 아랫가슴: 케이블 크로스오버
윗가슴 / 중간가슴: 인클라인 벤치프레스, 인클라인 덤벨 프레스, 인클라인 프레스 머신, 인클라인 덤벨 플라이
아랫가슴 / 중간가슴: 디클라인 케이블 크로스오버, 딥스, 어시스트 딥스
전거근+아랫가슴: 덤벨 풀오버
광배근: 암 풀다운
광배근 / 중하부 승모근: 랫풀다운, 언더 그립 랫풀다운, 와이드 맥그립 랫풀다운, 풀업, 친업, 어시스트 풀업, 시티드 로우, 시티드 로우 머신, 맥그립 시티드 로우, 원암 시티드 로우, 원암 시티드 로우 머신, 원암 덤벨 로우, 하이로우 머신, 원암 하이로우 머신, 원암 케이블 하이로우
광배근 / 중하부 승모근+척추기립근: 바벨 로우
중하부 승모근 / 광배근: 티바 로우, 와이드 그립 시티드 로우, 와이드 맥그립 시티드 로우
중하부 승모근 / 상부 승모근: 중상부 바벨 로우
척추기립근: 백 익스텐션
척추기립근 / 상부 승모근: 데드리프트
앞허벅지: 레그 익스텐션, 원 레그 익스텐션
앞허벅지 / 엉덩이: 스쿼트, 레그 프레스, V스쿼트, 런지
앞허벅지+엉덩이: 불가리안 스플릿 스쿼트
뒤허벅지: 레그 컬
뒤허벅지 / 엉덩이: 루마니안 데드리프트
엉덩이 / 뒤허벅지: 힙 쓰러스트
내전근: 힙 어덕션
종아리: 카프 레이즈
전면 / 측면: 오버헤드 프레스, 덤벨 숄더 프레스
측면: 사이드 레터럴 레이즈, 케이블 사이드 레터럴 레이즈
후면: 리어 델트 플라이, 리어 델트 플라이 머신, 케이블 리어 델트 플라이, 페이스 풀
이두 장두+이두 단두: 바벨 컬, 덤벨 컬
이두 장두 / 전완근: 해머 컬, 케이블 해머 컬
삼두 외측두+삼두 내측두: 케이블 푸시다운
삼두 외측두 / 삼두 내측두: 로프 푸시다운
삼두 외측두 / 삼두 장두: 케이블 킥백
삼두 장두 / 삼두 외측두+삼두 내측두: 오버헤드 트라이셉스 익스텐션, 케이블 오버헤드 익스텐션, 라잉 트라이셉스 익스텐션
윗배: 크런치, 케이블 크런치
아랫배: 행잉 레그 레이즈`;
const SUB_MAP = {};
for (const line of SUB_SEED.trim().split('\n')) {
  const [where, names] = line.split(':'), [m, a] = where.split('/').map(x => x.split('+').map(y => y.trim()));
  for (const n of names.split(',')) SUB_MAP[n.toLowerCase().replace(/\s/g, '')] = { m, a: a || [] };
}

const SEED_V = 6; // SEED에 종목을 추가하면 1 올린다 → 이미 쓰던 폰에도 빠진 종목이 들어간다

/* ---------- utils ---------- */
const $ = (s, r = document) => r.querySelector(s);
let _c = 0;
const uid = () => Date.now().toString(36) + (_c++).toString(36) + Math.random().toString(36).slice(2, 6);
const pad = n => String(n).padStart(2, '0');
const mmss = v => `${Math.floor(v / 60)}:${pad(v % 60)}`; // 90 → 1:30
const REST_PRESETS = [0, 60, 90, 120, 150, 180];
const dstr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const DOW = '일월화수목금토';
const pdate = ds => { const [y, m, d] = ds.split('-').map(Number); return new Date(y, m - 1, d); };
const dlabel = ds => { const d = pdate(ds); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${DOW[d.getDay()]})`; };
const short = ds => { const d = pdate(ds); return `${d.getMonth() + 1}/${d.getDate()}`; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; };
const fmt = n => (n == null ? '' : String(Math.round(n * 100) / 100));
const daysAgo = ds => Math.round((pdate(dstr()) - pdate(ds)) / 864e5);
const e1rm = (w, r) => (!w || !r ? 0 : r === 1 ? w : w * (1 + r / 30));

/* ---------- state ---------- */
let S;
const ui = { calMonth: null, histMonth: null, histPart: null, histBy: 'part', histVal: 'vol', doneVal: 'vol', histEx: null, histMore: false, view: 'today', editId: null, routineId: null, open: new Set(), progEx: null, progMetric: null, sheet: null };

const kp = { el: null, from: '', fresh: false }; // 숫자 키패드가 열려 있는 칸
const DEMO = (new URLSearchParams(location.search).get('demo') || '').toLowerCase();
const nameKey = n => n.toLowerCase().replace(/\s/g, '');
/** 기본 목록에 새로 생긴 종목을 기존 데이터에 추가한다. 이름이 같은 종목과 기록은 건드리지 않는다. */
/* 규칙: 업데이트는 새 기본 종목을 '추가'만 한다. 사용자가 만들거나 고친 종목·루틴·기록은 바꾸거나 지우지 않는다. */
function syncSeed() {
  if (S.seedV === SEED_V) return false;
  // v4: '시티드 케이블 로우'는 머신의 '시티드 로우'가 됐다. 같은 종목을 고치는 거라 기록·루틴이 이어진다
  const row = (S.seedV || 0) < 4 && S.exercises.find(x => !x.custom && nameKey(x.name) === '시티드케이블로우');
  if (row && !S.exercises.some(x => nameKey(x.name) === '시티드로우')) { row.name = '시티드 로우'; row.equip = '머신'; }
  // 이름을 고친 기본 종목(seedSkip)은 원래 이름으로 다시 넣지 않는다
  const have = new Set([...S.exercises.map(x => nameKey(x.name)), ...(S.seedSkip || [])]);
  for (const [name, part, type] of SEED) if (!have.has(nameKey(name))) S.exercises.push({ id: uid(), name, part, type });
  S.seedV = SEED_V;
  return true;
}
function load() {
  if (DEMO) { S = demoData(DEMO_WEEKS[DEMO] || 1); return; }
  const raw = localStorage.getItem(KEY);
  try { S = JSON.parse(raw); } catch { S = null; }
  if (!S || !Array.isArray(S.exercises)) {
    if (raw) localStorage.setItem(KEY + '.broken', raw); // 읽지 못한 기록은 덮어쓰지 않고 따로 남겨둔다
    S = { v: 1, exercises: SEED.map(([name, part, type]) => ({ id: uid(), name, part, type })), workouts: [], routines: [], settings: { rest: 90 }, lastBackup: null };
    save();
  }
  S.workouts ||= []; S.routines ||= []; S.settings ||= { rest: 90 }; S.dayMarks ||= {};
  const seeded = syncSeed(), moved = syncBw(); if (seeded || moved) save();
  if (!S.since) { S.since = S.workouts.map(w => w.date).sort()[0] || dstr(); save(); }
}
function save() {
  if (DEMO) return; // 예시 모드는 아무것도 저장하지 않는다
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('저장하지 못했어요. 저장 공간을 확인해주세요.'); }
}

const exById = id => S.exercises.find(x => x.id === id);
const findW = id => S.workouts.find(w => w.id === id);
const findR = id => S.routines.find(r => r.id === id);
const hasVal = s => s.w != null || s.r != null || s.rr != null || s.t != null || s.d != null;
/** 드롭세트는 s.drops = [{ id, w, r }]. 한 세트를 무게별로 나눈 목록(드롭이 없으면 세트 하나) */
const partsOf = s => [s, ...(s.drops || []).filter(hasVal)];
/** 한쪽씩 하는 종목(원암·원 레그)은 횟수를 좌우로 나눠 적는다. s.r = 왼쪽, s.rr = 오른쪽. 나누기 전 기록에는 rr이 없다 */
const uniName = n => /원암|원레그|싱글암|싱글레그|(one|single)-?(arm|leg)/.test(nameKey(n || ''));
// 직접 고른 값(ex.uni)이 없으면 이름으로 안다
const isUni = ex => ex.type !== 'cardio' && (ex.uni ?? uniName(ex.name));
// 좌우로 적어둔 기록은 종목을 '양쪽 같이'로 바꿔도 좌우 칸 그대로 보여준다
const uniIn = (ex, e) => isUni(ex) || (ex.type !== 'cardio' && !!e && e.sets.some(s => partsOf(s).some(q => q.rr != null)));
const uniLabel = part => (part === '하체' ? '원레그' : '원암');
const fieldsOf = (ex, e) => (uniIn(ex, e) ? ['w', 'r', 'rr'] : FIELDS[ex.type]);
const headOf = (ex, e) => (uniIn(ex, e) ? [HEAD[ex.type][0], '좌 횟수', '우 횟수'] : HEAD[ex.type]);
/** 지난번 값. 좌우를 나누기 전 기록이면 오른쪽도 그때 횟수로 본다 */
const pastVal = (p, f) => (!p ? null : f === 'rr' ? p.rr ?? p.r : p[f]);
/** 계산용: 드롭과 좌우를 모두 풀어 (무게, 횟수) 목록으로 만든다 */
const loadsOf = s => partsOf(s).flatMap(q => (q.rr != null ? [q, { ...q, r: q.rr }] : [q]));
/** 지난번 세트 p에 있던 드롭 줄을 빈칸으로 만들어 둔다(숫자는 흐리게 보인다) */
const blankDrops = (s, p) => { const n = p ? partsOf(p).length - 1 : 0; if (n) s.drops = Array.from({ length: n }, () => ({ id: uid(), w: null, r: null })); if (n && p.pump) s.pump = true; return s; };
/** 펌핑 세트: 사이드 레터럴 레이즈 전용. 쉬지 않고 무게를 올렸다 내리며 20회씩, 모두 180회. 저장은 드롭세트와 같고 s.pump로 이름만 구분한다 */
const PUMP_KG = [1, 2, 3, 4, 5, 4, 3, 2, 1], PUMP_REPS = 20;
const canPump = ex => ['사이드레터럴레이즈', '덤벨사이드레터럴레이즈'].includes(nameKey(ex.name));
const todayWs = () => { const t = dstr(); return S.workouts.filter(w => w.date === t).sort((a, b) => a.created - b.created); };
/** 오늘 운동. 하루에 여러 번 할 수 있어서, 하고 있는 운동이 있으면 그것을, 없으면 마지막 운동을 고른다 */
const todayW = () => { const ws = todayWs(); return ws.filter(w => !w.finished).pop() || ws.pop(); };

function byDateDesc(a, b) { return a.date === b.date ? b.created - a.created : a.date < b.date ? 1 : -1; }
function byDateAsc(a, b) { return -byDateDesc(a, b); }

function newSet(from) {
  return { id: uid(), w: from ? from.w : null, r: from ? from.r : null, t: from ? from.t : null, d: from ? from.d : null, ...(from && from.rr != null && { rr: from.rr }), rpe: null, note: '', done: false };
}
function createW(date) {
  const w = { id: uid(), date, created: Date.now(), note: '', entries: [] };
  S.workouts.push(w);
  return w;
}
/** 이 운동(w) 이전에 같은 종목을 한 가장 최근 기록 */
function prevFor(exId, w) {
  let best = null;
  for (const o of S.workouts) {
    if (o === w) continue;
    if (w && (o.date > w.date || (o.date === w.date && o.created > w.created))) continue;
    const e = o.entries.find(x => x.exId === exId && x.sets.some(hasVal));
    if (!e) continue;
    if (!best || byDateDesc(o, best.w) < 0) best = { w: o, e };
  }
  return best;
}
function addEntry(w, exId) {
  const ex = exById(exId);
  const prev = prevFor(exId, w);
  let n = prev ? prev.e.sets.filter(hasVal).length : (ex && ex.type === 'cardio' ? 1 : 3);
  n = Math.max(1, Math.min(n, 8));
  const ps = prev ? prev.e.sets.filter(hasVal) : [];
  w.entries.push({ id: uid(), exId, sets: Array.from({ length: n }, (_, i) => blankDrops(newSet(), ps[i])) });
}
function lastUsedMap() {
  const m = {};
  for (const w of S.workouts) for (const e of w.entries) if (e.sets.some(hasVal) && (!m[e.exId] || m[e.exId] < w.date)) m[e.exId] = w.date;
  return m;
}
/* 체중은 날짜별로 S.bwLog에 남긴다: { 'YYYY-MM-DD': kg } */
const bwDates = () => Object.keys(S.bwLog).sort();
const lastBw = () => { const d = bwDates().pop(); return d ? { date: d, kg: S.bwLog[d] } : null; };
/** 그 운동을 한 날의 체중: 그날 또는 그 전 마지막 기록. 그 전 기록이 없으면 가장 이른 기록을 쓴다. */
function bwOf(w) {
  if (w && w.bw) return w.bw; // v1.17~1.19에서 남긴 그날 체중
  const ds = bwDates(); if (!ds.length) return null;
  const at = w ? ds.filter(d => d <= w.date).pop() || ds[0] : ds[ds.length - 1];
  return S.bwLog[at];
}
/** 예전 설정의 체중 하나(settings.bw)를 날짜별 기록으로 옮긴다 */
function syncBw() {
  S.fatLog ||= {}; S.goals ||= {};
  if (S.bwLog && !S.settings.bw) return false;
  S.bwLog ||= {};
  if (S.settings.bw) { S.bwLog[dstr()] ??= S.settings.bw; delete S.settings.bw; }
  return true;
}
/* 날짜별로 적는 몸 기록. 체지방률은 S.fatLog에 { 'YYYY-MM-DD': % } */
const BODY = {
  bw: { log: 'bwLog', label: '체중', unit: 'kg', min: 20, max: 300, ex: '예: 70' },
  fat: { log: 'fatLog', label: '체지방률', unit: '%', min: 2, max: 70, ex: '예: 18' },
};
const bodyLog = k => S[BODY[k].log];
const lastBody = k => { const d = Object.keys(bodyLog(k)).sort().pop(); return d ? { date: d, v: bodyLog(k)[d] } : null; };
/** 입력값이 범위를 벗어나면 알리고 false */
function checkBody(k, text) {
  const b = BODY[k], v = num(text);
  if (String(text).trim() === '' || (v != null && v >= b.min && v <= b.max)) return true;
  toast(`${b.label}을 ${b.min}~${b.max}${b.unit} 사이로 입력해주세요`); return false;
}
/** 저장한다. 빈칸이면 그날 기록을 지운다. 바뀐 게 있으면 true */
function saveBody(k, date, text) {
  const log = bodyLog(k), old = log[date];
  if (String(text).trim() === '') delete log[date];
  else log[date] = Math.round(num(text) * 10) / 10;
  if (log[date] === old) return false;
  save(); return true;
}
/** 몸 전체를 드는 맨몸 종목(딥스·풀업·친업). 푸시업·복근 운동은 체중 일부만 들어서 제외한다. */
const fullBody = ex => ex.type === 'bodyweight' && /딥스|풀업|친업|턱걸이|pull[\s-]?ups?\b|chin[\s-]?ups?\b|\bdips?\b/i.test(ex.name);
const usesBw = ex => ex.type === 'assist' || fullBody(ex);
/** 체중을 쓰는 종목은 w를 실제로 든 무게(어시스트: 체중 - 보조, 딥스·풀업: 체중 + 추가)로 바꿔서 돌려준다. 체중을 모르면 null. */
function effSet(ex, s, w) {
  if (!usesBw(ex)) return s;
  const bw = bwOf(w);
  return { ...s, w: bw ? Math.max(0, ex.type === 'assist' ? bw - (s.w || 0) : bw + (s.w || 0)) : null };
}
function volOf(ex, s, w) {
  if (ex.type !== 'weight' && !usesBw(ex)) return 0;
  return loadsOf(s).reduce((a, q) => { const x = effSet(ex, q, w); return a + (x.w || 0) * (x.r || 0); }, 0);
}
function setText(type, s) {
  const ps = partsOf(s);
  if (s.pump && ps.length > 1) {
    const same = ps.every(q => q.r === ps[0].r), sum = ps.reduce((a, q) => a + (q.r || 0), 0);
    return `펌핑 세트 ${same ? `${ps.map(q => fmt(q.w) || 0).join('·')}kg × ${ps[0].r || 0}회` : ps.map(q => partText(type, q)).join(' → ')} (총 ${sum}회)${s.rpe != null ? ` @${fmt(s.rpe)}` : ''}`;
  }
  return ps.map(q => partText(type, q)).join(' → ') + (s.rpe != null ? ` @${fmt(s.rpe)}` : '');
}
function partText(type, s) {
  if (type === 'cardio') return [s.t != null ? `${fmt(s.t)}분` : '', s.d != null ? `${fmt(s.d)}km` : ''].filter(Boolean).join(' · ');
  const r = s.rr != null ? `(좌${fmt(s.r) || 0}·우${fmt(s.rr) || 0})` : `${fmt(s.r) || 0}`;
  if (type === 'bodyweight') return s.w ? `+${fmt(s.w)}kg×${r}` : `${r}회`;
  return `${type === 'assist' ? '보조 ' : ''}${fmt(s.w) || 0}kg×${r}`;
}
function sumText(w) {
  let n = 0, vol = 0, mins = 0;
  for (const e of w.entries) {
    const ex = exById(e.exId);
    for (const s of e.sets) {
      if (!hasVal(s)) continue;
      n++;
      if (ex) vol += volOf(ex, s, w);
      if (ex && ex.type === 'cardio' && s.t) mins += s.t;
    }
  }
  return `${w.entries.length}종목 · ${n}세트` + (vol ? ` · 볼륨 ${Math.round(vol).toLocaleString()}kg` : '') + (mins ? ` · 유산소 ${fmt(mins)}분` : '');
}
const logged = w => w.entries.some(e => e.sets.some(hasVal));

/* ---------- icons ---------- */
const ICON = {
  today: '<path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12"/>',
  history: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  routines: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".6"/><circle cx="4.5" cy="12" r=".6"/><circle cx="4.5" cy="18" r=".6"/>',
  progress: '<path d="M4 19h16M5 15l4.5-4.5 3.5 3.5 6-7"/>',
  settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
};
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const TABS = [['today', '운동'], ['history', '기록'], ['routines', '루틴'], ['progress', '분석'], ['settings', '설정']];

/* ---------- render ---------- */
const scroller = () => document.getElementById('view');
/** 화면을 다시 그리기 전에 입력 중인 칸에서 포커스를 뺀다.
    (포커스된 칸이 지워지면 iOS가 키보드를 띄운 채 스크롤 위치를 잃어 빈 화면이 된다) */
function releaseFocus() {
  padClose();
  const a = document.activeElement;
  if (a && a !== document.body && $('#view').contains(a)) a.blur();
}
function render() {
  releaseFocus();
  const keepY = scroller().scrollTop;
  const v = ui.view;
  const html = v === 'today' ? viewToday()
    : v === 'history' ? viewHistory()
    : v === 'edit' ? viewEdit()
    : v === 'routines' ? viewRoutines()
    : v === 'redit' ? viewRoutineEdit()
    : v === 'progress' ? viewProgress()
    : viewSettings();
  $('#view').innerHTML = (DEMO ? demoBar() : '') + html;
  scroller().scrollTop = keepY; // 같은 화면을 다시 그릴 때 보던 위치 유지
  const tab = v === 'edit' ? 'history' : v === 'redit' ? 'routines' : v;
  $('#tabs').innerHTML = TABS.map(([k, l]) => `<button class="${k === tab ? 'on' : ''}" data-act="tab" data-v="${k}">${svg(k)}<span>${l}</span></button>`).join('');
}

/* ---------- calendar ---------- */
const doneDates = () => new Set(S.workouts.filter(logged).map(w => w.date));
const restConfigured = () => Array.isArray(S.settings.restDays);
/** 그날 계획: 'rest' | 'work' | null(쉬는 요일 미설정) */
function planFor(ds) {
  const mk = S.dayMarks[ds];
  if (mk) return mk;
  if (!restConfigured()) return null;
  return S.settings.restDays.includes(pdate(ds).getDay()) ? 'rest' : 'work';
}
/** o 운동함 · r 쉼 · x 빠짐 · rf 쉴 예정 · '' 표시 없음 */
function dayStatus(ds, done, t) {
  if (done.has(ds)) return 'o';
  const plan = planFor(ds);
  if (ds > t) return plan === 'rest' ? 'rf' : '';
  if (ds < S.since && !S.dayMarks[ds]) return '';
  if (plan === 'rest') return 'r';
  if (plan === 'work' && ds < t) return 'x';
  return '';
}
function calendarHTML(folded) {
  const t = dstr();
  const ym = ui.calMonth || t.slice(0, 7);
  const [y, m] = ym.split('-').map(Number);
  const first = new Date(y, m - 1, 1).getDay(), days = new Date(y, m, 0).getDate();
  const done = doneDates();
  let cells = '', cO = 0, cR = 0, cX = 0;
  for (let i = 0; i < first; i++) cells += '<span></span>';
  for (let d = 1; d <= days; d++) {
    const ds = `${y}-${pad(m)}-${pad(d)}`;
    const st = dayStatus(ds, done, t);
    if (st === 'o') cO++; else if (st === 'r') cR++; else if (st === 'x') cX++;
    cells += `<button class="cd ${st}${ds === t ? ' now' : ''}${ds > t ? ' fut' : ''}" data-act="day" data-d="${ds}" aria-label="${dlabel(ds)}"><small>${d}</small><i></i></button>`;
  }
  const sumRow = `<span><i class="k o"></i>운동 <b>${cO}</b></span><span><i class="k x"></i>빠짐 <b>${cX}</b></span><span><i class="k r"></i>휴식 <b>${cR}</b></span>`;
  if (folded && !ui.calOpen) {
    return `<button class="card calmini" data-act="calfold" aria-label="달력 펼치기"><b>${m}월</b><span class="calsum">${sumRow}</span><em>▾</em></button>`;
  }
  return `<section class="card cal">
    ${folded ? `<button class="lnk calclose" data-act="calfold">접기 ▴</button>` : ''}
    <div class="calh"><button data-act="calnav" data-v="-1" aria-label="이전 달">‹</button><b>${y}년 ${m}월</b><button data-act="calnav" data-v="1" aria-label="다음 달">›</button></div>
    <div class="calg dow">${[...DOW].map(c => `<span>${c}</span>`).join('')}</div>
    <div class="calg">${cells}</div>
    <div class="calsum">${sumRow}</div>
    ${restConfigured() ? '' : `<button class="lnk calset" data-act="tab" data-v="settings">쉬는 요일을 정하면 빠진 날(X)과 휴식(파란 –)도 표시돼요 ›</button>`}
  </section>`;
}
function logDate(ds) {
  if (ds === dstr()) { if (!todayW()) createW(ds); save(); closeSheet(); return go('today'); }
  const w = createW(ds); w.created = pdate(ds).getTime() + 12 * 36e5;
  save(); closeSheet(); ui.editId = w.id; go('edit');
}

function backupBanner() {
  const n = S.workouts.filter(logged).length;
  if (n < 3) return '';
  const days = S.lastBackup ? Math.floor((Date.now() - S.lastBackup) / 864e5) : null;
  if (days != null && days < 14) return '';
  return `<div class="banner"><span>${days == null ? '아직 백업한 적이 없어요' : `마지막 백업이 ${days}일 전이에요`}</span><button data-act="export">지금 백업</button></div>`;
}

function viewToday() {
  const t = dstr();
  const w = todayW();
  let h = `<header class="hero"><div class="motto">Nulla dies sine linea</div><h1>${dlabel(t)}</h1></header>`;
  const inWorkout = !!(w && !w.finished);
  h += calendarHTML(inWorkout);
  h += backupBanner();
  if (!w && planFor(t) === 'rest') {
    // 운동하려면 달력에서 오늘을 눌러 '운동'으로 바꾼다
    h += '<section class="card restday">오늘은 쉬는 날!</section>';
  } else if (!w) {
    h += `<section class="card start"><p class="big">오늘 운동을 시작해볼까요?</p>
      <button class="btn wide gobtn" data-act="startpop">Start!</button></section>`;
  } else if (w.finished) {
    h += todayWs().map((x, i) => doneCard(x, i)).join('');
  } else {
    h += `<div class="wbar"><span class="el"><i></i><b id="elapsed" data-t="${w.created}">${elapsedText(w.created)}</b></span><span class="sum" id="sum-${w.id}">${sumText(w)}</span></div>` + editorHTML(w)
      + `<button class="btn wide finish" data-act="finish" data-w="${w.id}">운동 끝내기</button>`
      + todayWs().map((x, i) => (x.finished ? doneCard(x, i, true) : '')).join('');
  }
  return h;
}

function durText(w) {
  const m = Math.round((w.finished - w.created) / 6e4);
  if (!(m > 0) || m > 6 * 60) return '';
  return m >= 60 ? `${Math.floor(m / 60)}시간 ${m % 60}분` : `${m}분`;
}
/** 이 운동에서 예상 1RM(맨몸은 횟수)이 이전 최고를 넘은 종목 */
function prsOf(w) {
  const out = new Set();
  for (const e of w.entries) {
    const ex = exById(e.exId); if (!ex || ex.type === 'cardio') continue;
    const score = (s, sw) => { if (ex.type === 'bodyweight') return s.r || 0; const x = effSet(ex, s, sw); return e1rm(x.w, x.r); };
    const now = Math.max(0, ...e.sets.filter(hasVal).flatMap(loadsOf).map(s => score(s, w)));
    let before = 0;
    for (const o of S.workouts) {
      if (o === w || byDateDesc(o, w) < 0) continue; // 이후 기록은 제외
      for (const oe of o.entries) if (oe.exId === e.exId) before = Math.max(before, ...oe.sets.filter(hasVal).flatMap(loadsOf).map(s => score(s, o)));
    }
    if (before > 0 && now > before) out.add(e.exId);
  }
  return out;
}
/** 신기록 세트와, 예전 최고 기록보다 얼마나 늘었는지.
 *  비교할 때는 그 종목을 기록한 기간에 맞춘다: 한 달 이상 → 한 달 전, 2주 이상 → 2주 전, 1주 이상 → 1주 전, 그보다 짧으면 하루 전 */
const PR_SPANS = [[30, '한 달 전'], [14, '2주 전'], [7, '1주 전'], [1, '하루 전']];
function prInfo(w, ex) {
  const best = ws => {
    let top = null, hi = 0;
    for (const o of ws) for (const e of o.entries) if (e.exId === ex.id) for (const q of e.sets.filter(hasVal).flatMap(loadsOf)) {
      const x = effSet(ex, q, o), v = ex.type === 'bodyweight' ? q.r || 0 : e1rm(x.w, x.r);
      if (v > hi) { hi = v; top = q; }
    }
    return top;
  };
  const now = best([w]); if (!now) return null;
  const past = S.workouts.filter(o => o !== w && o.date < w.date && o.entries.some(e => e.exId === ex.id && e.sets.some(hasVal)));
  const r = { val: ex.type === 'bodyweight' ? `${now.r}회` : `${ex.type === 'assist' ? '보조 ' : ''}${fmt(now.w || 0)}kg`, diff: '', since: '' };
  if (!past.length) return r;
  const gap = d => Math.round((pdate(w.date) - pdate(d)) / 864e5);
  const span = Math.max(...past.map(o => gap(o.date))), [n, since] = PR_SPANS.find(x => span >= x[0]);
  const old = best(past.filter(o => gap(o.date) >= n)); if (!old) return r;
  const dw = ex.type === 'bodyweight' ? 0 : Math.round(((now.w || 0) - (old.w || 0)) * 100) / 100, dr = now.r - old.r;
  // 보조 무게는 줄어드는 게 좋아진 것. 무게가 그대로면 늘어난 횟수를, 무게를 낮추고 횟수를 늘린 기록이면 횟수까지 적는다
  if (ex.type === 'assist' ? dw < 0 : dw > 0) r.diff = `${dw < 0 ? '−' : '+'}${fmt(Math.abs(dw))}`;
  else if (dw === 0 && dr > 0) r.diff = `+${dr}회`;
  else r.val += `×${now.r}`;
  if (r.diff) r.since = `${since}보다 ${r.diff}${/회$/.test(r.diff) ? '' : 'kg'}`;
  return r;
}
const prTag = (w, ex) => { const i = prInfo(w, ex); return `<span class="pr">신기록</span>${i ? `<span class="prv">${i.val}${i.since ? ` · ${i.since}` : ''}</span>` : ''}`; };
/** 완료 화면 그래프: 이 운동의 종목별 볼륨이나 최고 중량. 점선 = 지난번 같은 종목. 체중을 쓰는 종목은 실제로 든 무게로 센다 */
function doneBars(w) {
  const top = ui.doneVal === 'top', no = [];
  const val = (ex, sets, o) => {
    if (ex.type !== 'weight' && !usesBw(ex)) return 0;
    return top ? Math.max(0, ...sets.flatMap(loadsOf).map(q => effSet(ex, q, o).w || 0)) : sets.reduce((a, q) => a + volOf(ex, q, o), 0);
  };
  const list = [];
  for (const id of new Set(w.entries.map(e => e.exId))) {
    const ex = exById(id), sets = w.entries.filter(e => e.exId === id).flatMap(e => e.sets.filter(hasVal));
    if (!ex || !sets.length) continue;
    const prev = prevFor(id, w), v = val(ex, sets, w);
    if (v > 0) list.push({ ex, v, b: prev ? val(ex, prev.e.sets.filter(hasVal), prev.w) : 0 }); else no.push(ex.name);
  }
  if (!list.length) return '';
  list.sort((a, b) => b.v - a.v);
  const mx = Math.max(...list.flatMap(x => [x.v, x.b])), pct = v => (v / mx * 100).toFixed(1), r1 = v => Math.round(v * 10) / 10;
  const kg = v => (top ? `${fmt(r1(v))}kg` : kgText(v));
  const diff = x => { if (!x.b) return '첫 기록'; const d = top ? r1(x.v - x.b) : Math.round(x.v) - Math.round(x.b); return d ? `${d > 0 ? '+' : '−'}${top ? fmt(Math.abs(d)) : Math.abs(d).toLocaleString()}` : '같음'; };
  return `<div class="dbars"><div class="eqrow">${[['vol', '볼륨'], ['top', '최고 중량']].map(([v, l]) => `<button class="${ui.doneVal === v ? 'on' : ''}" data-act="doneval" data-v="${v}" aria-pressed="${ui.doneVal === v}">${l}</button>`).join('')}</div>
    ${list.map(x => { const d = diff(x); return `<div class="dbar"><span class="xt"><b>${esc(x.ex.name)}</b><small>${esc(x.ex.part)}</small><em>${kg(x.v)}</em><small class="dd${d[0] === '+' ? ' up' : ''}">${d}</small></span><span class="xp"><i style="width:${pct(x.v)}%;background:${colorOf(x.ex.part)}"></i>${x.b ? `<u style="left:${pct(x.b)}%"></u>` : ''}</span></div>`; }).join('')}
    ${list.some(x => x.b) ? '<p class="hint">점선은 지난번 같은 종목이에요</p>' : ''}${no.length ? `<p class="hint">그래프에 없는 종목: ${esc(no.join(', '))} (${no.some(n => S.exercises.some(x => x.name === n && usesBw(x))) ? '체중이나 ' : ''}무게 기록이 없어요)</p>` : ''}</div>`;
}
/** i: 오늘 몇 번째 운동인지(0부터), busyNow: 다른 운동을 하는 중이면 이어서 하기를 숨긴다 */
function doneCard(w, i = 0, busyNow = false) {
  const prs = prsOf(w);
  let n = 0, vol = 0;
  const rows = w.entries.map(e => {
    const ex = exById(e.exId) || { name: '?', type: 'weight' };
    const sets = e.sets.filter(hasVal);
    n += sets.length;
    sets.forEach(s => { vol += volOf(ex, s, w); });
    return `<div class="de"><b>${esc(ex.name)}</b>${prs.has(e.exId) ? prTag(w, ex) : ''}<ol>${sets.map(s => `<li>${esc(setText(ex.type, s))}</li>`).join('')}</ol></div>`;
  }).join('');
  const dur = durText(w);
  return `<section class="card donecard">
    <div class="dc-top"><span class="dc-ok"></span><div><b>${i ? `${i + 1}번째 운동 완료` : '오늘 운동 완료'}</b><small>${new Date(w.finished).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' })}에 끝냄</small></div>
      ${i ? '' : `<button class="bwbtn" data-act="bwedit" data-d="${w.date}">${S.bwLog[w.date] != null || S.fatLog[w.date] != null ? `<b>${S.bwLog[w.date] != null ? `${fmt(S.bwLog[w.date])}kg` : `${fmt(S.fatLog[w.date])}%`}</b><small>${S.bwLog[w.date] == null ? '체지방' : S.fatLog[w.date] != null ? `체지방 ${fmt(S.fatLog[w.date])}%` : '체중'}</small>` : '<span>＋ 체중 기록</span>'}</button>`}</div>
    <div class="stats dstats">${dur ? `<div><b>${dur}</b><small>운동 시간</small></div>` : ''}<div><b>${w.entries.length}</b><small>종목</small></div><div><b>${n}</b><small>세트</small></div>${vol ? `<div><b>${Math.round(vol).toLocaleString()}</b><small>볼륨 kg</small></div>` : ''}</div>
    ${doneBars(w)}
    <button class="dtoggle" data-act="donedetail" data-w="${w.id}">${ui.doneDetail === w.id ? '상세 접기 ▴' : '상세 보기 ▾'}</button>
    ${ui.doneDetail === w.id ? `<div class="ddetail">${rows}${w.note ? `<div class="dnote">${esc(w.note)}</div>` : ''}</div>` : ''}
    ${busyNow ? '' : `<button class="btn wide ghost" data-act="resume" data-w="${w.id}">이어서 하기 · 수정</button>`}
  </section>`;
}

/** 그날 실제로 한 부위를 한 순서대로 */
const partsIn = w => [...new Set(w.entries.filter(e => e.sets.some(hasVal)).map(e => (exById(e.exId) || { part: '기타' }).part))];
const colorOf = p => PCOLOR[p] || '#8d929b';
function workoutCard(w) {
  const ps = partsIn(w), d = pdate(w.date), dur = w.finished ? durText(w) : '';
  const prs = [...prsOf(w)].map(exById).filter(Boolean), note = (w.note || '').trim();
  const pi = prs.length ? prInfo(w, prs[0]) : null;
  return `<button class="card wc" data-act="wopen" data-w="${w.id}">
    <span class="wbars" aria-hidden="true">${(ps.length ? ps : ['기타']).map(p => `<i style="background:${colorOf(p)}"></i>`).join('')}</span>
    <span class="wbody"><span class="wc-top"><b>${ps.join(' · ') || '적은 세트가 없어요'}</b><small>${d.getDate()}일 ${DOW[d.getDay()]}${dur ? ` · ${dur}` : ''}</small></span>
    ${prs.length ? `<span class="wpr">${esc(prs[0].name)} 신기록${pi ? ` <b>${pi.val}</b>${pi.diff ? ` (${pi.diff})` : ''}` : ''}${prs.length > 1 ? ` 외 ${prs.length - 1}개` : ''}</span>` : ''}
    ${note ? `<span class="wmemo">“${esc(note)}”</span>` : ''}</span></button>`;
}

function editorHTML(w) {
  const entries = w.entries.map((e, i) => entryHTML(w, e, i)).join('');
  return `${entries || `<div class="empty">아래 버튼으로 종목을 추가하세요</div>`}
    <button class="btn wide ghost add" data-act="pick" data-kind="w" data-id="${w.id}">＋ 종목 추가</button>
    <div class="lbl">운동 메모</div>
    <textarea class="memo" data-wnote="${w.id}" rows="3" placeholder="컨디션, 느낀 점, 다음에 바꿀 것…">${esc(w.note)}</textarea>`;
}

function entryHTML(w, e, idx) {
  const ex = exById(e.exId) || { name: '(삭제된 종목)', type: 'weight', part: '기타' };
  const prev = prevFor(e.exId, w);
  const ps = prev ? prev.e.sets.filter(hasVal) : [];
  const prevLine = prev
    ? `<div class="prev"><span>지난번 ${short(prev.w.date)}</span> ${ps.length}세트</div>`
    : `<div class="prev first">첫 기록이에요</div>`;
  const rows = e.sets.map((s, i) => rowHTML(w, e, ex, s, i, ps[i] || ps[ps.length - 1])).join('');
  const ids = `data-w="${w.id}" data-e="${e.id}"`;
  return `<section class="card entry">
    <div class="eh"><div><b>${esc(ex.name)}</b><small>${esc(ex.part)}</small></div>
      <div class="emenu">
        <button data-act="emove" data-d="-1" ${ids} ${idx === 0 ? 'disabled' : ''} aria-label="위로">↑</button>
        <button data-act="emove" data-d="1" ${ids} ${idx === w.entries.length - 1 ? 'disabled' : ''} aria-label="아래로">↓</button>
        <button data-act="edel" ${ids} aria-label="종목 삭제">✕</button>
      </div></div>
    <div class="prow">${prevLine}${exById(e.exId) ? `<button class="memob${(ex.note || '').trim() ? ' on' : ''}" data-act="exnote" data-x="${ex.id}" aria-label="${esc(ex.name)} 메모">메모</button>` : ''}</div>
    ${usesBw(ex) ? bwNote(ex, w) : ''}
    <div class="set head${uniIn(ex, e) ? ' uni' : ''}"><span>세트</span>${headOf(ex, e).map(x => `<span>${x}</span>`).join('')}<span>완료</span></div>
    ${rows}
    <button class="lnk addset" data-act="addset" ${ids}>＋ 세트 추가</button>
  </section>`;
}

function bwNote(ex, w) {
  const bw = bwOf(w);
  if (bw && !w) return `<p class="anote">볼륨은 운동한 날의 체중${ex.type === 'assist' ? '에서 보조 무게를 뺀' : '에 추가 중량을 더한'} 값으로 계산해요.</p>`;
  return bw ? `<p class="anote">${ex.type === 'assist' ? `체중 ${fmt(bw)}kg에서 보조 무게를 뺀 값으로` : `체중 ${fmt(bw)}kg에 추가 중량을 더한 값으로`} 볼륨을 계산해요.</p>`
    : `<button class="anote need" data-act="bwedit" data-d="${w ? w.date : dstr()}">체중을 입력하면 볼륨이 계산돼요 ›</button>`;
}
function rowHTML(w, e, ex, s, i, p) {
  const ids = `data-w="${w.id}" data-e="${e.id}" data-s="${s.id}"`;
  const ph = f => (pastVal(p, f) != null ? fmt(pastVal(p, f)) : ex.type === 'bodyweight' && f === 'w' ? '-' : '');
  const inp = f => `<input class="in" ${ids} data-f="${f}" ${numAttr(f === 'r' || f === 'rr')} enterkeyhint="done" autocomplete="off" value="${fmt(s[f])}" placeholder="${ph(f)}" aria-label="세트 ${i + 1} ${heads[fs.indexOf(f)]}">`;
  const open = ui.open.has(s.id);
  const tag = s.rpe != null || s.note ? `<em>${s.rpe != null ? '@' + fmt(s.rpe) : ''}${s.note ? '✎' : ''}</em>` : '';
  const fs = fieldsOf(ex, e), heads = headOf(ex, e), uni = uniIn(ex, e) ? ' uni' : '';
  let h = `${s.pump ? '<div class="pumph">펌핑 세트</div>' : ''}<div class="set${uni}${s.done ? ' done' : ''}">
    <button class="sn${open ? ' on' : ''}" data-act="setmenu" ${ids} aria-label="세트 ${i + 1} 메뉴">${i + 1}${tag}</button>
    ${fs.map(inp).join('')}
    <button class="chk" data-act="done" ${ids} aria-label="세트 완료">✓</button></div>`;
  (s.drops || []).forEach((q, j) => {
    const pq = p && partsOf(p)[j + 1], g = `${ids} data-g="${q.id}"`;
    const di = (f, k) => `<input class="in" ${g} data-f="${f}" ${numAttr(f === 'r' || f === 'rr')} enterkeyhint="done" autocomplete="off" value="${fmt(q[f])}" placeholder="${pastVal(pq, f) != null ? fmt(pastVal(pq, f)) : ''}" aria-label="드롭 ${j + 1} ${heads[k]}">`;
    h += `<div class="set drop${uni}${s.done ? ' done' : ''}"><span class="arr" aria-hidden="true">↳</span>${fs.map(di).join('')}<button class="dropx" data-act="dropdel" ${g} aria-label="드롭 ${j + 1} 지우기">✕</button></div>`;
  });
  if (open) {
    h += `<div class="setx">
      <div class="rpe"><span>RPE</span>${[6, 7, 8, 9, 10].map(v => `<button class="chip${s.rpe === v ? ' on' : ''}" data-act="rpe" data-v="${v}" ${ids}>${v}</button>`).join('')}</div>
      <input class="in note" ${ids} data-f="note" placeholder="세트 메모" value="${esc(s.note)}">
      <div class="setb">${ex.type === 'cardio' ? '' : `<button class="lnk" data-act="dropadd" ${ids}>＋ 드롭세트</button>${canPump(ex) ? `<button class="lnk" data-act="pumpadd" ${ids}>＋ 펌핑 세트</button>` : `<button class="lnk" data-act="dropadd" data-n="2" ${ids}>＋ 드롭세트 ×2</button>`}`}<button class="lnk red" data-act="delset" ${ids}>이 세트 삭제</button></div></div>`;
  }
  return h;
}

function viewHistory() {
  const ws = S.workouts.filter(w => w.entries.length).sort(byDateDesc);
  let h = `<header class="ph"><h1>기록</h1><button class="btn sm ghost" data-act="pastnew">＋ 다른 날 기록</button></header>`;
  if (!ws.length) return h + `<div class="empty">아직 기록이 없어요.<br>운동 탭에서 첫 운동을 남겨보세요.</div>`;
  const cur = dstr().slice(0, 7), first = ws[ws.length - 1].date.slice(0, 7), last = ws[0].date > dstr() ? ws[0].date.slice(0, 7) : cur;
  let ym = ui.histMonth || cur; if (ym < first) ym = first; if (ym > last) ym = last;
  const mws = ws.filter(w => w.date.startsWith(ym)), part = ui.histPart;
  const hex = ui.histEx && exById(ui.histEx), did = w => w.entries.some(e => e.exId === ui.histEx && e.sets.some(hasVal));
  const list = hex ? mws.filter(did) : part ? mws.filter(w => partsIn(w).includes(part)) : mws, picked = hex ? hex.name : part;
  h += monthChart(ym, mws, first, last);
  h += `<div class="lbl hlbl"><span>${picked ? `${esc(picked)} · ${list.length}번` : '운동한 날'}</span><span>지금까지 ${new Set(ws.filter(logged).map(w => w.date)).size}일</span></div>`;
  return h + (list.map(workoutCard).join('') || `<div class="empty sm">${picked ? `이 달에는 ${esc(picked)} 기록이 없어요` : '이 달에는 기록이 없어요'}</div>`);
}

const addMonth = (ym, n) => { const [y, m] = ym.split('-').map(Number); return dstr(new Date(y, m - 1 + n, 1)).slice(0, 7); };
/** 종목이 쓰는 세부 부위 { m: 주로, a: 보조 }. 부위를 바꿔서 안 맞게 된 값은 버린다 */
function subOf(ex) {
  const ok = SUBS[ex.part] || {}, o = ex.sub || SUB_MAP[nameKey(ex.name)] || {};
  return { m: (o.m || []).filter(x => ok[x]), a: (o.a || []).filter(x => ok[x]) };
}
/** 주로 쓰는 곳 70%, 보조 30%. 한쪽만 골랐으면 그쪽이 100% */
function subShare(ex) {
  const { m, a } = subOf(ex), o = {};
  const M = a.length ? (m.length ? 0.7 : 0) : 1;
  for (const x of m) o[x] = M / m.length;
  for (const x of a) o[x] = (1 - M) / a.length;
  return m.length || a.length ? o : { '': 1 };
}
/** 고른 부위 안에서 세부 부위가 차지하는 비율(원그래프) */
function pieHTML(part, ws) {
  const cols = SUBS[part]; if (!cols) return '';
  const byEx = histOf(ws, ex => ex.id), sum = {}, unset = [];
  let tot = 0;
  for (const [id, v] of Object.entries(byEx)) {
    const ex = exById(id); if (ex.part !== part) continue;
    tot += v;
    for (const [k, r] of Object.entries(subShare(ex))) { sum[k] = (sum[k] || 0) + v * r; if (!k) unset.push(ex.name); }
  }
  if (!tot) return `<p class="hint pnone">${!isCnt() && ws.some(w => partsIn(w).includes(part)) ? '이 달에는 볼륨이 없어요. 횟수로 보면 비율이 나와요' : `이 달에는 ${part} 기록이 없어요`}</p>`;
  const rows = [...Object.keys(cols), ...(sum[''] ? [''] : [])].map(k => ({ k, v: sum[k] || 0, c: cols[k] || '#5e636b' }));
  // 반올림해도 합이 100이 되게 나머지가 큰 것부터 1씩 더한다
  rows.forEach(r => { r.x = r.v / tot * 100; r.p = Math.floor(r.x + 1e-9); });
  [...rows].sort((a, b) => (b.x - b.p) - (a.x - a.p)).slice(0, 100 - rows.reduce((a, r) => a + r.p, 0)).forEach(r => { r.p++; });
  let at = 0;
  const pt = t => `${(60 + 58 * Math.sin(t * 2 * Math.PI)).toFixed(2)} ${(60 - 58 * Math.cos(t * 2 * Math.PI)).toFixed(2)}`;
  const pies = rows.filter(r => r.v > 0).map(r => {
    const f = r.v / tot, a = at, b = at += f;
    return f > 0.9999 ? `<circle cx="60" cy="60" r="58" fill="${r.c}"/>` : `<path d="M60 60L${pt(a)}A58 58 0 ${f > 0.5 ? 1 : 0} 1 ${pt(b)}Z" fill="${r.c}"/>`;
  }).join('');
  const label = k => k || '안 고른 종목';
  return `<div class="pie"><div class="pt"><b>${part} 세부 부위</b><small>${isCnt() ? '횟수' : '볼륨'} 비율</small></div>
    <div class="pw"><svg viewBox="0 0 120 120" role="img" aria-label="${part} ${rows.filter(r => r.v).map(r => `${label(r.k)} ${r.p}%`).join(', ')}">${pies}</svg>
    <ul>${rows.map(r => `<li class="${r.v ? '' : 'zero'}"><i style="background:${r.c}"></i><span>${label(r.k)}</span><b>${r.v && !r.p ? '1% 미만' : `${r.p}%`}</b></li>`).join('')}</ul></div>
    ${unset.length ? `<p class="hint">${esc(unset.join(', '))}: 종목 수정에서 세부 부위를 고르면 비율에 들어가요</p>` : ''}</div>`;
}
function volBy(ws, key) {
  const o = {};
  for (const w of ws) for (const e of w.entries) {
    const ex = exById(e.exId); if (!ex) continue;
    const v = e.sets.filter(hasVal).reduce((a, s) => a + volOf(ex, s, w), 0);
    if (v) o[key(ex)] = (o[key(ex)] || 0) + v;
  }
  return o;
}
const volByPart = ws => volBy(ws, ex => ex.part);
/** 횟수: 세트에서 든 횟수를 모두 더한다. 드롭과 좌우도 볼륨처럼 전부 포함하고, 유산소는 횟수가 없어 빠진다 */
function repsBy(ws, key) {
  const o = {};
  for (const w of ws) for (const e of w.entries) {
    const ex = exById(e.exId); if (!ex || ex.type === 'cardio') continue;
    const n = e.sets.filter(hasVal).flatMap(loadsOf).reduce((a, s) => a + (s.r || 0), 0);
    if (n) o[key(ex)] = (o[key(ex)] || 0) + n;
  }
  return o;
}
const isCnt = () => ui.histVal === 'cnt';
const histOf = (ws, key) => (isCnt() ? repsBy : volBy)(ws, key);
const valText = v => (isCnt() ? `${(v || 0).toLocaleString()}회` : kgText(v));
const kgText = v => `${Math.round(v || 0).toLocaleString()}kg`;
const diffText = (a, b, vs) => { const d = Math.round((a || 0) - (b || 0)); return d ? `${vs}보다 ${d < 0 ? '−' : '+'}${valText(Math.abs(d))}` : `${vs}과 같아요`; };
/** 종목별: 볼륨이나 횟수가 큰 순서로 가로 막대. 처음에는 7개만 보여준다 */
function exBars(mws, pws, hasPast, vs) {
  const a = histOf(mws, ex => ex.id), b = histOf(pws, ex => ex.id), vol = volBy(mws, ex => ex.id), top = 7;
  const all = Object.keys(a).sort((x, y) => a[y] - a[x] || (vol[y] || 0) - (vol[x] || 0));
  if (!all.length) return `<div class="empty sm">이 달에는 ${isCnt() ? '횟수' : '볼륨'} 기록이 없어요</div>`;
  let ids = ui.histMore ? all : all.slice(0, top);
  if (ui.histEx && a[ui.histEx] && !ids.includes(ui.histEx)) ids = [...ids, ui.histEx];
  const mx = Math.max(...ids.map(id => Math.max(a[id], b[id] || 0)));
  const pct = v => (v / mx * 100).toFixed(1);
  return `<div class="xbars${ui.histEx ? ' picked' : ''}">${ids.map(id => { const ex = exById(id), on = ui.histEx === id;
    return `<button class="${on ? 'on' : ''}" data-act="histex" data-x="${id}" aria-pressed="${on}" aria-label="${esc(ex.name)} ${isCnt() ? '횟수' : '볼륨'} ${valText(a[id])}${b[id] ? `, ${vs} ${valText(b[id])}` : ''}"><span class="xt"><b>${esc(ex.name)}</b><small>${esc(ex.part)}</small><em>${valText(a[id])}</em></span><span class="xp"><i style="width:${pct(a[id])}%;background:${colorOf(ex.part)}"></i>${b[id] ? `<u style="left:${pct(b[id])}%"></u>` : ''}</span></button>`; }).join('')}</div>
    ${all.length > top ? `<button class="lnk xmore" data-act="histmore">${ui.histMore ? '접기 ▴' : `${all.length}종목 모두 보기 ▾`}</button>` : ''}`;
}
/** 한 달 볼륨이나 횟수를 부위별·종목별로 비교한다. 점선 = 지난달(이번 달을 볼 때는 지난달 같은 날짜까지) */
function monthChart(ym, mws, first, last) {
  const cur = dstr().slice(0, 7), now = ym === cur, pm = addMonth(ym, -1), day = dstr().slice(8);
  const pws = S.workouts.filter(w => w.date.startsWith(pm) && (!now || w.date.slice(8) <= day));
  const a = histOf(mws, ex => ex.part), b = histOf(pws, ex => ex.part), hasPast = Object.keys(b).length > 0;
  const ps = Object.keys(PCOLOR).concat('유산소', '기타').filter(p => PCOLOR[p] || a[p] || b[p]);
  const mx = Math.max(1, ...ps.map(p => Math.max(a[p] || 0, b[p] || 0))), H = 180;
  // 점선이 막대 바로 위에 있으면 숫자를 점선 위로 올린다
  const px = v => Math.round((v || 0) / mx * H), labelY = p => { const x = px(a[p]), y = hasPast ? px(b[p]) : 0; return (y > x && y < x + 22 ? y + 2 : x) + 3; };
  const ton = v => (v ? isCnt() ? valText(v) : (v < 1000 ? `${Math.round(v)}kg` : `${(v / 1000).toFixed(1)}t`) : '-');
  // 며칠 전은 이번 달을 볼 때만. 볼륨이 없는 맨몸 운동도 한 것으로 센다
  const lastDay = {};
  if (now) for (const w of S.workouts) if (w.date <= dstr()) for (const p of partsIn(w)) if (!lastDay[p] || lastDay[p] < w.date) lastDay[p] = w.date;
  const agoN = p => (lastDay[p] ? daysAgo(lastDay[p]) : null), oldest = Math.max(...ps.map(p => agoN(p) ?? -1));
  const agoT = p => { const n = agoN(p); return n == null ? '-' : n === 0 ? '오늘' : n === 1 ? '어제' : `${n}일 전`; };
  const tot = Object.values(volByPart(mws)).reduce((x, y) => x + y, 0), days = new Set(mws.filter(logged).map(w => w.date)).size;
  const [y, m] = ym.split('-').map(Number), sel = ui.histPart;
  const vs = now ? '지난달 같은 기간' : '전달';
  let hint = hasPast ? `점선은 ${vs} · 막대를 누르면 세부 부위가 나와요` : '막대를 누르면 세부 부위 비율이 나와요';
  if (sel) {
    hint = `${sel} ${valText(a[sel])}` + (hasPast ? ` · ${diffText(a[sel], b[sel], vs)}` : '');
  }
  if (ui.histBy === 'ex') {
    const id = ui.histEx, xa = histOf(mws, ex => ex.id), xb = histOf(pws, ex => ex.id);
    hint = id ? `${esc(exById(id).name)} ${valText(xa[id])}` + (xb[id] ? ` · ${diffText(xa[id], xb[id], vs)}` : hasPast ? ` · ${vs}에는 안 했어요` : '')
      : !Object.keys(xa).length ? '' : hasPast ? `세로 점선은 ${vs}이에요` : '막대를 누르면 그 종목만 모아 봐요';
  }
  return `<section class="card mchart">
    <div class="calh"><button data-act="histnav" data-v="${addMonth(ym, -1)}" ${ym <= first ? 'disabled' : ''} aria-label="이전 달">‹</button>
      <div><b>${y === new Date().getFullYear() ? '' : `${y}년 `}${m}월</b><small>${days}일 운동${tot ? ` · 볼륨 ${Math.round(tot).toLocaleString()}kg` : ''}</small></div>
      <button data-act="histnav" data-v="${addMonth(ym, 1)}" ${ym >= last ? 'disabled' : ''} aria-label="다음 달">›</button></div>
    <div class="hsegs">${[['histBy', 'histby', [['part', '부위별'], ['ex', '종목별']]], ['histVal', 'histval', [['vol', '볼륨'], ['cnt', '횟수']]]].map(([k, act, o]) => `<div class="eqrow hseg">${o.map(([v, l]) => `<button class="${ui[k] === v ? 'on' : ''}" data-act="${act}" data-v="${v}" aria-pressed="${ui[k] === v}">${l}</button>`).join('')}</div>`).join('')}</div>
    ${ui.histBy === 'ex' ? exBars(mws, pws, hasPast, vs) : `<div class="mbars${sel ? ' picked' : ''}" style="grid-template-columns:repeat(${ps.length},minmax(0,1fr))">${ps.map(p => `<button class="${sel === p ? 'on' : ''}" data-act="histpart" data-v="${p}" aria-pressed="${sel === p}" aria-label="${p} ${isCnt() ? '횟수' : '볼륨'} ${valText(a[p])}${hasPast ? `, ${vs} ${valText(b[p])}` : ''}${now ? `, 마지막 운동 ${agoT(p)}` : ''}">
      <span class="plot"><em style="bottom:${labelY(p)}px">${ton(a[p])}</em><i style="height:${Math.round((a[p] || 0) / mx * H)}px;background:${colorOf(p)}"></i>${hasPast && b[p] ? `<u style="bottom:${Math.round(b[p] / mx * H)}px"></u>` : ''}</span>
      <span class="pn">${p}</span>${now ? `<small class="${agoN(p) != null && agoN(p) === oldest && oldest > 1 ? 'old' : ''}">${agoT(p)}</small>` : ''}</button>`).join('')}</div>`}
    <p class="hint">${hint}</p>${sel && ui.histBy === 'part' ? pieHTML(sel, mws) : ''}</section>`;
}

function viewEdit() {
  const w = findW(ui.editId);
  if (!w) { ui.view = 'history'; return viewHistory(); }
  return `<div class="bar"><button class="lnk" data-act="tab" data-v="history">‹ 기록</button></div>
    <header class="ph"><h1>${dlabel(w.date)}</h1></header>
    <div class="sum" id="sum-${w.id}">${sumText(w)}</div>${editorHTML(w)}`;
}

function viewRoutines() {
  let h = `<header class="ph"><h1>루틴</h1><div class="phb"><button class="btn sm ghost" data-act="exmanage">종목 설정</button><button class="btn sm" data-act="rnew">＋ 새 루틴</button></div></header>`;
  if (!S.routines.length) return h + `<div class="empty">예: "Push Day", "Leg Day"처럼<br>자주 하는 종목 묶음을 만들어두세요.</div>`;
  const many = S.routines.length > 1;
  if (ui.rsort && many) {
    const last = S.routines.length - 1, nm = r => esc(r.name || '이름 없는 루틴');
    return h + `<section class="card">${S.routines.map((r, i) => `<div class="ri"><span>${nm(r)}</span><div class="emenu">
      <button data-act="rorder" data-r="${r.id}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="${nm(r)} 위로">↑</button>
      <button data-act="rorder" data-r="${r.id}" data-d="1" ${i === last ? 'disabled' : ''} aria-label="${nm(r)} 아래로">↓</button></div></div>`).join('')}</section>
      <p class="hint">Start!를 눌렀을 때도 이 순서로 나와요.</p><button class="btn wide" data-act="rsort">완료</button>`;
  }
  for (const r of S.routines) {
    const names = r.exIds.map(id => (exById(id) || {}).name).filter(Boolean);
    h += `<button class="card rc" data-act="redit" data-r="${r.id}">
      <span class="rc-main"><b>${esc(r.name || '이름 없는 루틴')}</b><small>${esc(names.join(' · ') || '종목 없음')}</small></span><i class="rc-go" aria-hidden="true">›</i></button>`;
  }
  return h + (many ? '<p class="hint ctr">카드를 길게 누른 채 끌면 순서를 바꿀 수 있어요</p><button class="lnk center rsortb" data-act="rsort">버튼으로 바꾸기</button>' : '');
}

function viewRoutineEdit() {
  const r = findR(ui.routineId);
  if (!r) { ui.view = 'routines'; return viewRoutines(); }
  const items = r.exIds.map((id, i) => {
    const ex = exById(id); if (!ex) return '';
    return `<div class="ri"><span>${esc(ex.name)}<small>${esc(ex.part)}</small></span>
      <div class="emenu"><button data-act="rmove" data-i="${i}" data-d="-1" ${i === 0 ? 'disabled' : ''}>↑</button>
      <button data-act="rmove" data-i="${i}" data-d="1" ${i === r.exIds.length - 1 ? 'disabled' : ''}>↓</button>
      <button data-act="rdelex" data-i="${i}">✕</button></div></div>`;
  }).join('');
  return `<div class="bar"><button class="lnk" data-act="tab" data-v="routines">‹ 루틴</button></div>
    <input class="title-in" data-rname="${r.id}" value="${esc(r.name)}" placeholder="루틴 이름 (예: Push Day)">
    <section class="card">${items || '<div class="empty sm">종목을 추가하세요</div>'}</section>
    <button class="btn wide ghost add" data-act="pick" data-kind="r" data-id="${r.id}">＋ 종목 추가</button>
    <button class="btn wide" data-act="startRoutine" data-r="${r.id}" ${r.exIds.length ? '' : 'disabled'}>이 루틴으로 오늘 운동 시작</button>
    <button class="lnk red center" data-act="rdelete" data-r="${r.id}">루틴 삭제</button>`;
}

/* ---------- progress ---------- */
const METRICS = {
  weight: [['1rm', '예상 1RM', 'kg'], ['max', '최고 무게', 'kg'], ['vol', '볼륨', 'kg']],
  bodyweight: [['reps', '최대 횟수', '회'], ['total', '총 횟수', '회']],
  assist: [['max', '실제 무게', 'kg'], ['1rm', '예상 1RM', 'kg'], ['vol', '볼륨', 'kg'], ['reps', '최대 횟수', '회']],
  cardio: [['d', '거리', 'km'], ['t', '시간', '분']],
};
function metricOf(key, sets, ex, w) {
  const v = sets.filter(hasVal).flatMap(loadsOf).map(s => (ex ? effSet(ex, s, w) : s));
  const mx = a => (a.length ? Math.max(...a) : 0);
  switch (key) {
    case '1rm': return mx(v.map(s => e1rm(s.w, s.r)));
    case 'max': return mx(v.map(s => s.w || 0));
    case 'vol': return v.reduce((a, s) => a + (s.w || 0) * (s.r || 0), 0);
    case 'reps': return mx(v.map(s => s.r || 0));
    case 'total': return v.reduce((a, s) => a + (s.r || 0), 0);
    case 'd': return v.reduce((a, s) => a + (s.d || 0), 0);
    case 't': return v.reduce((a, s) => a + (s.t || 0), 0);
  }
  return 0;
}
/** 종목의 기구. 직접 고른 값(x.equip)이 없으면 이름과 기록 방식으로 짐작한다. 유산소는 나누지 않는다 */
function equipOf(x) {
  if (x.type === 'cardio') return null;
  if (x.equip) return x.equip;
  if (x.type === 'bodyweight') return '맨몸';
  if (x.type === 'assist') return '머신';
  const n = nameKey(x.name), has = re => re.test(n);
  if (has(/^암풀다운|스트레이트암|케이블|푸시다운|푸쉬다운|페이스풀|크로스오버|cable|pushdown|facepull|crossover/)) return '케이블';
  if (has(/머신|machine/)) return '머신';
  if (has(/^라잉트라이|스컬크러셔|skullcrusher/)) return '바벨';
  if (has(/덤벨|dumbbell|해머컬|hammercurl|레터럴|lateral|리어델트|불가리안|bulgarian|런지|lunge|트라이셉스익스텐션/)) return '덤벨';
  if (has(/머신|스미스|펙덱|풀다운|레그프레스|레그익스텐션|레그컬|카프|티바|핵스쿼트|v스쿼트|어덕션|어브덕션|시티드|이너타이|아웃타이|machine|smith|pecdeck|pulldown|legpress|legextension|legcurl|calf|t-?bar|hacksquat|seated|adduction|abduction/)) return '머신';
  if (has(/바벨|벤치프레스|데드리프트|스쿼트|오버헤드프레스|밀리터리|쓰러스트|스러스트|barbell|benchpress|deadlift|squat|overheadpress|militarypress|hipthrust/)) return '바벨';
  return '기타';
}

/** 목록 순서: 부위마다 비슷한 동작끼리 모은다. 위에서부터 먼저 맞는 줄이 그 종목의 자리 */
const MOVES = {
  가슴: [/^(?!.*(인클라인|디클라인|incline|decline)).*(프레스|press)/, /(인클라인|incline).*(프레스|press)/, /(디클라인|decline).*(프레스|press)/, /플라이|펙덱|fly|pecdeck/, /크로스오버|crossover/, /풀오버|pullover/, /딥스|dips?/, /푸시업|푸쉬업|팔굽혀|push-?up/],
  등: [/데드리프트|deadlift/, /^암풀다운|스트레이트암|straightarm/, /풀다운|pulldown/, /풀업|턱걸이|pull-?up/, /친업|chin-?up/, /시티드|seated/, /하이로우|highrow/, /티바|t-?bar/, /로우|row/, /익스텐션|extension/],
  하체: [/스쿼트|squat/, /레그프레스|legpress/, /런지|lunge/, /익스텐션|extension/, /레그컬|legcurl/, /데드리프트|deadlift/, /쓰러스트|스러스트|브릿지|thrust|bridge/, /어덕션|이너타이|adduction/, /어브덕션|아웃타이|abduction/, /카프|calf/],
  어깨: [/프레스|press/, /레터럴|lateral/, /프론트|front/, /리어|rear/, /페이스풀|facepull/, /업라이트|upright/, /슈러그|shrug/],
  팔: [/^(?!.*(해머|hammer)).*(컬|curl)/, /해머|hammer/, /푸시다운|푸쉬다운|pushdown/, /익스텐션|extension/, /킥백|kickback/],
  복근: [/크런치|crunch/, /레이즈|raise/, /플랭크|plank/],
};
const moveOf = x => { const m = MOVES[x.part] || [], i = m.findIndex(re => re.test(nameKey(x.name))); return i < 0 ? 99 : i; };
/** 기구 → 동작 → 양손 먼저, 한쪽씩은 뒤 → 이름이 짧은 기본 동작 먼저 */
function byMove(a, b) {
  const eq = x => { const i = EQUIPS.indexOf(equipOf(x)); return i < 0 ? 99 : i; };
  if (a.type === 'cardio' && b.type === 'cardio') return 0; // 유산소는 원래 순서대로
  return eq(a) - eq(b) || moveOf(a) - moveOf(b) || isUni(a) - isUni(b) || nameKey(a.name).length - nameKey(b.name).length || a.name.localeCompare(b.name, 'ko');
}

/* ---------- goals ----------
   종목 목표는 ex.goals[지표], 나머지는 S.goals.week(숫자), S.goals.bw·fat({ v, from: 정할 때의 값 })에 둔다 */
const G_STEP = { bw: 0.5, fat: 0.5, week: 1, '1rm': 2.5, max: 2.5, vol: 100, reps: 1, total: 5, d: 0.5, t: 5 };
const weekOf = ds => { const d = pdate(ds); d.setDate(d.getDate() - d.getDay()); return dstr(d); };
/** 일요일에 시작하는 주마다 운동한 날 수. 쉰 주는 0 */
function weekCounts() {
  const days = [...new Set(S.workouts.filter(logged).map(w => w.date))].sort();
  if (!days.length) return [];
  const n = {}; days.forEach(d => { const k = weekOf(d); n[k] = (n[k] || 0) + 1; });
  const out = [], end = weekOf(dstr());
  for (const d = pdate(weekOf(days[0])); dstr(d) <= end; d.setDate(d.getDate() + 7)) out.push({ date: dstr(d), y: n[dstr(d)] || 0 });
  return out;
}
/** k: 'bw' | 'fat' | 'week' | 'ex'(종목 x의 지표 m). cur는 몸 기록이면 최근 값, 종목이면 최고 기록 */
function goalInfo(k, x, m) {
  if (k === 'ex') {
    const ex = exById(x), [, label, unit] = Object.values(METRICS).flat().find(a => a[0] === m);
    const best = S.workouts.reduce((b, w) => w.entries.filter(e => e.exId === x).reduce((c, e) => Math.max(c, metricOf(m, e.sets, ex, w)), b), 0);
    const v = (ex.goals || {})[m] ?? null;
    return { label: `${ex.name} ${label}`, unit, v, cur: best ? Math.round(best * 10) / 10 : null, down: false, step: G_STEP[m] };
  }
  if (k === 'week') {
    const c = weekCounts().pop();
    return { label: '주간 운동', unit: '회', v: S.goals.week ?? null, cur: c ? c.y : 0, down: false, step: 1 };
  }
  const g = S.goals[k], l = lastBody(k), log = bodyLog(k), first = log[Object.keys(log).sort()[0]];
  return { label: BODY[k].label, unit: BODY[k].unit, v: g ? g.v : null, cur: l ? l.v : null, down: !!g && g.v < (g.from ?? first ?? Infinity), step: G_STEP[k] };
}
function goalLeft(i) {
  if (i.cur == null) return '기록하면 남은 양이 보여요';
  const d = Math.round((i.down ? i.cur - i.v : i.v - i.cur) * 10) / 10;
  return d <= 0 ? '<em>달성!</em>' : `${fmt(d)}${i.unit} 남음`;
}
const goalIds = (k, x, m) => `data-act="goaledit" data-k="${k}"${x ? ` data-x="${x}" data-m="${m}"` : ''}`;
function goalRow(k, x, m) {
  const i = goalInfo(k, x, m);
  return i.v == null ? `<button class="btn wide ghost goalrow" ${goalIds(k, x, m)}>＋ 목표 정하기</button>`
    : `<button class="card goalrow" ${goalIds(k, x, m)}><b>목표 ${fmt(i.v)}${i.unit}</b><span>${goalLeft(i)} ›</span></button>`;
}
/** 설정의 목표 목록 */
function goalList() {
  const li = (k, x, m) => { const i = goalInfo(k, x, m); return `<button class="li" ${goalIds(k, x, m)}><span>${esc(i.label)}</span><span>${i.v == null ? '정하기 ›' : `${fmt(i.v)}${i.unit} · ${i.cur == null ? '기록 전' : goalLeft(i)} ›`}</span></button>`; };
  return ['bw', 'fat', 'week'].map(k => li(k)).join('')
    + S.exercises.filter(x => !x.hidden && x.goals).flatMap(x => METRICS_OF(x).filter(a => x.goals[a[0]] != null).map(a => li('ex', x.id, a[0]))).join('');
}
const METRICS_OF = ex => (fullBody(ex) ? [...METRICS.bodyweight, ['vol', '볼륨', 'kg']] : METRICS[ex.type]);
/** 종목 수정 창에서 정하는 목표(볼륨·총 횟수는 분석에서만) */
const goalFields = type => METRICS[type].filter(a => a[0] !== 'vol' && a[0] !== 'total' && !(type === 'assist' && a[0] === 'reps'));

/** 목표를 이어서 채운 주 수. 이번 주는 아직 안 끝났으니 못 채웠어도 연속을 끊지 않는다 */
function weekStreak(ws, g) {
  let i = ws.length - 1, n = 0;
  if (ws[i].y < g) i--;
  while (i >= 0 && ws[i].y >= g) { n++; i--; }
  return n;
}
function weekProgress() {
  const ws = weekCounts();
  if (!ws.length) return `<div class="empty">운동을 기록하면 주마다 몇 번 했는지 그려져요.</div>${goalRow('week')}`;
  const g = S.goals.week, past = ws.slice(0, -1), avg = past.length ? past.reduce((a, w) => a + w.y, 0) / past.length : null;
  return `<section class="card chart">${chart(ws, '회', true, g)}</section>${goalRow('week')}
    <div class="stats"><div><b>${ws[ws.length - 1].y}회</b><small>이번 주</small></div>${avg == null ? '' : `<div><b>${fmt(Math.round(avg * 10) / 10)}회</b><small>지난주까지 평균</small></div>`}${g ? `<div><b>${weekStreak(ws, g)}주 연속</b><small>목표 달성</small></div>` : ''}</div>
    <p class="hint">한 주는 일요일에 시작해요.</p>`;
}
function bodyProgress(k) {
  const b = BODY[k], log = bodyLog(k), ds = Object.keys(log).sort(), today = dstr();
  const btn = `<button class="btn wide ghost" data-act="bwedit" data-d="${today}">${log[today] != null ? `오늘 ${b.label} 수정` : `＋ 오늘 ${b.label} 기록`}</button>`;
  if (!ds.length) return `<div class="empty">${b.label}을 기록하면 변화가 여기 그려져요.</div>${goalRow(k)}${btn}`;
  const vs = ds.map(d => log[d]), diff = Math.round((vs[vs.length - 1] - vs[0]) * 10) / 10, g = S.goals[k];
  return `<section class="card chart">${chart(ds.map(d => ({ date: d, y: log[d] })), b.unit, true, g && g.v)}</section>${goalRow(k)}
    <div class="stats"><div><b>${diff > 0 ? '+' : ''}${fmt(diff)}${k === 'fat' ? '%p' : b.unit}</b><small>${short(ds[0])}부터 변화</small></div><div><b>${fmt(Math.min(...vs))}${b.unit}</b><small>최저</small></div><div><b>${fmt(Math.max(...vs))}${b.unit}</b><small>최고</small></div></div>
    ${btn}
    <div class="lbl">최근 기록</div><section class="card list">${ds.slice(-14).reverse().map(d => `<button class="li" data-act="bwedit" data-d="${d}"><span>${short(d)}</span><span>${fmt(log[d])}${b.unit}</span></button>`).join('')}</section>`;
}
function viewProgress() {
  const tab = ui.progTab || 'ex';
  let h = `<header class="ph"><h1>분석</h1></header>
    <div class="chips ptab">${[['ex', '종목'], ['bw', '체중'], ['fat', '체지방'], ['week', '주간 횟수']].map(([k, l]) => `<button class="chip${tab === k ? ' on' : ''}" data-act="progtab" data-v="${k}">${l}</button>`).join('')}</div>`;
  if (tab === 'week') return h + weekProgress();
  if (tab !== 'ex') return h + bodyProgress(tab);
  const last = lastUsedMap();
  const used = S.exercises.filter(x => last[x.id]);
  if (!used.length) return h + `<div class="empty">기록이 쌓이면 종목별 변화가 여기 그려져요.</div>`;
  if (!ui.progEx || !last[ui.progEx]) {
    const cnt = {}, order = {};
    S.workouts.forEach(w => w.entries.forEach((e, i) => { if (e.sets.some(hasVal)) { cnt[e.exId] = (cnt[e.exId] || 0) + 1; order[e.exId] = Math.min(order[e.exId] ?? 99, i); } }));
    // 가장 자주 한 종목, 같으면 운동 첫 순서(메인 종목)인 것
    ui.progEx = used.slice().sort((a, b) => (cnt[b.id] - cnt[a.id]) || (order[a.id] - order[b.id]) || (last[b.id] > last[a.id] ? 1 : -1))[0].id;
  }
  const ex = exById(ui.progEx);
  const ms = METRICS_OF(ex);
  if (!ms.some(m => m[0] === ui.progMetric)) ui.progMetric = ms[0][0];
  const [mk, ml, mu] = ms.find(m => m[0] === ui.progMetric);

  const opts = PARTS.map(p => {
    const xs = used.filter(x => x.part === p).sort(byMove);
    return xs.length ? `<optgroup label="${p}">${xs.map(x => `<option value="${x.id}" ${x.id === ex.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>` : '';
  }).join('');
  h += `<select class="sel" id="progex">${opts}</select>`;
  h += `<div class="chips seg">${ms.map(([k, l]) => `<button class="chip${k === mk ? ' on' : ''}" data-act="metric" data-v="${k}">${l}</button>`).join('')}</div>`;

  const sessions = S.workouts.slice().sort(byDateAsc)
    .map(w => ({ w, e: w.entries.find(e => e.exId === ex.id && e.sets.some(hasVal)) })).filter(x => x.e);
  const pts = sessions.map(({ w, e }) => ({ date: w.date, y: metricOf(mk, e.sets, ex, w) })).filter(p => p.y > 0);
  h += `<section class="card chart">${chart(pts, mu, false, (ex.goals || {})[mk])}</section>${goalRow('ex', ex.id, mk)}`;
  if (usesBw(ex)) h += bwNote(ex, null);

  // 개인 기록
  const all = sessions.flatMap(({ w, e }) => e.sets.filter(hasVal).flatMap(loadsOf).map(s => ({ s: effSet(ex, s, w), date: w.date })));
  let pr = '';
  if (ex.type === 'weight' || (ex.type === 'assist' && all.some(x => x.s.w != null))) {
    const top = all.reduce((b, x) => (!b || (x.s.w || 0) > (b.s.w || 0) || ((x.s.w || 0) === (b.s.w || 0) && (x.s.r || 0) > (b.s.r || 0)) ? x : b), null);
    const best = all.reduce((b, x) => (!b || e1rm(x.s.w, x.s.r) > e1rm(b.s.w, b.s.r) ? x : b), null);
    pr = `<div><b>${fmt(top.s.w)}kg×${fmt(top.s.r)}</b><small>${ex.type === 'assist' ? '최고 실제 무게' : '최고 무게'} · ${short(top.date)}</small></div>
      <div><b>${fmt(Math.round(e1rm(best.s.w, best.s.r) * 10) / 10)}kg</b><small>최고 예상 1RM · ${short(best.date)}</small></div>`;
  } else if (ex.type === 'bodyweight' || ex.type === 'assist') {
    const top = all.reduce((b, x) => (!b || (x.s.r || 0) > (b.s.r || 0) ? x : b), null);
    pr = `<div><b>${fmt(top.s.r)}회</b><small>최대 횟수 · ${short(top.date)}</small></div>`;
  } else {
    const top = sessions.reduce((b, x) => (!b || metricOf('d', x.e.sets) > metricOf('d', b.e.sets) ? x : b), null);
    pr = `<div><b>${fmt(metricOf('d', top.e.sets))}km</b><small>최장 거리 · ${short(top.w.date)}</small></div>`;
  }
  h += `<div class="stats">${pr}<div><b>${sessions.length}회</b><small>기록한 날</small></div></div>`;
  h += `<div class="lbl">최근 기록</div><section class="card list">` + sessions.slice(-10).reverse().map(({ w, e }) =>
    `<button class="li" data-act="wopen" data-w="${w.id}"><span>${short(w.date)}</span><span>${e.sets.filter(hasVal).map(s => esc(setText(ex.type, s))).join(', ')}</span></button>`).join('') + `</section>`;
  void ml;
  return h;
}

/** neutral: 오르내림에 좋고 나쁨이 없는 값(체중)이라 색을 넣지 않는다 */
function chart(pts, unit, neutral, goal) {
  if (!pts.length) return `<div class="empty sm">표시할 값이 없어요</div>`;
  if (pts.length < 2) return `<div class="one"><b>${fmt(Math.round(pts[0].y * 10) / 10)}${unit}</b><small>${short(pts[0].date)} · 두 번 이상 기록하면 그래프가 그려져요</small></div>`;
  const W = 340, H = 180, L = 40, R = 14, T = 16, B = 26;
  const ys = pts.map(p => p.y); if (goal != null) ys.push(goal);
  let lo = Math.min(...ys), hi = Math.max(...ys);
  if (lo === hi) { lo -= 1; hi += 1; }
  const padv = (hi - lo) * 0.12; lo = Math.max(0, lo - padv); hi += padv;
  const X = i => L + (i * (W - L - R)) / (pts.length - 1);
  const Y = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join('');
  const area = `${line}L${X(pts.length - 1).toFixed(1)},${H - B}L${L},${H - B}Z`;
  const r = v => fmt(Math.round(v * 10) / 10);
  const grid = [0, 0.5, 1].map(f => { const v = lo + (hi - lo) * f; return `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="g"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${r(v)}</text>`; }).join('');
  const dots = pts.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.y)}" r="${pts.length > 30 ? 2 : 3.2}"/>`).join('');
  const lastP = pts[pts.length - 1];
  const gy = goal != null ? Y(goal) : 0;
  const goalLn = goal != null ? `<line x1="${L}" x2="${W - R}" y1="${gy}" y2="${gy}" class="gl"/><text x="${L + 4}" y="${gy < T + 14 ? gy + 13 : gy - 5}" class="glt">목표 ${r(goal)}${unit}</text>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" class="cv" role="img" aria-label="기록 그래프">
    <defs><linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--ac)" stop-opacity=".35"/><stop offset="1" stop-color="var(--ac)" stop-opacity="0"/></linearGradient></defs>
    ${grid}<path d="${area}" fill="url(#ga)"/><path d="${line}" class="ln"/>${dots}${goalLn}
    ${xlabels(pts, X, H)}
  </svg><div class="cv-now">최근 <b>${r(lastP.y)}${unit}</b>${pts.length > 1 ? delta(pts[pts.length - 2].y, lastP.y, unit, neutral) : ''}</div>`;
}
/** x축 날짜: 기간이 짧으면 처음·끝 날짜, 길면 달마다 한 번 */
function xlabels(pts, X, H) {
  const first = pts[0].date, last = pts[pts.length - 1].date;
  if ((pdate(last) - pdate(first)) / 864e5 < 45) {
    return `<text x="${X(0)}" y="${H - 6}">${short(first)}</text><text x="${X(pts.length - 1)}" y="${H - 6}" text-anchor="end">${short(last)}</text>`;
  }
  let out = '', prevM = '', prevX = -99;
  pts.forEach((p, i) => {
    const m = p.date.slice(0, 7);
    if (m !== prevM && X(i) - prevX > 28) { prevM = m; prevX = X(i); out += `<line x1="${X(i)}" x2="${X(i)}" y1="${H - 26}" y2="${H - 22}" class="g"/><text x="${X(i)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : 'middle'}">${Number(m.slice(5))}월</text>`; }
  });
  return out;
}
function delta(a, b, unit, neutral) {
  const d = Math.round((b - a) * 10) / 10;
  if (!d) return ` <span class="dl">지난번과 같음</span>`;
  return ` <span class="dl ${neutral ? '' : d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'} ${fmt(Math.abs(d))}${unit}</span>`;
}

function bwLastText() {
  const l = lastBw();
  return l ? `마지막 기록 ${short(l.date)} · ${fmt(l.kg)}kg. 날마다 따로 저장되고, 분석 탭에서 그래프로 볼 수 있어요.` : '날마다 따로 저장되고, 분석 탭에서 그래프로 볼 수 있어요.';
}

/* ---------- settings ---------- */
function viewSettings() {
  const rest = S.settings.rest;
  const nW = S.workouts.filter(logged).length;
  const lb = S.lastBackup ? new Date(S.lastBackup).toLocaleDateString('ko-KR') : '없음';
  return `<header class="ph"><h1>설정</h1></header>
  <div class="lbl">쉬는 요일</div>
  <section class="card"><div class="chips dowpick">${[...DOW].map((c, i) => `<button class="chip${restConfigured() && S.settings.restDays.includes(i) ? ' on' : ''}" data-act="restday" data-v="${i}">${c}</button>`).join('')}</div>
  <p class="hint">${!restConfigured() ? '쉬는 요일을 골라주세요. 달력에 고른 요일은 파란 –로, 나머지 요일에 운동을 안 하면 X로 표시돼요.' : S.settings.restDays.length ? `매주 ${S.settings.restDays.map(i => DOW[i]).join('·')}요일은 쉬고, 나머지 요일에 운동을 안 하면 X로 표시돼요.` : '쉬는 요일 없이 매일 운동으로 설정됐어요.'} 그날만 다르면 달력에서 날짜를 눌러 바꿀 수 있어요.</p></section>
  <div class="lbl">목표</div>
  <section class="card list goals">${goalList()}<button class="li" data-act="exmanage"><span>＋ 종목 목표</span><span>종목 고르기 ›</span></button></section>
  <div class="lbl">오늘 체중 · 체지방률</div>
  <section class="card"><div class="bwrow"><input class="in" id="bw" ${numAttr()} enterkeyhint="done" autocomplete="off" value="${fmt(S.bwLog[dstr()])}" placeholder="${lastBw() ? fmt(lastBw().kg) : '예: 70'}" aria-label="오늘 체중"><span>kg</span><input class="in" id="fat" ${numAttr()} enterkeyhint="done" autocomplete="off" value="${fmt(S.fatLog[dstr()])}" placeholder="${lastBody('fat') ? fmt(lastBody('fat').v) : '예: 18'}" aria-label="오늘 체지방률"><span>%</span></div>
  <p class="hint" id="bwlast">${bwLastText()}</p>
  <p class="hint">체중은 볼륨 계산에 써요. 딥스·풀업·친업은 '체중 + 추가 중량', 어시스트 종목은 '체중 − 보조 무게'로 계산해요. 지난 운동은 그때 체중으로 계산돼요.</p></section>
  <div class="lbl">휴식 타이머</div>
  <section class="card"><div class="chips">${REST_PRESETS.map(v => `<button class="chip${v === rest ? ' on' : ''}" data-act="rest" data-v="${v}">${v ? mmss(v) : '끄기'}</button>`).join('')}<button class="chip${REST_PRESETS.includes(rest) ? '' : ' on'}" data-act="restedit">${REST_PRESETS.includes(rest) ? '직접 설정' : `직접 설정 ${mmss(rest)}`}</button></div>
  <p class="hint">세트 완료(✓)를 누르면 자동으로 시작돼요.</p>
  <div class="row-t"><div><b>휴식 중 화면 켜두기</b><small>타이머가 도는 동안 화면이 꺼지지 않게 해서, 끝날 때 소리가 확실히 나요. 타이머가 끝나면 다시 원래대로 꺼져요.</small></div>
    <button class="sw${keepAwake() ? ' on' : ''}" data-act="awaketoggle" role="switch" aria-checked="${keepAwake()}" aria-label="휴식 중 화면 켜두기"><i></i></button></div>
  <button class="btn wide ghost" data-act="beeptest">알림음 시험하기</button>
  <p class="hint">무음 모드에서는 소리가 나지 않아요. 앱을 나가 있으면 소리가 안 나고, 돌아오면 '휴식 끝'이 보여요.</p>
  </section>
  <div class="lbl">백업</div>
  <section class="card">
    <p class="hint top">기록은 이 폰 안에만 있어요. 가끔 백업 파일을 만들어 '파일' 앱이나 iCloud Drive에 저장해두세요.</p>
    <button class="btn wide" data-act="export">백업 파일 만들기</button>
    <button class="btn wide ghost" data-act="import">백업 파일 불러오기</button>
    <input type="file" id="importfile" accept=".json,application/json" hidden>
    <p class="hint">운동 ${nW}회 · 종목 ${S.exercises.filter(x => !x.hidden).length}개 · 루틴 ${S.routines.length}개 · 마지막 백업 ${lb}</p>
  </section>
  <div class="lbl">홈 화면 앱</div>
  <section class="card"><p class="hint top">${isStandalone() ? '홈 화면 앱으로 실행 중이에요 ✓' : 'Safari 공유 버튼 → <b>홈 화면에 추가</b>로 설치하면 앱처럼 쓸 수 있어요. 기록은 꼭 홈 화면 아이콘에서 열어서 남기세요. Safari 탭과 저장 공간이 따로예요.'}</p>
  <p class="hint" id="persist"></p></section>
  <button class="lnk red center" data-act="wipe">모든 데이터 지우기</button>
  <p class="foot">Dies ${VERSION}<br><i>Nulla dies sine linea</i><br><span class="diag">${screenDiag()}</span></p>`;
}
const isStandalone = () => window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

/* ---------- sheet ---------- */
function openSheet(sh) { ui.sheet = sh; renderSheet(); }
function closeSheet() {
  const memo = ui.sheet && ui.sheet.type === 'exnote';
  ui.sheet = null; renderSheet();
  if (memo) render(); // 메모가 있으면 버튼이 초록색으로 바뀐다
  tryUpdateReload();
}
let shownSheet = null; // 같은 창을 다시 그릴 때는 올라오는 효과를 반복하지 않는다
function renderSheet() {
  const el = $('#sheet');
  const sh = ui.sheet;
  if (kp.el && el.contains(kp.el)) padClose();
  const same = !!sh && shownSheet === sh, keepY = same && $('.fbody', el) ? $('.fbody', el).scrollTop : 0;
  el.classList.toggle('still', same); shownSheet = sh;
  if (keepY) setTimeout(() => { const b = $('.fbody', el); if (b) b.scrollTop = keepY; }, 0);
  if (!sh) { el.hidden = true; el.innerHTML = ''; document.body.classList.remove('locked'); return; }
  el.hidden = false; document.body.classList.add('locked');
  let inner = '';
  if (sh.type === 'pick') {
    inner = `<div class="sh-head"><b>${sh.manage ? '종목 설정' : '종목 추가'}</b><button class="lnk" data-act="sheetclose">닫기</button></div>
      <input class="search" id="pq" type="search" placeholder="종목 검색" value="${esc(sh.q)}" autocomplete="off">
      <div class="chips scroll">${['전체', ...PARTS].map(p => `<button class="chip${(sh.part || '전체') === p ? ' on' : ''}" data-act="pickpart" data-v="${p}">${p}</button>`).join('')}</div>
      ${sh.part === '유산소' ? '' : `<div class="eqrow">${['전체', ...EQUIPS.slice(0, 5), '원암'].map(q => `<button class="${(sh.equip || '전체') === q ? 'on' : ''}" data-act="pickequip" data-v="${q}" aria-pressed="${(sh.equip || '전체') === q}">${q === '원암' ? uniLabel(sh.part) : q}</button>`).join('')}</div>`}
      <div class="plist" id="plist"></div>
      ${sh.manage ? '' : '<div class="sh-foot"><button class="btn wide" id="padd" data-act="pickadd"></button></div>'}`;
  } else if (sh.type === 'newex') {
    inner = `<div class="sh-head"><button class="lnk" data-act="newexback">‹ 뒤로</button><b>${sh.exId ? '종목 수정' : '새 종목'}</b><span></span></div>
      <div class="fbody"><input class="search" id="nxname" placeholder="종목 이름" value="${esc(sh.name)}" autocomplete="off">
      <div class="lbl">부위</div><div class="chips">${PARTS.map(p => `<button class="chip${sh.part === p ? ' on' : ''}" data-act="nxpart" data-v="${p}">${p}</button>`).join('')}</div>
      ${SUBS[sh.part] ? [['m', '주로 쓰는 곳'], ['a', '보조로 쓰는 곳']].map(([k, l]) => `<div class="lbl">${l} (선택)</div><div class="chips">${Object.keys(SUBS[sh.part]).map(x => `<button class="chip${sh.sub[k].includes(x) ? ' on' : ''}" data-act="nxsub" data-k="${k}" data-v="${x}" aria-pressed="${sh.sub[k].includes(x)}">${x}</button>`).join('')}</div>`).join('') : ''}
      ${sh.etype === 'cardio' ? '' : `<div class="lbl">기구</div><div class="chips">${EQUIPS.map(q => `<button class="chip${sh.equip === q ? ' on' : ''}" data-act="nxequip" data-v="${q}">${q}</button>`).join('')}</div>
      <div class="lbl">좌우</div><div class="chips" id="nxuni">${[['0', '양쪽 같이'], ['1', uniLabel(sh.part)]].map(([v, l]) => { const on = (sh.uni ?? uniName(sh.name)) === (v === '1'); return `<button class="chip${on ? ' on' : ''}" data-act="nxuni" data-v="${v}" aria-pressed="${on}">${l}</button>`; }).join('')}</div>`}
      <div class="lbl">기록 방식</div><div class="chips">${Object.entries(TYPES).map(([k, l]) => `<button class="chip${sh.etype === k ? ' on' : ''}" data-act="nxtype" data-v="${k}" ${typeLocked(sh, k) ? 'disabled' : ''}>${l}</button>`).join('')}</div>
      ${sh.exId && hasRecord(sh.exId) ? `<p class="hint">지난 기록의 숫자는 그대로 있고, 새 기록 방식으로 다시 계산돼요. 이미 기록이 있어서 ${exById(sh.exId).type === 'cardio' ? '유산소를 다른 방식으로는' : '유산소로는'} 바꿀 수 없어요.</p>` : ''}
      <div class="lbl">목표 (선택)</div><div class="bfs">${goalFields(sh.etype).map(([m, l, u]) => `<label class="bf"><small>${l}</small><span><input class="in" data-nxgoal="${m}" ${numAttr()} enterkeyhint="done" autocomplete="off" value="${esc((sh.goals || {})[m] ?? '')}">${u}</span></label>`).join('')}</div>
      <div class="lbl">메모</div><textarea class="memo exmemo" id="nxnote" rows="3" placeholder="예: 의자 4칸, 팔꿈치 모으기">${esc(sh.note || '')}</textarea></div>
      <div class="sh-foot"><button class="btn wide" data-act="newexsave">${sh.exId ? '저장' : '만들기'}</button>${sh.exId ? '<button class="lnk red exdel" data-act="exdelete">종목 삭제</button>' : ''}</div>`;
  } else if (sh.type === 'bw') {
    const has = S.bwLog[sh.d] != null || S.fatLog[sh.d] != null;
    const f = k => { const b = BODY[k], l = lastBody(k); return `<label class="bf"><small>${b.label}</small><span><input class="in" id="${k}in" ${numAttr()} enterkeyhint="done" autocomplete="off" value="${fmt(bodyLog(k)[sh.d])}" placeholder="${l ? fmt(l.v) : b.ex}">${b.unit}</span></label>`; };
    inner = `<div class="sh-head"><b>${sh.d === dstr() ? '오늘 몸 기록' : `${dlabel(sh.d)} 몸 기록`}</b><button class="lnk" data-act="sheetclose">닫기</button></div>
      <div class="bfs">${f('bw')}${f('fat')}</div><p class="hint">둘 중 하나만 적어도 돼요.</p>
      <div class="sh-foot"><button class="btn wide" data-act="bwsave">저장</button>${has ? '<button class="lnk red exdel" data-act="bwdel">이 날 기록 지우기</button>' : ''}</div>`;
  } else if (sh.type === 'rest') {
    const v = S.settings.rest || 90, f = (id, val, l) => `<label class="bf"><small>${l}</small><span><input class="in" id="${id}" ${numAttr(true)} data-s="rest" enterkeyhint="done" autocomplete="off" value="${val}" aria-label="${l}"></span></label>`;
    inner = `<div class="sh-head"><b>휴식 시간</b><button class="lnk" data-act="sheetclose">닫기</button></div>
      <div class="rtime">${f('rmin', Math.floor(v / 60), '분')}<b>:</b>${f('rsec', pad(v % 60), '초')}</div>
      <p class="hint ctr">0:05부터 10:00까지 정할 수 있어요</p>
      <div class="sh-foot"><button class="btn wide" data-act="restsave">저장</button></div>`;
  } else if (sh.type === 'exnote') {
    const x = exById(sh.id);
    inner = `<div class="sh-head"><b>${esc(x.name)} 메모</b><button class="lnk" data-act="sheetclose">닫기</button></div>
      <textarea class="memo exmemo" data-exnote="${x.id}" rows="6" placeholder="예: 의자 4칸, 등받이 30도, 팔꿈치 모으기">${esc(x.note || '')}</textarea>
      <p class="hint">적는 대로 저장되고, 이 종목을 할 때마다 볼 수 있어요.</p>`;
  } else if (sh.type === 'goal') {
    const i = goalInfo(sh.k, sh.x, sh.m);
    inner = `<div class="sh-head"><b>${esc(i.label)} 목표</b><button class="lnk" data-act="sheetclose">닫기</button></div>
      <div class="gstep"><button data-act="goalstep" data-v="-1" aria-label="낮추기">−</button><input class="in" id="goalin" ${numAttr()} enterkeyhint="done" autocomplete="off" value="${fmt(i.v)}" placeholder="${fmt(i.cur) || '0'}" aria-label="목표"><span>${i.unit}</span><button data-act="goalstep" data-v="1" aria-label="높이기">＋</button></div>
      ${i.cur != null ? `<p class="hint ctr">${sh.k === 'ex' ? '지금 최고' : sh.k === 'week' ? '이번 주' : '최근'} ${fmt(i.cur)}${i.unit}</p>` : ''}
      <div class="sh-foot"><button class="btn wide" data-act="goalsave">저장</button>${i.v != null ? '<button class="lnk red exdel" data-act="goaldel">목표 지우기</button>' : ''}</div>`;
  } else if (sh.type === 'wdetail') {
    const w = findW(sh.id);
    if (!w) { closeSheet(); return; }
    const prs = prsOf(w);
    const body = w.entries.filter(e => e.sets.some(hasVal)).map(e => {
      const ex = exById(e.exId) || { name: '?', type: 'weight' };
      const sets = e.sets.filter(hasVal);
      return `<div class="de"><b>${esc(ex.name)}</b>${prs.has(e.exId) ? prTag(w, ex) : ''}<ol>${sets.map(s => `<li>${esc(setText(ex.type, s))}${s.note ? ` <small>${esc(s.note)}</small>` : ''}</li>`).join('')}</ol></div>`;
    }).join('') || '<div class="empty sm">기록된 세트가 없어요</div>';
    inner = `<div class="sh-head"><b>${dlabel(w.date)}</b><button class="lnk" data-act="sheetclose">닫기</button></div>
      <div class="sum">${sumText(w)}</div><div class="dbody">${body}${w.note ? `<div class="dnote">${esc(w.note)}</div>` : ''}</div>
      <div class="sh-foot row"><button class="btn ghost red" data-act="wdel" data-w="${w.id}">삭제</button><button class="btn" data-act="wedit" data-w="${w.id}">수정</button></div>`;
  } else if (sh.type === 'day') {
    const ds = sh.d, t = dstr();
    const ws = S.workouts.filter(w => w.date === ds && w.entries.length).sort(byDateAsc);
    const st = dayStatus(ds, doneDates(), t);
    const label = { o: '운동한 날', r: '휴식한 날', x: '운동하기로 했는데 안 한 날', rf: '쉬는 날 예정' }[st] || (ds > t && planFor(ds) === 'work' ? '운동하는 날 예정' : ds === t ? '오늘' : '');
    const mk = S.dayMarks[ds] || '';
    inner = `<div class="sh-head"><b>${dlabel(ds)}</b><button class="lnk" data-act="sheetclose">닫기</button></div>
      ${label ? `<p class="hint top">${label}</p>` : ''}
      ${ws.map(workoutCard).join('')}
      <div class="lbl">이 날 계획</div>
      <div class="chips dayplan two"><button class="chip${planFor(ds) === 'work' ? ' on' : ''}" data-act="daymark" data-v="work">운동</button><button class="chip${planFor(ds) === 'rest' ? ' on' : ''}" data-act="daymark" data-v="rest">휴식</button></div>
      <p class="hint">${!planFor(ds) ? '운동하는 날인지 쉬는 날인지 골라주세요. 설정에서 쉬는 요일을 정해두면 자동으로 골라져요.' : planFor(ds) === 'rest' ? '쉬는 날이에요. 운동 안 해도 X가 붙지 않아요.' : '운동하는 날이에요. 안 하면 X가 붙어요.'}${mk ? ' 이 날짜만 요일 설정과 다르게 바꿨어요.' : ''}</p>`;
  } else if (sh.type === 'pastnew') {
    const y = new Date(); y.setDate(y.getDate() - 1);
    inner = `<div class="sh-head"><b>다른 날 기록 추가</b><button class="lnk" data-act="sheetclose">닫기</button></div>
      <p class="hint top">깜빡하고 못 남긴 날의 운동을 추가해요.</p>
      <input class="search" type="date" id="pastdate" value="${dstr(y)}" max="${dstr()}">
      <div class="sh-foot"><button class="btn wide" data-act="pastcreate">이 날짜로 기록하기</button></div>`;
  }
  if (sh.type === 'start') {
    const items = S.routines.map(r => `<button class="btn wide ghost rt" data-act="startRoutine" data-r="${r.id}"><b>${esc(r.name || '이름 없는 루틴')}</b><small>${r.exIds.length}종목</small></button>`).join('');
    el.innerHTML = `<div class="backdrop" data-act="sheetclose"></div><div class="pop" role="dialog" aria-label="운동 시작">
      <div class="sh-head"><b>어떤 운동을 할까요?</b><button class="lnk" data-act="sheetclose" aria-label="닫기">✕</button></div>
      <div class="pop-list">${items || '<p class="hint">루틴 탭에서 자주 하는 종목 묶음을 만들어두면 여기서 바로 시작할 수 있어요.</p>'}</div>
      <button class="btn wide free" data-act="start">자유</button></div>`;
    return;
  }
  el.innerHTML = `<div class="backdrop" data-act="sheetclose"></div><div class="sheet">${inner}</div>`;
  if (sh.type === 'pick') renderPickList();
}
const hasRecord = exId => S.workouts.some(w => w.entries.some(e => e.exId === exId && e.sets.some(hasVal)));
/** 유산소(분·km)와 나머지(kg·회)는 입력칸이 달라서, 기록이 있으면 서로 바꾸지 못하게 한다 */
function typeLocked(sh, type) {
  if (sh.equip === '맨몸' && sh.etype === 'bodyweight' && (type === 'weight' || type === 'assist')) return true; // 기구를 먼저 바꿔야 한다
  return !!sh.exId && hasRecord(sh.exId) && (exById(sh.exId).type === 'cardio') !== (type === 'cardio');
}
function renderPickList() {
  const sh = ui.sheet;
  const q = sh.q.trim().toLowerCase();
  const item = x => `<div class="pirow"><button class="pi${sh.sel.includes(x.id) ? ' on' : ''}" data-act="${sh.manage ? 'exedit' : 'pickex'}" data-x="${x.id}">${sh.manage ? '' : '<i>✓</i>'}<span>${esc(x.name)}</span>${x.type === 'assist' ? '<small>어시스트</small>' : ''}</button><button class="pedit" data-act="exedit" data-x="${x.id}" aria-label="${esc(x.name)} 수정">수정</button></div>`;
  let h = '';
  const one = sh.equip === '원암' && sh.part !== '유산소'; // 기구가 아니라 한쪽씩 하는 종목만 보기
  const eq = sh.part === '유산소' || one ? null : sh.equip;
  const list = S.exercises.filter(x => !x.hidden && (!sh.part || x.part === sh.part) && (!eq || equipOf(x) === eq) && (!one || isUni(x)) && (!q || x.name.toLowerCase().replace(/\s/g, '').includes(q.replace(/\s/g, ''))));
  if (!q) h += `<button class="pi new top" data-act="newex">＋ 종목 추가하기</button>`;
  for (const p of PARTS) {
    const xs = list.filter(x => x.part === p).sort(byMove);
    if (!xs.length) continue;
    if (!sh.part) h += `<div class="phead">${p}</div>`;
    // 부위 안에서 기구별로 묶는다. 기구를 골랐거나 유산소면 작은 제목이 필요 없다
    if (eq || p === '유산소') { h += xs.map(item).join(''); continue; }
    for (const g of [...EQUIPS, null]) {
      const ys = xs.filter(x => equipOf(x) === g);
      if (ys.length) h += (g ? `<div class="ehead">${g}</div>` : '') + ys.map(item).join('');
    }
  }
  if (!list.length && !q) h += '<div class="empty sm">해당하는 종목이 없어요</div>';
  const exact = S.exercises.some(x => !x.hidden && x.name.toLowerCase() === q);
  if (q && !exact) h += `<button class="pi new" data-act="newex">＋ "${esc(sh.q.trim())}" 새 종목으로 만들기</button>`;
  $('#plist').innerHTML = h;
  const b = $('#padd'); if (!b) return;
  b.disabled = !sh.sel.length;
  b.textContent = sh.sel.length ? `${sh.sel.length}개 추가` : '종목을 선택하세요';
}

/** 종목 수정·만들기 창에서 목록으로 돌아올 때 보던 위치를 되살린다 */
/** from의 기록과 루틴을 to로 옮기고 from을 없앤다. 한 운동에 둘 다 있으면 세트를 이어 붙인다 */
function mergeEx(to, from) {
  for (const w of S.workouts) {
    w.entries.forEach(e => { if (e.exId === from.id) e.exId = to.id; });
    const [first, ...rest] = w.entries.filter(e => e.exId === to.id);
    if (rest.length) { rest.forEach(e => first.sets.push(...e.sets)); w.entries = w.entries.filter(e => !rest.includes(e)); }
  }
  S.routines.forEach(r => { r.exIds = r.exIds.map(id => (id === from.id ? to.id : id)).filter((id, i, a) => id !== to.id || a.indexOf(id) === i); });
  S.exercises.splice(S.exercises.indexOf(from), 1);
  if (ui.progEx === from.id) ui.progEx = to.id;
  if (ui.histEx === from.id) ui.histEx = to.id;
}
function backToPick(back) { openSheet(back); const l = $('#plist'); if (l) l.scrollTop = back.y || 0; }

/* ---------- actions ---------- */
function ctx(d) {
  const w = findW(d.w);
  const e = w && w.entries.find(x => x.id === d.e);
  const s = e && d.s ? e.sets.find(x => x.id === d.s) : null;
  return { w, e, s, ex: e && exById(e.exId) };
}
function go(view) { ui.view = view; ui.rsort = false; render(); scroller().scrollTop = 0; }

const A = {
  tab: d => { ui.editId = null; go(d.v); },
  start: () => { if (ui.sheet) closeSheet(); createW(dstr()); save(); render(); },
  startpop: () => openSheet({ type: 'start' }),
  startRoutine: d => {
    const r = findR(d.r); if (!r) return;
    if (ui.sheet) closeSheet();
    const cur = todayW(), w = cur && !cur.finished ? cur : createW(dstr()); // 끝낸 운동에는 섞지 않는다
    r.exIds.forEach(id => exById(id) && addEntry(w, id));
    save(); go('today');
  },
  pick: d => openSheet({ type: 'pick', target: { kind: d.kind, id: d.id }, q: '', part: null, sel: [] }),
  pickpart: d => {
    // 다시 그려도 부위 줄은 손으로 밀어둔 위치 그대로 둔다
    const x = $('#sheet .chips.scroll').scrollLeft;
    ui.sheet.part = d.v === '전체' ? null : d.v; renderSheet(); $('#sheet .chips.scroll').scrollLeft = x;
  },
  pickequip: d => {
    const x = $('#sheet .chips.scroll').scrollLeft;
    ui.sheet.equip = d.v === '전체' ? null : d.v; renderSheet(); $('#sheet .chips.scroll').scrollLeft = x;
  },
  pickex: d => { const s = ui.sheet.sel, i = s.indexOf(d.x); i < 0 ? s.push(d.x) : s.splice(i, 1); renderPickList(); },
  pickadd: () => {
    const { target, sel } = ui.sheet;
    if (target.kind === 'w') { const w = findW(target.id); sel.forEach(id => addEntry(w, id)); }
    else { const r = findR(target.id); r.exIds.push(...sel); }
    save(); closeSheet(); render();
    if (target.kind === 'w') setTimeout(() => scroller().scrollTo({ top: scroller().scrollHeight, behavior: 'smooth' }), 30);
  },
  newex: () => openSheet({ type: 'newex', sub: { m: [], a: [] }, name: ui.sheet.q.trim(), part: ui.sheet.part || null, equip: ui.sheet.equip === '원암' ? null : ui.sheet.equip || null, uni: ui.sheet.equip === '원암' ? true : null, etype: ui.sheet.part === '유산소' ? 'cardio' : ui.sheet.equip === '맨몸' ? 'bodyweight' : 'weight', back: ui.sheet }),
  exedit: d => {
    const x = exById(d.x), back = ui.sheet; if (!x) return;
    back.y = $('#plist').scrollTop;
    openSheet({ type: 'newex', sub: subOf(x), exId: x.id, name: x.name, part: x.part, equip: equipOf(x), uni: x.uni ?? null, etype: x.type, note: x.note || '', goals: { ...x.goals }, back });
  },
  newexback: () => backToPick(ui.sheet.back),
  // 기구와 기록 방식의 '맨몸'은 늘 같이 움직인다
  nxequip: d => {
    const sh = ui.sheet; sh.equip = d.v;
    if (d.v === '맨몸') sh.etype = 'bodyweight'; else if (sh.etype === 'bodyweight') sh.etype = 'weight';
    renderSheet();
  },
  // 여러 개 고를 수 있고, 같은 곳을 주로와 보조에 동시에 두지는 않는다
  nxsub: d => {
    const { sub } = ui.sheet, o = d.k === 'm' ? 'a' : 'm', on = sub[d.k].includes(d.v);
    sub[d.k] = on ? sub[d.k].filter(x => x !== d.v) : [...sub[d.k], d.v]; sub[o] = sub[o].filter(x => x !== d.v);
    renderSheet();
  },
  nxpart: d => { if (ui.sheet.part !== d.v) ui.sheet.sub = { m: [], a: [] }; ui.sheet.part = d.v; if (d.v === '유산소' && !ui.sheet.exId) ui.sheet.etype = 'cardio'; renderSheet(); },
  nxuni: d => { ui.sheet.uni = d.v === '1'; renderSheet(); },
  nxtype: d => { ui.sheet.etype = d.v; if (d.v === 'bodyweight') ui.sheet.equip = '맨몸'; renderSheet(); },
  newexsave: async () => {
    const sh = ui.sheet;
    const name = (sh.name || '').trim(), note = (sh.note || '').trim();
    const goals = {};
    for (const [m, g] of Object.entries(sh.goals || {})) {
      if (String(g).trim() === '') continue;
      const v = num(g); if (v == null || v <= 0) return toast('목표는 0보다 큰 숫자로 적어주세요');
      goals[m] = Math.round(v * 10) / 10;
    }
    if (!name) return toast('종목 이름을 적어주세요');
    if (!sh.part) return toast('부위를 골라주세요');
    // 기록을 남기고 삭제했던 종목을 다시 만들면 예전 기록째로 되살린다
    const gone = !sh.exId && S.exercises.find(x => x.hidden && nameKey(x.name) === nameKey(name));
    if (gone) {
      delete gone.hidden; if (sh.uni != null) gone.uni = sh.uni; if (note) gone.note = note; if (Object.keys(goals).length) gone.goals = goals; if (sh.sub.m.length || sh.sub.a.length) { gone.part = sh.part; gone.sub = sh.sub; } save();
      const back = sh.back; back.sel.push(gone.id); back.q = ''; back.part = null; back.equip = null;
      openSheet(back); return toast('삭제했던 종목을 지난 기록과 함께 되살렸어요');
    }
    const twin = S.exercises.find(x => x.id !== sh.exId && nameKey(x.name) === nameKey(name));
    if (twin && !sh.exId) return toast('같은 이름의 종목이 이미 있어요');
    if (twin) {
      // 이름을 바꾸다 겹치면(삭제해서 숨겨진 종목 포함) 두 종목을 기록·루틴째로 하나로 합친다
      if ((twin.type === 'cardio') !== (sh.etype === 'cardio')) return toast('유산소와 다른 종목은 합칠 수 없어요');
      if (!await ask(`${twin.hidden ? `전에 삭제한 "${twin.name}"의 기록이 남아 있어요.` : `"${twin.name}" 종목이 이미 있어요.`} 두 종목의 기록을 하나로 합칠까요? 기록은 지워지지 않지만, 합친 뒤에는 다시 나눌 수 없어요.`, '합치기', false)) return;
      mergeEx(exById(sh.exId), twin);
      for (const [m, v] of Object.entries(twin.goals || {})) goals[m] ??= v;
      if (!note && twin.note) sh.note = twin.note;
      sh.uni ??= twin.uni ?? null;
      sh.back.sel = [...new Set(sh.back.sel.map(id => (id === twin.id ? sh.exId : id)))];
    }
    if (sh.exId) {
      const x = exById(sh.exId);
      if (nameKey(x.name) !== nameKey(name)) (S.seedSkip ||= []).push(nameKey(x.name));
      x.name = name; x.part = sh.part; x.type = sh.etype; if (sh.equip) x.equip = sh.equip; if (sh.uni != null) x.uni = sh.uni; x.note = (sh.note || '').trim(); x.goals = goals; x.sub = sh.sub;
      save(); render(); backToPick(sh.back); toast(twin ? '두 종목을 하나로 합쳤어요' : '종목을 수정했어요');
      return;
    }
    const ex = { id: uid(), name, part: sh.part, type: sh.etype, ...(sh.equip && { equip: sh.equip }), ...(sh.uni != null && { uni: sh.uni }), note, goals, sub: sh.sub, custom: true };
    S.exercises.push(ex); save(); toast('종목을 만들었어요');
    const back = sh.back; back.sel.push(ex.id); back.q = ''; back.part = null; back.equip = null;
    openSheet(back);
  },
  sheetclose: () => closeSheet(),
  done: d => {
    const { w, s, ex } = ctx(d); if (!s) return;
    if (!s.done) {
      const e = w.entries.find(x => x.id === d.e);
      const prev = prevFor(e.exId, w);
      const ps = prev ? prev.e.sets.filter(hasVal) : [];
      const idx = e.sets.indexOf(s);
      const p = ps[idx] || ps[ps.length - 1];
      for (const f of fieldsOf(ex, e)) if (s[f] == null && pastVal(p, f) != null) s[f] = pastVal(p, f);
      if (!hasVal(s)) { const inp = document.querySelector(`input[data-s="${s.id}"]`); focusIn(inp); return toast('값을 먼저 입력하세요'); }
      for (const [j, q] of (s.drops || []).entries()) {
        const pq = p && partsOf(p)[j + 1];
        for (const f of fieldsOf(ex, e)) if (q[f] == null && pastVal(pq, f) != null) q[f] = pastVal(pq, f);
        if (!hasVal(q)) { save(); const i = document.querySelector(`input[data-g="${q.id}"]`); focusIn(i); return toast('드롭 무게와 횟수를 적거나 ✕로 지워주세요'); }
      }
      if (uniIn(ex, e)) for (const q of [s, ...(s.drops || [])]) {
        const f = q.r == null ? 'r' : q.rr == null ? 'rr' : null; if (!f) continue;
        save(); render();
        const i = document.querySelector(`input[data-s="${s.id}"]${q === s ? ':not([data-g])' : `[data-g="${q.id}"]`}[data-f="${f}"]`); focusIn(i);
        return toast(`${f === 'r' ? '왼쪽' : '오른쪽'} 횟수도 적어주세요. 안 했으면 0`);
      }
      s.done = true;
      if (ex.type !== 'cardio' && S.settings.rest) startRest(S.settings.rest);
    } else s.done = false;
    save(); render();
  },
  addset: d => {
    const { w, e } = ctx(d), prev = prevFor(e.exId, w);
    // 지난번에 같은 번호의 세트가 있으면 빈칸으로 두어 그때 숫자가 흐리게 보이게 하고, 없으면 바로 앞 세트를 복사한다
    const had = prev && prev.e.sets.filter(hasVal)[e.sets.length];
    e.sets.push(had ? blankDrops(newSet(), had) : newSet(e.sets[e.sets.length - 1])); save(); render();
  },
  setmenu: d => { ui.open.has(d.s) ? ui.open.delete(d.s) : ui.open.add(d.s); render(); },
  rpe: d => { const { s } = ctx(d); const v = Number(d.v); s.rpe = s.rpe === v ? null : v; save(); render(); },
  dropadd: d => {
    const { s } = ctx(d), qs = Array.from({ length: Number(d.n) || 1 }, () => ({ id: uid(), w: null, r: null })), q = qs[0];
    (s.drops ||= []).push(...qs); ui.open.delete(s.id); save(); render();
    const i = document.querySelector(`input[data-g="${q.id}"]`); focusIn(i);
  },
  dropdel: d => { const { s } = ctx(d); s.drops = s.drops.filter(q => q.id !== d.g); if (!s.drops.length) { delete s.drops; delete s.pump; } save(); render(); },
  pumpadd: d => {
    const { e, s } = ctx(d); let t = s;
    // 이미 적은 세트는 덮어쓰지 않고 바로 아래에 새로 만든다
    if (s.done || partsOf(s).some(hasVal)) { t = newSet(); e.sets.splice(e.sets.indexOf(s) + 1, 0, t); }
    t.w = PUMP_KG[0]; t.r = PUMP_REPS; t.pump = true;
    t.drops = PUMP_KG.slice(1).map(w => ({ id: uid(), w, r: PUMP_REPS }));
    ui.open.delete(s.id); save(); render(); toast(`펌핑 세트 ${PUMP_KG.length * PUMP_REPS}회를 넣었어요`);
  },
  exnote: d => openSheet({ type: 'exnote', id: d.x }),
  delset: d => { const { e, s } = ctx(d); e.sets.splice(e.sets.indexOf(s), 1); ui.open.delete(s.id); save(); render(); },
  emove: d => { const { w, e } = ctx(d); const i = w.entries.indexOf(e), j = i + Number(d.d); if (j < 0 || j >= w.entries.length) return; [w.entries[i], w.entries[j]] = [w.entries[j], w.entries[i]]; save(); render(); },
  edel: async d => {
    const { w, e, ex } = ctx(d);
    if (e.sets.some(hasVal) && !await ask(`${ex ? ex.name : '이 종목'} 기록을 지울까요?`)) return;
    w.entries.splice(w.entries.indexOf(e), 1);
    if (!w.entries.length && !w.note && ui.view === 'today') S.workouts.splice(S.workouts.indexOf(w), 1);
    save(); render();
  },
  bwedit: d => { openSheet({ type: 'bw', d: d.d || dstr() }); focusIn($(ui.view === 'progress' && ui.progTab === 'fat' ? '#fatin' : '#bwin')); },
  bwsave: () => {
    const d = ui.sheet.d, v = { bw: $('#bwin').value, fat: $('#fatin').value };
    if (!checkBody('bw', v.bw) || !checkBody('fat', v.fat)) return;
    const a = saveBody('bw', d, v.bw), b = saveBody('fat', d, v.fat);
    if (!a && !b && !v.bw.trim() && !v.fat.trim()) return toast('숫자를 적어주세요');
    closeSheet(); render(); toast('저장했어요');
  },
  bwdel: () => { const d = ui.sheet.d; saveBody('bw', d, ''); saveBody('fat', d, ''); closeSheet(); render(); toast('기록을 지웠어요'); },
  goaledit: d => openSheet({ type: 'goal', k: d.k, x: d.x, m: d.m }),
  goalstep: d => {
    const sh = ui.sheet, i = goalInfo(sh.k, sh.x, sh.m), el = $('#goalin');
    el.value = fmt(Math.max(i.step, (num(el.value) ?? i.cur ?? 0) + d.v * i.step));
  },
  goalsave: () => {
    const sh = ui.sheet; let v = num($('#goalin').value);
    if (v == null || v <= 0) return toast('목표 숫자를 적어주세요');
    if (sh.k === 'ex') { v = Math.round(v * 10) / 10; (exById(sh.x).goals ||= {})[sh.m] = v; }
    else if (sh.k === 'week') { v = Math.round(v); if (v < 1 || v > 7) return toast('1~7회 사이로 정해주세요'); S.goals.week = v; }
    else { if (!checkBody(sh.k, String(v))) return; const l = lastBody(sh.k); S.goals[sh.k] = { v: Math.round(v * 10) / 10, from: l ? l.v : null }; }
    save(); closeSheet(); render(); toast('목표를 정했어요');
  },
  goaldel: () => {
    const sh = ui.sheet;
    if (sh.k === 'ex') delete exById(sh.x).goals[sh.m]; else delete S.goals[sh.k];
    save(); closeSheet(); render(); toast('목표를 지웠어요');
  },
  progtab: d => { ui.progTab = d.v; render(); },
  exmanage: () => openSheet({ type: 'pick', manage: true, q: '', part: null, sel: [] }),
  exdelete: async () => {
    const sh = ui.sheet, x = exById(sh.exId), rec = hasRecord(x.id);
    const inR = S.routines.filter(r => r.exIds.includes(x.id)).length;
    if (!await ask(`"${x.name}" 종목을 삭제할까요?${inR ? ` 루틴 ${inR}개에서도 빠져요.` : ''}${rec ? ' 지난 기록과 그래프는 그대로 남아요.' : ''}`, '삭제', true)) return;
    S.routines.forEach(r => { r.exIds = r.exIds.filter(id => id !== x.id); });
    if (rec) x.hidden = true; // 기록이 이 종목을 가리키므로 목록에서만 숨긴다
    else {
      S.exercises.splice(S.exercises.indexOf(x), 1);
      (S.seedSkip ||= []).push(nameKey(x.name));
      S.workouts.forEach(w => { w.entries = w.entries.filter(e => e.exId !== x.id); });
    }
    sh.back.sel = sh.back.sel.filter(id => id !== x.id);
    save(); render(); backToPick(sh.back); toast('종목을 삭제했어요');
  },
  wopen: d => openSheet({ type: 'wdetail', id: d.w }),
  finish: async d => {
    const w = findW(d.w); if (!w) return;
    // 첫 무게는 비우고 드롭만 적은 세트는 드롭을 첫 무게로 올린다
    w.entries.forEach(e => e.sets.forEach(s => { const q = !hasVal(s) && partsOf(s)[1]; if (q) { s.w = q.w; s.r = q.r; if (q.rr != null) s.rr = q.rr; s.drops = s.drops.filter(x => x !== q); } }));
    const open = w.entries.reduce((a, e) => a + e.sets.filter(s => hasVal(s) && !s.done).length, 0);
    if (!logged(w)) {
      if (!await ask('기록된 세트가 없어요. 지금 시작한 운동을 지울까요?')) return;
      S.workouts.splice(S.workouts.indexOf(w), 1); stopRest(); save(); return go('today');
    }
    if (open && !await ask(`완료(✓)하지 않은 세트가 ${open}개 있어요. 입력한 값 그대로 저장하고 끝낼까요?`)) return;
    // 빈 세트·빈 종목은 정리
    w.entries.forEach(e => { e.sets = e.sets.filter(hasVal); e.sets.forEach(s => { s.done = true; if (s.drops) { s.drops = s.drops.filter(hasVal); if (!s.drops.length) delete s.drops; } }); });
    w.entries = w.entries.filter(e => e.sets.length);
    w.finished = Date.now();
    stopRest(); save(); go('today'); toast('수고했어요! 오늘도 한 줄 ✓');
  },
  doneval: d => { ui.doneVal = d.v; render(); },
  donedetail: d => { ui.doneDetail = ui.doneDetail === d.w ? null : d.w; render(); },
  resume: d => { const w = findW(d.w); if (!w) return; w.finished = null; save(); render(); },
  wedit: d => {
    closeSheet();
    const w = findW(d.w);
    if (w.date === dstr() && w === todayW()) return go('today');
    ui.editId = d.w; go('edit');
  },
  wdel: async d => {
    const w = findW(d.w);
    if (!await ask(`${dlabel(w.date)} 운동 기록을 삭제할까요? 되돌릴 수 없어요.`)) return;
    S.workouts.splice(S.workouts.indexOf(w), 1); save(); closeSheet(); render();
  },
  pastnew: () => openSheet({ type: 'pastnew' }),
  pastcreate: () => {
    const v = $('#pastdate').value;
    if (!v) return toast('날짜를 골라주세요');
    logDate(v);
  },
  day: d => openSheet({ type: 'day', d: d.d }),
  daymark: d => {
    // 요일 설정과 같은 쪽을 고르면 예외를 지우고(원래대로), 다른 쪽이면 이 날짜만 예외로 둔다
    const ds = ui.sheet.d;
    const def = restConfigured() ? (S.settings.restDays.includes(pdate(ds).getDay()) ? 'rest' : 'work') : null;
    if (d.v === def) delete S.dayMarks[ds]; else S.dayMarks[ds] = d.v;
    save(); renderSheet(); render();
  },
  calfold: () => { ui.calOpen = !ui.calOpen; render(); },
  histnav: d => { ui.histMonth = d.v; ui.histPart = ui.histEx = null; render(); },
  histval: d => { ui.histVal = d.v; ui.histPart = ui.histEx = null; render(); },
  histby: d => { ui.histBy = d.v; ui.histPart = ui.histEx = null; render(); },
  histex: d => { ui.histEx = ui.histEx === d.x ? null : d.x; render(); },
  histmore: () => { ui.histMore = !ui.histMore; render(); },
  histpart: d => { ui.histPart = ui.histPart === d.v ? null : d.v; render(); },
  calnav: d => {
    const [y, m] = (ui.calMonth || dstr().slice(0, 7)).split('-').map(Number);
    const n = new Date(y, m - 1 + Number(d.v), 1);
    ui.calMonth = `${n.getFullYear()}-${pad(n.getMonth() + 1)}`; render();
  },
  restday: d => {
    const v = Number(d.v);
    let a = restConfigured() ? S.settings.restDays.slice() : [];
    a = a.includes(v) ? a.filter(x => x !== v) : [...a, v];
    S.settings.restDays = a.sort(); save(); render();
  },
  rnew: () => { const r = { id: uid(), name: '', exIds: [] }; S.routines.push(r); save(); ui.routineId = r.id; go('redit'); setTimeout(() => { const i = $('.title-in'); i && i.focus(); }, 50); },
  redit: d => { ui.routineId = d.r; go('redit'); },
  rsort: () => { ui.rsort = !ui.rsort; render(); },
  rorder: d => { const a = S.routines, i = a.findIndex(r => r.id === d.r), j = i + Number(d.d); if (i < 0 || !a[j]) return; [a[i], a[j]] = [a[j], a[i]]; save(); render(); },
  rmove: d => { const r = findR(ui.routineId); const i = Number(d.i), j = i + Number(d.d); [r.exIds[i], r.exIds[j]] = [r.exIds[j], r.exIds[i]]; save(); render(); },
  rdelex: d => { const r = findR(ui.routineId); r.exIds.splice(Number(d.i), 1); save(); render(); },
  rdelete: async d => { const r = findR(d.r); if (!await ask(`"${r.name || '이름 없는 루틴'}" 루틴을 삭제할까요? 운동 기록은 그대로 남아요.`)) return; S.routines.splice(S.routines.indexOf(r), 1); save(); go('routines'); },
  metric: d => { ui.progMetric = d.v; render(); },
  restedit: () => openSheet({ type: 'rest' }),
  restsave: () => {
    const v = (num($('#rmin').value) || 0) * 60 + (num($('#rsec').value) || 0);
    if (!Number.isInteger(v) || v < 5 || v > 600) return toast('0:05부터 10:00 사이로 적어주세요');
    S.settings.rest = v; save(); closeSheet(); render(); toast(`휴식 시간을 ${mmss(v)}로 정했어요`);
  },
  rest: d => { S.settings.rest = Number(d.v); save(); render(); },
  export: () => (DEMO ? toast('예시 모드에서는 백업할 수 없어요') : exportBackup()),
  import: () => (DEMO ? toast('예시 모드에서는 불러올 수 없어요') : $('#importfile').click()),
  wipe: async () => {
    if (DEMO) return toast('예시 모드에서는 지울 데이터가 없어요');
    if (!await ask('모든 운동 기록, 루틴, 직접 만든 종목을 지울까요? 백업 파일이 없으면 되돌릴 수 없어요.')) return;
    if (!await ask('정말 지울까요?')) return;
    localStorage.removeItem(KEY); load(); toast('모두 지웠어요'); go('today');
  },
  tadj: d => adjRest(Number(d.v)),
  tclose: () => stopRest(),
  beeptest: () => { toast('3초 뒤에 울려요'); setTimeout(async () => { if (!await beep()) toast(`소리를 켜지 못했어요 (${AC ? AC.state : '없음'})`); }, 3000); },
  awaketoggle: () => { S.settings.keepAwake = !keepAwake(); save(); render(); if (!keepAwake()) releaseWake(); },
};

function onClick(ev) {
  const b = ev.target.closest('[data-act]');
  if (!b || b.disabled) return;
  const fn = A[b.dataset.act];
  if (fn) fn(b.dataset, b, ev);
}
function onInput(ev) {
  const t = ev.target, d = t.dataset;
  if (t.id === 'pq') { ui.sheet.q = t.value; renderPickList(); return; }
  if (t.id === 'nxname') {
    ui.sheet.name = t.value;
    // 이름에 '원암'을 쓰면 좌우도 따라 골라진다. 입력 중이라 창을 다시 그리지 않고 버튼만 바꾼다
    if (ui.sheet.uni == null) document.querySelectorAll('#nxuni button').forEach(b => { const on = uniName(t.value) === (b.dataset.v === '1'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    return;
  }
  if (t.dataset.nxgoal) { (ui.sheet.goals ||= {})[t.dataset.nxgoal] = t.value; return; }
  if (t.id === 'nxnote') { ui.sheet.note = t.value; return; }
  if (d.f) {
    const { w, s: set } = ctx(d), s = set && d.g ? (set.drops || []).find(q => q.id === d.g) : set; if (!s) return;
    s[d.f] = d.f === 'note' ? t.value : num(t.value);
    save();
    const el = $('#sum-' + w.id); if (el) el.textContent = sumText(w);
    return;
  }
  if (d.exnote) { const x = exById(d.exnote); if (x) { x.note = t.value; save(); } return; }
  if (d.wnote) { const w = findW(d.wnote); if (w) { w.note = t.value; save(); } return; }
  if (d.rname) { const r = findR(d.rname); if (r) { r.name = t.value; save(); } }
}
function onChange(ev) {
  const t = ev.target;
  if (t.id === 'progex') { ui.progEx = t.value; ui.progMetric = null; render(); }
  if (t.id === 'bw' || t.id === 'fat') {
    if (checkBody(t.id, t.value) && saveBody(t.id, dstr(), t.value)) toast(t.value.trim() ? '저장했어요' : '기록을 지웠어요');
    t.value = fmt(bodyLog(t.id)[dstr()]);
    const h = $('#bwlast'); if (h) h.textContent = bwLastText();
    return;
  }
  if (t.id === 'importfile' && t.files[0]) importBackup(t.files[0]);
  // 세트 메모를 바꾸면 세트 번호 옆 ✎ 표시만 고친다 (화면 전체를 다시 그리면 다음에 누른 칸이 지워짐)
  if (t.dataset.f === 'note') { const { ex, s, e } = ctx(t.dataset); const b = s && document.querySelector(`.sn[data-s="${s.id}"]`); if (b) b.innerHTML = `${e.sets.indexOf(s) + 1}${s.rpe != null || s.note ? `<em>${s.rpe != null ? '@' + fmt(s.rpe) : ''}${s.note ? '✎' : ''}</em>` : ''}`; void ex; }
}

/* ---------- 숫자 키패드 ----------
   아이폰 기본 키패드는 웹앱이 ✓ 동작이나 소수점 버튼 모양을 바꿀 수 없어서, 터치 기기에서는 직접 만든 키패드를 쓴다.
   칸은 readonly라 기본 키보드가 뜨지 않고, 값은 예전과 같은 input/change 이벤트로 전달한다. */
const PAD_ON = navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches;
function numAttr(int) { return PAD_ON ? `readonly data-pad="${int ? 'int' : 'dec'}" inputmode="none"` : `inputmode="${int ? 'numeric' : 'decimal'}"`; }
const focusIn = i => { if (!i) return; if (i.dataset.pad) padOpen(i); else i.focus({ preventScroll: true }); };
const padAll = () => [...(ui.sheet ? $('#sheet') : $('#view')).querySelectorAll('[data-pad]')];
/** 같은 세트의 다음 칸. 드롭 줄이 여러 개면 다음 드롭 줄로 이어진다. 없으면 null */
function padNext() {
  const d = kp.el.dataset, row = d.s && padAll().filter(x => x.dataset.s === d.s && !x.dataset.g === !d.g);
  return row ? row[row.indexOf(kp.el) + 1] || null : null;
}
function padOpen(i) {
  if (kp.el === i) return;
  padClose(true);
  const box = $('#pad'), root = document.documentElement;
  // fresh: 처음 누르는 숫자가 원래 값을 대신한다
  Object.assign(kp, { el: i, from: i.value, fresh: true });
  i.classList.add('padon'); i.classList.toggle('fresh', !!i.value);
  const all = padAll(), at = all.indexOf(i), next = padNext();
  const key = (k, l, c = '', x = '') => `<button type="button" data-k="${k}" class="${c}" ${x}>${l}</button>`;
  box.innerHTML = `<div class="ptop">${key('up', '<svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg>', 'nav', `aria-label="이전 칸" ${at < 1 ? 'disabled' : ''}`)}${key('down', '<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>', 'nav', `aria-label="다음 칸" ${at >= all.length - 1 ? 'disabled' : ''}`)}
    <span>${esc(i.getAttribute('aria-label') || '')}</span>${key('ok', `${next ? '다음 ' : ''}<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`, 'ok', `aria-label="${next ? '다음 칸으로' : '입력 끝내기'}"`)}</div>
    <div class="pkeys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => key(n, n)).join('')}${key('.', '<b class="dot"></b>', '', `aria-label="소수점" ${i.dataset.pad === 'int' ? 'disabled' : ''}`)}${key(0, 0)}${key('del', '<svg viewBox="0 0 24 24"><path d="M8 5h12v14H8l-6-7zM11.5 9.5l5 5M16.5 9.5l-5 5"/></svg>', '', 'aria-label="지우기"')}</div>`;
  box.hidden = false; root.classList.add('pad-open'); root.style.setProperty('--padh', `${box.offsetHeight}px`);
  // 키패드나 위쪽 줄에 가려지면 보이는 곳으로 옮긴다
  const r = i.getBoundingClientRect(), sc = i.closest('.fbody, #view');
  if (sc) { const b = sc.getBoundingClientRect(); if (r.top < b.top + 60 || r.bottom > b.bottom - 76) sc.scrollTop += r.top - b.top - (b.height - r.height) / 2; } // scrollIntoView는 앱 틀까지 밀 수 있어 쓰지 않는다
}
function padClose(moving) {
  const i = kp.el; if (!i) return;
  kp.el = null;
  i.classList.remove('padon', 'fresh');
  if (i.value !== kp.from) i.dispatchEvent(new Event('change', { bubbles: true }));
  if (moving) return;
  $('#pad').hidden = true; document.documentElement.classList.remove('pad-open');
  setTimeout(tryUpdateReload, 400);
}
function padKey(k) {
  const i = kp.el; if (!i) return;
  if (k === 'ok') { const n = padNext(); return n ? padOpen(n) : padClose(); }
  if (k === 'up' || k === 'down') { const all = padAll(), n = all[all.indexOf(i) + (k === 'up' ? -1 : 1)]; return n && padOpen(n); }
  let v = i.value;
  if (k === 'del') v = v.slice(0, -1);
  else {
    if (kp.fresh) v = '';
    if (k === '.') { if (v.includes('.')) return; v = (v || '0') + '.'; }
    else v = v === '0' ? k : v + k;
    if (v.length > 6) return;
  }
  kp.fresh = false; i.classList.remove('fresh');
  i.value = v; i.dispatchEvent(new Event('input', { bubbles: true }));
}
$('#pad').addEventListener('click', ev => { ev.stopPropagation(); const b = ev.target.closest('[data-k]'); if (b && !b.disabled) padKey(b.dataset.k); });
document.addEventListener('mousedown', ev => { if (ev.target.closest('[data-pad]')) ev.preventDefault(); });
document.addEventListener('click', ev => {
  if ($('#pad').contains(ev.target)) return;
  const i = ev.target.closest('[data-pad]') || (ev.target.closest('label') || document.createElement('i')).querySelector('[data-pad]');
  if (i) { ev.preventDefault(); padOpen(i); } else padClose();
}, true);

/* ---------- backup ---------- */
async function exportBackup() {
  const body = JSON.stringify({ app: 'Dies', version: VERSION, exportedAt: new Date().toISOString(), data: S });
  const name = `dies-backup-${dstr()}.json`;
  const file = new File([body], name, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: name });
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    S.lastBackup = Date.now(); save(); render(); toast('백업 파일을 만들었어요');
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    toast('백업하지 못했어요: ' + (e && e.message));
  }
}
async function importBackup(file) {
  try {
    const j = JSON.parse(await file.text());
    const data = j && j.data ? j.data : j;
    if (!data || !Array.isArray(data.exercises) || !Array.isArray(data.workouts)) throw new Error('Dies 백업 파일이 아니에요');
    const n = data.workouts.length;
    if (!await ask(`백업 파일의 운동 ${n}회 기록으로 지금 데이터를 바꿀까요? 현재 기록은 사라져요.`)) return;
    S = data; S.routines ||= []; S.settings ||= { rest: 90 }; S.dayMarks ||= {}; S.since ||= S.workouts.map(w => w.date).sort()[0] || dstr();
    syncSeed(); syncBw(); save(); toast('백업을 불러왔어요'); go('today');
  } catch (e) { toast('불러오지 못했어요: ' + e.message); }
  finally { const i = $('#importfile'); if (i) i.value = ''; }
}

/* ---------- rest timer ---------- */
const T = { end: 0, total: 0, iv: null, doneAt: 0 };
let AC;
/** 소리 잠금 풀기. iOS는 손가락을 '뗄 때'(touchend·click)만 소리를 허락하고 누르는 순간(pointerdown)은 인정하지 않는다.
 *  앱을 나갔다 오면 소리 장치가 멈춘 채 '켜짐'으로 보이는 iOS 버그가 있어, 돌아온 뒤 첫 터치에서 새로 만든다. */
let acStale = false;
function unlockAudio() {
  try {
    if (AC && (acStale || AC.state === 'closed' || AC.state === 'interrupted')) { AC.close().catch(() => {}); AC = null; }
    acStale = false;
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      const q = AC.createBufferSource(); q.buffer = AC.createBuffer(1, 1, 22050); q.connect(AC.destination); q.start(0); // 무음 한 번
    }
    if (AC.state !== 'running') AC.resume().catch(() => {});
  } catch { /* 소리 없이 진행 */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') acStale = true; });
async function beep() {
  if (!AC) return false;
  if (AC.state !== 'running') { try { await Promise.race([AC.resume(), new Promise(r => setTimeout(r, 800))]); } catch { /* 아래에서 확인 */ } }
  if (AC.state !== 'running') return false;
  const t0 = AC.currentTime + 0.05;
  [0, 0.28, 0.56, 1.2, 1.48, 1.76].forEach((dt, i) => {
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = 'triangle'; o.frequency.value = i % 3 === 2 ? 1320 : 880;
    g.gain.setValueAtTime(0.0001, t0 + dt);
    g.gain.exponentialRampToValueAtTime(0.95, t0 + dt + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.24);
    o.connect(g); g.connect(AC.destination);
    o.start(t0 + dt); o.stop(t0 + dt + 0.26);
  });
  return true;
}
function startRest(sec, end) {
  T.total = sec; T.end = end || Date.now() + sec * 1000; T.doneAt = 0;
  localStorage.setItem(TKEY, JSON.stringify({ end: T.end, total: T.total }));
  const el = $('#timer');
  el.className = 'timer'; el.hidden = false;
  el.innerHTML = `<div class="tbar"><i></i></div><span class="tl">휴식</span><b class="tt">0:00</b>
    <button data-act="tadj" data-v="-15">−15</button><button data-act="tadj" data-v="15">+15</button><button data-act="tclose" aria-label="타이머 닫기">✕</button>`;
  if (!T.iv) T.iv = setInterval(tick, 250);
  holdWake();
  tick();
}
function adjRest(v) {
  if (!T.end) return;
  T.end += v * 1000; T.total = Math.max(1, T.total + v);
  localStorage.setItem(TKEY, JSON.stringify({ end: T.end, total: T.total })); tick();
}
function stopRest() { T.end = 0; T.doneAt = 0; clearInterval(T.iv); T.iv = null; localStorage.removeItem(TKEY); $('#timer').hidden = true; releaseWake(); }
function tick() {
  const el = $('#timer');
  if (T.end) {
    const ms = T.end - Date.now();
    if (ms <= 0) {
      const late = -ms;
      T.end = 0; T.doneAt = Date.now(); localStorage.removeItem(TKEY);
      if (late < 5000) beep();
      releaseWake();
      el.className = 'timer end';
      el.innerHTML = `<span class="tl">휴식 끝 · 다음 세트!</span><button data-act="tclose">닫기</button>`;
      return;
    }
    const s = Math.ceil(ms / 1000);
    el.querySelector('.tt').textContent = `${Math.floor(s / 60)}:${pad(s % 60)}`;
    el.querySelector('.tbar i').style.width = `${Math.max(0, Math.min(100, (ms / (T.total * 1000)) * 100))}%`;
  } else if (T.doneAt && Date.now() - T.doneAt > 6000) stopRest();
}
function restoreRest() {
  try {
    const t = JSON.parse(localStorage.getItem(TKEY));
    if (t && t.end > Date.now()) startRest(t.total, t.end); else localStorage.removeItem(TKEY);
  } catch { /* 무시 */ }
}

/* ---------- misc ---------- */
let toastT;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
}

async function checkPersist() {
  if (!navigator.storage || !navigator.storage.persist) return;
  try {
    const ok = (await navigator.storage.persisted()) || (await navigator.storage.persist());
    const el = $('#persist');
    if (el) el.textContent = ok ? '저장 공간: 영구 보관으로 설정됨 ✓' : '저장 공간: 브라우저가 정리할 수 있어요. 백업을 자주 해두세요.';
  } catch { /* 무시 */ }
}

/* ---------- demo ---------- */
function demoBar() {
  const cur = DEMO_WEEKS[DEMO] ? DEMO : '1w';
  return `<div class="demo"><span><b>예시</b> · 저장 안 됨</span>
    ${Object.entries(DEMO_LABEL).map(([k, l]) => `<a href="?demo=${k}" class="${k === cur ? 'on' : ''}">${l}</a>`).join('')}<a href="./">나가기</a></div>`;
}
/** 1주 / 3주 동안 주 4회 분할 운동을 했다고 가정한 예시 데이터 */
const DEMO_WEEKS = { '1w': 1, '3w': 3, '4m': 17 };
const DEMO_LABEL = { '1w': '1주', '3w': '3주', '4m': '4개월' };
function demoData(weeks) {
  const exercises = SEED.map(([name, part, type]) => ({ id: uid(), name, part, type }));
  const id = n => exercises.find(x => x.name === n).id;
  // [종목, 시작 무게, 목표 횟수, 세트 수, 주당 증량]
  const PLAN = {
    'Push Day': [['벤치프레스', 60, 8, 4, 2.5], ['인클라인 덤벨 프레스', 20, 10, 3, 2], ['펙덱 플라이', 40, 12, 3, 5], ['케이블 푸시다운', 25, 12, 3, 2.5]],
    'Pull Day': [['랫풀다운', 50, 10, 4, 2.5], ['바벨 로우', 50, 8, 3, 2.5], ['시티드 로우', 45, 10, 3, 2.5], ['덤벨 컬', 12, 10, 3, 1]],
    'Leg Day': [['스쿼트', 80, 6, 4, 5], ['레그 프레스', 140, 10, 3, 10], ['레그 컬', 35, 12, 3, 2.5], ['러닝머신', 0, 0, 1, 0]],
    'Upper Day': [['오버헤드 프레스', 37.5, 8, 4, 2.5], ['사이드 레터럴 레이즈', 8, 15, 3, 1], ['페이스 풀', 20, 15, 3, 2.5], ['풀업', 0, 6, 3, 0]],
  };
  const BY_DOW = { 1: 'Push Day', 2: 'Pull Day', 4: 'Leg Day', 6: 'Upper Day' }; // 월·화·목·토
  const NOTES = ['컨디션 좋음', '잠을 못 자서 조금 무거웠음', '마지막 세트 자세 무너짐, 다음엔 무게 유지', '', '', '', '점심 늦게 먹어서 힘 없었음', ''];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const start = new Date(); start.setHours(12, 0, 0, 0); start.setDate(start.getDate() - weeks * 7);
  const workouts = [], dayMarks = {};
  let k = 0, nth = 0;
  for (let di = 0; di < weeks * 7; di++) {
    const d = new Date(start); d.setDate(d.getDate() + di);
    const rname = BY_DOW[d.getDay()];
    if (!rname || dstr(d) >= dstr()) continue;
    const wk = Math.floor(di / 7);
    // 길게 할수록 증량 속도가 느려지고(초보자 성장 곡선), 5주마다 한 주는 가볍게(디로드)
    const eff = weeks <= 3 ? wk : 9 * (1 - Math.exp(-wk / 7));
    const deload = weeks > 3 && wk % 5 === 4 ? 0.9 : 1;
    nth++;
    if (weeks === 3 && nth === 6) continue; // 하루 빼먹음 → X
    if (weeks === 3 && nth === 9) { dayMarks[dstr(d)] = 'rest'; continue; } // 그날만 쉬는 날로 바꿈 → –
    if (weeks > 3) {
      if (nth % 13 === 7) continue; // 가끔 빼먹음 → X
      if (nth % 17 === 11) { dayMarks[dstr(d)] = 'rest'; continue; } // 일정 때문에 쉼 → –
    }
    const t0 = new Date(d); t0.setHours(19, Math.floor(rnd() * 40), 0, 0);
    const w = { id: uid(), date: dstr(d), created: t0.getTime(), finished: t0.getTime() + (55 + Math.floor(rnd() * 30)) * 6e4, note: NOTES[k++ % NOTES.length], entries: [] };
    for (const [name, base, reps, nsets, inc] of PLAN[rname]) {
      const ex = exercises.find(x => x.name === name);
      const sets = [];
      for (let i = 0; i < nsets; i++) {
        const s = newSet(); s.done = true;
        if (ex.type === 'cardio') { s.t = 20 + Math.round(eff) * (weeks <= 3 ? 5 : 2); s.d = Math.round((2.8 + eff * (weeks <= 3 ? 0.6 : 0.25) + rnd() * 0.3) * 10) / 10; }
        else if (ex.type === 'bodyweight') { s.r = Math.max(3, reps + Math.round(eff) - i - (rnd() < 0.3 ? 1 : 0)); }
        else {
          const step = inc >= 2.5 ? 2.5 : 1;
          s.w = Math.round(((base + inc * eff) * deload) / step) * step;
          s.r = Math.max(4, reps - (i >= nsets - 1 ? 2 : i >= 2 ? 1 : 0) + (rnd() < 0.25 ? 1 : 0));
          if (i === nsets - 1 && base === PLAN[rname][0][1]) s.rpe = rnd() < 0.5 ? 8 : 9;
        }
        sets.push(s);
      }
      w.entries.push({ id: uid(), exId: ex.id, sets });
    }
    workouts.push(w);
  }
  const bwLog = {}, fatLog = {};
  for (let di = 0; di < weeks * 7; di += 2) {
    const d = new Date(start); d.setDate(d.getDate() + di);
    bwLog[dstr(d)] = Math.round((74 - 3 * (di / 119) + Math.sin(di * 1.7) * 0.4) * 10) / 10;
    if (di % 6 === 0) fatLog[dstr(d)] = Math.round((20 - 3 * (di / 119) + Math.sin(di) * 0.3) * 10) / 10;
  }
  // 마지막 Push Day의 벤치프레스 마지막 세트를 드롭세트로
  const bid = id('벤치프레스'), lastBench = workouts.flatMap(w => w.entries).filter(e => e.exId === bid).pop();
  if (lastBench) { const s = lastBench.sets[lastBench.sets.length - 1]; s.drops = [{ id: uid(), w: Math.round(s.w * 0.75 / 2.5) * 2.5, r: 8 }]; }
  exercises.find(x => x.name === '벤치프레스').note = '견갑 모으고 가슴 들기\n팔꿈치 각도 45~60도';
  exercises.find(x => x.name === '벤치프레스').goals = { '1rm': 110 };
  const routines = Object.entries(PLAN).map(([name, list]) => ({ id: uid(), name, exIds: list.map(([n]) => id(n)) }));
  return { v: 1, exercises, workouts, routines, dayMarks, since: dstr(start), seedV: SEED_V, settings: { rest: 90, restDays: [0, 3, 5] }, bwLog, fatLog, goals: { bw: { v: 68, from: 74 }, fat: { v: 15, from: 20 }, week: 4 }, lastBackup: Date.now() };
}

/* ---------- 화면 켜두기 (Wake Lock) ---------- */
let wake = null;
const keepAwake = () => S.settings.keepAwake !== false;
async function holdWake() {
  if (!keepAwake() || wake || !('wakeLock' in navigator)) return;
  try { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } catch { wake = null; }
}
function releaseWake() { if (wake) { wake.release().catch(() => {}); wake = null; } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && T.end > Date.now()) holdWake(); });

/* ---------- 전체 운동 시간 ---------- */
function elapsedText(t0) {
  const sec = Math.max(0, Math.floor((Date.now() - t0) / 1000));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s2 = sec % 60;
  return h ? `${h}:${pad(m)}:${pad(s2)}` : `${m}:${pad(s2)}`;
}
setInterval(() => { const el = document.getElementById('elapsed'); if (el) el.textContent = elapsedText(Number(el.dataset.t)); }, 1000);

/* ---------- update ---------- */
// 새 버전이 설치되면 입력 중이 아닐 때 한 번 새로고침해서 바로 적용한다.
let updateReady = false;
function busy() {
  const a = document.activeElement;
  return !!ui.sheet || !!kp.el || (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT'));
}
function tryUpdateReload() {
  if (!updateReady || busy()) return;
  updateReady = false;
  sessionStorage.setItem('dies.ui', JSON.stringify({ view: ui.view, editId: ui.editId, routineId: ui.routineId, calMonth: ui.calMonth, progEx: ui.progEx, y: scroller().scrollTop, updated: true }));
  location.reload();
}
function restoreUI() {
  try {
    const u = JSON.parse(sessionStorage.getItem('dies.ui'));
    sessionStorage.removeItem('dies.ui');
    if (!u) return;
    Object.assign(ui, { view: u.view, editId: u.editId, routineId: u.routineId, calMonth: u.calMonth, progEx: u.progEx });
    render();
    scroller().scrollTop = u.y || 0;
    if (u.updated) toast(`새 버전으로 업데이트됐어요 (v${VERSION})`);
  } catch { /* 무시 */ }
}
function setupUpdates() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) { hadController = true; return; } // 처음 설치될 때는 새로고침할 필요 없음
    updateReady = true; tryUpdateReload();
  });
  navigator.serviceWorker.register('./sw.js').then(reg => {
    const check = () => reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
    setInterval(check, 30 * 60 * 1000);
  }).catch(() => {});
  document.addEventListener('focusout', () => setTimeout(tryUpdateReload, 400));
}

/* ---------- 루틴 카드 길게 눌러 옮기기 ---------- */
const drag = { card: null, on: false, timer: 0, raf: 0 };
function dragEnd(drop) {
  clearTimeout(drag.timer); cancelAnimationFrame(drag.raf);
  const { card, on, from, to, cards } = drag;
  Object.assign(drag, { card: null, on: false });
  if (!on) return;
  cards.forEach(c => { c.style.transform = ''; c.classList.remove('dragging', 'shifting'); });
  // 손을 뗄 때 따라오는 클릭이 루틴을 열지 않게 막는다
  const stop = e => { e.preventDefault(); e.stopPropagation(); };
  document.addEventListener('click', stop, { capture: true, once: true });
  setTimeout(() => document.removeEventListener('click', stop, true), 350);
  const i = S.routines.findIndex(r => r.id === card.dataset.r);
  if (drop && card.isConnected && from !== to && i === from) { S.routines.splice(to, 0, S.routines.splice(from, 1)[0]); save(); render(); }
}
function dragPlace() {
  const { card, cards, rects, from } = drag;
  const dy = drag.y - drag.y0 + scroller().scrollTop - drag.scroll0, mid = rects[from].mid + dy;
  let to = 0;
  rects.forEach((r, i) => { if (i !== from && mid > r.mid) to++; });
  drag.to = to;
  const step = rects.length > 1 ? rects[1].top - rects[0].top : 0;
  card.style.transform = `translateY(${dy}px) scale(1.02)`;
  cards.forEach((c, i) => { if (c !== card) c.style.transform = `translateY(${i > from && i <= to ? -step : i < from && i >= to ? step : 0}px)`; });
}
function dragLoop() {
  if (!drag.on) return;
  if (!drag.card.isConnected) { dragEnd(false); return; }
  const v = scroller(), b = v.getBoundingClientRect(), edge = 60;
  const d = drag.y < b.top + edge ? -7 : drag.y > b.bottom - edge ? 7 : 0;
  if (d) { const was = v.scrollTop; v.scrollTop = Math.max(0, Math.min(drag.max, was + d)); if (v.scrollTop !== was) dragPlace(); }
  drag.raf = requestAnimationFrame(dragLoop);
}
document.addEventListener('pointerdown', e => {
  if (drag.card) { dragEnd(false); return; }
  const card = e.target.closest && e.target.closest('.rc');
  if (!card || e.button || S.routines.length < 2) return;
  Object.assign(drag, { card, on: false, id: e.pointerId, x0: e.clientX, y0: e.clientY, y: e.clientY });
  drag.timer = setTimeout(() => {
    if (!card.isConnected) { dragEnd(false); return; }
    const v = scroller(), cards = [...document.querySelectorAll('.rc')];
    const rects = cards.map(c => { const r = c.getBoundingClientRect(); return { top: r.top, mid: (r.top + r.bottom) / 2 }; });
    const from = cards.indexOf(card);
    Object.assign(drag, { on: true, cards, rects, from, to: from, scroll0: v.scrollTop, max: v.scrollHeight - v.clientHeight });
    cards.forEach(c => c.classList.add(c === card ? 'dragging' : 'shifting'));
    if (navigator.vibrate) navigator.vibrate(15);
    dragPlace(); dragLoop();
  }, 380);
});
document.addEventListener('pointermove', e => {
  if (!drag.card || e.pointerId !== drag.id) return;
  if (!drag.on) { if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 9) dragEnd(false); return; }
  drag.y = e.clientY; dragPlace();
});
document.addEventListener('pointerup', e => { if (drag.card && e.pointerId === drag.id) dragEnd(true); });
document.addEventListener('pointercancel', e => { if (drag.card && e.pointerId === drag.id) dragEnd(false); });
document.addEventListener('touchmove', e => { if (drag.on && e.cancelable) e.preventDefault(); }, { passive: false }); // 끄는 동안 화면 스크롤 막기
document.addEventListener('contextmenu', e => { if (drag.card) e.preventDefault(); }); // 안드로이드 길게 누르기 메뉴

/* ---------- iOS 키보드 뒤처리 ----------
   키보드가 닫힌 뒤 iOS가 페이지 전체를 위로 밀어둔 채 두는 경우가 있어, 원래 위치로 되돌린다.
   (앱 틀은 스크롤되지 않는 상자라 window 스크롤은 항상 0이어야 정상) */
function resetPageShift() { if (window.scrollY || window.scrollX) window.scrollTo(0, 0); }
document.addEventListener('focusout', () => setTimeout(() => {
  const a = document.activeElement;
  if (!a || a === document.body) resetPageShift();
}, 120));

/* ---------- 글자 키보드 피하기 ----------
   글자 키보드는 창 크기를 줄이지 않고 화면을 덮기만 한다(아이폰·안드로이드 공통).
   실제로 보이는 영역(visualViewport)을 재서 열린 창과 본문을 키보드 위쪽에만 그리고, 쓰는 칸을 보이는 곳으로 옮긴다. */
function keepFieldVisible() {
  const i = document.activeElement, sc = i && i.matches('input, textarea') && i.closest('.fbody, .plist, #view');
  if (!sc) return;
  const r = i.getBoundingClientRect(), b = sc.getBoundingClientRect(), gap = 12;
  if (r.bottom > b.bottom - gap) sc.scrollTop += Math.min(r.bottom - b.bottom + gap, r.top - b.top - gap);
  else if (r.top < b.top + gap) sc.scrollTop += r.top - b.top - gap;
}
const IOS = /iP(hone|od|ad)/.test(navigator.userAgent);
const typing = () => { const a = document.activeElement; return !!a && a.matches('input, textarea') && !a.readOnly && !['checkbox', 'file', 'range', 'date'].includes(a.type); };
let kbWait = 0, kbGuess = false, kbLast = '';
/* 아이폰은 키보드가 열리면 innerHeight까지 같이 줄여서 알려줄 때가 있어, innerHeight와 비교하면 키보드를 놓친다.
   그래서 키보드에 영향받지 않는 앱 틀(body)의 바닥과 비교한다. */
function fitKeyboard() {
  const v = window.visualViewport, root = document.documentElement, b = document.body.getBoundingClientRect();
  const flat = !v || Math.abs(v.scale - 1) < .02;
  // 아이폰은 키보드를 열며 앱 틀째 위로 밀어 올리고, 그때 b.top이 이미 그만큼 음수로 나온다.
  // 여기에 offsetTop까지 더하면 밀린 만큼을 두 번 세어 위쪽이 비어 버린다.
  const top = b.top < -1 ? 0 : v ? v.offsetTop : 0, hidden = v ? b.height - v.height : 0;
  const seen = flat && hidden > 120;
  if (seen) kbGuess = false;
  const was = root.classList.contains('kb-open'), open = seen || (kbGuess && typing());
  root.classList.toggle('kb-open', open);
  if (!open) { if (was) resetPageShift(); return; }
  root.style.setProperty('--kbt', `${Math.max(0, Math.round(top - b.top))}px`);
  root.style.setProperty('--kbb', `${seen ? Math.max(0, Math.round(b.bottom - top - v.height)) : Math.round(b.height * .46)}px`);
  kbLast = `키보드 ${seen ? '잼' : '어림'} · 틀 ${Math.round(b.height)} 보임 ${v ? Math.round(v.height) : '-'} 창 ${innerHeight} 밀림 ${v ? Math.round(v.offsetTop) : '-'}/${Math.round(window.scrollY)}/${Math.round(b.top)}`;
}
const kbSync = () => { fitKeyboard(); if (document.documentElement.classList.contains('kb-open')) keepFieldVisible(); };
if (window.visualViewport) {
  visualViewport.addEventListener('resize', kbSync);
  visualViewport.addEventListener('scroll', fitKeyboard);
  window.addEventListener('scroll', fitKeyboard);
}
function guessKeyboard() {
  kbGuess = true; kbSync();
  // 쓰던 칸이 화면에서 사라지면 focusout이 안 올 수 있어, 입력이 끝났는지 직접 살핀다
  const t = setInterval(() => { if (kbGuess && typing()) return; clearInterval(t); kbGuess = false; fitKeyboard(); }, 300);
}
document.addEventListener('focusin', () => {
  clearTimeout(kbWait);
  if (!typing()) return;
  [60, 350, 700, 1100].forEach(t => setTimeout(kbSync, t));
  // 아이폰이 키보드 높이를 끝내 알려주지 않으면, 보통 키보드 높이만큼 비워 둔다
  kbWait = setTimeout(() => { if (IOS && typing()) guessKeyboard(); }, 700);
});
document.addEventListener('focusout', () => setTimeout(() => { if (!typing()) { clearTimeout(kbWait); kbGuess = false; fitKeyboard(); } }, 150));

/* ---------- 화면 크기 맞추기 ----------
   홈 화면 앱(상태 표시줄 투명)에서 iOS가 창 높이를 상태 표시줄만큼 짧게 잡는 경우가 있다.
   그러면 CSS로 '화면 끝까지'를 지정해도 그 짧은 창의 끝에서 멈춰 탭 바 아래에 빈 띠가 생긴다.
   그래서 기기 화면 높이(screen.height)를 직접 재서 앱 틀 높이로 쓴다. */
function safeInsets() {
  const p = document.createElement('div');
  p.style.cssText = 'position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
  document.body.appendChild(p);
  const cs = getComputedStyle(p), r = { t: parseFloat(cs.paddingTop) || 0, b: parseFloat(cs.paddingBottom) || 0 };
  p.remove(); return r;
}
const STANDALONE = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
/* 아래쪽 안전 여백(--sb) 자동 판단.
   보통은 기기가 알려주는 값(env)을 그대로 쓴다: 아이폰 홈 막대 34, 갤럭시 등 안드로이드 0.
   그런데 아이폰 홈 화면 앱은 웹 화면이 기기 화면 바닥까지 닿지 않고, 아래 띠를 시스템이 따로 비워둔다.
   이때 여백을 또 더하면 탭 바가 두 배로 두꺼워지므로, 창이 화면보다 눈에 띄게 짧으면 여백을 0으로 둔다. */
function fitScreen() {
  const root = document.documentElement;
  const portrait = innerHeight >= innerWidth;
  const full = portrait ? Math.max(screen.height, screen.width) : Math.min(screen.height, screen.width);
  const shortWindow = STANDALONE && /iP(hone|od|ad)/.test(navigator.userAgent) && full - innerHeight > 30 && safeInsets().t > 0; // 여백 위가 0이면 상태 표시줄 아래에서 시작하는 정상 창
  if (shortWindow) root.style.setProperty('--sb', '0px'); else root.style.removeProperty('--sb');
  root.classList.toggle('short-win', shortWindow);
}
function screenDiag() {
  const i = safeInsets();
  return `화면 ${screen.width}×${screen.height} · 창 ${innerWidth}×${innerHeight} · 틀 ${Math.round(document.body.getBoundingClientRect().height)} · 여백 위 ${i.t} 아래 ${i.b}${STANDALONE ? ' · 앱' : ''}${kbLast ? ` · ${kbLast}` : ''}`;
}
fitScreen();
addEventListener('resize', fitScreen);
addEventListener('orientationchange', () => setTimeout(fitScreen, 300));

/* ---------- 앱 안 확인 창 ----------
   브라우저 기본 confirm()은 휴대폰마다 모양이 다르고, 일부 환경(미리보기 창, 일부 웹뷰)에서는
   창을 띄우지 않고 바로 '취소'로 처리한다. 그래서 앱이 직접 그린 확인 창을 쓴다. */
function ask(msg, okLabel = '확인', danger = /지울|삭제|사라/.test(msg)) {
  return new Promise(resolve => {
    const box = document.createElement('div');
    box.className = 'askwrap';
    box.innerHTML = `<div class="backdrop"></div><div class="pop ask" role="alertdialog"><p></p>
      <div class="askbtns"><button class="btn ghost" data-a="0">취소</button><button class="btn${danger ? ' danger' : ''}" data-a="1">${okLabel}</button></div></div>`;
    box.querySelector('p').textContent = msg;
    const done = v => { box.remove(); resolve(v); };
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (b) done(b.dataset.a === '1'); else if (e.target.classList.contains('backdrop')) done(false);
    });
    document.body.appendChild(box);
    box.querySelector('[data-a="1"]').focus({ preventScroll: true });
  });
}

/* ---------- boot ---------- */
load();
render();
restoreUI();
restoreRest();
document.addEventListener('click', onClick);
document.addEventListener('input', onInput);
document.addEventListener('change', onChange);
['touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, unlockAudio, { capture: true, passive: true }));
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    tick();
    // 자정을 넘겨 다시 열면 오늘 화면을 새 날짜로
    if (ui.view === 'today' && !kp.el && !$('#view').contains(document.activeElement)) render();
  }
});
new MutationObserver(() => { if (ui.view === 'settings') checkPersist(); }).observe($('#view'), { childList: true });
checkPersist();
setupUpdates();
