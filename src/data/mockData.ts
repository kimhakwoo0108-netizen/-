import { Course, LearningRailPillar, LearningPoint, HumanBook, FaqItem, CategoryType, DistrictType } from '../types';

export const PILLARS_DATA: LearningRailPillar[] = [
  {
    id: 'delivery',
    iconName: 'Truck',
    categoryBadge: '맞춤형 교육',
    title: '찾아가는 배달강좌',
    subtitle: '언제 어디서나 원하는 강좌를 배달해 드립니다',
    description: '원하는 시간과 장소로 배움이 직접 찾아갑니다. 의왕시민 5인 이상이 모여 신청하면 전문 강사를 직접 무료 파견해 드립니다.',
    hashtags: ['#시간장소자율', '#5인이상모임', '#무료강사파견'],
    badgeColor: 'bg-blue-100 text-blue-700',
    bgColor: 'bg-blue-50/60',
    borderColor: 'border-blue-200',
    features: ['시민 5인 이상 모임 시 신청 가능', '원하는 장소(학습포인트, 자택, 커뮤니티룸) 지정', '강사비 의왕시 전액 지원 (재료비 별도)', '연간 최대 20시간 지원'],
    actionText: '배달강좌 신청 가이드',
    targetSection: '#delivery-guide'
  },
  {
    id: 'library',
    iconName: 'BookOpen',
    categoryBadge: '사람책 소통',
    title: '의왕 인생도서관',
    subtitle: '종이책 대신 삶의 지혜와 경험을 가진 사람을 대출하다',
    description: '책 대신 사람을 읽다! 다양한 전문 분야와 삶의 지혜를 가진 시민이 \'사람 책\'이 되어 생생한 경험과 진솔한 노하우를 나눕니다.',
    hashtags: ['#사람책', '#경험공유', '#지혜나눔'],
    badgeColor: 'bg-emerald-100 text-emerald-700',
    bgColor: 'bg-emerald-50/60',
    borderColor: 'border-emerald-200',
    features: ['다양한 직업·전문가·은퇴자 사람책 보유', '1:1 또는 3~5인 소그룹 대화형 멘토링', '청소년 진로, 창업, 은퇴 설계, 예술 등', '무료 대출(신청) 가능'],
    actionText: '사람책 탐색 및 대출',
    targetSection: '#human-books'
  },
  {
    id: 'point',
    iconName: 'Store',
    categoryBadge: '공유학습공간',
    title: '의왕학습포인트',
    subtitle: '우리 동네 카페, 공방, 작은도서관이 모두의 배움터로',
    description: '우리 동네 카페, 공방, 도서관이 배움터로 변신! 생활권 내 편안한 민간·공공 유휴 공간을 이웃과 함께하는 열린 학습공간으로 연결합니다.',
    hashtags: ['#동네카페', '#공유학습공간', '#5분생활배움터'],
    badgeColor: 'bg-amber-100 text-amber-700',
    bgColor: 'bg-amber-50/60',
    borderColor: 'border-amber-200',
    features: ['의왕시 전역 30+ 지정 학습포인트', '학습동아리 및 소모임 무료 공간 대관', 'Wi-Fi, 빔프로젝터, 냉난방 완비', '음료 할인 혜택 연계'],
    actionText: '내 주변 학습포인트 찾기',
    targetSection: '#learning-points'
  },
  {
    id: 'sharing',
    iconName: 'HeartHandshake',
    categoryBadge: '학습 선순환',
    title: '동네배움터 & 나눔',
    subtitle: '배움이 지역사회 재능기부와 문화 나눔으로 확장',
    description: '단순한 수강에서 끝나지 않고, 배운 역량을 재능기부, 지역 소외계층 봉사활동, 마을 축제 참여로 이어가 따뜻한 지역 공동체를 완성합니다.',
    hashtags: ['#재능기부', '#학습동아리', '#배움선순환'],
    badgeColor: 'bg-purple-100 text-purple-700',
    bgColor: 'bg-purple-50/60',
    borderColor: 'border-purple-200',
    features: ['우수 학습동아리 활동비 및 멘토링 지원', '지역 복지관 및 경로당 재능기부 매칭', '연말 의왕 평생학습 축제 성과 공유', '나눔 마일리지 적립 혜택'],
    actionText: '동아리 및 나눔 신청',
    targetSection: '#courses'
  }
];

