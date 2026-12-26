export const MEGASTUDY_SUBJECTS = [
  '국어',
  '수학',
  '영어',
  '한국사',
  '사회',
  '과학',
  '제2외국어/한문',
  '대학별고사',
  '기타',
];

const t = (id, name, subject, group, tagline, url = '', courses = []) => ({
  id,
  name,
  subject,
  group,
  tagline,
  url: url || `https://www.megastudy.net/teacher_v2/teacher_main.asp`,
  courses,
});

/**
 * 메가스터디 전 영역 선생님 목록 (2026년 12월 기준)
 * - 현우진 시발점 공통수학1 (CHR_CD=52477), 공통수학2 (CHR_CD=52478): 실제 목차/교재쪽수/시간 수록
 * - 모든 선생님은 과목 영역별 필터 및 검색으로 즉시 찾을 수 있고, 강좌 추가/목차 붙여넣기 가능
 */
export const MEGASTUDY_CATALOG = [
  /* ==================== 국어 ==================== */
  t('kr-kmc', '강민철', '국어', '수능', '있는 그대로의 수능 국어'),
  t('kr-kdw', '김동욱', '국어', '수능', '반응하라! 국어 실력의 일취월장'),
  t('kr-psj', '박석준', '국어', '수능', '수능 국어, 객관적 기준으로 일관된 풀이'),
  t('kr-lwj', '이원준', '국어', '수능', '천재들의 사고법'),
  t('kr-ksh', '김상훈', '국어', '수능', '수능 국어 본질을 통찰하는 힘'),
  t('kr-jdo', '정담온', '국어', '수능', '너의 수능 국어, 내가 되게 한다!'),
  t('kr-cih', '최인호', '국어', '수능', '배경지식, 암기 없이 1등급! 논리 국어'),
  t('kr-yjy', '윤지영', '국어', '수능', '수능 국어, 윤:공하다'),
  t('kr-ksk', '권선경', '국어', '내신 전문', '만점을 이끄는 열정 국어'),
  t('kr-nyj', '나연진', '국어', '내신 전문', '채워줄게, 국어 자신감'),
  t('kr-pjb', '박지빈', '국어', '내신 전문', '지금부터 빛나는 국어'),
  t('kr-prn', '박리나', '국어', '내신 전문', '국어 성적 향상의 핵심 키워드'),
  t('kr-jms', '주미선', '국어', '내신 전문', '1등급의 길, 선명한 국어'),

  /* ==================== 수학 ==================== */
  {
    id: 'woojinmath',
    name: '현우진',
    subject: '수학',
    group: '수능',
    tagline: '수학의 모든 순간',
    url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath',
    courses: [
      {
        id: 'hwj-sibal-cm1',
        step: '수능기초 / 내신',
        title: '현우진의 시발점 - 공통수학1',
        url: 'https://www.megastudy.net/teacher_v2/chr/lecture_detailview.asp?CHR_CD=52477&tec_cd=woojinmath',
        lectures: [
          { no: 0, label: 'OT', title: 'OT', page: '-', duration: '08:47' },
          { no: 1, label: '1강', title: 'Theme 1. 다항식의 덧셈과 뺄셈', page: 'p6~', duration: '20:53' },
          { no: 2, label: '2강', title: 'Theme 2. 다항식의 곱셈과 곱셈 공식 ①', page: 'p10~', duration: '54:30' },
          { no: 3, label: '3강', title: 'Theme 2. 다항식의 곱셈과 곱셈 공식 ②', page: 'p16~', duration: '37:39' },
          { no: 4, label: '4강', title: 'Theme 3. 다항식의 나눗셈과 조립제법', page: 'p21~', duration: '35:10' },
          { no: 5, label: '5강', title: 'STEP UP - Theme 1~3', page: 'p26~', duration: '24:25' },
          { no: 6, label: '6강', title: 'Theme 4. 항등식은 비교하고 대입하고 관찰한다', page: 'p30~', duration: '50:09' },
          { no: 7, label: '7강', title: 'Theme 5. 나머지정리와 인수정리 ①', page: 'p38~', duration: '44:52' },
          { no: 8, label: '8강', title: 'Theme 5. 나머지정리와 인수정리 ②', page: 'p43~', duration: '28:22' },
          { no: 9, label: '9강', title: 'Theme 6. 인수분해 ①', page: 'p47~', duration: '38:13' },
          { no: 10, label: '10강', title: 'Theme 6. 인수분해 ②', page: 'p52~', duration: '30:29' },
          { no: 11, label: '11강', title: 'STEP UP - Theme 4~6', page: 'p55~', duration: '56:04' },
          { no: 12, label: '12강', title: 'Theme 7. 복소수에는 실수와 허수가 있다', page: 'p64~', duration: '21:18' },
          { no: 13, label: '13강', title: 'Theme 8. 복소수의 사칙연산 ①', page: 'p68~', duration: '30:48' },
          { no: 14, label: '14강', title: 'Theme 8. 복소수의 사칙연산 ②', page: 'p74~', duration: '54:21' },
          { no: 15, label: '15강', title: 'Theme 8. 복소수의 사칙연산 ③', page: 'p82~', duration: '24:13' },
          { no: 16, label: '16강', title: 'STEP UP - Theme 7~8', page: 'p85~', duration: '35:04' },
          { no: 17, label: '17강', title: 'Theme 9. 이차방정식의 판별식은 근의 공식에서 나온다', page: 'p90~', duration: '21:58' },
          { no: 18, label: '18강', title: 'Theme 10. 이차방정식의 근과 계수의 관계 ①', page: 'p94~', duration: '45:24' },
          { no: 19, label: '19강', title: 'Theme 10. 이차방정식의 근과 계수의 관계 ②', page: 'p99~', duration: '32:00' },
          { no: 20, label: '20강', title: 'STEP UP - Theme 9~10', page: 'p104~', duration: '27:36' },
          { no: 21, label: '21강', title: 'Theme 11. 식과 그래프 그리고 이차방정식과 이차함수 ①', page: 'p108~', duration: '40:10' },
          { no: 22, label: '22강', title: 'Theme 11. 식과 그래프 그리고 이차방정식과 이차함수 ②', page: 'p113~', duration: '43:56' },
          { no: 23, label: '23강', title: 'Theme 12. 이차함수의 최대와 최소', page: 'p118~', duration: '54:51' },
          { no: 24, label: '24강', title: 'Theme 13. 이차방정식의 실근의 범위와 이차함수의 그래프', page: 'p126~', duration: '46:08' },
          { no: 25, label: '25강', title: 'STEP UP - Theme 11~13', page: 'p130~', duration: '57:50' },
          { no: 26, label: '26강', title: 'Theme 14. 삼차방정식과 사차방정식 ①', page: 'p135~', duration: '37:34' },
          { no: 27, label: '27강', title: 'Theme 14. 삼차방정식과 사차방정식 ②', page: 'p140~', duration: '38:08' },
          { no: 28, label: '28강', title: 'Theme 15. 삼차방정식의 근과 계수의 관계', page: 'p144~', duration: '46:09' },
          { no: 29, label: '29강', title: 'Theme 16. 연립이차방정식과 부정방정식', page: 'p150~', duration: '42:59' },
          { no: 30, label: '30강', title: 'STEP UP - Theme 14~16', page: 'p156~', duration: '49:45' },
          { no: 31, label: '31강', title: 'Theme 17. 연립일차부등식', page: 'p162~', duration: '1:00:20' },
          { no: 32, label: '32강', title: 'Theme 18. 이차부등식과 연립이차부등식', page: 'p172~', duration: '48:00' },
          { no: 33, label: '33강', title: 'STEP UP - Theme 17~18', page: 'p182~', duration: '31:32' },
          { no: 34, label: '34강', title: 'Theme 19. 합의 법칙과 곱의 법칙', page: 'p188~', duration: '43:28' },
          { no: 35, label: '35강', title: 'Theme 20. 순열', page: 'p196~', duration: '57:22' },
          { no: 36, label: '36강', title: 'STEP UP - Theme 19~20', page: 'p204~', duration: '35:09' },
          { no: 37, label: '37강', title: 'Theme 21. 조합', page: 'p208~', duration: '1:05:33' },
          { no: 38, label: '38강', title: 'Theme 22. 조합의 도형 활용', page: 'p219~', duration: '33:53' },
          { no: 39, label: '39강', title: 'STEP UP - Theme 21~22', page: 'p225~', duration: '33:24' },
          { no: 40, label: '40강', title: 'Theme 23. 행렬의 뜻과 연산', page: 'p232~', duration: '17:42' },
          { no: 41, label: '41강', title: 'Theme 24. 행렬의 곱셈 ①', page: 'p242~', duration: '40:15' },
          { no: 42, label: '42강', title: 'Theme 24. 행렬의 곱셈 ②', page: 'p251~', duration: '31:16' },
          { no: 43, label: '43강', title: 'STEP UP - Theme 23~24 (완강)', page: 'p255~', duration: '29:40' },
        ],
      },
      {
        id: 'hwj-sibal-cm2',
        step: '수능기초 / 내신',
        title: '현우진의 시발점 - 공통수학2',
        url: 'https://www.megastudy.net/teacher_v2/chr/lecture_detailview.asp?CHR_CD=52478&MAKE_FLG=1&tec_cd=woojinmath',
        lectures: [
          { no: 0, label: 'OT', title: 'OT', page: '-', duration: '13:57' },
          { no: 1, label: '1강', title: 'Theme 1. 좌표와 두 점 사이의 거리 ①', page: 'p6~', duration: '52:42' },
          { no: 2, label: '2강', title: 'Theme 1. 좌표와 두 점 사이의 거리 ②', page: 'p10~', duration: '24:55' },
          { no: 3, label: '3강', title: 'Theme 2. 선분의 내분점 ①', page: 'p13~', duration: '58:23' },
          { no: 4, label: '4강', title: 'Theme 2. 선분의 내분점 ②', page: 'p20~', duration: '31:33' },
          { no: 5, label: '5강', title: 'STEP UP - Theme 1~2', page: 'p24~', duration: '25:23' },
          { no: 6, label: '6강', title: 'Theme 3. 직선의 방정식 ①', page: 'p27~', duration: '53:04' },
          { no: 7, label: '7강', title: 'Theme 3. 직선의 방정식 ②', page: 'p34~', duration: '52:10' },
          { no: 8, label: '8강', title: 'Theme 4. 두 직선의 위치 관계', page: 'p38~', duration: '54:34' },
          { no: 9, label: '9강', title: 'Theme 5. 점과 직선 사이의 거리 ①', page: 'p44~', duration: '45:19' },
          { no: 10, label: '10강', title: 'Theme 5. 점과 직선 사이의 거리 ②', page: 'p48~', duration: '36:19' },
          { no: 11, label: '11강', title: 'STEP UP - Theme 3~5', page: 'p52~', duration: '52:16' },
          { no: 12, label: '12강', title: 'Theme 6. 원의 방정식 ①', page: 'p56~', duration: '36:30' },
          { no: 13, label: '13강', title: 'Theme 6. 원의 방정식 ②', page: 'p61~', duration: '1:03:27' },
          { no: 14, label: '14강', title: 'Theme 6. 원의 방정식 ③', page: 'p67~', duration: '29:15' },
          { no: 15, label: '15강', title: 'Theme 7. 원과 직선의 위치 관계 ①', page: 'p70~', duration: '1:12:28' },
          { no: 16, label: '16강', title: 'Theme 7. 원과 직선의 위치 관계 ②', page: 'p78~', duration: '55:08' },
          { no: 17, label: '17강', title: 'STEP UP - Theme 6~7', page: 'p86~', duration: '40:23' },
          { no: 18, label: '18강', title: 'Theme 8. 도형의 이동 ①', page: 'p90~', duration: '39:10' },
          { no: 19, label: '19강', title: 'Theme 8. 도형의 이동 ②', page: 'p94~', duration: '48:44' },
          { no: 20, label: '20강', title: 'Theme 8. 도형의 이동 ③', page: 'p101~', duration: '52:30' },
          { no: 21, label: '21강', title: 'Theme 9. 도형의 이동의 활용 ①', page: 'p108~', duration: '22:36' },
          { no: 22, label: '22강', title: 'Theme 9. 도형의 이동의 활용 ②', page: 'p111~', duration: '1:12:33' },
          { no: 23, label: '23강', title: 'STEP UP - Theme 8~9', page: 'p119~', duration: '33:22' },
          { no: 24, label: '24강', title: 'Theme 10. 집합의 뜻과 표현의 이해', page: 'p124~', duration: '16:56' },
          { no: 25, label: '25강', title: 'Theme 11. 집합의 포함 관계와 부분집합', page: 'p129~', duration: '40:08' },
          { no: 26, label: '26강', title: 'Theme 12. 집합의 연산과 벤 다이어그램', page: 'p136~', duration: '1:01:37' },
          { no: 27, label: '27강', title: 'Theme 13. 집합의 연산법칙 ①', page: 'p145~', duration: '44:31' },
          { no: 28, label: '28강', title: 'Theme 13. 집합의 연산법칙 ②', page: 'p151~', duration: '31:21' },
          { no: 29, label: '29강', title: 'STEP UP - Theme 10~13', page: 'p155~', duration: '28:37' },
          { no: 30, label: '30강', title: 'Theme 14. 명제, 조건과 진리집합', page: 'p160~', duration: '35:36' },
          { no: 31, label: '31강', title: 'Theme 15. 명제의 참, 거짓과 진리집합 사이의 관계', page: 'p166~', duration: '45:58' },
          { no: 32, label: '32강', title: 'Theme 16. 명제의 역과 대우 그리고 증명법', page: 'p173~', duration: '23:04' },
          { no: 33, label: '33강', title: 'Theme 17. 충분조건과 필요조건', page: 'p179~', duration: '26:17' },
          { no: 34, label: '34강', title: 'Theme 18. 절대부등식', page: 'p183~', duration: '1:01:16' },
          { no: 35, label: '35강', title: 'STEP UP - Theme 14~18', page: 'p190~', duration: '24:41' },
          { no: 36, label: '36강', title: 'Theme 19. 함수의 뜻과 그래프', page: 'p196~', duration: '37:46' },
          { no: 37, label: '37강', title: 'Theme 20. 여러 가지 함수와 함수의 개수 ①', page: 'p203~', duration: '1:02:16' },
          { no: 38, label: '38강', title: 'Theme 20. 여러 가지 함수와 함수의 개수 ②', page: 'p209~', duration: '24:41' },
          { no: 39, label: '39강', title: 'STEP UP - Theme 19~20', page: 'p213~', duration: '19:31' },
          { no: 40, label: '40강', title: 'Theme 21. 합성함수 ①', page: 'p216~', duration: '59:19' },
          { no: 41, label: '41강', title: 'Theme 21. 합성함수 ②', page: 'p221~', duration: '53:18' },
          { no: 42, label: '42강', title: 'Theme 21. 합성함수 ③', page: 'p227~', duration: '55:25' },
          { no: 43, label: '43강', title: 'Theme 22. 함수의 그래프의 대칭', page: 'p233~', duration: '1:15:17' },
          { no: 44, label: '44강', title: 'Theme 23. 역함수 ①', page: 'p238~', duration: '1:00:44' },
          { no: 45, label: '45강', title: 'Theme 23. 역함수 ②', page: 'p245~', duration: '38:23' },
          { no: 46, label: '46강', title: 'Theme 24. 역함수의 그래프의 이해', page: 'p249~', duration: '1:31:25' },
          { no: 47, label: '47강', title: 'STEP UP - Theme 21~24', page: 'p258~', duration: '1:26:13' },
          { no: 48, label: '48강', title: 'Theme 25. 유리함수 ①', page: 'p264~', duration: '54:37' },
          { no: 49, label: '49강', title: 'Theme 25. 유리함수 ②', page: 'p270~', duration: '30:35' },
          { no: 50, label: '50강', title: 'Theme 26. 무리함수', page: 'p278~', duration: '46:09' },
          { no: 51, label: '51강', title: 'STEP UP - Theme 25~26 (완강)', page: 'p285~', duration: '1:23:33' },
        ],
      },
      { id: 'hwj-nobae-cm1', step: '수학입문', title: '현우진의 NOBAE - 공통수학1', url: 'https://www.megastudy.net/teacher_v2/chr/lecture_detailview.asp?CHR_CD=52402&MAKE_FLG=1&tec_cd=woojinmath', lectures: [] },
      { id: 'hwj-sibal-alg', step: '수능기초 / 내신', title: '현우진의 시발점 - 대수', url: 'https://www.megastudy.net/teacher_v2/chr/lecture_detailview.asp?CHR_CD=54079&tec_cd=woojinmath', lectures: [] },
      { id: 'hwj-sibal-calc1', step: '수능기초 / 내신', title: '현우진의 시발점 - 미적분Ⅰ', url: 'https://www.megastudy.net/teacher_v2/chr/lecture_detailview.asp?CHR_CD=54647&tec_cd=woojinmath', lectures: [] },
      { id: 'hwj-neuron', step: '실전개념', title: '현우진의 뉴런 (대수 / 미적분Ⅰ / 확통)', url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath', lectures: [] },
      { id: 'hwj-subungam', step: '기출분석', title: '현우진의 수분감 (대수 / 미적분Ⅰ / 확통)', url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath', lectures: [] },
      { id: 'hwj-drill-zero', step: '입문N제', title: '현우진의 Drill ZERO', url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath', lectures: [] },
      { id: 'hwj-drill', step: '고난도N제', title: '현우진의 Drill', url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath', lectures: [] },
      { id: 'hwj-kc', step: '실전모의고사', title: '현우진의 Killing Camp', url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath', lectures: [] },
    ],
  },
  t('ma-kkh', '김기현', '수학', '수능', '개념과 기출을 잇는 수학'),
  t('ma-kse', '김성은', '수학', '수능', '수포자도 이해하는 무불개 수학'),
  t('ma-ysj', '양승진', '수학', '수능', '평가원 기출 코드 분석'),
  t('ma-kyc', '강영찬', '수학', '수능', '수능 수학'),
  t('ma-mdh', '민동휘', '수학', '수능', '수능 수학'),
  t('ma-lsh', '이승효', '수학', '수능', '일관된 풀이 수학'),
  t('ma-esy', '엄소연', '수학', '수능', '수능 수학의 절대 기본값', 'https://www.megastudy.net/teacher_v2/main.asp?tec_cd=goatyeon'),
  t('ma-jmr', '장미리', '수학', '내신 전문', '내신 수학'),
  t('ma-hjm', '하정민', '수학', '내신 전문', '내신 수학'),
  t('ma-csh', '차수호', '수학', '내신 전문', '내신 수학'),
  t('ma-kje', '김재은', '수학', '내신 전문', '내신 수학'),
  t('ma-khc', '김희창', '수학', '내신 전문', '내신 수학'),
  t('ma-nhy', '남혜영', '수학', '내신 전문', '내신 수학'),
  t('ma-ljh', '이지훈', '수학', '개념원리 전문', '개념원리 수학'),
  t('ma-phs', '박한솔', '수학', '개념원리 전문', '개념원리 수학'),

  /* ==================== 영어 ==================== */
  t('en-jjs', '조정식', '영어', '수능', '믿어봐! 수능 영어'),
  t('en-kjy', '김지영', '영어', '수능', 'V-올인원 영어'),
  t('en-tto', '또선생', '영어', '수능', '헬스터디 영어'),
  t('en-kkc', '김기철', '영어', '수능', '문장 해석의 원리'),
  t('en-kkh', '김기훈', '영어', '수능', '천일문 영어'),
  t('en-ksd', '김선덕', '영어', '수능', '수능 영어'),
  t('en-ksh', '고수현', '영어', '수능', '전 유형 압축 영어'),
  t('en-org', '오렌지', '영어', '수능', 'For Sure! 실전에 강한 영어', 'https://www.megastudy.net/teacher_v2/main.asp?tec_cd=orangewave1'),
  t('en-kdy', '김동영', '영어', '단어암기', '논리 영단어 전문'),
  t('en-lala', '라라', '영어', '듣기 / 내신', '영어 듣기 · 내신'),
  t('en-kej', '김엄지', '영어', '내신 전문', '내신 영어'),
  t('en-kbw', '김범우', '영어', '내신 전문', '내신 영어'),
  t('en-ljm', '이정민', '영어', '내신 전문', '내신 영어'),
  t('en-mw', '민우', '영어', '내신 전문', '내신 영어'),
  t('en-lhs', '이혜승', '영어', '내신 전문', '내신 영어'),

  /* ==================== 한국사 ==================== */
  t('hi-ldj', '이다지', '한국사', '수능 / 내신', '이다지도 완벽한 한국사'),
  t('hi-kjw', '김종웅', '한국사', '수능 / 내신', '반가웅 한국사 · 압축 특강', 'https://www.megastudy.net/mobile/smart/teacher/notice/notice_list.asp?idx=49590&tec_cd=mp1204&dom_cd=9'),
  t('hi-kjh', '고종훈', '한국사', '수능 / 한능검', '절대 한국사 · 한능검 병행'),

  /* ==================== 사회 ==================== */
  t('so-ldj', '이다지', '사회', '수능 / 내신', '동아시아사 · 세계사'),
  t('so-kji', '김종익', '사회', '수능', '생활과 윤리 · 윤리와 사상'),
  t('so-ysh', '윤성훈', '사회', '수능', '사회·문화'),
  t('so-kyt', '김용택', '사회', '수능', '정치와 법 · 사회·문화'),
  t('so-ejk', '어준규', '사회', '수능', '생활과 윤리 · 윤리와 사상'),
  t('so-lks', '이기상', '사회', '수능', '한국지리 · 세계지리'),
  t('so-lha', '이한아', '사회', '수능', '사회탐구'),
  t('so-wyh', '우영호', '사회', 'NEXtUS', '사회탐구'),
  t('so-mj', '민정', '사회', 'NEXtUS', '한국지리 · 세계지리'),
  t('so-yjj', '윤재준', '사회', 'NEXtUS', '사회탐구'),
  t('so-cj', '최적', '사회', '수능', '정치와 법 · 사회·문화'),
  t('so-kdh', '김도형', '사회', '내신 전문', '기분 좋은 사회, 통합사회', 'https://www.megastudy.net/teacher_v2/main.asp?tec_cd=sky5252kk'),
  t('so-kjw', '김종웅', '사회', '내신 전문', '동아시아사 · 세계사 · 통합사회'),
  t('so-kjh', '고종훈', '사회', '내신 전문', '동아시아사 · 세계사'),

  /* ==================== 과학 ==================== */
  t('sc-jp', '장풍', '과학', '수능 / 내신', '통합과학 · 지구과학'),
  t('sc-bkb', '배기범', '과학', '수능', '물리학'),
  t('sc-jhg', '정훈구', '과학', '수능', '화학'),
  t('sc-bh', '백호', '과학', '수능', '생명과학'),
  t('sc-ojh', '오지훈', '과학', '수능', '지구과학'),
  t('sc-ksy', '고석용', '과학', '수능 / 내신', '화학 · 통합과학 베테랑', 'https://www.megastudy.net/teacher_v2/main.asp?tec_cd=kodori15th'),
  t('sc-hjc', '한종철', '과학', '수능', '생명과학'),
  t('sc-kmw', '강민웅', '과학', '수능', '물리학'),
  t('sc-pjh', '박지향', '과학', '수능', '생명과학'),
  t('sc-jwj', '정우정', '과학', '수능', '과학탐구'),
  t('sc-hsj', '함석진', '과학', '수능', '지구과학'),
  t('sc-ojs', '오준석', '과학', '내신 전문', '내신 과학'),
  t('sc-wmr', '우마리아', '과학', '내신 전문', '내신 과학'),
  t('sc-ksj', '김성재', '과학', '내신 / 수능', '물리학'),
  t('sc-sjh', '손지호', '과학', '내신 전문', '내신 과학'),
  t('sc-ldh', '이동휘', '과학', '내신 전문', '내신 과학'),
  t('sc-ssh', '신승환', '과학', '내신 전문', '가장 맛있는 통합과학', 'https://www.megastudy.net/teacher_v2/main.asp?tec_cd=gch99709'),
  t('sc-hmj', '황민준', '과학', '내신 전문', '내신 과학'),

  /* ==================== 제2외국어 / 한문 ==================== */
  t('fl-lso', '이선옥', '제2외국어/한문', '일본어', '일본어'),
  t('fl-cys', '천예솔', '제2외국어/한문', '스페인어', '스페인어'),
  t('fl-lys', '이윤석', '제2외국어/한문', '아랍어', '아랍어'),
  t('fl-psj', '박수진', '제2외국어/한문', '중국어', '중국어'),
  t('fl-jsr', '정수린', '제2외국어/한문', '프랑스어', '프랑스어'),
  t('fl-yhs', '양훈식', '제2외국어/한문', '한문', '수능 한문 · 한자급수검정'),
  t('fl-mbp', '민병필', '제2외국어/한문', '독일어', '독일어'),
  t('fl-pasha', '빠샤', '제2외국어/한문', '러시아어', '러시아어'),
  t('fl-hbn', '홍빛나', '제2외국어/한문', '베트남어', '베트남어'),

  /* ==================== 대학별고사 ==================== */
  t('ex-jjs', '장진석', '대학별고사', '언어 논·구술', '언어 논·구술'),
  t('ex-pkh', '박기호', '대학별고사', '언어 논·구술', '언어 논·구술'),
  t('ex-cih', '최인호', '대학별고사', '언어 논·구술', '언어 논·구술'),
  t('ex-kjd', '김종두', '대학별고사', '수리 논·구술', '수리 논·구술'),
  t('ex-team', 'TEAM논술', '대학별고사', '수리 논·구술', '수리 논·구술'),
  t('ex-kjh', '김지훈', '대학별고사', '수리 논·구술', '수리 논·구술'),
  t('ex-bke', '배기은', '대학별고사', '수리 논·구술', '수리 논·구술'),
  t('ex-cwt', '최우택', '대학별고사', '과학 논·구술', '과학 논·구술'),
  t('ex-kdr', '곽동령', '대학별고사', '사관학교/경찰대', '사관학교 · 경찰대'),
  t('ex-lsm', '이승민', '대학별고사', '의대 MMI 면접', '의대 MMI 면접'),
  t('ex-kjh2', '김종환', '대학별고사', '학습멘토', '학습멘토'),
];

/**
 * 저장된 선생님 목록과 최신 카탈로그를 병합 (사용자 커스텀 선생님·강좌는 그대로 유지)
 */
export function mergeMegastudyTeachers(savedTeachers) {
  if (!Array.isArray(savedTeachers) || savedTeachers.length === 0) {
    return MEGASTUDY_CATALOG;
  }
  const byId = new Map(savedTeachers.map((item) => [item.id, item]));
  const merged = [];

  for (const cat of MEGASTUDY_CATALOG) {
    const existing = byId.get(cat.id);
    if (existing) {
      merged.push({
        ...cat,
        ...existing,
        group: existing.group || cat.group,
        courses: Array.isArray(existing.courses) && existing.courses.length > 0 ? existing.courses : cat.courses,
      });
      byId.delete(cat.id);
    } else {
      merged.push(cat);
    }
  }
  // Keep user-created custom teachers
  for (const custom of byId.values()) {
    merged.push(custom);
  }
  return merged;
}

/**
 * 메가스터디 웹사이트 강의목차 표에서 복사한 텍스트를 줄 단위로 파싱해서
 * 깔끔한 강의 배열({ no, label, title, page, duration })로 변환합니다.
 */
export function parseMegastudyLecturePaste(rawText) {
  const lines = String(rawText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const result = [];
  let num = 1;

  for (const line of lines) {
    if (/^(강의명|맛보기|교재|시간|OT\s+통강)/.test(line)) continue;
    const cleaned = line
      .replace(/통강\s*맛보기/g, '')
      .replace(/▶\s*완강|▷\s*완강/g, '(완강)')
      .trim();

    if (!cleaned) continue;

    const timeMatch = cleaned.match(/(\d{1,2}:\d{2}(?::\d{2})?)$/);
    const duration = timeMatch ? timeMatch[1] : '';
    let rest = timeMatch ? cleaned.slice(0, timeMatch.index).trim() : cleaned;

    const pageMatch = rest.match(/\s+(p\d+~?|-)$/i);
    const page = pageMatch ? pageMatch[1] : '';
    rest = pageMatch ? rest.slice(0, pageMatch.index).trim() : rest;

    if (rest.includes('\t')) {
      rest = rest.split('\t').map((s) => s.trim()).filter(Boolean)[0] || rest;
    }

    if (!rest) continue;

    const isOT = /^ot$/i.test(rest);
    if (isOT) {
      result.push({ no: 0, label: 'OT', title: 'OT', page: page || '-', duration });
    } else {
      result.push({
        no: num,
        label: `${num}강`,
        title: rest,
        page,
        duration,
      });
      num += 1;
    }
  }
  return result;
}
