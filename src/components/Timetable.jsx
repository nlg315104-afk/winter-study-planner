import React, { useRef, useState, useEffect } from 'react';
import { Clock, Eraser, Paintbrush, RotateCcw } from 'lucide-react';
import {
  TIMETABLE_HOURS,
  formatHourLabel,
  getHourPeriod,
  slotKey,
  getCurrentTimetableSlot,
  formatMinutesHHMM,
} from '../utils/planner.js';

const MINUTE_LABELS = ['10', '20', '30', '40', '50', '60'];

export default function Timetable({
  timetable,
  subjects,
  selectedSubjectId,
  onSetSlot,
  onClearDayTimetable,
  totalMinutes,
  isTimerRunning,
}) {
  const [tool, setTool] = useState('paint'); // 'paint' | 'erase'
  const [nowSlot, setNowSlot] = useState(() => getCurrentTimetableSlot());
  const dragRef = useRef({ active: false, mode: 'paint', visited: new Set() });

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
    e.preventDefault();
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
    if (!dragRef.current.active) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const key = el?.dataset?.slotKey;
    if (key) {
      applySlot(key, dragRef.current.mode);
    }
  };

  const handleClearConfirm = () => {
    if (totalMinutes === 0) return;
    if (window.confirm('오늘 타임테이블의 모든 기록을 지울까요?')) {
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

      <div className="timetable-toolbar">
        <div className="tool-pills">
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
        </div>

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
                    style={sub ? { backgroundColor: sub.color } : undefined}
                    title={`${formatHourLabel(hour)}시 ${idx * 10}~${(idx + 1) * 10}분${sub ? ` · ${sub.name}` : ''}`}
                    onPointerDown={(e) => handlePointerDown(e, key)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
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
        <span>클릭 또는 드래그로 칠하고 지울 수 있어요</span>
        {isTimerRunning && (
          <span style={{ color: 'var(--accent-text)', fontWeight: 700 }}>
            ● 타이머 자동 채움 중
          </span>
        )}
      </div>
    </section>
  );
}
