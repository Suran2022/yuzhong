import { Category, Job, User } from './types';

export const CATEGORIES = [
  Category.DESIGN,
  Category.DEV,
  Category.HARDWARE_VIDEO,
  Category.ADS,
  Category.COPYWRITING,
];

export const MOCK_USER: User = {
  id: 'u_12345',
  nickname: '创意工坊主',
  avatar: 'https://picsum.photos/200/200?random=user',
  isSigned: true,
  level: 4,
  creditScore: 98,
  stats: {
    communicating: 3,
    working: 1,
    pending: 2,
    finished: 45,
  },
};

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    avatar: 'https://picsum.photos/100/100?random=1',
    nickname: 'TechCorp',
    publishTime: '10分钟前',
    budget: 5000,
    duration: '2周',
    type: Category.DEV,
    title: 'React Dashboard UI开发',
    description: '需要一位熟练掌握React和Tailwind的开发者完成后台管理系统的前端界面...',
    tags: ['React', 'Typescript', 'Admin'],
  },
  {
    id: '2',
    avatar: 'https://picsum.photos/100/100?random=2',
    nickname: 'AliceStudio',
    publishTime: '30分钟前',
    budget: 2000,
    duration: '3天',
    type: Category.DESIGN,
    title: '品牌Logo升级设计',
    description: '寻找极简风格设计师，对现有Logo进行现代化升级，需要提供矢量源文件。',
    tags: ['Logo', 'VI', 'Minimalist'],
  },
  {
    id: '3',
    avatar: 'https://picsum.photos/100/100?random=3',
    nickname: 'HardwarePro',
    publishTime: '2小时前',
    budget: 15000,
    duration: '1个月',
    type: Category.HARDWARE_VIDEO,
    title: '智能家居宣传片拍摄与剪辑',
    description: '全流程负责，需包含实拍和简单的3D特效展示产品内部结构。',
    tags: ['AE', 'C4D', 'Shooting'],
  },
  {
    id: '4',
    avatar: 'https://picsum.photos/100/100?random=4',
    nickname: 'DailyNews',
    publishTime: '4小时前',
    budget: 500,
    duration: '1天',
    type: Category.COPYWRITING,
    title: '科技类公众号文章撰写',
    description: '关于AI大模型发展的深度解析，约2000字，需有独到见解。',
    tags: ['Article', 'AI', 'Writing'],
  },
  {
    id: '5',
    avatar: 'https://picsum.photos/100/100?random=5',
    nickname: 'GrowthHacker',
    publishTime: '1小时前',
    budget: 3000,
    duration: '1周',
    type: Category.ADS,
    title: '小红书种草投放策略',
    description: '美妆类目，需要制定详细的投放计划和KOL筛选。',
    tags: ['Marketing', 'Strategy'],
  },
  {
    id: '6',
    avatar: 'https://picsum.photos/100/100?random=6',
    nickname: 'CodeMaster',
    publishTime: '5小时前',
    budget: 8000,
    duration: '3周',
    type: Category.DEV,
    title: '微信小程序全栈开发',
    description: '餐饮点餐小程序，包含用户端和商户端，需对接打印机接口。',
    tags: ['WeChat', 'Fullstack', 'Node.js'],
  },
];

export const AGREEMENT_TEXT = `
欢迎您使用与众平台。

1. 服务条款
本协议是您与与众平台之间关于您使用本服务所订立的协议。请您仔细阅读本协议，特别是免除或限制责任的条款。

2. 账号安全
您有责任妥善保管您的账号信息，因您保管不善可能导致账号被盗或密码失窃，责任由您自行承担。

3. 用户行为规范
用户在使用本服务过程中，必须遵守国家法律法规，不得利用本服务从事违法违规活动。
... (此处省略5000字详细条款) ...
严禁发布虚假信息、诈骗信息。
严禁进行线下非法交易。
平台有权对违规账号进行封禁处理。

4. 隐私保护
我们重视您的隐私，您的个人信息仅用于平台服务，未经同意不会向第三方披露。

5. 知识产权
平台内的所有内容，包括但不限于文字、图片、音频、视频等，版权归原作者或平台所有。

(请向下滚动阅读完整协议)
...
...
...
...
...
...
...
...
...
...
...
...
确认阅读完毕。
`;