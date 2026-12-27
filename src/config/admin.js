import { displayIdFromEmail } from '../services/firebase.js';

/**
 * 관리자 아이디 목록 (소문자)
 * 여기에 본인 아이디(또는 이메일)를 추가하고 배포하면,
 * 해당 계정으로 로그인했을 때 상단/하단에 [관리자] 탭이 나타납니다.
 * 예: export const ADMIN_IDS = ['myadmin', 'student01@gmail.com'];
 */
export const ADMIN_IDS = [
  // '여기에_관리자_아이디_입력',
];

export function isAdminUser(user) {
  if (!user || !user.email) return false;
  if (ADMIN_IDS.length === 0) return false;
  const emailLower = user.email.trim().toLowerCase();
  const displayLower = displayIdFromEmail(user.email).trim().toLowerCase();
  return ADMIN_IDS.some((id) => {
    const target = String(id || '').trim().toLowerCase();
    return target && (target === emailLower || target === displayLower);
  });
}
