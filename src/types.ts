export type CategoryType = 'all' | 'college' | 'rail' | 'digital' | 'arts' | 'humanities' | 'career' | 'senior';

export type DistrictType = 'all' | '고천동' | '오전동' | '부곡동' | '내손1동' | '내손2동' | '청계동';

export type CourseStatus = '접수중' | '마감임박' | '대기접수' | '마감';

export interface Course {
  id: string;
  title: string;
  category: CategoryType;
  categoryName: string;
  district: DistrictType;
  location: string;
  instructor: string;
  instructorTitle: string;
  period: string;
  schedule: string;
  target: string;
  capacity: number;
  enrolled: number;
  fee: number; // 0 for free
  status: CourseStatus;
  description: string;
  tags: string[];
  materialsFee?: number;
  badge?: string;
  image: string;
}

export interface LearningRailPillar {
  id: string;
  iconName: string;
  categoryBadge: string;
  title: string;
  subtitle: string;
  description: string;
  hashtags: string[];
  badgeColor: string;
  bgColor: string;
  borderColor: string;
  features: string[];
  actionText: string;
  targetSection: string;
}

export interface LearningPoint {
  id: string;
  name: string;
  type: '카페' | '작은도서관' | '공방' | '복지관' | '커뮤니티센터';
  district: DistrictType;
  address: string;
  contact: string;
  capacity: string;
  facilities: string[];
  operatingHours: string;
  description: string;
  image: string;
  lat: number;
  lng: number;
}

export interface HumanBook {
  id: string;
  bookTitle: string;
  authorName: string;
  field: string;
  district: DistrictType;
  intro: string;
  availableTopics: string[];
  format: '1:1 대화' | '소그룹(3~5인)' | '온라인/오프라인';
  career: string[];
  rating: number;
  reviewCount: number;
  image: string;
}

export interface FaqItem {
  id: string;
  category: '수강신청' | '자격요건' | '학습공간' | '배달강좌' | '인생도서관' | '환불/취소';
  question: string;
  answer: string;
}

export interface ApplicationFormData {
  courseId: string;
  courseTitle: string;
  applicantName: string;
  phone: string;
  birthDate: string;
  gender: 'male' | 'female';
  isResident: boolean; // 의왕시민 여부
  district: DistrictType;
  addressDetail: string;
  smsAgree: boolean;
  privacyAgree: boolean;
  notes?: string;
}
