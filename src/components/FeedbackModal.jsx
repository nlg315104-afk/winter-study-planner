import React, { useState, useEffect } from 'react';
import { X, MessageSquarePlus, Send, CheckCircle2, Clock } from 'lucide-react';
import { createFeedback, subscribeMyFeedbacks } from '../services/firebase.js';

const CATEGORIES = [
  { id: 'feature', label: '기능 제안' },
  { id: 'bug', label: '오류 신고' },
  { id: 'ui', label: '디자인·편의성' },
  { id: 'other', label: '기타' },
];

const STATUS_LABELS = {
  open: { label: '접수됨', className: 'status-open' },
  reviewing: { label: '검토 중', className: 'status-reviewing' },
  done: { label: '반영 완료', className: 'status-done' },
};

export default function FeedbackModal({
  open,
  onClose,
  user,
  userDisplayId = '',
  publicHandle = '',
}) {
  const [category, setCategory] = useState('feature');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ type: '', text: '' });
  const [myFeedbacks, setMyFeedbacks] = useState([]);

  useEffect(() => {
    if (!open || !user?.uid) {
      setMyFeedbacks([]);
      return undefined;
    }
    const unsub = subscribeMyFeedbacks(
      user.uid,
      (list) => setMyFeedbacks(list),
      () => {}
    );
    return () => unsub && unsub();
  }, [open, user?.uid]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setNotice({ type: 'error', text: '개선할 내용을 입력해 주세요.' });
      return;
    }
    setBusy(true);
    setNotice({ type: '', text: '' });
    try {
      await createFeedback({
        uid: user?.uid || 'guest',
        publicHandle: publicHandle || userDisplayId || '익명',
        loginId: userDisplayId || '',
        category,
        text: trimmed,
      });
      setText('');
      setNotice({
        type: 'success',
        text: '소중한 의견 감사합니다! 관리자에게 전달되었습니다.',
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err?.message || '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        style={{ maxWidth: 500, maxHeight: '88vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="개선 사항 건의하기"
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageSquarePlus size={18} style={{ color: 'var(--accent-text)' }} />
            <h2 className="modal-title" style={{ margin: 0 }}>개선 사항 건의함</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기">
            <X size={18} />
          </button>
        </div>

        <p className="section-sub" style={{ marginTop: 0, marginBottom: 14 }}>
          불편한 점이나 추가되었으면 하는 기능을 편하게 적어주세요. 관리자가 직접 확인하고 답변해 드려요!
        </p>

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="tool-pills" style={{ flexWrap: 'wrap' }}>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`tool-pill ${category === c.id ? 'active' : ''}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <textarea
            className="text-input"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="예) 모바일에서 시간표를 확대해서 볼 수 있으면 좋겠어요 / 이런 기능이 필요해요!"
            maxLength={1000}
            style={{ resize: 'vertical', lineHeight: 1.5 }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="section-sub" style={{ fontSize: 11.5 }}>
              {text.length} / 1000자
            </span>
            <button type="submit" className="btn-primary" disabled={busy || !text.trim()}>
              <Send size={14} />
              {busy ? '보내는 중...' : '건의 보내기'}
            </button>
          </div>
        </form>

        {notice.text && (
          <div className={`alert-box ${notice.type || 'info'}`} style={{ marginTop: 12 }}>
            {notice.text}
          </div>
        )}

        {user && (
          <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
            <div className="section-label" style={{ marginBottom: 10 }}>
              내가 보낸 건의 ({myFeedbacks.length})
            </div>
            {myFeedbacks.length === 0 ? (
              <div className="empty-hint">아직 보낸 건의 내용이 없습니다.</div>
            ) : (
              <div className="feedback-list">
                {myFeedbacks.map((fb) => {
                  const st = STATUS_LABELS[fb.status] || STATUS_LABELS.open;
                  const cat = CATEGORIES.find((c) => c.id === fb.category)?.label || '기타';
                  return (
                    <div key={fb.id} className="feedback-item">
                      <div className="feedback-item-top">
                        <span className="quote-no">{cat}</span>
                        <span className={`feedback-status-badge ${st.className}`}>
                          {fb.status === 'done' ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                          {st.label}
                        </span>
                      </div>
                      <p className="feedback-item-text">{fb.text}</p>
                      <span className="section-sub" style={{ fontSize: 11 }}>
                        {fb.createdAt ? new Date(fb.createdAt).toLocaleString('ko-KR') : ''}
                      </span>
                      {fb.adminReply && (
                        <div className="feedback-admin-reply">
                          <strong>관리자 답변:</strong> {fb.adminReply}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
