import type { Notice } from '../../types/notice'

/**
 * 예시 데이터. spot-be programs.csv(2026-12-03 수집)에서 경우별로 고른 공지를
 * npm run data와 같은 변환을 거쳐 옮겼다. 테스트와 화면 확인에 쓴다.
 */
export const MOCK_BASE_DATE = '2026-12-03'

export const mockNotices: Notice[] = [
  {
    id: '1c91e350a3',
    title: '[교육][KT그룹] AX전략 기획 및 멀티 에이전트 서비스 개발 과정',
    categories: [],
    postedAt: '2026-11-18',
    source: {
      name: '진로취업처 외부활동',
      url: 'https://job.skuniv.ac.kr/external-event/12204/',
    },
    scope: 'campus',
    info: {
      target: {
        status: 'provided',
        value:
          'AI 분야 취업·창업을 희망하는 서경대학교 재학생, 졸업예정자 및 졸업생 중 모집공고의 지원 자격을 충족하는 분',
        detail: '졸업예정자, 재학생, 졸업생',
        location: 'body',
      },
      period: {
        status: 'provided',
        location: 'body',
        start: '2026-11-02',
        deadline: {
          kind: 'date',
          at: '2026-12-06',
        },
      },
    },
    operation: {
      start: '2026-12-14',
      end: '2027-02-25',
    },
    contact: '교육 문의 및 지원 인내 / 문의 1屋“ 시DX',
  },
  {
    id: '3247eaa0e8',
    title: '[대플] 2026학년도 동계 서경대학교 GTQ 2급 교육 모집 안내',
    categories: [],
    postedAt: '2026-11-23',
    source: {
      name: '학교 홈페이지',
      url: 'https://www.skuniv.ac.kr/notice/68242?page_number=4',
    },
    scope: 'campus',
    info: {
      target: {
        status: 'provided',
        value: '서경대 재학생 및 졸업생 / 최대 50명',
        detail: '재학생, 졸업생',
        location: 'body',
      },
      period: {
        status: 'provided',
        location: 'body',
        start: '2026-11-23',
        deadline: {
          kind: 'date',
          at: '2026-12-28',
        },
      },
    },
    operation: {
      start: '2027-01-04',
      end: '2027-01-08',
    },
  },
  {
    id: '5044253345',
    title: '[교육][SBA] 서울시 청년취업사관학교(SeSAC) 새싹 강서캠퍼스 9기 교육생 모집',
    categories: [],
    postedAt: '2026-11-26',
    source: {
      name: '진로취업처 외부활동',
      url: 'https://job.skuniv.ac.kr/external-event/12399/',
    },
    scope: 'external',
    info: {
      target: {
        status: 'provided',
        value: '서울 시민 및 서울 거소자로서 AI 관련 분야 취업을 희망하는 분',
        detail: '일반',
        location: 'body',
      },
      period: {
        status: 'provided',
        location: 'body',
        deadline: {
          kind: 'date',
          at: '2026-12-13',
        },
      },
    },
    operation: {
      start: '2026-12-21',
      end: '2027-03-26',
    },
    contact: '02-305-5004 / join@ducogen.net',
  },
  {
    id: '41e87d2973',
    title: '2026학년도 진로취업처 대학일자리플러스본부 수기공모전',
    categories: [],
    postedAt: '2026-10-26',
    source: {
      name: '진로취업처',
      url: 'https://job.skuniv.ac.kr/notice/11589/',
    },
    scope: 'mixed',
    info: {
      target: {
        status: 'provided',
        value: '서경대학교 재학생 및 졸업생, 지역청년',
        detail: '재학생, 졸업생, 청년',
        location: 'body',
      },
      period: {
        status: 'provided',
        location: 'body',
        start: '2026-11-09',
        deadline: {
          kind: 'date',
          at: '2027-01-24',
        },
      },
    },
    otherUrls: ['https://www.skuniv.ac.kr/notice/67731?page_number=10'],
    contact: 'ß문의: 02-940-2974 (서경대 진로취업처) / cronism@skuniv.ac.kr',
    attachments: [
      {
        name: '🌐 서식:[붙임] 2026_진로취업처 수기공모전_신청서식',
        url: 'https://job.skuniv.ac.kr/wp-content/uploads/2026/10/붙임-2026_진로취업처-수기공모전_신청서식.hwp',
      },
    ],
  },
  {
    id: 'fde2c42f51',
    title: '「DRIVE in TOKUSHIMA」 영상 공모전 실시요강',
    categories: [],
    postedAt: '2026-11-03',
    source: {
      name: '학교 홈페이지',
      url: 'https://www.skuniv.ac.kr/notice/67954?page_number=7',
    },
    scope: null,
    info: {
      target: {
        status: 'provided',
        value:
          '(1팀) 상장 및 도쿠시마현 특산품 (수상작은 도쿠시마현 공식 홍보 영상으로 활용할 예정)',
        location: 'body',
      },
      period: {
        status: 'provided',
        location: 'body',
        deadline: {
          kind: 'date',
          at: '2026-12-15',
        },
      },
    },
    attachments: [
      {
        name: '모집 포스터 (A 비율) (1).pdf',
        url: 'https://www.skuniv.ac.kr/index.php?download_original=1&file_path=2026/11/c519e6cf-918e-477b-8033-724f0b1e733c.pdf',
      },
    ],
  },
  {
    id: 'f74abf14b7',
    title: '[교육][SBA]청년취업사관학교 새싹(SeSAC) 성북 6기 - AI 콘마 크리에이터 캠프 과정',
    categories: [],
    postedAt: '2026-11-26',
    source: {
      name: '진로취업처 외부활동',
      url: 'https://job.skuniv.ac.kr/external-event/12404/',
    },
    scope: null,
    info: {
      target: {
        status: 'unverified',
      },
      period: {
        status: 'provided',
        location: 'image',
        detail: 'OCR(추정): 크리에이티 램프 ~ 2026.12.13.(금) 모집 0 0',
        deadline: {
          kind: 'uncertain',
          at: '2026-12-13',
          reasons: ['마감일 추정'],
        },
      },
    },
    contact: '문의처 / 02-2152-5324 / open@exc.co.kr',
  },
  {
    id: '574f39b275',
    title: '[교육][SK쉴더스] (채용연계형) 클라우드 기반 스마트 융합보안 양성과정 37기',
    categories: [],
    postedAt: '2026-11-20',
    source: {
      name: '진로취업처 외부활동',
      url: 'https://job.skuniv.ac.kr/external-event/12264/',
    },
    scope: null,
    info: {
      target: {
        status: 'unverified',
      },
      period: {
        status: 'provided',
        location: 'image',
        detail:
          'OCR(추정): 국내 정보보안 업계 1위 SK쉴더스 주도의 채용연계형 양성과정 교육생 모집 ~2026.12.20(일)',
        deadline: {
          kind: 'uncertain',
          at: '2026-12-20',
          reasons: ['마감일 추정'],
        },
      },
    },
    contact: '교육문의',
  },
  {
    id: '03ccb702a5',
    title: "'서경 Mind Keeper 생명지기'",
    categories: [],
    postedAt: null,
    source: {
      name: '비교과 포털',
      url: 'https://sportal.skuniv.ac.kr/education/UEM_03001_S_PA?dialog=UEM_02001_D_P&UUID=409ed1ae-ea9e-4914-bd6f-6af961f3ba09',
    },
    scope: 'campus',
    info: {
      target: {
        status: 'provided',
        value: '전체 학년, 공통학과',
        location: 'portal',
      },
      period: {
        status: 'provided',
        location: 'portal',
        start: '2026-03-16',
        deadline: {
          kind: 'date',
          at: '2026-12-31',
        },
      },
    },
    operation: {
      start: '2026-03-16',
      end: '2026-12-31',
      time: '2회 4 시간',
    },
    contact: '02-940-7066',
    portal: {
      term: '2026 1학기',
      section: '01',
      capacity: '100',
      current: '19',
      minimum: '1',
      points: '4',
      kind: '일반역량 | 소모임',
      completion: '선택',
    },
  },
  {
    id: '5b0b56d3e5',
    title: '[FYP필수]SKU공연맛보기_허브_12.4.(금) 13:00',
    categories: [],
    postedAt: null,
    source: {
      name: '비교과 포털',
      url: 'https://sportal.skuniv.ac.kr/education/UEM_03001_S_PA?dialog=UEM_02001_D_P&UUID=e682a96e-3b8f-465f-b644-38043146d224',
    },
    scope: 'campus',
    info: {
      target: {
        status: 'provided',
        value: '1학년, 미래융합학부1, 미래융합학부2, 자유전공학부',
        location: 'portal',
      },
      period: {
        status: 'provided',
        location: 'portal',
        start: '2026-10-13',
        deadline: {
          kind: 'date',
          at: '2026-12-03',
        },
      },
    },
    restriction: {
      grades: [1],
      departments: ['미래융합학부1', '미래융합학부2', '자유전공학부'],
      text: '1학년 · 미래융합학부1, 미래융합학부2, 자유전공학부',
    },
    operation: {
      start: '2026-12-04',
      end: '2026-12-04',
      time: '1회 3 시간',
    },
    contact: '02-940-2905',
    portal: {
      term: '2026 2학기',
      section: '04',
      capacity: '150',
      current: '36',
      minimum: '10',
      points: 'FYP 5',
      kind: 'FYP | 체험활동',
      completion: '필수',
    },
  },
  {
    id: '75829eb2f6',
    title: '[학술정보관]2026년 12월 온라인 이용 교육 및 특강 안내',
    categories: [],
    postedAt: '2026-12-01',
    source: {
      name: '학교 홈페이지',
      url: 'https://www.skuniv.ac.kr/notice/68446',
    },
    scope: null,
    info: {
      target: {
        status: 'unverified',
      },
      period: {
        status: 'unverified',
        deadline: {
          kind: 'none',
        },
      },
    },
    seriesId: '75829eb2f6',
  },
  {
    id: '3fe0748a76',
    title: '「2027 과학기술문화 자문단」 대학생 과학기술 동아리 모집 안내',
    categories: [],
    postedAt: '2026-11-20',
    source: {
      name: '학교 홈페이지',
      url: 'https://www.skuniv.ac.kr/notice/68229?page_number=4',
    },
    scope: null,
    info: {
      target: {
        status: 'provided',
        value:
          '학교 측에서 공인된 대학내 과학기술 동아리 ※동아리 지도교수의 확인서 (자유형식)제출 필수',
        detail: '교직원',
        location: 'body',
      },
      period: {
        status: 'provided',
        location: 'body',
        start: '2026-11-16',
        deadline: {
          kind: 'date',
          at: '2026-11-30',
        },
      },
    },
    operation: {
      start: '2027-01-01',
      end: '2027-12-31',
    },
    attachments: [
      {
        name: '붙임1_2027 과학문화 자문단 모집 공고 및 신청서 양식.hwpx',
        url: 'https://www.skuniv.ac.kr/index.php?download_original=1&file_path=2026/11/8b4365e7-dd9b-4715-958a-6f8dd65816be.hwpx',
      },
      {
        name: '붙임2_2027 과학문화 자문단 모집 홍보이미지.jpg',
        url: 'https://www.skuniv.ac.kr/index.php?download_original=1&file_path=2026/11/554c2185-5fba-4c4b-bfb4-796627797e87-scaled.jpg',
      },
    ],
  },
  {
    id: '1a4908402a',
    title: '청야체전',
    categories: [],
    postedAt: null,
    source: {
      name: '비교과 포털',
      url: 'https://sportal.skuniv.ac.kr/education/UEM_03001_S_PA?dialog=UEM_02001_D_P&UUID=85939fb3-fed9-4d8b-b719-7df38a9c7f7b',
    },
    scope: 'campus',
    info: {
      target: {
        status: 'provided',
        value:
          '전체 학년, 도시공학과, 금융정보공학과, 토목건축공학과, 소프트웨어학과, 물류시스템공학과, 나노화학생명공학과, 전자컴퓨터공학과, 이공대학, 뷰티테라피 & 메이크업학과, 헤어디자인학과, 메이크업디자인학과, 코스메틱&뷰티테라피학과, 글로벌메이크업디자인학과, 글로벌뷰티테라피&코스메틱학과, 코스메틱뷰티매니지먼트학과, 미용예술대학, 아트앤테크놀로지학과, 스포츠앤테크…',
        location: 'portal',
      },
      period: {
        status: 'provided',
        location: 'portal',
        start: '2026-09-01',
        deadline: {
          kind: 'date',
          at: '2026-09-14',
        },
      },
    },
    restriction: {
      departments: [
        '도시공학과',
        '금융정보공학과',
        '토목건축공학과',
        '소프트웨어학과',
        '물류시스템공학과',
        '나노화학생명공학과',
        '전자컴퓨터공학과',
        '뷰티테라피 & 메이크업학과',
        '헤어디자인학과',
        '메이크업디자인학과',
        '코스메틱&뷰티테라피학과',
        '글로벌메이크업디자인학과',
        '글로벌뷰티테라피&코스메틱학과',
        '코스메틱뷰티매니지먼트학과',
        '아트앤테크놀로지학과',
        '스포츠앤테크놀로지학과',
        '군사학과',
        '공연예술학부',
        '음악학부',
        '실용음악학부',
        '무용예술학부',
        '디자인학부',
        '영화영상학과',
        '광고홍보영상학과',
        '광고홍보콘텐츠학과',
        '글로벌비즈니스어학부',
        '공공인재학부',
        '경영학부',
        '아동학과',
        '아동청소년학과',
        '관광비즈니스한국어학과',
        '미래융합학부1',
        '미래융합학부2',
        '자유전공학부',
      ],
      colleges: [
        '이공대학',
        '미용예술대학',
        '공연예술대학',
        '디자인&영상대학',
        '인문사회과학대학',
        '미래융합대학',
      ],
      text: '도시공학과, 금융정보공학과, 토목건축공학과 외 37곳',
    },
    operation: {
      start: '2026-09-15',
      end: '2026-09-18',
      time: '1회 10 시간',
    },
    contact: '02-940-7640',
    portal: {
      term: '2026 2학기',
      section: '01',
      capacity: '400',
      current: '213',
      minimum: '10',
      points: '3',
      kind: '기타 | 체험활동',
      completion: '선택',
    },
  },
  {
    id: 'fa2880de6c',
    title: '[대플]2026학년도 2학기 진로 키워드 경진대회 안내',
    categories: [],
    postedAt: '2026-10-15',
    source: {
      name: '학교 홈페이지',
      url: 'https://www.skuniv.ac.kr/notice/67565?page_number=12',
    },
    scope: 'mixed',
    info: {
      target: {
        status: 'provided',
        value: '서경대학교 재학생 및 졸업생, 지역청년(1인 참가)',
        detail: '재학생, 졸업생, 청년',
        location: 'body',
      },
      period: {
        status: 'provided',
        location: 'body',
        deadline: {
          kind: 'date',
          at: '2026-11-13',
        },
      },
    },
    otherUrls: ['https://job.skuniv.ac.kr/notice/10008/'],
    seriesId: 'fa2880de6c',
    contact:
      '9. 관련문의 : 유담관 9층 대학일자리플러스본부 내방 및 02-940-2975 / *문의사항: 서경대학교 진로취업치 대학일자리플러스본부 02-940-2975 / byeon@skuniv.ac.kr',
    attachments: [
      {
        name: '[대플] 2026-2 진로 키워드 경진대회 참가 신청서 및 동의서.hwp',
        url: 'https://www.skuniv.ac.kr/index.php?download_original=1&file_path=2026/10/5d1af2c3-6bef-4268-8f38-83526d9fc673.hwp',
      },
      {
        name: '[대플] 2026-2 진로 키워드 경진대회_진로 로드맵_이름.pptx',
        url: 'https://www.skuniv.ac.kr/index.php?download_original=1&file_path=2026/10/196a5b68-30db-4f5a-8574-1752a7f545e3.pptx',
      },
    ],
  },
  {
    id: '1ece2453c7',
    title: '[대플]2026학년도 1학기 진로 키워드 경진대회 안내',
    categories: [],
    postedAt: '2026-04-07',
    source: {
      name: '진로취업처',
      url: 'https://job.skuniv.ac.kr/notice/6959/',
    },
    scope: 'mixed',
    info: {
      target: {
        status: 'provided',
        value: '서경대학교 재학생 및 졸업생, 지역청년(1인 참가)',
        detail: '재학생, 졸업생, 청년',
        location: 'body',
      },
      period: {
        status: 'provided',
        location: 'body',
        deadline: {
          kind: 'date',
          at: '2026-05-15',
        },
      },
    },
    seriesId: 'fa2880de6c',
    contact:
      '9. 관련문의 / *문의사항: 서경대학교 진로취업처 대학일자리플러스본부 02-940-2975 / byeon@skuniv.ac.kr',
    attachments: [
      {
        name: '[대플] 2026-1 진로 키워드 경진대회 참가 신청서 및 동의서',
        url: 'https://job.skuniv.ac.kr/wp-content/uploads/2026/04/대플-2026-1-진로-키워드-경진대회-참가-신청서-및-동의서.hwp',
      },
    ],
  },
]
