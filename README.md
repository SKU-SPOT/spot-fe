# SPOT

서경대학교 공지와 비교과 프로그램을 내 학과·학년·관심사에 맞춰 모아 보는 웹앱입니다.

## 주요 기능

- **관심 키워드**: 공모전, 취업·진로, AI·창업 같은 키워드를 고르면 관련 공지를 먼저 보여 줍니다. 공지 분야 분류가 준비되기 전에는 전체 공지를 마감순으로 보여 줍니다.
- **내 조건**: 학과, 학년, 학기를 저장해 두면 지원할 수 없는 공지를 걸러 줍니다.
- **공지 목록·상세**: 교내·외부로 나눠 보고, 모집 대상, 모집 기간, 운영 기간, 문의, 첨부파일을 확인한 뒤 원본 공지로 바로 이동할 수 있습니다.
- **알림**: 새 공지, 마감 3일 전, 마감 1일 전에 알려 줍니다.

로그인은 없고 설정은 브라우저에 저장됩니다. 홈 화면에 추가하면 앱처럼 쓸 수 있습니다. 아이폰은 홈 화면에 추가해야 알림을 받을 수 있습니다(iOS 16.4 이상).

## 정보 표시 기준

공지 데이터는 [spot-be](https://github.com/SKU-SPOT/spot-be)의 `programs.csv`를 씁니다. 원문에 없는 내용은 채우지 않습니다.

| 상태          | 의미                                        | 표시                |
| ------------- | ------------------------------------------- | ------------------- |
| 제공          | 원문에서 값을 찾음                          | 실제 값             |
| 미제공        | 원문에 안내가 없음                          | 원문에 안내 없음    |
| 해당 없음     | 이 공지에는 필요 없는 항목                  | 숨김 또는 해당 없음 |
| 확인하지 못함 | 값을 찾지 못했거나 원문에 없는지 알 수 없음 | 원문 확인 필요      |

- 수집 데이터의 빈 칸은 '없음'인지 '못 찾음'인지 알 수 없어 "원문 확인 필요"로 표시합니다.
- D-day는 마감일이 있고 `확인 필요` 표시가 없을 때만 보여 줍니다. 포스터에서 읽었거나 추정한 마감일은 "기한 확인 필요"와 날짜, 찾은 근거를 함께 보여 주고 마감 알림을 만들지 않습니다.
- 시작일이 없는 공지는 "모집 중" 대신 "마감 전"으로 표시합니다.
- 학과·학년 제한은 `대상 학년`, `대상 학과`에 값이 있을 때만 적용합니다. 단과대 단위 제한은 거르지 않고 "대상 학과 원문 확인"으로 표시합니다.
- 신청 방법과 혜택은 수집하지 않으므로 원본 공지에서 확인하도록 안내합니다.
- 모든 공지에 원본 링크를 붙입니다.

## 기술 스택

- React 19, TypeScript, Vite
- React Router
- Tailwind CSS 4
- TanStack Query (공지 데이터), Zustand (내 조건·키워드 저장)
- vite-plugin-pwa (설치, 푸시 알림)
- ESLint, Prettier, Vitest

## 시작하기

Node.js 20.19 이상 또는 22.12 이상이 필요합니다.

```bash
npm install
npm run dev
```

| 명령                   | 설명                    |
| ---------------------- | ----------------------- |
| `npm run dev`          | 개발 서버               |
| `npm run build`        | 타입 검사 후 빌드       |
| `npm run preview`      | 빌드 결과 미리 보기     |
| `npm run lint`         | ESLint 검사             |
| `npm run format`       | Prettier로 서식 정리    |
| `npm run format:check` | 서식 검사               |
| `npm run test`         | Vitest 테스트           |
| `npm run data`         | 공지 데이터 다시 만들기 |

## 공지 데이터

spot-be는 비공개 저장소라 직접 받아 둔 뒤 변환합니다. 변환 스크립트는 TypeScript 파일을 Node로 바로 실행하므로 Node.js 22.18 이상이 필요합니다.

```bash
git clone https://github.com/SKU-SPOT/spot-be.git ../spot-be
npm run data                       # ../spot-be/crawler/data/programs.csv 읽기
npm run data -- 다른/경로/programs.csv
```

`public/data/notices.json`이 새로 만들어지고, 이 파일을 커밋하면 배포에 반영됩니다. 본문과 OCR 텍스트는 빼고 화면에 쓰는 칸만 남깁니다.

## 환경 변수

`.env.example`을 복사해 `.env`를 만듭니다. 로컬에서 API 서버(spot-be/api)를 띄웠다면 `http://localhost:8000/api/v1`을 넣습니다.

| 이름                    | 설명                                                                               |
| ----------------------- | ---------------------------------------------------------------------------------- |
| `VITE_API_URL`          | SPOT API 주소. `/api/v1`까지 적습니다 (예: `https://spot-api.onrender.com/api/v1`) |
| `VITE_VAPID_PUBLIC_KEY` | 웹 푸시 VAPID 공개 키                                                              |

## 배포

`main` 브랜치를 Vercel에 연결해 배포합니다. 설정은 `vercel.json`에 있습니다.

- 빌드 `npm run build`, 결과 폴더 `dist`
- 어느 주소로 들어와도 앱이 열리도록 모든 경로를 `index.html`로 보냅니다.
- 서비스 워커(`sw.js`, `push-sw.js`)와 공지 데이터(`data/`)는 새 버전을 바로 받도록 캐시하지 않습니다.
- Vercel 프로젝트 환경 변수에 `VITE_API_URL`, `VITE_VAPID_PUBLIC_KEY`를 넣습니다. 값을 바꾸면 다시 배포해야 반영됩니다.
- 배포한 주소는 API의 `SPOT_CORS_ORIGINS`에 넣어야 푸시 구독 요청이 막히지 않습니다.

## 폴더 구조

```
scripts/
└─ build-notices.ts  # programs.csv → public/data/notices.json
src/
├─ app/          # 라우터, 앱 설정
├─ pages/        # 화면 단위 컴포넌트
├─ components/   # 공통 컴포넌트
├─ rules/        # 마감 표시, 정보 상태, 조건 매칭 로직
├─ data/
│  ├─ mock/      # 테스트용 예시 데이터 (실제 수집 공지 일부)
│  ├─ convert.ts # programs.csv 한 행을 공지 형식으로 변환
│  └─ queries.ts # 데이터 조회 훅
├─ stores/       # Zustand 스토어
├─ types/
└─ index.css     # Tailwind, 색상 토큰
```

마감 계산이나 정보 상태 판단은 `rules/`에서만 하고 컴포넌트는 결과만 받아서 그립니다.

## 브랜치

| 브랜치                   | 용도                                      |
| ------------------------ | ----------------------------------------- |
| `main`                   | 배포 브랜치. 항상 배포 가능한 상태로 유지 |
| `develop`                | 개발 브랜치. 작업 브랜치가 모이는 곳      |
| `ui/#이슈번호/명칭`      | 화면 UI 구현, 스타일링                    |
| `api/#이슈번호/명칭`     | 데이터 통신, API 연동, 비즈니스 로직      |
| `setting/#이슈번호/명칭` | 설정, 의존성, 문서                        |

예: `ui/#12/notice-list`, `api/#45/fetch-notices`

### 작업 흐름

1. 이슈 생성
2. 최신 `develop`에서 브랜치 생성
3. 작업 후 `develop`으로 PR
4. 리뷰 후 `develop`에 병합
5. 병합한 브랜치 삭제

배포할 때는 `develop`에서 `main`으로 PR을 올립니다.

## 커밋 메시지

```
<이모지> <타입>: <내용>
```

```
✨ Feat: 공지 목록 화면 추가
🐛 Fix: 기한 없는 공지에 D-day가 뜨는 문제 수정
```

| 이모지 | 타입              | 설명                                    |
| ------ | ----------------- | --------------------------------------- |
| 🎉     | Start             | 프로젝트 시작                           |
| ✨     | Feat              | 새로운 기능 추가                        |
| 🐛     | Fix               | 버그 수정                               |
| 🎨     | Design            | CSS 등 UI 디자인 변경                   |
| ♻️     | Refactor          | 코드 리팩토링                           |
| 🔧     | Settings          | 설정 파일 변경                          |
| 🗃️     | Comment           | 필요한 주석 추가, 변경                  |
| ➕     | Dependency/Plugin | 의존성, 플러그인 추가                   |
| 📝     | Docs              | 문서 수정                               |
| 🔀     | Merge             | 브랜치 병합                             |
| 🚀     | Deploy            | 배포                                    |
| 🚚     | Rename            | 파일, 폴더 이름 변경이나 이동만 한 경우 |
| 🔥     | Remove            | 파일 삭제만 한 경우                     |
| ⏪️     | Revert            | 이전 버전으로 되돌림                    |

- 내용은 한국어로 짧게 씁니다.
- 커밋 하나에는 한 가지 작업만 담습니다.
- 이슈와 PR 제목도 같은 형식을 씁니다.

## 코드 규칙

- 서식은 Prettier 설정을 따릅니다. 커밋 전에 `lint`, `format:check`, `build`가 통과해야 합니다.
- 컴포넌트는 PascalCase(`NoticeCard.tsx`), 함수와 변수는 camelCase, 상수는 UPPER_SNAKE_CASE를 씁니다.
- 훅은 `useNotices`, 스토어는 `useProfileStore`처럼 이름을 짓습니다.
- 색은 `index.css`의 테마 토큰(`bg-primary`, `text-text-sub`, `text-urgent` 등)만 씁니다. `bg-[#247857]`처럼 색 코드를 직접 쓰지 않습니다.
- `text-urgent`는 마감 3일 이내 표시에만 씁니다.
- 공지 데이터는 TanStack Query로만 다루고 Zustand에 복사하지 않습니다. Zustand에는 내 조건, 키워드, 알림 설정처럼 기기에 저장할 값만 둡니다.
- 검색어와 필터는 URL 쿼리에 둡니다.
- 정보 상태는 아래 타입을 씁니다.

  ```ts
  type InfoStatus = 'provided' | 'missing' | 'notApplicable' | 'unverified'
  ```

- 예시 데이터는 `data/mock/`에만 둡니다.
- 버튼은 `<button>`, 링크는 `<a>`를 쓰고 키보드로도 모든 기능을 쓸 수 있게 합니다.

## 팀

| 이름   | 담당                            |
| ------ | ------------------------------- |
| 목진   | 공지·비교과 크롤링              |
| 상혁   | 학과·학년·분야 분류             |
| 양희창 | 프론트엔드, 신청 정보 품질 검토 |