export const COURSES_DATA: Course[] = [
  {
    id: 'c-01',
    title: '생성형 AI와 챗GPT로 시작하는 스마트 일상 & 업무 자동화',
    category: 'digital',
    categoryName: 'AI / 디지털 역량',
    district: '고천동',
    location: '의왕시 평생학습관 3층 정보화실',
    instructor: '김태현',
    instructorTitle: 'AI 에듀테크 전문강사',
    period: '2026.09.02 ~ 2026.10.21 (매주 화 14:00~16:00)',
    schedule: '화 14:00 ~ 16:00 (8회)',
    target: '의왕시민 누구나 (기초 컴퓨터 가능자)',
    capacity: 20,
    enrolled: 18,
    fee: 0,
    status: '마감임박',
    description: '챗GPT, 이미지 생성 AI, 스마트폰 AI 비서 앱을 실습하며 글쓰기, 여행계획, 번역, 업무 자동화 꿀팁을 습득하는 100% 실습형 강좌입니다.',
    tags: ['#ChatGPT', '#AI실습', '#스마트폰활용', '#무료수강'],
    badge: '인기강좌',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c-02',
    title: '[의왕시민대학] 백운호수 생태와 함께하는 힐링 보태니컬 수채화',
    category: 'arts',
    categoryName: '문화예술',
    district: '청계동',
    location: '포일 어울림센터 4층 배움터1',
    instructor: '이선영',
    instructorTitle: '한국보태니컬아트협회 초대작가',
    period: '2026.09.05 ~ 2026.11.28 (매주 금 10:00~12:00)',
    schedule: '금 10:00 ~ 12:00 (12회)',
    target: '성인 의왕시민',
    capacity: 15,
    enrolled: 15,
    fee: 30000,
    status: '대기접수',
    description: '의왕의 아름다운 백운호수와 청계산의 들꽃, 나뭇잎을 관찰하고 투명 수채화 기법으로 나만의 힐링 작품을 완성하는 예술 강좌입니다.',
    tags: ['#보태니컬아트', '#수채화', '#힐링미술', '#시민대학'],
    materialsFee: 25000,
    badge: '정원마감',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c-03',
    title: '신중년 5060 브런치 카페 바리스타 & 핸드드립 2급 자격과정',
    category: 'career',
    categoryName: '직업능력 / 자격증',
    district: '오전동',
    location: '의왕학습포인트 로스터리 카페 빈스',
    instructor: '박성호',
    instructorTitle: 'Q-Grader 국제커피감별사',
    period: '2026.09.08 ~ 2026.10.27 (매주 화,목 10:00~12:30)',
    schedule: '화, 목 10:00 ~ 12:30 (12회)',
    target: '만 50세 이상 의왕시민 (신중년 우선선발)',
    capacity: 12,
    enrolled: 7,
    fee: 40000,
    status: '접수중',
    description: '원두 선별부터 로스팅, 에스프레소 추출, 밀크 스티밍, 라떼아트 및 핸드드립 기초를 배우고 민간 바리스타 자격증 취득까지 연계합니다.',
    tags: ['#신중년', '#바리스타자격증', '#핸드드립', '#재취업지원'],
    materialsFee: 50000,
    badge: '자격증연계',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c-04',
    title: '[의왕학습레일] 철도박물관과 함께하는 우리 고장 의왕 인문학 기행',
    category: 'humanities',
    categoryName: '인문교양',
    district: '부곡동',
    location: '의왕부곡 작은도서관 & 야외 답사',
    instructor: '최정민',
    instructorTitle: '역사문화연구소 수석연구원',
    period: '2026.09.12 ~ 2026.10.17 (매주 토 10:00~12:00)',
    schedule: '토 10:00 ~ 12:00 (6회)',
    target: '의왕시민 가족 및 일반 성인',
    capacity: 25,
    enrolled: 14,
    fee: 0,
    status: '접수중',
    description: '철도 특구 의왕의 역사부터 모락산 전투, 백운호수의 유래, 옛 지명에 얽힌 인문학적 스토리를 탐구하고 직접 도보 답사를 떠납니다.',
    tags: ['#의왕역사', '#철도특구', '#인문학답사', '#가족체험'],
    badge: '무료강좌',
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c-05',
    title: '스마트폰으로 완성하는 숏폼 영상 제작 및 유튜브 기초',
    category: 'digital',
    categoryName: 'AI / 디지털 역량',
    district: '내손2동',
    location: '내손도서관 3층 다목적실',
    instructor: '정유진',
    instructorTitle: '미디어 크리에이터 강사',
    period: '2026.09.07 ~ 2026.10.26 (매주 월 14:00~16:00)',
    schedule: '월 14:00 ~ 16:00 (8회)',
    target: '성인 및 시니어',
    capacity: 18,
    enrolled: 11,
    fee: 0,
    status: '접수중',
    description: '캡컷(CapCut)과 비타(VITA) 앱을 활용하여 내 손안의 스마트폰으로 릴스, 쇼츠, 유튜브 브이로그를 기획하고 편집하는 실무형 강좌입니다.',
    tags: ['#영상편집', '#유튜브', '#스마트폰활용', '#캡컷'],
    badge: '인기',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c-06',
    title: '시니어 힐링 라인댄스 & 바른 체형 자세교정 스트레칭',
    category: 'senior',
    categoryName: '시니어 / 건강',
    district: '내손1동',
    location: '의왕여성회관 체육실',
    instructor: '한명순',
    instructorTitle: '생활체육 1급 지도사',
    period: '2026.09.03 ~ 2026.11.19 (매주 목 10:00~11:30)',
    schedule: '목 10:00 ~ 11:30 (12회)',
    target: '만 60세 이상 의왕시민',
    capacity: 30,
    enrolled: 29,
    fee: 20000,
    status: '마감임박',
    description: '경쾌한 음악과 함께 관절에 무리 없이 즐기는 라인댄스와 척추·골반 교정 스트레칭으로 뇌 건강과 활력을 증진합니다.',
    tags: ['#라인댄스', '#시니어건강', '#체형교정', '#활력충전'],
    badge: '마감임박',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80'
  }
];

