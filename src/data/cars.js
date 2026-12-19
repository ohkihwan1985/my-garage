// MY GARAGE 1차 프로토타입 — 차량 카탈로그 데이터
// 모든 차량 이미지는 AI로 생성한 예시 이미지(public/images/*.webp)이며 실차와 다를 수 있습니다.
//
// [요금 산정 기준 — 2026-12-19 현실화]
// 풀코스트 손익분기(BEP) + 목표 마진 기준으로 책정했습니다. 보험료는 고객 직접 가입(별도) 기준입니다.
//   월 원가 = 감가상각(취득가 × (1 - 48개월 잔존율) ÷ 48)
//            + 금융이자(취득가 × 평균 잔액 78% × 연 5.5% ÷ 12)
//            + 정비·소모품 8~9만(포르쉐 12만) + 사고·대차 7만(포르쉐 8만)
//            + 자동차세(월 환산) + 간접비 30만
//   월 구독료 = BEP × (1 + 8~11% 마진), 9·5·1 단위로 반올림.
// 예) Model Y 주니퍼: BEP 125.6만 → 139만 · E 300: BEP 148.9만 → 165만 · 마칸: BEP 149.4만 → 169만

export const COMPANY = {
  brand: 'MY GARAGE',
  brandKo: '마이개러지',
  tagline: '법인·개인사업자를 위한 프리미엄 모빌리티 플릿',
  brandNote: 'MY GARAGE — 법인·개인사업자 프리미엄 모빌리티 플릿',
  phone: '1600-0000',
  email: 'hello@mygarage.kr',
  hours: '평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00)',
  address: '서울특별시 강남구 테헤란로 (가상 주소)',
}

export const IMG = (name) => `./images/${name}.webp`

