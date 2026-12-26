import React, { useState } from 'react';
import { BookOpen, Plus, Settings2, Trash2, Check } from 'lucide-react';
import { SUBJECT_PALETTE } from '../data/themes.js';
import { formatMinutesHHMM } from '../utils/planner.js';

export default function SubjectPanel({
  subjects,
  selectedSubjectId,
  onSelectSubject,
  subjectMinutesMap,
  onAddSubject,
  onUpdateSubject,
  onDeleteSubject,
}) {
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(SUBJECT_PALETTE[0]);

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onAddSubject(trimmed, newColor);
    setNewName('');
    const nextColor = SUBJECT_PALETTE[(subjects.length + 1) % SUBJECT_PALETTE.length];
    setNewColor(nextColor);
  };

  return (
    <section className="card" aria-label="과목 관리">
      <div className="card-header">
        <div className="card-title-group">
          <BookOpen size={15} style={{ color: 'var(--accent-text)' }} />
          <span className="section-label">SUBJECT</span>
          <span className="section-sub">칠할 과목을 선택하세요</span>
        </div>
        <button
          type="button"
          className="tool-pill"
          onClick={() => setEditing((v) => !v)}
        >
          {editing ? <Check size={13} /> : <Settings2 size={13} />}
          {editing ? '완료' : '관리'}
        </button>
      </div>

      <div className="subject-list">
        {subjects.map((sub) => {
          const mins = subjectMinutesMap[sub.id] || 0;
          const selected = selectedSubjectId === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              className={`subject-chip ${selected ? 'selected' : ''}`}
              onClick={() => onSelectSubject(sub.id)}
            >
              <span className="subject-chip-main">
                <span className="subject-dot" style={{ backgroundColor: sub.color }} />
                <span className="subject-name">{sub.name}</span>
              </span>
              <span className="subject-time">{formatMinutesHHMM(mins)}</span>
            </button>
          );
        })}
      </div>

      {editing && (
        <div className="subject-editor">
          <form onSubmit={handleAdd} className="form-stack" style={{ gap: 8 }}>
            <div className="subject-add-row">
              <input
                type="text"
                className="text-input"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="새 과목 이름 (예: 한국사, 물리학)"
                maxLength={16}
              />
              <button type="submit" className="btn-primary" style={{ padding: '8px 14px' }}>
                <Plus size={15} />
                추가
              </button>
            </div>
            <div className="palette-row" role="group" aria-label="파스텔 색상 선택">
              {SUBJECT_PALETTE.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`palette-swatch ${newColor === c ? 'active' : ''}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setNewColor(c)}
                  aria-label={`색상 ${c}`}
                />
              ))}
            </div>
          </form>

          <div className="subject-manage-list">
            {subjects.map((sub) => (
              <div key={sub.id} className="subject-manage-item">
                <input
                  type="color"
                  className="color-input-mini"
                  value={sub.color}
                  onChange={(e) => onUpdateSubject(sub.id, { color: e.target.value })}
                  aria-label={`${sub.name} 색상 변경`}
                />
                <input
                  type="text"
                  className="text-input"
                  style={{ padding: '5px 8px', fontSize: 12.5 }}
                  value={sub.name}
                  onChange={(e) => onUpdateSubject(sub.id, { name: e.target.value })}
                />
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`${sub.name} 삭제`}
                  onClick={() => onDeleteSubject(sub.id)}
                  disabled={subjects.length <= 1}
                  title={subjects.length <= 1 ? '최소 1개 과목이 필요합니다' : '과목 삭제'}
                >
                  <Trash2 size={14} style={{ color: subjects.length <= 1 ? 'var(--text-muted)' : 'var(--danger)' }} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
