const ALLOWED_HANDLE_RE = /^[a-zA-Z0-9가-힣._]+$/;
const PHONE_DIGITS_RE = /^01[016789]\d{7,8}$|^0[2-9]\d{7,9}$/;
const PURE_DIGITS_PHONE_RE = /^\d{9,11}$/;

/**
 * 다른 사람에게 노출되는 아이디(publicHandle) 유효성 검사
 * - 영문, 숫자, 한글, 마침표(.), 언더바(_)만 허용
 * - 이메일 형식(@ 포함 등) 차단
 * - 전화번호 형식(010..., 02..., 9~11자리 숫자 등) 차단
 * - 2자 ~ 20자
 */
export function validatePublicHandle(raw) {
  const value = String(raw || '').trim();
  if (!value) {
    return { valid: false, message: '노출 아이디를 입력해주세요.' };
  }
  if (value.includes('@')) {
    return { valid: false, message: '이메일 형식은 사용할 수 없습니다.' };
  }
  if (value.length < 2 || value.length > 20) {
    return { valid: false, message: '2자 이상 20자 이하로 입력해주세요.' };
  }
  if (!ALLOWED_HANDLE_RE.test(value)) {
    return {
      valid: false,
      message: '영문, 숫자, 한글과 특수문자(.) (_)만 사용할 수 있습니다.',
    };
  }
  if (/^[._]+$/.test(value)) {
    return { valid: false, message: '기호(. 또는 _)만으로 아이디를 만들 수 없습니다.' };
  }

  // Strip separators (. and _) to catch disguised phone numbers like 010.1234.5678 / 010_1234_5678
  const stripped = value.replace(/[._]/g, '');
  if (PHONE_DIGITS_RE.test(stripped) || PURE_DIGITS_PHONE_RE.test(stripped)) {
    return { valid: false, message: '전화번호 형식은 노출 아이디로 사용할 수 없습니다.' };
  }

  return { valid: true, value, lower: value.toLowerCase(), message: '' };
}

export function isValidPublicHandle(raw) {
  return validatePublicHandle(raw).valid;
}

export function getDisplayHandle(profile) {
  if (!profile) return '익명';
  if (profile.publicHandle && String(profile.publicHandle).trim()) {
    return String(profile.publicHandle).trim();
  }
  return '미설정 사용자';
}
