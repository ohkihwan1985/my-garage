# MY GARAGE (마이개러지) — 차량 구독 사이트 1차 프로토타입(MVP)

법인·개인사업자를 위한 **100% 전기차(EV) 전용** 프리미엄 모빌리티 플릿 서비스의 1단계 MVP입니다.
별도 외부 API 키 없이 `npm install` → `npm run build` → `npm run preview` 로 바로 실행됩니다.

> 브랜드명은 **MY GARAGE (마이개러지)** 로 확정되었습니다. 차량 이미지는 AI로 생성한 예시 이미지(webp)이며,
> 요금·도입 사례·조건은 예시 데이터입니다. 실제 계약·결제·본인인증은 이뤄지지 않습니다.

## 기술 스택

- Vite 7 + React 19 + React Router 7
- Tailwind CSS 4 (`@tailwindcss/vite`) — 디자인 토큰은 `src/index.css`의 `@theme`
  - 모빌리티 + 프로페셔널 팔레트: 딥 옵시디언/스페이스 네이비(`#0B0F17` · `#0F172A` · `#111827`) + 티타늄 슬레이트 보더(`#1F2937` · `#334155`) + 단일 코발트 액센트(`#1D4ED8` / 다크 배경 위 `#60A5FA`) · 라이트 영역은 `#FFFFFF` + 쿨 그레이(`#F8FAFC` · `#F1F5F9`) + 딥 차콜 텍스트(`#0F172A`)
  - 형광 민트 계열 색상은 토큰·클래스·SVG(로고 포함) 전부에서 제거
- 상태 저장: 브라우저 `localStorage` (찜·신청·문의) — `src/lib/store.js`
- 아이콘: 인라인 SVG (`src/components/Icons.jsx`) — 외부 CDN 없음
- 이미지: `public/images/*.webp` 15장 (전기차 6대 외관·실내 12장 + 라이프스타일 3장, 모두 로컬 에셋)
- 영상: `public/videos/*.mp4` 6개 (전기차 6대 전 차종 주행 영상, AI 생성 4~5초·16:9 720p, 음소거 루프 재생) + 미니앱용 경량 `*.gif` 6개 (480px·64색·bayer2 디더·8fps, 합계 약 11.1MiB)
  - 일반 웹(dist에 .mp4 서빙): `fetch(clip, { method: 'HEAD' })`가 200이면 `<video autoPlay muted loop playsInline>`로 고화질 .mp4 재생
  - 미니앱(.mp4 업로드 불가): HEAD 실패 → 같은 경로의 `.gif`로 자동 대체 (미니앱 업로드 대상(mp4 제외) 합계 12.79MiB ≤ 30,720KB, 개당 5,120KB 이하)

## 실행

```bash
npm install
npm run dev       # 개발 서버 (http://127.0.0.1:5173)
npm run build     # 정적 산출물 dist/
npm run preview   # 빌드 결과 로컬 서버 (http://127.0.0.1:4173)
npm run test:e2e  # Playwright(headless Chromium) E2E — vite preview 자동 기동/종료
```

E2E 스크립트는 Chromium 경로를 `CHROMIUM_PATH` 환경변수로 바꿀 수 있습니다(기본값: 이 작업 환경의 headless shell).

## 라우트

| 경로 | 화면 | 주요 파일 |
| --- | --- | --- |
| `/` | 메인 (히어로 슬라이더 · 혜택 · 카탈로그/필터 · 도입 사례(Fleet case notes) · 6단계 · FAQ · CTA) | `src/pages/HomePage.jsx` |
| `/cars/:id` | 차량 상세 (갤러리 · 핵심 조건표 · 주행거리 계산기 · 비용 비교 · 6단계 · FAQ · 도입 사례 3건 · 하단 고정 바) | `src/pages/CarDetailPage.jsx` |
| `/wishlist` | 찜한 차량 | `src/pages/WishlistPage.jsx` |
| `/applications` | 내 신청 (확인 · 취소 · 삭제) + 문의 내역 | `src/pages/ApplicationsPage.jsx` |
| `/terms` | 이용약관 (목차 · 조항 스크롤 · 뒤로가기/홈 이동) | `src/pages/TermsPage.jsx` · `src/data/legal.js` |
| `/privacy` | 개인정보처리방침 | `src/pages/PrivacyPage.jsx` · `src/data/legal.js` |
| `/policy` | 구독 운영정책 (최소 3개월 · 보증금 1개월분 · 보험 직접 가입 · 주행거리 무제한 · 정비/사고/과태료) | `src/pages/PolicyPage.jsx` · `src/data/legal.js` |
| 그 외 | 404 | `src/pages/NotFoundPage.jsx` |