export const LEARNING_POINTS_DATA: LearningPoint[] = [
  {
    id: 'lp-01',
    name: '카페 숲과나무 (오전동 학습포인트)',
    type: '카페',
    district: '오전동',
    address: '경기도 의왕시 오전로 122 2층',
    contact: '031-456-7890',
    capacity: '12석 (회의용 롱테이블)',
    facilities: ['무료 Wi-Fi', '빔프로젝터', '화이트보드', '콘센트', '주차가능'],
    operatingHours: '월~금 10:00 ~ 20:00 (사전예약 필수)',
    description: '오전동 주택가 인근 조용하고 따뜻한 원목 분위기의 북카페로, 독서모임과 외국어 회화 스터디에 최적화되어 있습니다.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
    lat: 37.3512,
    lng: 126.9741
  },
  {
    id: 'lp-02',
    name: '포일 꿈마루 작은도서관',
    type: '작은도서관',
    district: '청계동',
    address: '경기도 의왕시 포일로 43 어울림센터 2층',
    contact: '031-345-2980',
    capacity: '20석 (동아리실 2개실)',
    facilities: ['Wi-Fi', '대형 모니터', '도서 열람', '수유실', '엘리베이터'],
    operatingHours: '화~토 09:00 ~ 18:00',
    description: '주민자치로 운영되는 아늑한 마을 배움터로 그림책 읽기, 캘리그라피, 부모 교육 소모임이 활발하게 열립니다.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80',
    lat: 37.3912,
    lng: 127.0012
  },
  {
    id: 'lp-03',
    name: '부곡 철도마을 공방 라온',
    type: '공방',
    district: '부곡동',
    address: '경기도 의왕시 당골길 15 1층',
    contact: '031-461-3321',
    capacity: '8석 (원데이클래스 테이블)',
    facilities: ['가죽공예 도구', '재봉틀 3대', 'Wi-Fi', '싱크대'],
    operatingHours: '월~토 11:00 ~ 19:00',
    description: '의왕역 도보 7분 거리의 수공예 전문 공방으로 가죽 소품, 프랑스 자수, 업사이클링 동아리 활동이 이루어집니다.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    lat: 37.3212,
    lng: 126.9512
  },
  {
    id: 'lp-04',
    name: '내손동 갈미한글 커뮤니티실',
    type: '커뮤니티센터',
    district: '내손1동',
    address: '경기도 의왕시 갈미순환로 88',
    contact: '031-345-3841',
    capacity: '30석 (다목적 강당형)',
    facilities: ['음향시설', '무선마이크', '빔프로젝터', '휠체어 경사로'],
    operatingHours: '평일 09:00 ~ 21:00 / 토 09:00 ~ 17:00',
    description: '갈미한글공원 인근의 복합 문화공간으로 인문학 특강, 합창단 연습, 시니어 동아리 발표회 장소로 애용됩니다.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
    lat: 37.3789,
    lng: 126.9845
  },
  {
    id: 'lp-05',
    name: '고천 사랑채 열린학습터',
    type: '복지관',
    district: '고천동',
    address: '경기도 의왕시 고천공업로 25',
    contact: '031-345-2200',
    capacity: '16석',
    facilities: ['Wi-Fi', '스마트TV', '전통차 티바', '프린터'],
    operatingHours: '월~금 09:00 ~ 18:00',
    description: '의왕시청 인근 고천동 주민들의 사랑방으로, 스마트폰 활용 스터디와 한문 서예 소모임이 진행됩니다.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80',
    lat: 37.3456,
    lng: 126.9678
  }
];

