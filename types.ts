export enum Category {
  DESIGN = '设计',
  DEV = '开发',
  HARDWARE_VIDEO = '硬件视频',
  ADS = '广告',
  COPYWRITING = '文案',
}

export interface Job {
  id: string;
  avatar: string;
  nickname: string;
  publishTime: string;
  budget: number;
  duration: string;
  type: Category;
  title: string;
  description: string;
  tags: string[];
  requirements: string[];
}

export interface User {
  id: string;
  nickname: string;
  avatar: string;
  isSigned: boolean;
  level: number; // 1-5
  creditScore: number;
  stats: {
    communicating: number;
    working: number;
    pending: number;
    finished: number;
  };
}

export type ViewState = 'HOME' | 'LOGIN' | 'DETAIL';