export const CARS = [
  {
    id: 'tesla-model-y-juniper',
    brand: 'Tesla',
    brandKo: '테슬라',
    model: 'Model Y 주니퍼 롱레인지',
    shortName: 'Model Y 주니퍼',
    category: 'SUV',
    fuel: 'EV',
    year: 2025,
    km: 6200,
    monthly: 139,
    isNew: true,
    recommended: 1,
    seats: 5,
    color: '펄 화이트',
    engine: '롱레인지 듀얼모터 AWD · 1회 충전 533km',
    tagline: '새로운 디자인의 전기 SUV. 주행거리 걱정 없이, 가장 많이 팔린 그 차.',
    deliveryLeadDays: 3,
    minDriverAge: 26,
    images: [IMG('tesla-model-y-juniper-1'), IMG('tesla-model-y-juniper-2')],
  },
  {
    id: 'benz-e300',
    brand: 'Mercedes-Benz',
    brandKo: '벤츠',
    model: 'E 300 4MATIC 익스클루시브',
    shortName: 'E 300 4MATIC',
    category: '세단',
    fuel: '가솔린',
    year: 2024,
    km: 9400,
    monthly: 165,
    isNew: true,
    recommended: 2,
    seats: 5,
    color: '옵시디언 블랙',
    engine: '2.0L 터보 가솔린 + 48V 마일드 하이브리드 · 4MATIC',
    tagline: '비즈니스의 품격을 갖춘 대표 이그제큐티브 세단.',
    deliveryLeadDays: 3,
    minDriverAge: 26,
    images: [IMG('benz-e300-1'), IMG('benz-e300-2'), IMG('benz-e300-3')],
  },
  {
    id: 'bmw-520i',
    brand: 'BMW',
    brandKo: 'BMW',
    model: '5시리즈 520i M 스포츠',
    shortName: '520i M 스포츠',
    category: '세단',
    fuel: '가솔린',
    year: 2024,
    km: 11200,
    monthly: 145,
    isNew: true,
    recommended: 3,
    seats: 5,
    color: '블랙 사파이어',
    engine: '2.0L 트윈파워 터보 가솔린 + 48V · 8단 자동',
    tagline: '스포티한 주행 감각과 넉넉한 실내를 갖춘 프리미엄 세단.',
    deliveryLeadDays: 3,
    minDriverAge: 26,
    images: [IMG('bmw-520i-1'), IMG('bmw-520i-2'), IMG('bmw-520i-3')],
  },
  {
    id: 'tesla-model-3-highland',
    brand: 'Tesla',
    brandKo: '테슬라',
    model: 'Model 3 하이랜드 롱레인지',
    shortName: 'Model 3 하이랜드',
    category: '세단',
    fuel: 'EV',
    year: 2024,
    km: 14800,
    monthly: 119,
    isNew: true,
    recommended: 5,
    seats: 5,
    color: '울트라 레드',
    engine: '롱레인지 듀얼모터 AWD · 1회 충전 629km',
    tagline: '조용하고 빠른 전기 세단. 월 119만 원부터 시작하는 전동화.',
    deliveryLeadDays: 3,
    minDriverAge: 26,
    images: [IMG('tesla-model-3-highland-1'), IMG('tesla-model-3-highland-2')],
  },
  {
    id: 'benz-eqb300',
    brand: 'Mercedes-Benz',
    brandKo: '벤츠',
    model: 'EQB 300 4MATIC',
    shortName: 'EQB 300 4MATIC',
    category: 'SUV',
    fuel: 'EV',
    year: 2024,
    km: 7800,
    monthly: 129,
    isNew: true,
    recommended: 6,
    seats: 5,
    color: '폴라 화이트',
    engine: '듀얼모터 4MATIC · 1회 충전 400km · 7인승 옵션',
    tagline: '가족을 위한 넉넉한 실내와 정숙성. 전기로 달리는 메르세데스 SUV.',
    deliveryLeadDays: 4,
    minDriverAge: 26,
    images: [IMG('benz-eqb300-1'), IMG('benz-eqb300-2')],
  },
  {
    id: 'benz-glc300',
    brand: 'Mercedes-Benz',
    brandKo: '벤츠',
    model: 'GLC 300 4MATIC',
    shortName: 'GLC 300 4MATIC',
    category: 'SUV',
    fuel: '가솔린',
    year: 2023,
    km: 16200,
    monthly: 149,
    isNew: false,
    recommended: 7,
    seats: 5,
    color: '하이테크 실버',
    engine: '2.0L 터보 가솔린 + 48V 마일드 하이브리드 · 4MATIC',
    tagline: '도심과 여행지 모두 어울리는 프리미엄 미드사이즈 SUV.',
    deliveryLeadDays: 5,
    minDriverAge: 26,
    images: [IMG('benz-glc300-1'), IMG('benz-glc300-2')],
  },
  {
    id: 'tesla-model-y-lr-2023',
    brand: 'Tesla',
    brandKo: '테슬라',
    model: 'Model Y 롱레인지 (2023)',
    shortName: 'Model Y 롱레인지',
    category: 'SUV',
    fuel: 'EV',
    year: 2023,
    km: 21300,
    monthly: 123,
    isNew: false,
    recommended: 8,
    seats: 5,
    color: '솔리드 블랙',
    engine: '롱레인지 듀얼모터 AWD · 1회 충전 511km',
    tagline: '검증된 전기 SUV의 정석. 합리적인 월 구독료.',
    deliveryLeadDays: 5,
    minDriverAge: 26,
    images: [IMG('tesla-model-y-lr-2023-1'), IMG('tesla-model-y-lr-2023-2')],
  },
  {
    id: 'volvo-xc60',
    brand: 'Volvo',
    brandKo: '볼보',
    model: 'XC60 B5 인스크립션',
    shortName: 'XC60 B5',
    category: 'SUV',
    fuel: '가솔린',
    year: 2023,
    km: 18100,
    monthly: 125,
    isNew: false,
    recommended: 9,
    seats: 5,
    color: '데님 블루',
    engine: '2.0L 터보 가솔린 + 48V 마일드 하이브리드 · AWD',
    tagline: '북유럽 감성의 안전한 SUV. 편안함을 가장 잘 아는 차.',
    deliveryLeadDays: 4,
    minDriverAge: 26,
    images: [IMG('volvo-xc60-1'), IMG('volvo-xc60-2')],
  },
  {
    id: 'bmw-x4',
    brand: 'BMW',
    brandKo: 'BMW',
    model: 'X4 xDrive30i M 스포츠',
    shortName: 'X4 xDrive30i',
    category: 'SUV',
    fuel: '가솔린',
    year: 2022,
    km: 34900,
    monthly: 129,
    isNew: false,
    recommended: 10,
    seats: 5,
    color: '소피스토 그레이',
    engine: '2.0L 트윈파워 터보 가솔린 · xDrive 상시사륜',
    tagline: '쿠페 실루엣을 가진 SUV. 개성 있는 스타일을 원한다면.',
    deliveryLeadDays: 5,
    minDriverAge: 26,
    images: [IMG('bmw-x4-1'), IMG('bmw-x4-2')],
  },
  {
    id: 'benz-c200',
    brand: 'Mercedes-Benz',
    brandKo: '벤츠',
    model: 'C 200 아방가르드',
    shortName: 'C 200 아방가르드',
    category: '세단',
    fuel: '가솔린',
    year: 2023,
    km: 19500,
    monthly: 119,
    isNew: false,
    recommended: 11,
    seats: 5,
    color: '폴라 화이트',
    engine: '2.0L 터보 가솔린 + 48V 마일드 하이브리드',
    tagline: '첫 프리미엄 세단으로 좋은 선택. 세련된 디자인과 안정된 승차감.',
    deliveryLeadDays: 5,
    minDriverAge: 26,
    images: [IMG('benz-c200-1'), IMG('benz-c200-2')],
  },
  {
    id: 'bmw-320i',
    brand: 'BMW',
    brandKo: 'BMW',
    model: '3시리즈 320i M 스포츠',
    shortName: '320i M 스포츠',
    category: '세단',
    fuel: '가솔린',
    year: 2023,
    km: 22700,
    monthly: 115,
    isNew: false,
    recommended: 12,
    seats: 5,
    color: '포티마오 블루',
    engine: '2.0L 트윈파워 터보 가솔린 · 8단 자동',
    tagline: '운전이 즐거운 스포츠 세단의 기준.',
    deliveryLeadDays: 4,
    minDriverAge: 26,
    images: [IMG('bmw-320i-1'), IMG('bmw-320i-2')],
  },
  {
    id: 'tesla-model-3-performance',
    brand: 'Tesla',
    brandKo: '테슬라',
    model: 'Model 3 퍼포먼스',
    shortName: 'Model 3 퍼포먼스',
    category: '세단',
    fuel: 'EV',
    year: 2023,
    km: 18600,
    monthly: 125,
    isNew: false,
    recommended: 13,
    seats: 5,
    color: '펄 화이트',
    engine: '듀얼모터 AWD · 0→100km/h 3.3초 · 1회 충전 507km',
    tagline: '패밀리 세단이면서 슈퍼카급 가속. 가끔은 짜릿하게.',
    deliveryLeadDays: 5,
    minDriverAge: 26,
    images: [IMG('tesla-model-3-performance-1'), IMG('tesla-model-3-performance-2')],
  },
  {
    id: 'porsche-macan',
    brand: 'Porsche',
    brandKo: '포르쉐',
    model: '마칸 2.0',
    shortName: '마칸 2.0',
    category: 'SUV',
    fuel: '가솔린',
    year: 2022,
    km: 29800,
    monthly: 169,
    isNew: false,
    recommended: 14,
    seats: 5,
    color: '크레용 그레이',
    engine: '2.0L 터보 가솔린 · 7단 PDK · AWD',
    tagline: 'SUV의 실용성에 포르쉐의 주행 감각을 담은 차.',
    deliveryLeadDays: 7,
    minDriverAge: 30,
    images: [IMG('porsche-macan-1'), IMG('porsche-macan-2')],
  },
  {
    id: 'tesla-model-y-rwd',
    brand: 'Tesla',
    brandKo: '테슬라',
    model: 'Model Y RWD',
    shortName: 'Model Y RWD',
    category: 'SUV',
    fuel: 'EV',
    year: 2023,
    km: 32400,
    monthly: 119,
    isNew: false,
    recommended: 15,
    seats: 5,
    color: '미드나이트 실버',
    engine: '후륜구동 싱글모터 · 1회 충전 455km',
    tagline: '월 119만 원부터 시작하는 전기 SUV. 부담 없이 전동화 첫걸음.',
    deliveryLeadDays: 5,
    minDriverAge: 26,
    images: [IMG('tesla-model-y-rwd-1'), IMG('tesla-model-y-rwd-2')],
  },
]