## 주요 컴포넌트

- `HeroSlider` — 에디토리얼 스플릿 히어로(왼쪽 카피 + 오른쪽 미디어 쇼케이스). 대표 전기차 3종(Model Y 주니퍼 · Model 3 하이랜드 · EQB 300 4MATIC) 자동/수동 슬라이드 + "100% 전기차 모빌리티 플릿" 브랜드 라인. 슬라이드 배경 `<video autoPlay muted loop playsInline poster>`(주행 영상), `prefers-reduced-motion`이면 포스터 이미지로 대체
- `TrustStrip` — Fleet standard 지표 밴드(전기차 6대 · 주행거리 초과 0원 · 세금계산서 100% · 3개월 이후 교체)
- `Catalog` — 정렬(추천순/낮은 가격순/높은 가격순/짧은 주행거리순) · 칩(전체/새로 입고/SUV/세단 — 100% 전기차라 연료 필터 없음) · 브랜드(테슬라/벤츠) · 월 구독료 범위(120만 미만/120~130만/130만 이상)
- `CarCard` — **전 6대 전기차 주행 영상 카드**(`CAR_VIDEOS`의 `.mp4` → HEAD 200이면 `<video autoPlay muted loop playsInline poster>`, 미니앱은 `.gif` 대체), 쇼룸 데이터 시트(연식·주행거리·승차 인원) + 세금계산서 발행 태그, 찜 하트 토글(localStorage), `새로 입고` 뱃지
- `Gallery` — 상세 이미지 슬라이더(화살표·썸네일·키보드 ←/→)
- `RangeCalculator` — 주행거리 벤치마크 대시보드: 왼쪽 컴팩트 옵시디언 컨트롤 타일(월 500~4,000km 슬라이더) + 오른쪽 2열 사이드-바이-사이드 비교 매트릭스(타사 평균 1,700km 한도·초과 1km당 200원 vs MY GARAGE 무제한) + 연간 절약 요약 바
- `CostCompareTable` — 직접 보유 vs 구독 포함 비교(자동차세·정기점검·소모품·고장 수리·정비 공임·배송비·주행거리 초과는 포함, 보험료는 고객 직접 가입)
- `ProcessSteps` — Fleet onboarding 6단계 매트릭스(전용 매니저 배정·세금계산서 발행·전용 매니저 탁송)
- `FaqAccordion` — 접근성 있는 아코디언(`aria-expanded`/`aria-controls`)
- `BottomBar` — 상세 하단 고정 바(월 구독료 · 배송 시작일 · `이 차로 신청하기`)
- `ApplyModal` — 간편 구독 신청(이름 · 휴대폰 · 이용 기간 3/6/12/24/36개월 · 희망 배송일 · 배송 지역 · 메모 · 약관/개인정보 동의 체크) → 검증 → localStorage 저장 → 접수 완료 화면
- `ContactModal` — 문의 접수(간단 폼 + 개인정보 수집·이용 동의) → localStorage 저장 → 완료 화면
- `LegalLayout` — 약관·개인정보·운영정책 공통 레이아웃(데스크톱 고정 목차 + 모바일 접힘 목차, 스크롤 하이라이트, 조항 딥링크 `#/terms#<조항>`)
- `Reviews` — **Fleet case notes(플릿 도입 사례)**: 딥 옵시디언 도면(blueprint) 그리드 배경 위 상단 요약 바(평균 만족도 4.8 · 재계약·연장 96% · 법인·사업자 비중 82% · 월 3,000km 이상 운영 41%) + B2B 케이스 카드 6건(CASE 번호 · 업종/역할 배지 · 별점 · 도입 배경 · 운영 효과 · 이용 차종 태그 · 이용 기간/월 주행거리 · 핵심 포인트 태그 · 업종·역할 표기). 6건 모두 전기차 6종(EV) 차종과 충전비 절감·1회 충전 거리·정비 최소 등 EV 운용 장점 중심. 홈은 6건, 상세는 `limit={3}`으로 3건
- `TrustStrip`, `Header`, `Footer`(약관·정책 링크 + 운영 주체 표기)

## 데이터 (`src/data/cars.js`)

