import React, { useRef, useState, useEffect } from 'react';
import { Clock, Eraser, Paintbrush, RotateCcw, Lock, Unlock, Undo2 } from 'lucide-react';
import {
  TIMETABLE_HOURS,
  formatHourLabel,
  getHourPeriod,
  slotKey,
  getCurrentTimetableSlot,
  formatMinutesHHMM,
} from '../utils/planner.js';

const MINUTE_LABELS = ['10', '20', '30', '40', '50', '60'];
const LOCK_STORAGE_KEY = 'wsp_tt_locked_v1';

export default function Timetable({
  timetable,
  subjects,
  selectedSubjectId,
  onSetSlot,
  onClearDayTimetable,
  onRestoreTimetable,
  totalMinutes,
  isTimerRunning,
}) {
  const [tool, setTool] = useState('paint'); // 'paint' | 'erase'
  const [locked, setLocked] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCK_STORAGE_KEY);
      if (saved === '0') return false;
      if (saved === '1') return true;
      // Default to locked so scrolling never accidentally edits slots
      return true;
    } catch {
      return true;
    }
  });
  const [lockNotice, setLockNotice] = useState(false);
  const [undoStack, setUndoStack] = useState([]);
  const [nowSlot, setNowSlot] = useState(() => getCurrentTimetableSlot());
  const dragRef = useRef({ active: false, mode: 'paint', visited: new Set() });

  useEffect(() => {
    try {
      localStorage.setItem(LOCK_STORAGE_KEY, locked ? '1' : '0');
    } catch {
      // ignore
    }
  }, [locked]);

  useEffect(() => {
    const id = setInterval(() => setNowSlot(getCurrentTimetableSlot()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const stopDrag = () => {
      dragRef.current.active = false;
      dragRef.current.visited.clear();
    };
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);
    return () => {
      window.removeEventListener('pointerup', stopDrag);
      window.removeEventListener('pointercancel', stopDrag);
    };
  }, []);

  const flashLockNotice = () => {
    setLockNotice(true);
    setTimeout(() => setLockNotice(false), 1800);
  };

  const pushUndoSnapshot = () => {
    setUndoStack((prev) => [...prev.slice(-14), { ...timetable }]);
  };

  const handleUndo = () => {
    if (undoStack.length === 0 || !onRestoreTimetable) return;
    const prevTable = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    onRestoreTimetable(prevTable);
  };

  const subjectMap = Object.fromEntries(subjects.map((s) => [s.id, s]));
  const activeSubject = subjectMap[selectedSubjectId] || subjects[0];

  const applySlot = (key, mode) => {
    if (dragRef.current.visited.has(key)) return;
    dragRef.current.visited.add(key);
    if (mode === 'erase') {
      onSetSlot(key, null);
    } else if (activeSubject) {
      onSetSlot(key, activeSubject.id);
    }
  };

  const handlePointerDown = (e, key) => {
    if (locked) {
      flashLockNotice();
      return;
    }
    e.preventDefault();
    pushUndoSnapshot();
    const existing = timetable[key];
    // If painting same subject on an already-filled slot, toggle to erase for smooth UX
    const mode =
      tool === 'erase' || (existing && activeSubject && existing === activeSubject.id)
        ? 'erase'
        : 'paint';
    dragRef.current = { active: true, mode, visited: new Set() };
    applySlot(key, mode);
  };

  const handlePointerMove = (e) => {
    if (locked || !dragRef.current.active) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const key = el?.dataset?.slotKey;
    if (key) {
      applySlot(key, dragRef.current.mode);
    }
  };

  const handleClearConfirm = () => {
    if (locked) {
      flashLockNotice();
      return;
    }
    if (totalMinutes === 0) return;
    if (window.confirm('오늘 타임테이블의 모든 기록을 지울까요?')) {
      pushUndoSnapshot();
      onClearDayTimetable();
    }
  };

  return (
    <section className="card timetable-card" aria-label="10분 단위 타임테이블">
      <div className="card-header" style={{ marginBottom: 8 }}>
        <div className="card-title-group">
          <Clock size={15} style={{ color: 'var(--accent-text)' }} />
          <span className="section-label">TIME TABLE</span>
          <span className="section-sub">1칸 = 10분</span>
        </div>
        <span className="section-sub tabular" style={{ fontWeight: 700, color: 'var(--text)' }}>
          {formatMinutesHHMM(totalMinutes)} ({totalMinutes / 10}칸)
        </span>
      </div>

      <div className="timetable-toolbar" style={{ flexWrap: 'wrap' }}>
        <div className="tool-pills" style={{ flexWrap: 'wrap' }}>
          <button
            type="button"
            id="timetable-lock-btn"
            className={`tool-pill ${locked ? '' : 'active'}`}
            onClick={() => setLocked((v) => !v)}
            style={
              locked
                ? { borderColor: 'var(--border-strong)', background: 'var(--surface)' }
                : { borderColor: 'var(--accent-strong)', background: 'var(--accent)', color: 'var(--accent-ink)' }
            }
            title={locked ? '클릭해서 편집 잠금 해제' : '클릭해서 스크롤 전용 잠금'}
          >
            {locked ? <Lock size={12} /> : <Unlock size={12} />}
            {locked ? '잠금 중 (편집 켜기)' : '편집 중 (잠그기)'}
          </button>

          {!locked && (
            <>
              <button
                type="button"
                className={`tool-pill ${tool === 'paint' ? 'active' : ''}`}
                onClick={() => setTool('paint')}
              >
                <Paintbrush size={12} />
                {activeSubject ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 2,
                        backgroundColor: activeSubject.color,
                        border: '1px solid rgba(0,0,0,0.1)',
                      }}
                    />
                    {activeSubject.name}
                  </span>
                ) : (
                  '칠하기'
                )}
              </button>
              <button
                type="button"
                className={`tool-pill ${tool === 'erase' ? 'active' : ''}`}
                onClick={() => setTool('erase')}
              >
                <Eraser size={12} />
                지우개
              </button>
            </>
          )}
        </div>

        <div style={{ display: 'flex', gap: 5 }}>
          <button
            type="button"
            className="tool-pill"
            onClick={handleUndo}
            disabled={undoStack.length === 0}
            style={{ opacity: undoStack.length === 0 ? 0.45 : 1 }}
            title="방금 한 타임테이블 변경 되돌리기"
          >
            <Undo2 size={12} />
            되돌리기
          </button>
          <button
            type="button"
            className="tool-pill"
            onClick={handleClearConfirm}
            title="오늘 타임테이블 비우기"
          >
            <RotateCcw size={12} />
            초기화
          </button>
        </div>
      </div>

      {lockNotice && (
        <div
          className="alert-box info"
          style={{ marginBottom: 8, padding: '6px 10px', fontSize: 12, textAlign: 'center', fontWeight: 600 }}
        >
          🔒 실수 방지 잠금 중입니다! 칸을 칠하거나 지우려면 위 <strong>[잠금 중 (편집 켜기)]</strong>를 눌러주세요.
        </div>
      )}

      <div className="timetable-minute-header">
        <div className="minute-col-label" style={{ textAlign: 'right', paddingRight: 6 }}>
          시
        </div>
        {MINUTE_LABELS.map((m) => (
          <div key={m} className="minute-col-label">
            {m}
          </div>
        ))}
      </div>

      <div
        className="timetable-grid"
        style={{
          touchAction: locked ? 'pan-y' : 'none',
          opacity: locked ? 0.94 : 1,
        }}
        onPointerMove={handlePointerMove}
      >
        {TIMETABLE_HOURS.map((hour) => {
          const isCurrentHour = nowSlot?.hour === hour;
          const period = getHourPeriod(hour);
          const showPeriod = hour === 6 || hour === 12 || hour === 24;
          return (
            <div key={hour} className="timetable-row">
              <div className={`hour-label ${isCurrentHour ? 'current-hour' : ''}`}>
                {showPeriod && <span className="period">{period}</span>}
                <span>{formatHourLabel(hour)}</span>
              </div>
              {[0, 1, 2, 3, 4, 5].map((idx) => {
                const key = slotKey(hour, idx);
                const subId = timetable[key];
                const sub = subId ? subjectMap[subId] : null;
                const isCurrentSlot = nowSlot?.key === key;
                return (
                  <div
                    key={key}
                    role="button"
                    tabIndex={0}
                    data-slot-key={key}
                    className={`slot-cell ${sub ? 'filled' : ''} ${isCurrentSlot ? 'current-slot' : ''}`}
                    style={{
                      backgroundColor: sub ? sub.color : undefined,
                      cursor: locked ? 'default' : 'pointer',
                    }}
                    title={`${formatHourLabel(hour)}시 ${idx * 10}~${(idx + 1) * 10}분${sub ? ` · ${sub.name}` : ''}`}
                    onPointerDown={(e) => handlePointerDown(e, key)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (locked) {
                          flashLockNotice();
                          return;
                        }
                        pushUndoSnapshot();
                        onSetSlot(key, sub ? null : activeSubject?.id || null);
                      }
                    }}
                  />
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="timetable-footer">
        <span>
          {locked
            ? '🔒 잠금 중 · 스크롤해도 잘못 눌리지 않아요'
            : '✏️ 편집 중 · 클릭/드래그 후 [되돌리기] 가능'}
        </span>
        {isTimerRunning && (
          <span style={{ color: 'var(--accent-text)', fontWeight: 700 }}>
            ● 타이머 자동 채움 중
          </span>
        )}
      </div>
    </section>
  );
}
