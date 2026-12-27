import React, { useState, useRef } from 'react';
import { X, LogOut, Cloud, Download, Upload, CheckCircle2, Settings } from 'lucide-react';
import {
  isFirebaseConfigured,
  getActiveFirebaseConfig,
  saveFirebaseConfig,
  clearFirebaseConfig,
  firebaseSignIn,
  firebaseSignUp,
  firebaseSignOut,
  sendResetEmail,
  createPasswordResetRequest,
  translateFirebaseAuthError,
} from '../services/firebase.js';

export default function AuthModal({
  open,
  onClose,
  user,
  userDisplayId,
  publicHandle,
  onOpenHandleModal,
  syncStatus,
  onConfigChanged,
  onExportJson,
  onImportJson,
}) {
  const [tab, setTab] = useState(isFirebaseConfigured() ? 'account' : 'setup');
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'reset'
  const [idInput, setIdInput] = useState('');
  const [pwInput, setPwInput] = useState('');
  const [resetNote, setResetNote] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const existingCfg = getActiveFirebaseConfig();
  const [cfgText, setCfgText] = useState(
    existingCfg ? JSON.stringify(existingCfg, null, 2) : ''
  );
  const fileRef = useRef(null);

  if (!open) return null;

  const configured = isFirebaseConfigured();

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    if (!idInput.trim() || !pwInput) {
      setMsg({ type: 'error', text: '아이디와 비밀번호를 입력해주세요.' });
      return;
    }
    setBusy(true);
    try {
      if (authMode === 'login') {
        await firebaseSignIn(idInput, pwInput, rememberMe);
        setMsg({ type: 'success', text: '로그인 완료! 클라우드 기록을 동기화했습니다.' });
      } else {
        await firebaseSignUp(idInput, pwInput, rememberMe);
        setMsg({ type: 'success', text: '회원가입 완료! 이제 모든 기기에서 실시간 동기화됩니다.' });
      }
      setPwInput('');
      setTimeout(() => onClose(), 600);
    } catch (err) {
      setMsg({ type: 'error', text: translateFirebaseAuthError(err) });
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    try {
      await firebaseSignOut();
      setMsg({ type: 'info', text: '로그아웃되었습니다. 로컬 모드로 계속 이용할 수 있습니다.' });
    } catch (err) {
      setMsg({ type: 'error', text: translateFirebaseAuthError(err) });
    } finally {
      setBusy(false);
    }
  };

  const handleSaveConfig = (e) => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    try {
      // Allow pasting either raw JSON or JS snippet `const firebaseConfig = { ... };`
      let raw = cfgText.trim();
      const firstBrace = raw.indexOf('{');
      const lastBrace = raw.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        raw = raw.slice(firstBrace, lastBrace + 1);
      }
      // Convert unquoted JS object keys to valid JSON keys safely
      const normalized = raw.replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":').replace(/'/g, '"');
      const parsed = JSON.parse(normalized);
      saveFirebaseConfig(parsed);
      onConfigChanged();
      setMsg({ type: 'success', text: 'Firebase 무료 클라우드 연결 완료! 이제 로그인/회원가입 탭을 이용하세요.' });
      setTab('account');
    } catch {
      setMsg({
        type: 'error',
        text: 'firebaseConfig 형식을 인식할 수 없습니다. apiKey, projectId, appId가 포함된 JSON을 붙여넣어 주세요.',
      });
    }
  };

  const handleClearConfig = () => {
    clearFirebaseConfig();
    setCfgText('');
    onConfigChanged();
    setMsg({ type: 'info', text: '클라우드 연결이 해제되었습니다. 로컬 저장 모드로 동작합니다.' });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        onImportJson(parsed);
        setMsg({ type: 'success', text: '백업 데이터를 성공적으로 불러왔습니다!' });
      } catch {
        setMsg({ type: 'error', text: '올바른 JSON 백업 파일이 아닙니다.' });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Cloud size={18} style={{ color: 'var(--accent-text)' }} />
            계정 & 실시간 동기화
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기">
            <X size={18} />
          </button>
        </div>

        <div className="modal-tabs">
          <button
            type="button"
            className={`modal-tab ${tab === 'account' ? 'active' : ''}`}
            onClick={() => {
              setTab('account');
              setMsg({ type: '', text: '' });
            }}
          >
            로그인 / 계정
          </button>
          <button
            type="button"
            className={`modal-tab ${tab === 'setup' ? 'active' : ''}`}
            onClick={() => {
              setTab('setup');
              setMsg({ type: '', text: '' });
            }}
          >
            클라우드 설정
          </button>
          <button
            type="button"
            className={`modal-tab ${tab === 'backup' ? 'active' : ''}`}
            onClick={() => {
              setTab('backup');
              setMsg({ type: '', text: '' });
            }}
          >
            백업 / 복원
          </button>
        </div>

        {msg.text && (
          <div className={`alert-box ${msg.type || 'info'}`} style={{ marginBottom: 12 }}>
            {msg.text}
          </div>
        )}

        {tab === 'account' && (
          <div className="form-stack">
            {!configured ? (
              <div className="alert-box info">
                현재 <strong>로컬 자동저장 모드</strong>로 동작 중입니다.  
                다른 기기(노트북·태블릿·핸드폰)와 실시간 동기화하려면 <strong>[클라우드 설정]</strong> 탭에서 무료 Firebase 설정값을 붙여넣어 주세요.
                <div style={{ marginTop: 10 }}>
                  <button type="button" className="btn-primary" onClick={() => setTab('setup')}>
                    <Settings size={14} />
                    무료 Firebase 연결하기
                  </button>
                </div>
              </div>
            ) : user ? (
              <div className="form-stack">
                <div className="alert-box success" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={18} />
                  <div>
                    <strong>{userDisplayId}</strong> 계정으로 실시간 동기화 중
                    <div style={{ fontSize: 11.5, opacity: 0.9 }}>
                      노출 아이디: <strong>{publicHandle || '미설정'}</strong> · 상태: {syncStatus === 'synced' ? '최신 저장됨' : '동기화 중...'}
                    </div>
                  </div>
                </div>
                {onOpenHandleModal && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      onClose();
                      onOpenHandleModal();
                    }}
                  >
                    노출 아이디 변경
                  </button>
                )}
                <button type="button" className="btn-danger" onClick={handleLogout} disabled={busy}>
                  <LogOut size={15} />
                  로그아웃
                </button>
              </div>
            ) : (
              <form onSubmit={handleAuthSubmit} className="form-stack">
                <div className="modal-tabs" style={{ marginBottom: 4 }}>
                  <button
                    type="button"
                    className={`modal-tab ${authMode === 'login' ? 'active' : ''}`}
                    onClick={() => setAuthMode('login')}
                  >
                    로그인
                  </button>
                  <button
                    type="button"
                    className={`modal-tab ${authMode === 'signup' ? 'active' : ''}`}
                    onClick={() => setAuthMode('signup')}
                  >
                    회원가입
                  </button>
                </div>

                <div className="form-field">
                  <label htmlFor="auth-id-input">아이디 (또는 이메일)</label>
                  <input
                    id="auth-id-input"
                    type="text"
                    className="text-input"
                    value={idInput}
                    onChange={(e) => setIdInput(e.target.value)}
                    placeholder="예: student01 또는 name@email.com"
                    autoComplete="username"
                  />
                </div>
                {authMode !== 'reset' && (
                  <div className="form-field">
                    <label htmlFor="auth-pw-input">비밀번호</label>
                    <input
                      id="auth-pw-input"
                      type="password"
                      className="text-input"
                      value={pwInput}
                      onChange={(e) => setPwInput(e.target.value)}
                      placeholder="6자 이상 입력"
                      autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                    />
                  </div>
                )}
                {authMode === 'reset' ? (
                  <div className="form-stack">
                    <div className="form-field">
                      <label htmlFor="reset-note-input">연락처 / 메모 (선택)</label>
                      <input
                        id="reset-note-input"
                        type="text"
                        className="text-input"
                        value={resetNote}
                        onChange={(e) => setResetNote(e.target.value)}
                        placeholder="예: 홍길동 / 카톡으로 연락 부탁드려요"
                      />
                    </div>
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={busy}
                      onClick={async () => {
                        setMsg({ type: '', text: '' });
                        if (!idInput.trim()) {
                          setMsg({ type: 'error', text: '아이디 또는 이메일을 입력해주세요.' });
                          return;
                        }
                        setBusy(true);
                        try {
                          await createPasswordResetRequest(idInput, resetNote);
                          setMsg({ type: 'success', text: '관리자에게 비밀번호 재설정 요청을 보냈습니다!' });
                          setResetNote('');
                        } catch (err) {
                          setMsg({ type: 'error', text: translateFirebaseAuthError(err) });
                        } finally {
                          setBusy(false);
                        }
                      }}
                    >
                      관리자에게 재설정 요청 보내기
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      disabled={busy}
                      onClick={async () => {
                        setMsg({ type: '', text: '' });
                        setBusy(true);
                        try {
                          await sendResetEmail(idInput);
                          setMsg({ type: 'success', text: '재설정 메일을 보냈습니다. 메일함을 확인해주세요!' });
                        } catch (err) {
                          setMsg({ type: 'error', text: translateFirebaseAuthError(err) });
                        } finally {
                          setBusy(false);
                        }
                      }}
                    >
                      이메일로 재설정 링크 받기 (이메일 가입자)
                    </button>
                    <button
                      type="button"
                      className="tool-pill"
                      style={{ alignSelf: 'center' }}
                      onClick={() => {
                        setAuthMode('login');
                        setMsg({ type: '', text: '' });
                      }}
                    >
                      로그인으로 돌아가기
                    </button>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <label className="checkbox-row">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        자동 로그인 유지
                      </label>
                      {authMode === 'login' && (
                        <button
                          type="button"
                          style={{ fontSize: 12, color: 'var(--accent-text)', fontWeight: 700 }}
                          onClick={() => {
                            setAuthMode('reset');
                            setMsg({ type: '', text: '' });
                          }}
                        >
                          비밀번호를 잊으셨나요?
                        </button>
                      )}
                    </div>
                    <button type="submit" className="btn-primary" disabled={busy}>
                      {busy ? '처리 중...' : authMode === 'login' ? '로그인하고 동기화 시작' : '회원가입 완료'}
                    </button>
                  </>
                )}
              </form>
            )}
          </div>
        )}

        {tab === 'setup' && (
          <form onSubmit={handleSaveConfig} className="form-stack">
            <div className="alert-box info">
              <strong>Firebase Spark 무료 플랜</strong>(신용카드 불필요)으로 다중 기기 동기화를 켤 수 있습니다.
              <ol style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                <li>Firebase Console → 새 프로젝트 생성</li>
                <li>Authentication → 이메일/비밀번호 사용 설정</li>
                <li>Firestore Database 생성 (`firestore.rules` 적용)</li>
                <li>웹 앱 등록 후 `firebaseConfig` 아래에 붙여넣기</li>
              </ol>
            </div>
            <div className="form-field">
              <label htmlFor="firebase-config-textarea">firebaseConfig JSON 붙여넣기</label>
              <textarea
                id="firebase-config-textarea"
                className="memo-input"
                rows={7}
                value={cfgText}
                onChange={(e) => setCfgText(e.target.value)}
                placeholder={`{\n  "apiKey": "...",\n  "authDomain": "...",\n  "projectId": "...",\n  "appId": "..."\n}`}
                style={{ fontFamily: 'monospace', fontSize: 12 }}
              />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                저장하고 연결
              </button>
              {configured && (
                <button type="button" className="btn-danger" onClick={handleClearConfig}>
                  연결 해제
                </button>
              )}
            </div>
          </form>
        )}

        {tab === 'backup' && (
          <div className="form-stack">
            <div className="alert-box info">
              클라우드 연결 없이도 모든 공부 기록(타임테이블, TO-DO, 과목, 명언 메모, 100일 체크표, 테마)을 JSON 파일로 백업하고 다른 기기에서 복원할 수 있습니다.
            </div>
            <button type="button" className="btn-primary" onClick={onExportJson}>
              <Download size={15} />
              현재 기록 JSON으로 내보내기
            </button>
            <button type="button" className="btn-secondary" onClick={() => fileRef.current?.click()}>
              <Upload size={15} />
              JSON 백업 파일 불러오기
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}
