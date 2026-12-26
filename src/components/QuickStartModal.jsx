import React from 'react';
import { X, Play, RotateCcw, Pause, Sparkles } from 'lucide-react';
import { formatSecondsTimer } from '../utils/planner.js';

export default function QuickStartModal({
  open,
  onClose,
  timerState,
  activeSubject,
  onPauseResume,
  onStop,
  onStartStopwatch,
  onRestartTenMin,
}) {
  if (!open) return null;

  const isCompleted = timerState.completedPrompt;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} style={{ color: 'var(--accent-text)' }} />
            {isCompleted ? '10분 완료! 정말 잘 시작했어요' : timerState.mode === 'stopwatch' ? '집중 스톱워치' : '일단 10분만 시작'}
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기">
            <X size={18} />
          </button>
        </div>

        {activeSubject && (
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <span
              className="todo-tag"
              style={{
                backgroundColor: activeSubject.color,
                fontSize: 12,
                padding: '4px 12px',
              }}
            >
              현재 과목: {activeSubject.name}
            </span>
          </div>
        )}

        <div className="modal-timer-display">
          {isCompleted ? (
            <>
              <div className="modal-timer-digits" style={{ fontSize: 42, color: 'var(--accent-text)' }}>
                10:00 DONE
              </div>
              <p className="section-sub" style={{ marginTop: 10, fontSize: 13.5 }}>
                가장 어려운 첫 10분을 넘겼어요! 이 흐름 그대로 본 공부 타이머(스톱워치)로 이어서 진행할까요?
              </p>
              <div className="modal-timer-actions">
                <button type="button" className="btn-primary" onClick={onStartStopwatch}>
                  <Play size={15} fill="currentColor" />
                  본 공부 이어서 진행
                </button>
                <button type="button" className="btn-secondary" onClick={onRestartTenMin}>
                  <RotateCcw size={15} />
                  10분 한 번 더
                </button>
                <button type="button" className="btn-secondary" onClick={onClose}>
                  잠시 쉬기
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="modal-timer-digits">
                {timerState.mode === 'stopwatch'
                  ? formatSecondsTimer(timerState.elapsedSeconds)
                  : formatSecondsTimer(timerState.remainingSeconds)}
              </div>
              <p className="section-sub" style={{ marginTop: 6 }}>
                공부하는 동안 현재 시간대 타임테이블 칸이 선택 과목 색상으로 자동 채워집니다.
              </p>
              <div className="modal-timer-actions">
                <button type="button" className="btn-primary" onClick={onPauseResume}>
                  {timerState.paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} />}
                  {timerState.paused ? '계속하기' : '일시정지'}
                </button>
                {timerState.mode === 'countdown' && (
                  <button type="button" className="btn-secondary" onClick={onStartStopwatch}>
                    <Play size={14} />
                    스톱워치 전환
                  </button>
                )}
                <button type="button" className="btn-danger" onClick={onStop}>
                  종료
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
