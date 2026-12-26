import React, { useState, useMemo } from 'react';
import {
  Search,
  Trophy,
  Flame,
  Sparkles,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Check,
  UserCheck,
  Calendar,
} from 'lucide-react';
import {
  TIMETABLE_HOURS,
  formatHourLabel,
  getHourPeriod,
  slotKey,
  formatMinutesHHMM,
  getDayTotalMinutes,
  getSubjectMinutesMap,
  shiftDateKey,
  toDateKey,
} from '../utils/planner.js';

const SORT_OPTIONS = [
  { id: 'todayMinutes', label: '오늘 순공' },
  { id: 'totalMinutes', label: '누적 순공' },
  { id: 'streak', label: '스트릭' },
  { id: 'totalXp', label: 'XP / 레벨' },
];

const MINUTE_LABELS = ['10', '20', '30', '40', '50', '60'];

export default function RankingPanel({
  profiles,
  currentUid,
  isLoggedIn,
  permissionError,
  onOpenAuth,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('todayMinutes');
  const [selectedProfileUid, setSelectedProfileUid] = useState(null);
  const [viewDateKey, setViewDateKey] = useState(() => toDateKey());

  const sortedProfiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = (profiles || []).filter((p) => {
      if (!q) return true;
      return (p.displayId || '').toLowerCase().includes(q);
    });
    return [...list].sort((a, b) => {
      const diff = (b[sortBy] || 0) - (a[sortBy] || 0);
      if (diff !== 0) return diff;
      return (b.totalMinutes || 0) - (a.totalMinutes || 0);
    });
  }, [profiles, searchQuery, sortBy]);

  const selectedProfile = useMemo(
    () => (profiles || []).find((p) => p.uid === selectedProfileUid) || null,
    [profiles, selectedProfileUid]
  );

  // If viewing a specific user's full study records
  if (selectedProfile) {
    const subjects = Array.isArray(selectedProfile.subjects) ? selectedProfile.subjects : [];
    const subjectMap = Object.fromEntries(subjects.map((s) => [s.id, s]));
    const validIds = new Set(subjects.map((s) => s.id));
    const daysMap = selectedProfile.days || {};
    const dayData = daysMap[viewDateKey] || { memo: '', timetable: {}, todos: [], rewards: [] };
    const dayTotal = getDayTotalMinutes(dayData, validIds);
    const subMinsMap = getSubjectMinutesMap(dayData);
    const todos = Array.isArray(dayData.todos) ? dayData.todos : [];
    const checked100 = new Set(selectedProfile.checklist100 || []);

    // Quick jump pills for dates with recorded study time
    const recordedDates = Object.keys(daysMap)
      .filter((k) => getDayTotalMinutes(daysMap[k], validIds) > 0 || (daysMap[k]?.todos?.length || 0) > 0 || daysMap[k]?.memo)
      .sort()
      .reverse()
      .slice(0, 7);

    return (
      <section className="ranking-detail-wrap" aria-label="사용자 공부 내역 상세">
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="ranking-detail-top">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setSelectedProfileUid(null)}
            >
              <ArrowLeft size={15} />
              순위로 돌아가기
            </button>
            <div className="ranking-detail-identity">
              <span className="ranking-avatar">
                {(selectedProfile.displayId || '?').slice(0, 1).toUpperCase()}
              </span>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {selectedProfile.displayId}
                  {selectedProfile.uid === currentUid && (
                    <span className="rank-me-badge">나</span>
                  )}
                </h2>
                <div className="ranking-detail-stats">
                  <span><Sparkles size={12} /> LV.{selectedProfile.level || 1} ({selectedProfile.totalXp || 0} XP)</span>
                  <span><Flame size={12} style={{ color: '#d97a2b' }} /> {selectedProfile.streak || 0}일 연속</span>
                  <span><Clock size={12} /> 누적 {formatMinutesHHMM(selectedProfile.totalMinutes || 0)}</span>
                  <span><Trophy size={12} /> 100일표 {checked100.size}/100</span>
                </div>
              </div>
            </div>
          </div>

          <div className="ranking-date-bar">
            <div className="date-nav">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setViewDateKey((k) => shiftDateKey(k, -1))}
                aria-label="이전 날짜"
              >
                <ChevronLeft size={16} />
              </button>
              <label className="date-display">
                <Calendar size={14} style={{ color: 'var(--accent-text)' }} />
                <span className="tabular">{viewDateKey}</span>
                <input
                  type="date"
                  className="date-input-hidden"
                  value={viewDateKey}
                  onChange={(e) => e.target.value && setViewDateKey(e.target.value)}
                />
              </label>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setViewDateKey((k) => shiftDateKey(k, 1))}
                aria-label="다음 날짜"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="ranking-day-total">
              <span className="total-time-label">선택 날짜 순공</span>
              <strong className="tabular" style={{ fontSize: 18, color: 'var(--accent-text)' }}>
                {formatMinutesHHMM(dayTotal)}
              </strong>
            </div>
          </div>

          {recordedDates.length > 0 && (
            <div className="recorded-date-pills">
              <span className="section-sub" style={{ fontWeight: 700, marginRight: 4 }}>기록 있는 날:</span>
              {recordedDates.map((dk) => (
                <button
                  key={dk}
                  type="button"
                  className={`tool-pill ${viewDateKey === dk ? 'active' : ''}`}
                  onClick={() => setViewDateKey(dk)}
                >
                  {dk.slice(5)} ({formatMinutesHHMM(getDayTotalMinutes(daysMap[dk], validIds))})
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="planner-spread">
          <div className="left-column">
            {/* 한 줄 메모 */}
            <section className="card">
              <div className="card-header">
                <span className="section-label">COMMENT · 한 줄 메모</span>
              </div>
              {dayData.memo ? (
                <div className="quote-box" style={{ marginBottom: 0 }}>
                  <p className="quote-text" style={{ margin: 0 }}>{dayData.memo}</p>
                </div>
              ) : (
                <div className="empty-hint">이 날 작성된 한 줄 메모가 없습니다.</div>
              )}
            </section>

            {/* 과목별 공부 시간 */}
            <section className="card">
              <div className="card-header">
                <span className="section-label">SUBJECT · 과목별 시간</span>
              </div>
              {subjects.length === 0 ? (
                <div className="empty-hint">등록된 과목이 없습니다.</div>
              ) : (
                <div className="subject-list">
                  {subjects.map((sub) => (
                    <div key={sub.id} className="subject-chip" style={{ cursor: 'default' }}>
                      <span className="subject-chip-main">
                        <span className="subject-dot" style={{ backgroundColor: sub.color }} />
                        <span className="subject-name">{sub.name}</span>
                      </span>
                      <span className="subject-time">{formatMinutesHHMM(subMinsMap[sub.id] || 0)}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* TO-DO LIST */}
            <section className="card">
              <div className="card-header">
                <span className="section-label">TO-DO LIST</span>
                <span className="section-sub tabular">
                  {todos.filter((t) => t.done).length} / {todos.length} 완료
                </span>
              </div>
              {todos.length === 0 ? (
                <div className="empty-hint">이 날 등록된 TO-DO가 없습니다.</div>
              ) : (
                <ul className="todo-list">
                  {todos.map((t) => {
                    const sub = subjectMap[t.subjectId];
                    return (
                      <li key={t.id} className="todo-item">
                        <span className={`todo-check ${t.done ? 'done' : ''}`}>
                          {t.done && <Check size={12} strokeWidth={3} />}
                        </span>
                        {sub && (
                          <span className="todo-tag" style={{ backgroundColor: sub.color }}>
                            {sub.name}
                          </span>
                        )}
                        <span className={`todo-text ${t.done ? 'done' : ''}`}>{t.text}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {/* 100일 체크표 미니 요약 */}
            <section className="card">
              <div className="card-header">
                <span className="section-label">100일 체크표</span>
                <span className="section-sub tabular" style={{ fontWeight: 800, color: 'var(--accent-text)' }}>
                  {checked100.size} / 100
                </span>
              </div>
              <div className="hundred-grid" style={{ gap: 4 }}>
                {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => (
                  <div
                    key={n}
                    className={`day-box ${checked100.has(n) ? 'checked' : ''}`}
                    style={{ fontSize: 10, borderRadius: 5, cursor: 'default' }}
                  >
                    {n}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="right-column">
            <section className="card timetable-card">
              <div className="card-header" style={{ marginBottom: 8 }}>
                <span className="section-label">TIME TABLE (읽기 전용)</span>
                <span className="section-sub tabular" style={{ fontWeight: 700 }}>
                  {formatMinutesHHMM(dayTotal)} ({dayTotal / 10}칸)
                </span>
              </div>
              <div className="timetable-minute-header">
                <div className="minute-col-label" style={{ textAlign: 'right', paddingRight: 6 }}>
                  시
                </div>
                {MINUTE_LABELS.map((m) => (
                  <div key={m} className="minute-col-label">{m}</div>
                ))}
              </div>
              <div className="timetable-grid" style={{ touchAction: 'auto' }}>
                {TIMETABLE_HOURS.map((hour) => {
                  const period = getHourPeriod(hour);
                  const showPeriod = hour === 6 || hour === 12 || hour === 24;
                  return (
                    <div key={hour} className="timetable-row">
                      <div className="hour-label">
                        {showPeriod && <span className="period">{period}</span>}
                        <span>{formatHourLabel(hour)}</span>
                      </div>
                      {[0, 1, 2, 3, 4, 5].map((idx) => {
                        const key = slotKey(hour, idx);
                        const subId = dayData.timetable?.[key];
                        const sub = subId ? subjectMap[subId] : null;
                        return (
                          <div
                            key={key}
                            className={`slot-cell ${sub ? 'filled' : ''}`}
                            style={{
                              backgroundColor: sub ? sub.color : undefined,
                              cursor: 'default',
                            }}
                            title={`${formatHourLabel(hour)}시 ${idx * 10}~${(idx + 1) * 10}분${sub ? ` · ${sub.name}` : ''}`}
                          />
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="card ranking-card" aria-label="사용자별 공부 순위">
      <div className="card-header">
        <div className="card-title-group">
          <Trophy size={18} style={{ color: 'var(--accent-text)' }} />
          <span className="section-label">RANKING · 사용자별 순위</span>
        </div>
        <span className="section-sub tabular">
          참여자 {profiles?.length || 0}명
        </span>
      </div>

      {!isLoggedIn && (
        <div className="alert-box info" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
          <span>다른 친구들의 실시간 순위와 공부 내역을 보려면 로그인해 주세요.</span>
          <button type="button" className="btn-primary" onClick={onOpenAuth}>
            <UserCheck size={14} />
            로그인 / 회원가입
          </button>
        </div>
      )}

      {permissionError && (
        <div className="alert-box error" style={{ marginBottom: 14 }}>
          순위 데이터 읽기 권한이 아직 켜지지 않았습니다. Firebase 콘솔 → Firestore Database → 규칙(Rules)에 `publicProfiles` 읽기 규칙을 추가해 주세요.
        </div>
      )}

      <div className="ranking-controls">
        <div className="ranking-search-wrap">
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input
            id="ranking-search-input"
            type="text"
            className="ranking-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="아이디로 검색 (예: student01)"
          />
          {searchQuery && (
            <button
              type="button"
              className="tool-pill"
              onClick={() => setSearchQuery('')}
            >
              지우기
            </button>
          )}
        </div>

        <div className="tool-pills" style={{ flexWrap: 'wrap' }}>
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`tool-pill ${sortBy === opt.id ? 'active' : ''}`}
              onClick={() => setSortBy(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {sortedProfiles.length === 0 ? (
        <div className="empty-hint" style={{ padding: 28 }}>
          {searchQuery
            ? `“${searchQuery}”와 일치하는 아이디가 없습니다.`
            : '아직 등록된 순위 데이터가 없습니다. 첫 번째 기록을 남겨보세요!'}
        </div>
      ) : (
        <div className="ranking-list">
          {sortedProfiles.map((p, idx) => {
            const rank = idx + 1;
            const isMe = currentUid && p.uid === currentUid;
            const medalClass = rank === 1 ? 'gold' : rank === 2 ? 'silver' : rank === 3 ? 'bronze' : '';
            return (
              <button
                key={p.uid}
                type="button"
                className={`ranking-row ${isMe ? 'is-me' : ''}`}
                onClick={() => {
                  setViewDateKey(p.todayDateKey || toDateKey());
                  setSelectedProfileUid(p.uid);
                }}
              >
                <span className={`rank-badge ${medalClass}`}>{rank}</span>

                <div className="rank-user-info">
                  <div className="rank-user-name">
                    <strong>{p.displayId}</strong>
                    {isMe && <span className="rank-me-badge">나</span>}
                  </div>
                  <div className="rank-user-sub">
                    <span>LV.{p.level || 1}</span>
                    <span>·</span>
                    <span>🔥 {p.streak || 0}일</span>
                    <span>·</span>
                    <span>100일표 {p.checklistCount || 0}/100</span>
                  </div>
                </div>

                <div className="rank-metrics">
                  <div className="rank-metric-primary tabular">
                    {sortBy === 'streak'
                      ? `${p.streak || 0}일`
                      : sortBy === 'totalXp'
                        ? `${p.totalXp || 0} XP`
                        : sortBy === 'totalMinutes'
                          ? formatMinutesHHMM(p.totalMinutes || 0)
                          : formatMinutesHHMM(p.todayMinutes || 0)}
                  </div>
                  <div className="rank-metric-sub tabular">
                    {sortBy === 'todayMinutes'
                      ? `누적 ${formatMinutesHHMM(p.totalMinutes || 0)}`
                      : `오늘 ${formatMinutesHHMM(p.todayMinutes || 0)}`}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <p className="section-sub" style={{ marginTop: 12, marginBottom: 0 }}>
        💡 각 사용자 아이디를 클릭하면 그 사람의 날짜별 타임테이블, 과목별 시간, 한 줄 메모, TO-DO, 100일 체크표까지 모두 볼 수 있어요.
      </p>
    </section>
  );
}
