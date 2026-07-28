import { PortfolioProject, VehicleOption } from '../types';

export const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    id: 'car',
    name: 'Машин',
    emoji: '🏎️',
    speedLabel: 'Хурдны хаан',
    color: 'from-amber-500 to-red-500'
  },
  {
    id: 'rocket',
    name: 'Пуужин',
    emoji: '🚀',
    speedLabel: 'Сансрын хурд',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'horse',
    name: 'Морь',
    emoji: '🐎',
    speedLabel: 'Талын хүлэг',
    color: 'from-emerald-500 to-teal-700'
  }
];

export const TEMUULEN_PROFILE = {
  name: 'Temuulen',
  title: 'Full-Stack Developer & Aspiring Basketball Pro',
  bio: 'Сайн уу! Би Temuulen байна. Сагсан бөмбөг, шатар, хөгжимд хорхойтой. Миний гол мөрөөдөл бол алдартай сагсан бөмбөгчин болох, мөн гоё веб аппууд бүтээх!',
  hobbies: ['Basketball 🏀', 'Chess ♟️', 'Music 🎵', 'Coding 💻'],
  goal: 'Become a famous basketball player & top builder 🏀⚡',
  github: 'https://github.com/temuulen',
  vercelLink: 'https://temuulennn.vercel.app/',
  stats: [
    { label: '3-Pointers Made', value: '1,200+' },
    { label: 'Chess Rating', value: '1850' },
    { label: 'Avg Type Speed', value: '105 WPM' },
    { label: 'Projects Built', value: '12+' }
  ]
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'typeracer',
    title: '⌨️ Typeracer Game',
    description: 'Ганцаарчилсан болон Firestore дээр суурилсан Real-Time Multiplayer хурдан бичих тэмцээн, амжилтын TOP 10 Leaderboard.',
    tags: ['React', 'TypeScript', 'Firestore', 'Tailwind CSS', 'Realtime'],
    icon: '⌨️',
    featured: true,
    link: 'https://temuulennn.vercel.app/'
  },
  {
    id: 'hoopvision',
    title: '🏀 HoopVision Analytics',
    description: 'Сагсан бөмбөгийн шидэлтийн статистик, талбайн дулааны зураг ба тоглогчийн ахицыг хянах веб систем.',
    tags: ['React', 'Data Viz', 'Basketball', 'Tailwind'],
    icon: '🏀'
  },
  {
    id: 'chessmaster',
    title: '♟️ Grandmaster Tactics Engine',
    description: 'Шатрын бодлогууд ба гарааны тактик анализийн интерактив платформ.',
    tags: ['TypeScript', 'Chess Engine', 'Canvas'],
    icon: '♟️'
  },
  {
    id: 'rhythm',
    title: '🎵 BeatPulse Music Studio',
    description: 'Бэлтгэлийн үеэр сонсох эрч хүчтэй хөгжмийн плейлист ба аудиологийн апп.',
    tags: ['Web Audio API', 'React'],
    icon: '🎵'
  }
];
