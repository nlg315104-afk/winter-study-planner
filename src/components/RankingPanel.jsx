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
  UserPlus,
  Users,
  Globe,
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
import { getDisplayHandle } from '../utils/handle.js';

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
  friendUids = [],
  onToggleFriend,
  permissionError,
  onOpenAuth,
}) {
  const [boardTab, setBoardTab] = useState('server'); // 'server' | 'friends'
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('todayMinutes');
  const [selectedProfileUid, setSelectedProfileUid] = useState(null);
  const [viewDateKey, setViewDateKey] = useState(() => toDateKey());

  const friendSet = useMemo(() => new Set(friendUids || []), [friendUids]);

  const sortedProfiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = (profiles || []).filter((p) => {
      if (boardTab === 'friends' && !q) {
        return p.uid === currentUid || friendSet.has(p.uid);
      }
      if (q) {
        const handle = getDisplayHandle(p).toLowerCase();
        return handle.includes(q);
      }
      return true;
    });

    return [...base].sort((a, b) => {
      const diff = (b[sortBy] || 0) - (a[sortBy] || 0);
      if (diff !== 0) return diff;
      return (b.totalMinutes || 0) - (a.totalMinutes || 0);
    });
  }, [profiles, boardTab, searchQuery, sortBy, currentUid, friendSet]);

  const selectedProfile = useMemo(
    () => (profiles || []).find((p) => p.uid === selectedProfileUid) || null,
    [profiles, selectedProfileUid]
  );

  // ---------- User Study History Detail View ----------
  if (selectedProfile) {
    const handleName = getDisplayHandle(selectedProfile);
    const isMe = currentUid && selectedProfile.uid === currentUid;
    const isFriend = friendSet.has(selectedProfile.uid);
    const subjects = Array.isArray(selectedProfile.subjects) ? selectedProfile.subjects : [];
    const subjectMap = Object.fromEntries(subjects.map((s) => [s.id, s]));
    const validIds = new Set(subjects.map((s) => s.id));
    const daysMap = selectedProfile.days || {};
    const dayData = daysMap[viewDateKey] || { memo: '', timetable: {}, todos: [], rewards: [] };
    const dayTotal = getDayTotalMinutes(dayData, validIds);
    const subMinsMap = getSubjectMinutesMap(dayData);
    const todos = Array.isArray(dayData.todos) ? dayData.todos : [];
    const checked100 = new Set(selectedProfile.checklist100 || []);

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
                {handleName.slice(0, 1).toUpperCase()}
              </span>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {handleName}
                  {isMe && <span className="rank-me-badge">나</span>}
                </h2>
                <div className="ranking-detail-stats">
                  <span><Sparkles size={12} /> LV.{selectedProfile.level || 1} ({selectedProfile.totalXp || 0} XP)</span>
                  <span><Flame size={12} style={{ color: '#d97a2b' }} /> {selectedProfile.streak || 0}일 연속</span>
                  <span><Clock size={12} /> 누적 {formatMinutesHHMM(selectedProfile.totalMinutes || 0)}</span>
                  <span><Trophy size={12} /> 100일표 {checked100.size}/100</span>
                </div>
              </div>
            </div>

            {!isMe && isLoggedIn && (
              <button
                type="button"
                className={isFriend ? 'btn-secondary' : 'btn-primary'}
                onClick={() => onToggleFriend(selectedProfile.uid)}
              >
                {isFriend ? <UserCheck size={15} /> : <UserPlus size={15} />}
                {isFriend ? '친구 해제' : '친구 추가'}
              </button>
            )}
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

  // ---------- Main Leaderboard View ----------
  return (
    <section className="card ranking-card" aria-label="순위표">
      <div className="card-header">
        <div className="card-title-group">
          <Trophy size={18} style={{ color: 'var(--accent-text)' }} />
          <span className="section-label">RANKING · 순위표</span>
        </div>
        <span className="section-sub tabular">
          {boardTab === 'friends' ? `내 친구 ${friendUids.length}명` : `전체 ${profiles?.length || 0}명`}
        </span>
      </div>

      {/* Board Switcher: 전체 서버 순위표 vs 친구 순위표 */}
      <div className="modal-tabs" style={{ marginBottom: 14 }}>
        <button
          type="button"
          className={`modal-tab ${boardTab === 'server' ? 'active' : ''}`}
          onClick={() => {
            setBoardTab('server');
            setSearchQuery('');
          }}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
        >
          <Globe size={14} />
          전체 서버 순위표
        </button>
        <button
          type="button"
          className={`modal-tab ${boardTab === 'friends' ? 'active' : ''}`}
          onClick={() => {
            setBoardTab('friends');
            setSearchQuery('');
          }}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
        >
          <Users size={14} />
          친구 순위표 ({friendUids.length})
        </button>
      </div>

      {!isLoggedIn && (
        <div className="alert-box info" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
          <span>다른 사람들의 순위와 공부 내역을 보거나 친구를 추가하려면 로그인해 주세요.</span>
          <button type="button" className="btn-primary" onClick={onOpenAuth}>
            <UserCheck size={14} />
            로그인 / 회원가입
          </button>
        </div>
      )}

      {permissionError && (
        <div className="alert-box error" style={{ marginBottom: 14 }}>
          순위 데이터 읽기 권한이 아직 켜지지 않았습니다. Firebase 콘솔 → Firestore Database → 규칙(Rules)을 확인해 주세요.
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
            placeholder={
              boardTab === 'friends'
                ? '추가할 친구의 노출 아이디 검색'
                : '노출 아이디로 검색 (예: 열공_민수)'
            }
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
            ? `“${searchQuery}”와 일치하는 노출 아이디가 없습니다.`
            : boardTab === 'friends'
              ? '아직 추가한 친구가 없습니다. 위 검색창에서 노출 아이디를 검색하거나 [전체 서버 순위표]에서 친구를 추가해 보세요!'
              : '아직 등록된 순위 데이터가 없습니다. 첫 번째 기록을 남겨보세요!'}
        </div>
      ) : (
        <div className="ranking-list">
          {sortedProfiles.map((p, idx) => {
            const rank = idx + 1;
            const handleName = getDisplayHandle(p);
            const isMe = currentUid && p.uid === currentUid;
            const isFriend = friendSet.has(p.uid);
            const medalClass = rank === 1 ? 'gold' : rank === 2 ? 'silver' : rank === 3 ? 'bronze' : '';
            return (
              <div
                key={p.uid}
                className={`ranking-row ${isMe ? 'is-me' : ''}`}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setViewDateKey(p.todayDateKey || toDateKey());
                  setSelectedProfileUid(p.uid);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setViewDateKey(p.todayDateKey || toDateKey());
                    setSelectedProfileUid(p.uid);
                  }
                }}
                style={{ cursor: 'pointer', gridTemplateColumns: '38px 1fr auto auto' }}
              >
                <span className={`rank-badge ${medalClass}`}>{rank}</span>

                <div className="rank-user-info">
                  <div className="rank-user-name">
                    <strong>{handleName}</strong>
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

                {!isMe && isLoggedIn ? (
                  <button
                    type="button"
                    className={`tool-pill ${isFriend ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFriend(p.uid);
                    }}
                    title={isFriend ? '친구 목록에서 제거' : '친구로 추가'}
                  >
                    {isFriend ? <UserCheck size={12} /> : <UserPlus size={12} />}
                    {isFriend ? '친구' : '추가'}
                  </button>
                ) : (
                  <span />
                )}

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
              </div>
            );
          })}
        </div>
      )}

      <p className="section-sub" style={{ marginTop: 12, marginBottom: 0 }}>
        💡 로그인 아이디는 비공개이며, 다른 사람에게는 설정한 <strong>노출 아이디</strong>만 보입니다.
      </p>
    </section>
  );
}