export const HERO_IDS = ['tesla-model-y-juniper', 'benz-e300', 'bmw-520i']

// 전 14대 차량 주행 영상 (AI 생성 4~5초 · 16:9 · 음소거 루프 재생 · 고화질 720p H.264)
// - 일반 웹(dist에 .mp4 존재): HEAD 요청이 200이면 <video>로 .mp4 고화질 재생
// - 미니앱(.mp4 업로드 불가): 같은 경로의 경량 .gif(480px · 팔레트 64색 · bayer2 디더)로 자동 대체
export const CAR_VIDEOS = {
  'tesla-model-y-juniper': './videos/hero-model-y.mp4',
  'benz-e300': './videos/hero-sedan.mp4',
  'bmw-520i': './videos/hero-sedan-2.mp4',
  'tesla-model-3-highland': './videos/tesla-model-3-highland.mp4',
  'benz-eqb300': './videos/benz-eqb300.mp4',
  'benz-glc300': './videos/benz-glc300.mp4',
  'tesla-model-y-lr-2023': './videos/tesla-model-y-lr-2023.mp4',
  'volvo-xc60': './videos/volvo-xc60.mp4',
  'bmw-x4': './videos/bmw-x4.mp4',
  'benz-c200': './videos/benz-c200.mp4',
  'bmw-320i': './videos/bmw-320i.mp4',
  'tesla-model-3-performance': './videos/tesla-model-3-performance.mp4',
  'porsche-macan': './videos/porsche-macan.mp4',
  'tesla-model-y-rwd': './videos/tesla-model-y-rwd.mp4',
}

