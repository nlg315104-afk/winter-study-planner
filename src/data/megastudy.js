export const MEGASTUDY_SUBJECTS = ['수학', '국어', '영어', '통합사회', '통합과학', '한국사', '탐구', '기타'];

/**
 * 메가스터디 실제 강좌 정보 기반 기본 카탈로그
 * - 현우진 시발점 공통수학1 (CHR_CD=52477), 공통수학2 (CHR_CD=52478): 실제 목차/교재쪽수/시간 수록
 * - 그 외 강좌는 사용자가 직접 강좌를 추가하거나 메가스터디 목차를 붙여넣어 즉시 생성 가능
 */
export const MEGASTUDY_CATALOG = [
  {
    id: 'woojinmath',
    name: '현우진',
    subject: '수학',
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
      {
        id: 'hwj-nobae-cm1',
        step: '수학입문',
        title: '현우진의 NOBAE - 공통수학1',
        url: 'https://www.megastudy.net/teacher_v2/chr/lecture_detailview.asp?CHR_CD=52402&MAKE_FLG=1&tec_cd=woojinmath',
        lectures: [],
      },
      {
        id: 'hwj-sibal-alg',
        step: '수능기초 / 내신',
        title: '현우진의 시발점 - 대수',
        url: 'https://www.megastudy.net/teacher_v2/chr/lecture_detailview.asp?CHR_CD=54079&tec_cd=woojinmath',
        lectures: [],
      },
      {
        id: 'hwj-sibal-calc1',
        step: '수능기초 / 내신',
        title: '현우진의 시발점 - 미적분Ⅰ',
        url: 'https://www.megastudy.net/teacher_v2/chr/lecture_detailview.asp?CHR_CD=54647&tec_cd=woojinmath',
        lectures: [],
      },
      {
        id: 'hwj-neuron',
        step: '실전개념',
        title: '현우진의 뉴런 (대수 / 미적분Ⅰ / 확통)',
        url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath',
        lectures: [],
      },
      {
        id: 'hwj-subungam',
        step: '기출분석',
        title: '현우진의 수분감 (대수 / 미적분Ⅰ / 확통)',
        url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath',
        lectures: [],
      },
      {
        id: 'hwj-drill-zero',
        step: '입문N제',
        title: '현우진의 Drill ZERO',
        url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath',
        lectures: [],
      },
      {
        id: 'hwj-drill',
        step: '고난도N제',
        title: '현우진의 Drill',
        url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath',
        lectures: [],
      },
      {
        id: 'hwj-kc',
        step: '실전모의고사',
        title: '현우진의 Killing Camp',
        url: 'https://www.megastudy.net/teacher_v2/curriculum/curriculum.asp?tec_cd=woojinmath',
        lectures: [],
      },
    ],
  },
];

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
    // Skip obvious header lines
    if (/^(강의명|맛보기|교재|시간|OT\s+통강)/.test(line)) continue;
    // Remove noise like "통강 맛보기" or trailing "완강"
    const cleaned = line
      .replace(/통강\s*맛보기/g, '')
      .replace(/▶\s*완강|▷\s*완강/g, '(완강)')
      .trim();

    if (!cleaned) continue;

    // Extract time (e.g. 54:30 or 1:05:33)
    const timeMatch = cleaned.match(/(\d{1,2}:\d{2}(?::\d{2})?)$/);
    const duration = timeMatch ? timeMatch[1] : '';
    let rest = timeMatch ? cleaned.slice(0, timeMatch.index).trim() : cleaned;

    // Extract page (e.g. p6~)
    const pageMatch = rest.match(/\s+(p\d+~?|-)$/i);
    const page = pageMatch ? pageMatch[1] : '';
    rest = pageMatch ? rest.slice(0, pageMatch.index).trim() : rest;

    // Split by tab if copied straight from table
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
