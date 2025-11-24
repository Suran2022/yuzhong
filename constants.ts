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
    description: '需要一位熟练掌握React和Tailwind的开发者完成后台管理系统的前端界面。主要包含数据概览、用户管理、权限设置等模块。UI设计稿已准备好（Figma），需高度还原设计。',
    tags: ['React', 'Typescript', 'Admin'],
    requirements: [
      '精通React 18及Hooks开发模式',
      '熟练使用Tailwind CSS进行响应式布局',
      '代码规范，需有TypeScript使用经验',
      '能够保证每天至少4小时的开发时间',
      '有Admin后台开发经验者优先'
    ]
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
    description: '寻找极简风格设计师，对现有Logo进行现代化升级。原品牌是做有机食品的，希望新Logo更能体现自然、纯净的概念。需要提供多种配色方案及最终的矢量源文件。',
    tags: ['Logo', 'VI', 'Minimalist'],
    requirements: [
      '拥有3年以上品牌设计经验',
      '擅长极简主义风格',
      '熟练使用Illustrator',
      '需提供过往Logo设计作品集',
      '能够接受2-3轮的修改反馈'
    ]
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
    description: '我们即将发布一款智能门锁，需要全流程负责宣传片的制作。需包含产品实拍（需自行搭建或租赁场景）和简单的3D爆炸图特效展示产品内部精密结构。风格需科技感强。',
    tags: ['AE', 'C4D', 'Shooting'],
    requirements: [
      '自带专业拍摄设备（4K画质）',
      '精通C4D/Blender进行产品建模与渲染',
      '精通AE/Premiere后期剪辑与特效合成',
      '有数码产品拍摄经验',
      '需提供脚本策划方案'
    ]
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
    description: '关于AI大模型发展的深度解析，约2000字。文章需要通俗易懂但有深度，需引用最新的行业数据和报告。主要面向科技爱好者和从业人员。',
    tags: ['Article', 'AI', 'Writing'],
    requirements: [
      '关注科技圈动态，对AI有深入了解',
      '文笔流畅，逻辑清晰，无语病',
      '能够在24小时内完稿',
      '需提供过往科技类文章作品',
      '必须原创，拒绝洗稿'
    ]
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
    description: '美妆类目（国货眼影），需要制定详细的投放计划。包括KOL/KOC筛选（需提供名单）、内容方向建议、预算分配建议等。目标是提升品牌曝光和ROI。',
    tags: ['Marketing', 'Strategy'],
    requirements: [
      '有美妆行业投放经验',
      '熟悉小红书平台规则和流量机制',
      '拥有优质的KOL/KOC资源库优先',
      '需提供过往成功案例数据',
      '数据分析能力强'
    ]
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
    description: '餐饮点餐小程序，包含用户端（扫码点餐、支付、会员）和商户端（订单管理、菜品管理、打印机连接）。UI已定，需负责前后端开发及服务器部署。需对接云打印机接口。',
    tags: ['WeChat', 'Fullstack', 'Node.js'],
    requirements: [
      '精通微信小程序原生开发或Uni-app',
      '熟练使用Node.js或Java进行后端开发',
      '熟悉MySQL/MongoDB数据库设计',
      '有硬件接口对接经验（打印机/蓝牙）',
      '能够协助完成小程序上线审核'
    ]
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