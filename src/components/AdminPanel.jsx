import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Search,
  Copy,
  Check,
  Trash2,
  Mail,
  ExternalLink,
  Clock,
  AlertCircle,
} from 'lucide-react';
import {
  sendResetEmail,
  updatePasswordResetRequest,
  deletePasswordResetRequest,
} from '../services/firebase.js';
import { formatMinutesHHMM } from '../utils/planner.js';

export default function AdminPanel({
  profiles,
  resetRequests,
  permError,
}) {
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [toast, setToast] = useState({ type: '', text: '' });

  const filteredProfiles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...(profiles || [])]
      .filter((p) => {
        if (!q) return true;
        return (p.displayId || '').toLowerCase().includes(q);
      })
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }, [profiles, search]);

  const pendingCount = (resetRequests || []).filter((r) => r.status !== 'done').length;

  const copyText = (text, key) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(key);
    setTimeout(() => setCopiedId(''), 1400);
  };

  const handleMarkDone = async (req) => {
    try {
      const nextStatus = req.status === 'done' ? 'pending' : 'done';
      await updatePasswordResetRequest(req.id, { status: nextStatus });
      setToast({
        type: 'success',
        text: nextStatus === 'done' ? `${req.displayId} 요청을 처리 완료로 표시했습니다.` : '요청을 다시 대기 상태로 변경했습니다.',
      });
    } catch (err) {
      setToast({ type: 'error', text: err?.message || '상태 변경 중 오류가 발생했습니다.' });
    }
  };

  const handleDeleteReq = async (reqId) => {
    try {
      await deletePasswordResetRequest(reqId);
      setToast({ type: 'info', text: '요청이 삭제되었습니다.' });
    } catch (err) {
      setToast({ type: 'error', text: err?.message || '삭제 중 오류가 발생했습니다.' });
    }
  };

  const handleSendEmail = async (email) => {
    try {
      await sendResetEmail(email);
      setToast({ type: 'success', text: `${email} 주소로 비밀번호 재설정 메일을 발송했습니다.` });
    } catch (err) {
      setToast({ type: 'error', text: err?.message || '재설정 메일 발송에 실패했습니다.' });
    }
  };

  return (
    <div className="mega-container">
      {/* Security Notice */}
      <section className="card" style={{ marginBottom: 16 }}>
        <div className="card-header" style={{ marginBottom: 8 }}>
          <div className="card-title-group">
            <ShieldCheck size={18} style={{ color: 'var(--accent-text)' }} />
            <span className="section-label">ADMIN · 관리자 계정 관리</span>
          </div>
          <a
            href="https://console.firebase.google.com/project/study-planner-5cf67/authentication/users"
            target="_blank"
            rel="noreferrer"
            className="tool-pill active"
            style={{ textDecoration: 'none' }}
          >
            <ExternalLink size={12} />
            Firebase 사용자 관리 열기
          </a>
        </div>
        <div className="alert-box info">
          <AlertCircle size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
          보안상 모든 사용자의 <strong>비밀번호는 암호화되어 저장</strong>되므로 관리자라도 원래 비밀번호를 직접 열람할 수는 없습니다. 대신 여기서 <strong>아이디 확인</strong>과 <strong>비밀번호 재설정 요청 처리 / 재설정 메일 발송</strong>을 할 수 있습니다.
        </div>
      </section>

      {toast.text && (
        <div className={`alert-box ${toast.type || 'info'}`} style={{ marginBottom: 14 }}>
          {toast.text}
        </div>
      )}

      {permError && (
        <div className="alert-box error" style={{ marginBottom: 14 }}>
          재설정 요청 읽기 권한이 필요합니다. Firebase 콘솔 → Firestore Database → 규칙(Rules)에 최신 `firestore.rules`를 적용해 주세요.
        </div>
      )}

      {/* Password Reset Requests */}
      <section className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <span className="section-label">비밀번호 재설정 요청 ({pendingCount}건 대기)</span>
        </div>

        {(resetRequests || []).length === 0 ? (
          <div className="empty-hint">현재 들어온 비밀번호 재설정 요청이 없습니다.</div>
        ) : (
          <div className="ranking-list">
            {(resetRequests || []).map((req) => {
              const isDone = req.status === 'done';
              const isRealEmail =
                req.email && !String(req.email).endsWith('@planner.winter.local') && String(req.email).includes('@');
              return (
                <div
                  key={req.id}
                  className="mega-lecture-row"
                  style={{
                    opacity: isDone ? 0.65 : 1,
                    borderColor: isDone ? 'var(--border)' : 'var(--accent)',
                    background: isDone ? 'var(--surface-2)' : 'var(--accent-soft)',
                  }}
                >
                  <button
                    type="button"
                    className={`todo-check ${isDone ? 'done' : ''}`}
                    onClick={() => handleMarkDone(req)}
                    title={isDone ? '대기 상태로 되돌리기' : '처리 완료로 표시'}
                  >
                    {isDone && <Check size={13} strokeWidth={3} />}
                  </button>

                  <div className="mega-lecture-main">
                    <div className="mega-lecture-title-line">
                      <strong style={{ fontSize: 13.5 }}>{req.displayId}</strong>
                      <span className="quote-no">{isDone ? '처리 완료' : '대기 중'}</span>
                    </div>
                    <div className="mega-lec-meta" style={{ flexWrap: 'wrap' }}>
                      <span><Clock size={10} /> {req.createdAt ? new Date(req.createdAt).toLocaleString('ko-KR') : '-'}</span>
                      {req.note && <span>메모: {req.note}</span>}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="tool-pill"
                      onClick={() => copyText(req.displayId, `req-${req.id}`)}
                    >
                      {copiedId === `req-${req.id}` ? <Check size={12} /> : <Copy size={12} />}
                      {copiedId === `req-${req.id}` ? '복사됨' : '아이디'}
                    </button>
                    {isRealEmail && (
                      <button
                        type="button"
                        className="tool-pill active"
                        onClick={() => handleSendEmail(req.email)}
                      >
                        <Mail size={12} />
                        메일 발송
                      </button>
                    )}
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleDeleteReq(req.id)}
                      aria-label="요청 삭제"
                      style={{ width: 26, height: 26 }}
                    >
                      <Trash2 size={13} style={{ color: 'var(--danger)' }} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Registered Users List */}
      <section className="card">
        <div className="card-header">
          <span className="section-label">전체 사용자 아이디 목록 ({profiles?.length || 0}명)</span>
          <div className="ranking-search-wrap" style={{ maxWidth: 240, minWidth: 160 }}>
            <Search size={14} style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="ranking-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="아이디 검색"
            />
          </div>
        </div>

        {filteredProfiles.length === 0 ? (
          <div className="empty-hint">일치하는 사용자가 없습니다.</div>
        ) : (
          <div className="ranking-list">
            {filteredProfiles.map((p) => (
              <div key={p.uid} className="mega-lecture-row">
                <span className="ranking-avatar" style={{ width: 32, height: 32, fontSize: 14 }}>
                  {(p.displayId || '?').slice(0, 1).toUpperCase()}
                </span>
                <div className="mega-lecture-main">
                  <div className="mega-lecture-title-line">
                    <strong style={{ fontSize: 13.5 }}>{p.displayId}</strong>
                    <span className="section-sub">LV.{p.level || 1}</span>
                  </div>
                  <div className="mega-lec-meta">
                    <span>누적 {formatMinutesHHMM(p.totalMinutes || 0)}</span>
                    <span>·</span>
                    <span>스트릭 {p.streak || 0}일</span>
                    <span>·</span>
                    <span>100일표 {p.checklistCount || 0}/100</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="tool-pill"
                  onClick={() => copyText(p.displayId, `u-${p.uid}`)}
                >
                  {copiedId === `u-${p.uid}` ? <Check size={12} /> : <Copy size={12} />}
                  {copiedId === `u-${p.uid}` ? '복사됨' : '복사'}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
