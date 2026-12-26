# Firebase Spark 무료 플랜 (신용카드 불필요) 연결 가이드

이 앱은 **별도 서버 비용이나 결제 카드 없이** Firebase Spark 무료 플랜으로 아이디/비밀번호 로그인 + 실시간 다중 기기 동기화를 완벽하게 지원합니다.

## 1단계: 무료 Firebase 프로젝트 만들기 (1분)
1. [Firebase Console](https://console.firebase.google.com/) 접속 → **프로젝트 추가**
2. 프로젝트 이름 입력 (예: `winter-study-planner`)
3. Google 애널리틱스는 **끔**으로 설정 후 생성 (결제 정보 요구 없음)

## 2단계: Authentication (로그인) 켜기
1. 왼쪽 메뉴 **빌드 → Authentication → 시작하기**
2. **Sign-in method** 탭 → **이메일/비밀번호** 선택 → **사용 설정** 저장  
   *(앱에서는 `student01` 같은 일반 아이디만 입력해도 자동으로 내부 이메일로 변환되어 로그인/회원가입됩니다.)*

## 3단계: Cloud Firestore 데이터베이스 만들기
1. 왼쪽 메뉴 **빌드 → Firestore Database → 데이터베이스 만들기**
2. 위치: `asia-northeast3 (Seoul)` 추천
3. **프로덕션 모드**로 시작한 뒤, **규칙(Rules)** 탭에 이 폴더의 `firestore.rules` 내용을 그대로 붙여넣고 **게시** 클릭

## 4단계: 웹 앱 등록 & 앱에 연결하기 (2가지 방법)
1. Firebase Console **프로젝트 설정 → 내 앱 → 웹(`</>`) 아이콘** 클릭 → 앱 이름 입력 후 등록
2. 화면에 나오는 `firebaseConfig` 객체 값을 복사합니다.
3. 아래 둘 중 편한 방법으로 적용하세요:
   - **방법 A (코드 수정 없이 바로 적용)**: 실행된 웹앱 우측 상단 **동기화/로그인 버튼 → 클라우드 설정 탭**에 `firebaseConfig` JSON을 그대로 붙여넣고 저장
   - **방법 B (빌드/배포 시 영구 적용)**: `.env.example`을 `.env.local`로 복사해 값 입력

## 5단계: 무료 배포하기 (선택)
- **Vercel / Netlify / GitHub Pages** 또는 **Firebase Hosting**:
  ```bash
  npm run build
  firebase deploy --only hosting,firestore:rules
  ```
- 배포된 주소를 노트북·태블릿·핸드폰 브라우저에서 열고 같은 아이디/비밀번호로 로그인하면 모든 기록이 실시간 동기화됩니다!