export const HUMAN_BOOKS_DATA: HumanBook[] = [
  {
    id: 'hb-01',
    bookTitle: '대기업 인사팀장의 30년 은퇴 후 제2의 인생 창직(創職) 노하우',
    authorName: '강대석 (63세)',
    field: '생애설계 / 진로창직',
    district: '내손2동',
    intro: '30년간 인사노무 업무를 수행하고 퇴직 후 마을 협동조합 이사장 및 신중년 취업 멘토로 활약 중인 사람책입니다.',
    availableTopics: ['은퇴 후 두려움 극복과 마인드셋', '내 강점을 살린 1인 기업 & 창직 전략', '5060 이력서 및 면접 꿀팁'],
    format: '1:1 대화',
    career: ['전 LG전자 인사부장', '현 경기도 신중년 멘토단 전문위원', '의왕 인생도서관 5년차 사람책'],
    rating: 4.95,
    reviewCount: 38,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'hb-02',
    bookTitle: '흙에서 찾는 치유와 옥상 텃밭·반려식물 100% 살리는 정원일기',
    authorName: '윤혜경 (48세)',
    field: '도시농업 / 힐링원예',
    district: '청계동',
    intro: '아파트 베란다와 마을 텃밭에서 10년 넘게 식물을 키우며 마음을 치유해온 도시농업 전문가 사람책입니다.',
    availableTopics: ['초보자도 실패 없는 베란다 텃밭 가꾸기', '반려식물 과습·병충해 대처법', '식물 테라피와 마음챙김'],
    format: '소그룹(3~5인)',
    career: ['도시농업관리사 국가자격증 보유', '청계마을 공동텃밭 운영위원', '한국원예치료협회 정회원'],
    rating: 4.98,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'hb-03',
    bookTitle: '스마트폰 하나로 세계여행! 시니어를 위한 감성 여행 사진 & 브이로그',
    authorName: '오형준 (57세)',
    field: '여행 / 사진영상',
    district: '부곡동',
    intro: '의왕역 철도길부터 유럽 15개국을 스마트폰 하나로 배낭여행하며 사진전을 열어온 여행작가 사람책입니다.',
    availableTopics: ['무거운 카메라 없이 스마트폰 인생샷 구도법', '해외 자유여행 필수 번역·지도 앱 마스터', '여행 브이로그 간단 편집 노하우'],
    format: '온라인/오프라인',
    career: ['대한민국 여행사진 공모전 은상', '유튜브 \'형준의 배낭길\' 크리에이터', '의왕 사진동아리 회장 역임'],
    rating: 4.92,
    reviewCount: 29,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-01',
    category: '수강신청',
    question: '의왕학습레일 및 의왕시민대학 수강신청은 어떻게 하나요?',
    answer: '의왕시 평생학습관 홈페이지에 로그인한 후, [수강신청] 메뉴에서 원하는 강좌를 선택하여 온라인으로 접수하실 수 있습니다. 선착순 접수가 원칙이며, 정원 마감 시 대기자로 등록됩니다. 스마트폰 모바일에서도 간편하게 본인인증 후 원클릭 신청이 가능합니다.'
  },
  {
    id: 'faq-02',
    category: '자격요건',
    question: '의왕시민이 아니어도 수강신청이 가능한가요?',
    answer: '의왕시민(주민등록상 거주자) 및 의왕시 소재 직장 재직자, 관내 학교 재학생을 우선으로 모집합니다. 정원 미달 강좌에 한해 타 지역 거주자도 신청 가능하지만, 접수 시작일정에 2~3일의 우선접수 차등이 적용될 수 있습니다.'
  },
  {
    id: 'faq-03',
    category: '학습공간',
    question: '의왕학습포인트(공유학습공간)는 누구나 무료로 이용할 수 있나요?',
    answer: '네, 의왕시민으로 구성된 3인 이상 학습동아리나 소모임이라면 누구나 지정된 카페, 공방, 작은도서관 등의 학습포인트를 온라인으로 사전 예약하여 무료(또는 음료 할인)로 이용할 수 있습니다. 단, 영리 목적의 과외나 상업적·정치적·종교적 모임은 대관이 제한됩니다.'
  },
  {
    id: 'faq-04',
    category: '배달강좌',
    question: '찾아가는 배달강좌 신청 인원 및 지원 혜택은 어떻게 되나요?',
    answer: '배달강좌는 최소 5인 이상의 의왕시민이 모임을 구성하면 신청할 수 있습니다. 전문 강사비(시간당 기준)는 의왕시 평생학습과에서 전액 지원하며, 강좌에 필요한 개인 교재비나 실습 재료비만 수강생 자부담입니다. 1개 모임당 연간 최대 20시간까지 지원됩니다.'
  },
  {
    id: 'faq-05',
    category: '인생도서관',
    question: '\'의왕 인생도서관\'의 사람 책(Human Book) 대출/이용 방법은 무엇인가요?',
    answer: '자신의 소중한 경험과 전문성을 나누고 싶은 시민은 상시 \'사람책 등록 신청서\'를 제출하여 활동할 수 있습니다. 배움을 얻고 싶은 독자(시민/모임)는 인생도서관 사람책 목록에서 원하는 사람책을 선택하여 \'대화 신청\'을 하면 담당자가 일정을 조율하여 관내 학습포인트에서 1:1 또는 소그룹 멘토링 대화를 주선합니다.'
  },
  {
    id: 'faq-06',
    category: '환불/취소',
    question: '수강료 결제 후 부득이하게 취소할 경우 환불 규정은 어떻게 되나요?',
    answer: '유료 강좌의 경우 개강 전일까지는 전액 환불됩니다. 개강 이후에는 [평생교육법 시행령 제23조] 학습비 반환 기준에 따라 잔여 수업 횟수에 비례하여 일할 계산 후 계좌로 환불 처리됩니다.'
  }
];

export const DISTRICTS: { id: DistrictType; label: string }[] = [
  { id: 'all', label: '전체 동' },
  { id: '고천동', label: '고천동' },
  { id: '오전동', label: '오전동' },
  { id: '부곡동', label: '부곡동' },
  { id: '내손1동', label: '내손1동' },
  { id: '내손2동', label: '내손2동' },
  { id: '청계동', label: '청계동' },
];

export const CATEGORIES: { id: CategoryType; label: string; icon: string }[] = [
  { id: 'all', label: '전체 강좌', icon: 'Grid' },
  { id: 'digital', label: 'AI · 디지털', icon: 'Cpu' },
  { id: 'arts', label: '문화 · 예술', icon: 'Palette' },
  { id: 'career', label: '직업 · 자격증', icon: 'Award' },
  { id: 'humanities', label: '인문 · 교양', icon: 'BookOpen' },
  { id: 'senior', label: '시니어 · 건강', icon: 'Smile' },
  { id: 'college', label: '의왕시민대학', icon: 'GraduationCap' },
  { id: 'rail', label: '의왕학습레일', icon: 'Train' },
];