- 차량 6대 — **100% 전기차(EV) 전용 라인업**: 테슬라(5) Model Y 주니퍼 139만 · Model Y 롱레인지 123만 · Model Y RWD 119만 · Model 3 하이랜드 119만 · Model 3 퍼포먼스 125만 + 벤츠 EQB 300 4MATIC 129만 (월 119~139만 원, 내연기관·하이브리드 없음)
- 요금은 풀코스트 손익분기(BEP: 감가 48개월 상각 + 금융 연 5.5% + 정비·소모품 + 사고·대차 7만 + 자동차세 + 간접비 30만, 보험 제외) + 8~11% 마진으로 산정 (`src/data/cars.js` 상단 주석 참고)
- 공통 조건: 주행거리 무제한 · 3개월 이후 자유 반납 · 보증금 1개월분 · 수도권 무료 배송 · 보험은 고객 직접 가입(별도)
- 도입 사례(`REVIEW_SUMMARY` · `REVIEWS`): 법인·개인사업자·스타트업 6건의 B2B 운영 기록 — EV 6종 차종·충전 운용 장점 포함(업종/역할 배지 · 차종 · 기간 · 월 주행 · 도입 배경/운영 효과 · 태그 · 별점, 예시 데이터)
- 배송 시작일은 `오늘 + 차량별 리드타임(영업일)` 으로 계산 (`src/lib/format.js`의 `earliestDelivery`)
- localStorage 키: `mygarage.wishlist.v1`, `mygarage.applications.v1`, `mygarage.inquiries.v1` · 접수번호 형식 `MG-YYYYMMDD-XXXX`

## 2단계 확장 시 붙일 포인트

| 영역 | 현재 (1단계 MVP) | 붙일 곳 |
| --- | --- | --- |
| 본인인증 | 이름·휴대폰 입력 + 정규식 검증 (`ApplyModal.validate`) | `ApplyModal.handleSubmit`에서 `addApplication` 전에 휴대폰 인증(PASS/간편인증) 세션 토큰 확인. `applications` 레코드에 `verifiedAt` 추가 |
| 신용조회 | 없음(상담 단계 안내 문구만) | 2단계 폼(또는 별도 페이지)에서 신용조회 동의 → 결과를 `applications.status`(`접수 완료` → `심사 중` → `승인/거절`)로 확장. `src/lib/store.js`의 `addApplication`/`cancelApplication` 이 저장 계층 |
| 전자계약 | 없음(3단계 안내 문구) | 상세 → 신청 완료 후 `status === '승인'`일 때 전자계약 페이지(`/applications/:id/contract`)로 이동. 서명 완료 콜백에서 `contractId`, `signedAt` 저장 |
| CMS(월 자동결제) | 없음(보증금·월 구독료 표시만) | 결제 빌링키 발급 → `applications`에 `billingKeyId`, `nextChargeAt` 저장. 월 구독료 × 기간 약정서 계산은 `car.monthly` 기준 |
| 백엔드 | localStorage 전용 | `src/lib/store.js`가 유일한 저장 접점이므로 이 파일의 함수들을 API 호출로 교체하면 UI 변경 없이 전환 가능 |
| 알림 | 화면 내 접수번호 안내 | `addApplication`/`addInquiry` 성공 시 알림톡/SMS 발송 훅 추가 |

## 검증

- `npm run test:e2e` — 232개 체크(메인·에디토리얼 히어로 전기차 3종·히어로 `<video>` 3개·플릿 지표·형광 민트 잔재 0·EV 6대 `<video>` 주행 영상·미니앱 시뮬레이션(.mp4 불가 → GIF 대체)·EV 전용(내연기관 잔재 0·EV 필터 칩 제거)·월 구독료 구간 3구간·필터/정렬·상세·갤러리·계산기 비교 매트릭스/슬라이더·비교표·온보딩 6단계·FAQ·도입 사례(Fleet case notes) 요약 바/케이스 카드 6건/상세 3건·신청 폼 검증/제출/저장·내 신청 취소/삭제·문의·찜·모바일 뷰포트 가로 스크롤 없음·콘솔/페이지 에러 0·4xx/5xx 0)
- 스크린샷 산출물
  - `/workspace/downloads/car-sub-mvp-desktop.png` (1280×800)
  - `/workspace/downloads/car-sub-mvp-mobile.png` (390×844)
  - 추가: `screenshots/` (상세·신청 모달·완료·내 신청·카탈로그·히어로 슬라이드 2·3 데스크톱/모바일)