// 히어로 슬라이드 배경 주행 영상 (대표 3종 — CAR_VIDEOS에서 참조)
export const HERO_VIDEOS = {
  'tesla-model-y-juniper': CAR_VIDEOS['tesla-model-y-juniper'],
  'benz-e300': CAR_VIDEOS['benz-e300'],
  'bmw-520i': CAR_VIDEOS['bmw-520i'],
}

export const HERO_COPY = {
  'tesla-model-y-juniper': {
    kicker: '2025년형 · 신규 입고',
    headline: ['플릿에 바로 투입하는', 'Model Y 주니퍼'],
    sub: '세금계산서 100% 발행·주행거리 무제한·전용 매니저 탁송. 법인·개인사업자 모두 같은 조건으로 플릿에 바로 투입할 수 있습니다.',
  },
  'benz-e300': {
    kicker: '2024년형 · 신규 입고',
    headline: ['임원의 이동을 위한', 'E 300 4MATIC'],
    sub: '자동차세·정비·소모품까지 한 계약으로. 3개월 이후에는 위약금 없이 다른 차량으로 교체할 수 있는 임원 세단입니다.',
  },
  'bmw-520i': {
    kicker: '2024년형 · 신규 입고',
    headline: ['도심 비즈니스의 기준', '520i M 스포츠'],
    sub: '보증금 1개월·수도권 무료 탁송. 계약 전 실차 상태 점검표를 제공하고, 법인 비용처리와 세금계산서 발행을 함께 안내합니다.',
  },
}

