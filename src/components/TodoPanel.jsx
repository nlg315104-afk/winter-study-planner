import React, { useState } from 'react';
import { CheckSquare, Plus, Check, Pencil, Trash2, X } from 'lucide-react';

export default function TodoPanel({
  todos,
  subjects,
  selectedSubjectId,
  onAddTodo,
  onToggleTodo,
  onEditTodo,
  onDeleteTodo,
}) {
  const [text, setText] = useState('');
  const [tagId, setTagId] = useState(selectedSubjectId || subjects[0]?.id || '');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const effectiveTagId = subjects.some((s) => s.id === tagId)
    ? tagId
    : selectedSubjectId || subjects[0]?.id || '';

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddTodo(trimmed, effectiveTagId);
    setText('');
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  const saveEdit = () => {
    if (editingId && editingText.trim()) {
      onEditTodo(editingId, editingText.trim());
    }
    setEditingId(null);
    setEditingText('');
  };

  const doneCount = todos.filter((t) => t.done).length;
  const subjectMap = Object.fromEntries(subjects.map((s) => [s.id, s]));

  return (
    <section className="card" aria-label="TO-DO LIST">
      <div className="card-header">
        <div className="card-title-group">
          <CheckSquare size={15} style={{ color: 'var(--accent-text)' }} />
          <span className="section-label">TO-DO LIST</span>
        </div>
        <span className="section-sub tabular">
          {doneCount} / {todos.length} 완료
        </span>
      </div>

      <form onSubmit={handleSubmit} className="todo-add-form">
        <select
          className="todo-select"
          value={effectiveTagId}
          onChange={(e) => setTagId(e.target.value)}
          aria-label="과목 태그 선택"
        >
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <input
          type="text"
          className="text-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="할 일을 입력하세요 (예: 쎈 수1 2단원 20문제)"
        />
        <button type="submit" className="btn-primary" style={{ padding: '8px 12px' }} aria-label="할 일 추가">
          <Plus size={16} />
        </button>
      </form>

      {todos.length === 0 ? (
        <div className="empty-hint">오늘의 핵심 할 일을 3가지 이상 적어보세요.</div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => {
            const sub = subjectMap[todo.subjectId];
            const isEditing = editingId === todo.id;
            return (
              <li key={todo.id} className="todo-item">
                <button
                  type="button"
                  className={`todo-check ${todo.done ? 'done' : ''}`}
                  onClick={() => onToggleTodo(todo.id)}
                  aria-label={todo.done ? '완료 취소' : '완료 표시'}
                >
                  {todo.done && <Check size={13} strokeWidth={3} />}
                </button>
                {sub && (
                  <span className="todo-tag" style={{ backgroundColor: sub.color }}>
                    {sub.name}
                  </span>
                )}
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      className="text-input"
                      style={{ padding: '4px 8px', fontSize: 12.5 }}
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit();
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      autoFocus
                    />
                    <button type="button" className="icon-btn" onClick={saveEdit} aria-label="저장">
                      <Check size={14} />
                    </button>
                    <button type="button" className="icon-btn" onClick={() => setEditingId(null)} aria-label="취소">
                      <X size={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <span className={`todo-text ${todo.done ? 'done' : ''}`}>{todo.text}</span>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => startEdit(todo)}
                      aria-label="할 일 수정"
                      style={{ width: 26, height: 26 }}
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onDeleteTodo(todo.id)}
                      aria-label="할 일 삭제"
                      style={{ width: 26, height: 26 }}
                    >
                      <Trash2 size={13} style={{ color: 'var(--danger)' }} />
                    </button>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
