import React, { useState, useEffect } from 'react';
import { UserCircle2, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { validatePublicHandle } from '../utils/handle.js';
import { isHandleTaken } from '../services/firebase.js';

export default function PublicHandleModal({
  open,
  required = false,
  currentHandle = '',
  currentUid = '',
  profiles = [],
  onSave,
  onClose,
}) {
  const [value, setValue] = useState(currentHandle || '');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setValue(currentHandle || '');
      setError('');
    }
  }, [open, currentHandle]);

  if (!open) return null;

  const check = validatePublicHandle(value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = validatePublicHandle(value);
    if (!res.valid) {
      setError(res.message);
      return;
    }

    setBusy(true);
    try {
      // Check against loaded profiles first
      const localDup = (profiles || []).some(
        (p) => p.uid !== currentUid && String(p.handleLower || p.publicHandle || '').toLowerCase() === res.lower
      );
      if (localDup) {
        setError('이미 다른 사용자가 사용 중인 노출 아이디입니다.');
        setBusy(false);
        return;
      }

      // Also double-check Firestore directly when available
      if (currentUid) {
        const taken = await isHandleTaken(res.lower, currentUid);
        if (taken) {
          setError('이미 다른 사용자가 사용 중인 노출 아이디입니다.');
          setBusy(false);
          return;
        }
      }

      await onSave(res.value);
      if (onClose) onClose();
    } catch {
      setError('저장 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={required ? undefined : onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <UserCircle2 size={20} style={{ color: 'var(--accent-text)' }} />
            {required ? '노출 아이디 설정 (필수)' : '노출 아이디 변경'}
          </h3>
          {!required && (
            <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기">
              <X size={18} />
            </button>
          )}
        </div>

        <div className="alert-box info" style={{ marginBottom: 14 }}>
          로그인 아이디는 다른 사람에게 보이지 않고, 순위표와 친구 목록에는 아래에서 정한 <strong>노출 아이디</strong>만 보입니다.
        </div>

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-field">
            <label htmlFor="public-handle-input">노출 아이디 (2~20자)</label>
            <input
              id="public-handle-input"
              type="text"
              className="text-input"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError('');
              }}
              placeholder="예: 열공_민수, winter.2027"
              maxLength={20}
              autoFocus
            />
          </div>

          <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.55 }}>
            • <strong>허용</strong>: 영문, 숫자, 한글, 마침표(<code>.</code>), 언더바(<code>_</code>)<br />
            • <strong>금지</strong>: 이메일 형식, 전화번호 형식, 공백, 기타 특수문자
          </div>

          {value.trim() && check.valid && !error && (
            <div className="alert-box success" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={15} />
              사용 가능한 형식입니다!
            </div>
          )}

          {(error || (value.trim() && !check.valid)) && (
            <div className="alert-box error" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <AlertCircle size={15} />
              {error || check.message}
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={busy || !check.valid}>
            {busy ? '확인 및 저장 중...' : required ? '이 노출 아이디로 시작하기' : '변경 저장하기'}
          </button>
        </form>
      </div>
    </div>
  );
}