export const BRANDS = ['Tesla', 'Mercedes-Benz', 'BMW', 'Volvo', 'Porsche']

export const BRAND_KO = {
  Tesla: '테슬라',
  'Mercedes-Benz': '벤츠',
  BMW: 'BMW',
  Volvo: '볼보',
  Porsche: '포르쉐',
}

export const PRICE_RANGES = [
  { key: 'all', label: '전체', min: 0, max: Infinity },
  { key: 'under120', label: '120만 원 미만', min: 0, max: 120 },
  { key: '120to130', label: '120~130만 원', min: 120, max: 130 },
  { key: '130to150', label: '130~150만 원', min: 130, max: 150 },
  { key: 'over150', label: '150만 원 이상', min: 150, max: Infinity },
]

export const CATEGORY_CHIPS = [
  { key: 'all', label: '전체' },
  { key: 'new', label: '새로 입고' },
  { key: 'ev', label: '전기차(EV)' },
  { key: 'suv', label: 'SUV' },
  { key: 'sedan', label: '세단' },
]

export const SORT_OPTIONS = [
  { key: 'recommend', label: '추천순' },
  { key: 'price-asc', label: '낮은 가격순' },
  { key: 'price-desc', label: '높은 가격순' },
  { key: 'km-asc', label: '짧은 주행거리순' },
]

// 도입 사례(Fleet case notes) — 일반 B2C 후기가 아닌 법인·개인사업자·프로젝트 팀의 B2B 운영 기록.
// 업종/역할 배지 · 이용 차종 · 이용 기간/월 주행거리 · 도입 배경/운영 효과 · 핵심 포인트 태그를 함께 담습니다.
export const REVIEW_SUMMARY = {
  score: 4.8,
  count: 1284,
  label: '도입 사례 만족도',
  stats: [
    {
      value: '96',
      unit: '%',
      label: '재계약 · 연장 비율',
      desc: '3개월 이후 계약을 이어가거나 차종을 교체한 비율',
    },
    {
      value: '82',
      unit: '%',
      label: '법인 · 사업자 비중',
      desc: '법인 58% · 개인사업자 24% · 임원·전문직 18%',
    },
    {
      value: '41',
      unit: '%',
      label: '월 3,000km 이상 운영',
      desc: '주행거리 무제한을 도입 사유 1순위로 선택',
    },
  ],
}

