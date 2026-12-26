import { quotesData } from '../data/quotes.js';
import { MEGASTUDY_CATALOG } from '../data/megastudy.js';

export const DAILY_GOAL_MINUTES = 600; // 10 hours
export const SLOTS_PER_HOUR = 6; // 10-minute blocks

// 오전 6시부터 새벽 2시까지 (총 21시간)
export const TIMETABLE_HOURS = [
  6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
  24, 25, 26,
];

export function formatHourLabel(hour24Plus) {
  const h = hour24Plus % 24;
  if (h === 0) return '12';
  if (h <= 12) return String(h);
  return String(h - 12);
}

export function getHourPeriod(hour24Plus) {
  const h = hour24Plus % 24;
  if (h === 0 || h < 6) return 'AM';
  if (h < 12) return 'AM';
  return 'PM';
}

export function slotKey(hour, slotIdx) {
  return `${hour}-${slotIdx}`;
}

export function getCurrentTimetableSlot(now = new Date()) {
  const rawHour = now.getHours();
  const minute = now.getMinutes();
  const mappedHour = rawHour < 3 ? rawHour + 24 : rawHour;
  if (mappedHour < 6 || mappedHour > 26) return null;
  return {
    hour: mappedHour,
    slotIdx: Math.floor(minute / 10),
    key: slotKey(mappedHour, Math.floor(minute / 10)),
  };
}

export function toDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function shiftDateKey(dateKey, deltaDays) {
  const dt = parseDateKey(dateKey);
  dt.setDate(dt.getDate() + deltaDays);
  return toDateKey(dt);
}

export function calculateDDay(targetDateKey, currentDateKey = toDateKey()) {
  if (!targetDateKey) return null;
  const target = parseDateKey(targetDateKey);
  const current = parseDateKey(currentDateKey);
  const diffMs = target.getTime() - current.getTime();
  return Math.round(diffMs / 86400000);
}

export function formatMinutesHHMM(totalMinutes) {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatSecondsTimer(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getQuoteForDate(dateKey) {
  const dt = parseDateKey(dateKey);
  const epochDay = Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 86400000);
  // Fixed anchor so 2026-12-26 starts cleanly on No.001
  const anchor = Math.floor(Date.UTC(2026, 11, 26) / 86400000);
  const idx = (((epochDay - anchor) % quotesData.length) + quotesData.length) % quotesData.length;
  return quotesData[idx];
}

export function createDefaultSubjects() {
  return [
    { id: 'kor', name: '국어', color: '#f4b5c1' },
    { id: 'math', name: '수학', color: '#9ec5f5' },
    { id: 'eng', name: '영어', color: '#8dd1be' },
    { id: 'soc', name: '통합사회', color: '#c5b3f0' },
    { id: 'info', name: '정보', color: '#f2d380' },
    { id: 'sci', name: '과학', color: '#f4be96' },
  ];
}

export function createDefaultRewards() {
  return [
    { id: 'r3', targetMinutes: 180, label: '달콤한 간식 & 스트레칭 15분', claimed: false },
    { id: 'r6', targetMinutes: 360, label: '좋아하는 음료 또는 유튜브 1편', claimed: false },
    { id: 'r10', targetMinutes: 600, label: '오늘 하루 완벽 보상! 자유 시간', claimed: false },
  ];
}

export function createEmptyDayData() {
  return {
    memo: '',
    timetable: {}, // { "6-0": "kor", ... }
    todos: [], // { id, text, subjectId, done }
    rewards: createDefaultRewards(),
  };
}

export function createInitialPlannerState() {
  const today = toDateKey();
  // Default target: ~March 2, 2027 (개학일)
  const targetDefault = '2027-03-02';
  return {
    version: 1,
    settings: {
      theme: 'pink',
      darkMode: false,
      targetDate: targetDefault,
      targetLabel: '개학일',
      dailyGoalMinutes: DAILY_GOAL_MINUTES,
      streakGoalMinutes: 180,
    },
    subjects: createDefaultSubjects(),
    days: {
      [today]: createEmptyDayData(),
    },
    checklist100: [], // array of checked day numbers 1..100
    megastudy: {
      teachers: MEGASTUDY_CATALOG,
      progress: {},
    },
    updatedAt: Date.now(),
  };
}

export function getDayTotalMinutes(dayData, validSubjectIds) {
  if (!dayData?.timetable) return 0;
  return Object.values(dayData.timetable).filter((subId) =>
    validSubjectIds ? validSubjectIds.has(subId) : Boolean(subId)
  ).length * 10;
}

export function getSubjectMinutesMap(dayData) {
  const map = {};
  if (!dayData?.timetable) return map;
  for (const subId of Object.values(dayData.timetable)) {
    if (!subId) continue;
    map[subId] = (map[subId] || 0) + 10;
  }
  return map;
}

export function computeStats(state, activeDateKey) {
  const validIds = new Set((state.subjects || []).map((s) => s.id));
  const goal = state.settings?.dailyGoalMinutes || DAILY_GOAL_MINUTES;
  let totalAllMinutes = 0;

  const daysMap = state.days || {};
  for (const dayData of Object.values(daysMap)) {
    totalAllMinutes += getDayTotalMinutes(dayData, validIds);
  }

  // 10분당 10 XP (1칸 = 10 XP), 레벨당 100 XP
  const totalSlots = Math.floor(totalAllMinutes / 10);
  const totalXp = totalSlots * 10;
  const level = Math.floor(totalXp / 100) + 1;
  const xpInLevel = totalXp % 100;

  // Streak: count consecutive days meeting daily goal ending at activeDateKey (or yesterday if today isn't done yet)
  let streak = 0;
  const todayDone = getDayTotalMinutes(daysMap[activeDateKey], validIds) >= goal;
  let cursor = todayDone ? activeDateKey : shiftDateKey(activeDateKey, -1);
  for (let i = 0; i < 365; i += 1) {
    const mins = getDayTotalMinutes(daysMap[cursor], validIds);
    if (mins >= goal) {
      streak += 1;
      cursor = shiftDateKey(cursor, -1);
    } else {
      break;
    }
  }

  return {
    totalAllMinutes,
    totalSlots,
    totalXp,
    level,
    xpInLevel,
    streak,
  };
}