export const REVIEWS = [
  {
    id: 'r1',
    caseNo: '01',
    badge: '프로젝트 법인',
    author: '건축설계 법인 · 박○○ 대표',
    car: 'Tesla Model Y 주니퍼',
    term: '12개월',
    mileage: '월 3,500km+',
    rating: 5,
    date: '2026.11.28',
    headline: '월 3,500km를 넘게 타도 초과 요금 0원 — 지방 현장 출장 정산이 깔끔해졌습니다',
    background:
      '전국 현장 출장이 잦아 월 평균 3,500km 이상 주행. 기존 렌터카는 km 초과 요금이 매달 30만 원 넘게 붙었습니다.',
    effect:
      '주행거리 무제한이라 초과 요금 0원. 세금계산서가 매월 자동 발행되고, 정기점검 일정도 전용 매니저가 잡아 줍니다.',
    tags: ['주행거리 무제한', '세금계산서 100%', '현장 출장'],
  },
  {
    id: 'r2',
    caseNo: '02',
    badge: '스타트업 · 임원 의전',
    author: 'IT 스타트업 경영지원팀 · 김○○ 이사',
    car: 'BMW 520i M 스포츠',
    term: '3개월',
    mileage: '월 1,800km',
    rating: 5,
    date: '2026.11.12',
    headline: '초기 자산 없이 임원 의전 세단 — 세금계산서 100% 비용처리, 3개월 뒤 다른 차종으로 교체',
    background:
      '투자 유치 직후라 차량 구매로 초기 자본을 묶기 부담스러웠고, 대표·임원 의전용 세단이 필요했습니다.',
    effect:
      '보증금 1개월분(145만 원)만으로 도입. 월 구독료 전액을 세금계산서로 처리하고, 3개월 뒤 E 300으로 교체를 예약했습니다.',
    tags: ['초기 자산 0', '세금계산서 100%', '3개월 차종 교체'],
  },
  {
    id: 'r3',
    caseNo: '03',
    badge: '개인사업자',
    author: '브랜드 디자인 스튜디오 · 이○○ 대표',
    car: 'Volvo XC60 B5',
    term: '6개월',
    mileage: '월 2,200km',
    rating: 5,
    date: '2026.10.30',
    headline: '장기렌트 36~48개월이 부담스러워 — 보증금 1개월분, 3개월 단위로 유연하게 운용',
    background:
      '수주 변동이 큰 사업이라 36~48개월 장기렌트 약정과 중도 해지 위약금이 부담이었습니다.',
    effect:
      '보증금 1개월분만 넣고 3개월 단위로 연장·교체. 이번 분기는 XC60을 연장했고, 다음 분기에는 마칸 교체를 검토 중입니다.',
    tags: ['보증금 1개월분', '3개월 단위 운용', '중도 위약금 0'],
  },
  {
    id: 'r4',
    caseNo: '04',
    badge: '영업 · 외근 플릿',
    author: '제조업 영업본부 · 최○○ 팀장',
    car: 'Tesla Model 3 하이랜드',
    term: '12개월',
    mileage: '월 2,800km',
    rating: 5,
    date: '2026.10.18',
    headline: '매니저가 사무실 주차장까지 직접 탁송 — 법인 임직원 한정 특약을 그대로 적용했습니다',
    background:
      '지방 영업 거점에 차량 2대를 옮겨야 했는데, 기존 탁송은 비용과 보험 세팅이 번거로웠습니다.',
    effect:
      '전용 매니저가 원하는 날짜에 사무실 주차장으로 무료 탁송. 보험은 법인이 직접 가입해 임직원 한정 특약을 그대로 적용, 보험료를 아꼈습니다.',
    tags: ['수도권 무료 탁송', '보험 직접 가입', '법인 임직원 특약'],
  },
  {
    id: 'r5',
    caseNo: '05',
    badge: '전문직',
    author: '법무법인 · 윤○○ 파트너 변호사',
    car: 'Porsche 마칸 2.0',
    term: '3개월',
    mileage: '월 1,200km',
    rating: 4,
    date: '2026.09.21',
    headline: '의뢰인 미팅 의전용 — 3개월 단위로 차종을 바꿔 시승하듯 운용합니다',
    background:
      '의뢰인과 사건 성격에 따라 차량 이미지가 중요해, 한 차종을 오래 타는 게 부담스러웠습니다.',
    effect:
      '보증금 1개월분으로 마칸 2.0을 3개월 운영. 미팅이 몰리는 분기에만 쓰고, 다음 계약에서는 E 300으로 바꿔 탑니다.',
    tags: ['보증금 1개월분', '3개월 교체', '의전 차량'],
  },
  {
    id: 'r6',
    caseNo: '06',
    badge: '스타트업 · 프로젝트 팀',
    author: '커머스 스타트업 운영팀 · 송○○ 팀장',
    car: 'Mercedes-Benz GLC 300 4MATIC',
    term: '6개월',
    mileage: '월 2,100km',
    rating: 5,
    date: '2026.09.09',
    headline: '프로젝트 기간 6개월만 — 끝나는 달에 맞춰 반납까지 깔끔하게 마무리',
    background:
      '신규 프로젝트로 파트너사 미팅과 지방 출장이 늘어 차량 1대가 추가로 필요했지만, 정식 리스는 48개월 약정이었습니다.',
    effect:
      '필요한 6개월만 계약하고 3개월 이후 위약금 없는 조건을 확인해 프로젝트 종료 달에 반납 예약. 6개월치 세금계산서 모두 비용처리했습니다.',
    tags: ['6개월 기간 선택', '위약금 0 반납', '세금계산서 100%'],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: '차량 · 기간 선택',
    desc: '플릿에 투입할 차량과 이용 기간(3~36개월)을 고르고 온라인 신청서를 남깁니다.',
  },
  {
    step: '02',
    title: '전용 매니저 배정',
    desc: '영업일 1일 내 전용 매니저가 배정되어 요금·세금계산서·제출 서류를 한 번에 안내합니다.',
  },
  {
    step: '03',
    title: '계약 · 세금계산서',
    desc: '전자계약 서명 후 보증금(1개월분)과 첫 달 구독료를 결제하고 세금계산서를 발행합니다.',
  },
  {
    step: '04',
    title: '차량 준비 · 점검표',
    desc: '세차·점검을 마친 차량의 실차 상태 점검표를 공유하고 보험 가입을 안내합니다.',
  },
  {
    step: '05',
    title: '전용 매니저 탁송',
    desc: '수도권은 원하는 날짜에 무료 탁송. 인수 시 차량 상태를 함께 확인합니다.',
  },
  {
    step: '06',
    title: '반납 · 교체',
    desc: '3개월 이후에는 위약금 없이 언제든 반납하거나 다른 차량으로 교체할 수 있습니다.',
  },
]

export const FAQS = [
  {
    q: '세금계산서 발행과 법인 비용처리가 되나요?',
    a: '네. 법인사업자와 개인사업자 모두 매월 구독료에 대한 세금계산서를 100% 발행합니다. 차량 성격과 업종에 따른 비용처리 기준은 전용 매니저가 상담 과정에서 안내해 드립니다.',
  },
  {
    q: '주행거리 제한이 정말 없나요?',
    a: '네. MY GARAGE 구독은 모든 차량 월 주행거리 무제한입니다. 다른 구독 서비스는 보통 월 1,000~2,000km 한도를 두고 초과분에 km당 100~300원을 받지만, 저희는 초과 요금이 없습니다.',
  },
  {
    q: '3개월 이후 자유 반납은 어떻게 되나요?',
    a: '최소 이용 기간은 3개월이며, 3개월이 지나면 위약금 없이 언제든 반납을 신청할 수 있습니다. 반납일 기준으로 한 달 전에 예약하면 원하는 날짜에 수거해 드립니다.',
  },
  {
    q: '보증금은 얼마인가요?',
    a: '보증금은 월 구독료 1개월분입니다. 차량 인수 전에 납부하고, 반납 후 차량 상태 확인을 거쳐 정산 · 환급해 드립니다.',
  },
  {
    q: '배송비는 얼마인가요?',
    a: '수도권(서울 · 경기 · 인천)은 무료 배송입니다. 그 외 지방은 배송 지역에 따라 상담 후 협의합니다.',
  },
  {
    q: '보험과 사고 처리는 어떻게 되나요?',
    a: '종합보험(자차 · 대인 · 대물 · 자손)은 고객님이 직접 가입하시며, 월 구독료에 보험료는 포함되지 않습니다. 운전자 연령 조건(차량별 만 26세 또는 만 30세 이상)과 자기부담금은 차량마다 다르며, 사고 시 매니저가 수리와 대차를 안내해 드립니다.',
  },
  {
    q: '자동차세 · 정기점검 · 소모품은 누가 부담하나요?',
    a: '자동차세, 정기점검, 소모품 교체, 고장 수리, 정비 공임이 모두 구독료에 포함됩니다. 이용자가 따로 챙길 유지비는 연료(또는 충전) 비용뿐입니다.',
  },
  {
    q: '이용 중에 다른 차로 바꿀 수 있나요?',
    a: '3개월 이후에는 언제든 다른 차량으로 교체할 수 있습니다. 남은 기간과 요금 차이는 상담을 통해 정산해 드립니다.',
  },
  {
    q: '신청하면 언제 연락이 오나요?',
    a: '영업일 기준 1일 이내에 담당 매니저가 등록하신 휴대폰 번호로 연락드립니다.',
  },
]

export const DETAIL_FAQS = [
  {
    q: '이 차량은 언제 받을 수 있나요?',
    a: '결제 완료 후 영업일 기준 3~7일 내에 원하는 날짜로 배송됩니다. 상세 페이지 하단에 표시된 배송 시작일부터 지정할 수 있으며, 배송 날짜는 신청서에서 변경할 수 있습니다.',
  },
  {
    q: '표시된 사진과 실제 차량이 같나요?',
    a: '1차 프로토타입에 들어간 차량 이미지는 이해를 돕기 위한 AI 생성 예시 이미지입니다. 실제 차량의 연식 · 주행거리 · 색상 · 옵션은 상담 시 확정되며, 계약 전 실차 사진과 상태 점검표를 제공합니다.',
  },
  {
    q: '주행거리를 많이 뛰면 추가 요금이 있나요?',
    a: '없습니다. MY GARAGE의 모든 구독 차량은 월 주행거리 무제한이며, 초과 요금을 받지 않습니다. 상세 페이지의 주행거리 계산기에서 타사 구독과의 차이를 직접 비교해 보세요.',
  },
  {
    q: '3개월 이후 반납하면 위약금이 있나요?',
    a: '없습니다. 최소 이용 기간 3개월을 채우면 이후 반납 시점과 관계없이 위약금 없이 반납할 수 있고, 보증금은 차량 상태 확인 후 정산됩니다.',
  },
  {
    q: '운전자 연령 조건이나 보험 조건이 있나요?',
    a: '종합보험(자차 · 대인 · 대물 · 자손)은 고객님이 직접 가입하시며, 월 구독료에 보험료는 포함되지 않습니다. 운전자 연령은 차량에 따라 만 26세 이상 또는 만 30세 이상이며, 자기부담금은 30만 원입니다.',
  },
]

export const CONDITION_ROWS = [
  {
    key: 'term',
    label: '이용 기간',
    value: '3 / 6 / 12 / 24 / 36개월 중 선택',
    note: '3개월 이후 위약금 없는 자유 반납',
    icon: 'calendar',
  },
  {
    key: 'deliveryDate',
    label: '배송 가능일',
    dynamic: true,
    icon: 'truck',
  },
  {
    key: 'deliveryArea',
    label: '배송 지역 · 배송비',
    value: '수도권(서울 · 경기 · 인천) 무료 배송',
    note: '지방은 상담 후 협의',
    icon: 'pin',
  },
  {
    key: 'mileage',
    label: '주행거리 제한',
    value: '월 주행거리 무제한',
    note: '초과 요금 0원 · 전 구간 동일',
    icon: 'gauge',
  },
  {
    key: 'deposit',
    label: '보증금',
    dynamic: true,
    icon: 'wallet',
  },
  {
    key: 'insurance',
    label: '보험 조건',
    dynamic: true,
    icon: 'shield',
  },
]

export const COST_ROWS = [
  { item: '자동차세', direct: '연 40만 원대', note: '차량별 상이', included: true },
  { item: '정기점검', direct: '연 20~30만 원', note: '주행거리별 1~2회', included: true },
  { item: '소모품 교체', direct: '연 40~60만 원', note: '타이어 · 브레이크 · 와이퍼', included: true },
  { item: '고장 수리', direct: '건당 30만 원~', note: '보증 기간 이후', included: true },
  { item: '정비 공임', direct: '별도 부담', note: '정비소 공임표 기준', included: true },
  { item: '보험료', direct: '연 120~200만 원', note: '고객 직접 가입(별도) · 운전자 이력에 따라 상이', included: false },
  { item: '배송비', direct: '별도 부담', note: '지역별 상이', included: true },
  { item: '주행거리 초과 요금', direct: '1km당 100~300원', note: '타사 구독 기준', included: true },
]
