export type Category = 'Music' | 'Gaming' | 'Tech' | 'Sports' | 'Education' | 'Entertainment' | 'Crypto';

export interface VickyEvent {
  id: string;
  title: string;
  thumbnailUrl: string;
  hostName: string;
  hostAvatar: string;
  viewers: number;
  category: Category;
  tags: string[];
  isLive: boolean;
  scheduledTime: Date;
  description?: string;
  videoUrl?: string; // e.g., YouTube embed or Twitch mock
}

// IMPORTANT: Keep event times deterministic.
// Using Date.now() in module scope can cause SSR/CSR hydration mismatches in Next.js.
const BASE_TIME = Date.parse('2026-04-12T06:00:00Z');

export const events: VickyEvent[] = [
  {
    id: 'evt-1',
    title: 'Future of Frontend Frameworks 2026',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1470&auto=format&fit=crop',
    hostName: 'DevCon Live',
    hostAvatar: 'https://i.pravatar.cc/150?img=12',
    viewers: 12450,
    category: 'Tech',
    tags: ['React', 'NextJS', 'WebDev'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 60 * 60 * 1000),
    description: 'Join the top minds in tech to discuss the evolution of frontend frameworks. We will dive deep into React 19, Next.js App Router, and the modern UI landscape.'
  },
  {
    id: 'evt-2',
    title: 'E-Sports Global Championship Grand Final',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1470&auto=format&fit=crop',
    hostName: 'ValorNet Esports',
    hostAvatar: 'https://i.pravatar.cc/150?img=13',
    viewers: 450000,
    category: 'Gaming',
    tags: ['Tournament', 'FPS', 'Pro'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 2 * 60 * 60 * 1000),
    description: 'The moment we have all been waiting for. Team Alpha vs Team Omega. Who will lift the trophy this year?'
  },
  {
    id: 'evt-3',
    title: 'Lofi Beats to Code/Relax To 📻',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1470&auto=format&fit=crop',
    hostName: 'ChillVibesTV',
    hostAvatar: 'https://i.pravatar.cc/150?img=32',
    viewers: 8304,
    category: 'Music',
    tags: ['Lofi', 'Study', 'Chill'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 24 * 60 * 60 * 1000),
  },
  {
    id: 'evt-4',
    title: 'Build a Next.js Fullstack App From Scratch',
    thumbnailUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1472&auto=format&fit=crop',
    hostName: 'CodeWithVicky',
    hostAvatar: 'https://i.pravatar.cc/150?img=4',
    viewers: 0,
    category: 'Education',
    tags: ['Coding', 'Tutorial'],
    isLive: false,
    scheduledTime: new Date(BASE_TIME + 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'evt-5',
    title: 'AI in 2026: What\'s Next for AGI?',
    thumbnailUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1632&auto=format&fit=crop',
    hostName: 'Tech Innovators',
    hostAvatar: 'https://i.pravatar.cc/150?img=5',
    viewers: 6530,
    category: 'Tech',
    tags: ['AI', 'AGI', 'Future'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 20 * 60 * 1000),
  },
  {
    id: 'evt-6',
    title: 'Live Crypto Trading & Market Analysis',
    thumbnailUrl: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?q=80&w=1402&auto=format&fit=crop',
    hostName: 'Crypto Bull',
    hostAvatar: 'https://i.pravatar.cc/150?img=6',
    viewers: 3200,
    category: 'Crypto',
    tags: ['Bitcoin', 'Trading', 'Finance'],
    isLive: false,
    scheduledTime: new Date(BASE_TIME + 5 * 60 * 60 * 1000),
  },
  {
    id: 'evt-7',
    title: 'Summer Music Festival - Main Stage',
    thumbnailUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1470&auto=format&fit=crop',
    hostName: 'Live Nation',
    hostAvatar: 'https://i.pravatar.cc/150?img=7',
    viewers: 25000,
    category: 'Music',
    tags: ['Festival', 'Live Music', 'EDM'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 90 * 60 * 1000),
  },
  {
    id: 'evt-8',
    title: 'Web3 & Decentralization Summit',
    thumbnailUrl: 'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=1632&auto=format&fit=crop',
    hostName: 'Web3 Builders',
    hostAvatar: 'https://i.pravatar.cc/150?img=8',
    viewers: 0,
    category: 'Tech',
    tags: ['Blockchain', 'Web3', 'Ethereum'],
    isLive: false,
    scheduledTime: new Date(BASE_TIME + 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'evt-9',
    title: 'Elden Ring: Shadow of the Erdtree Speedrun',
    thumbnailUrl: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1470&auto=format&fit=crop',
    hostName: 'SpeedyGamer',
    hostAvatar: 'https://i.pravatar.cc/150?img=9',
    viewers: 15400,
    category: 'Gaming',
    tags: ['RPG', 'Speedrun', 'Soulsborne'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 33 * 60 * 1000),
  },
  {
    id: 'evt-10',
    title: 'Learn English: Conversation Practice',
    thumbnailUrl: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?q=80&w=1470&auto=format&fit=crop',
    hostName: 'Lingua Live',
    hostAvatar: 'https://i.pravatar.cc/150?img=10',
    viewers: 890,
    category: 'Education',
    tags: ['Language', 'English', 'Learning'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 5 * 60 * 1000),
  },
  {
    id: 'evt-11',
    title: 'Standup Comedy Night',
    thumbnailUrl: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?q=80&w=1471&auto=format&fit=crop',
    hostName: 'Laugh Out Loud',
    hostAvatar: 'https://i.pravatar.cc/150?img=15',
    viewers: 0,
    category: 'Entertainment',
    tags: ['Comedy', 'Live Show', 'Fun'],
    isLive: false,
    scheduledTime: new Date(BASE_TIME + 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'evt-12',
    title: 'UEFA Champions League Final Watch Party',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1470&auto=format&fit=crop',
    hostName: 'Sports Fanatics',
    hostAvatar: 'https://i.pravatar.cc/150?img=16',
    viewers: 120000,
    category: 'Sports',
    tags: ['Football', 'Soccer', 'Live Sports'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 66 * 60 * 1000),
  },
  {
    id: 'evt-13',
    title: 'Indie Game Alpha Showcase',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1470&auto=format&fit=crop',
    hostName: 'Indie Dev Central',
    hostAvatar: 'https://i.pravatar.cc/150?img=17',
    viewers: 2300,
    category: 'Gaming',
    tags: ['Indie', 'Devlog', 'Gaming'],
    isLive: true,
    scheduledTime: new Date(BASE_TIME - 17 * 60 * 1000),
  },
  {
    id: 'evt-14',
    title: 'Cooking Masterclass: Italian Cuisine',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1470&auto=format&fit=crop',
    hostName: 'Chef Luigi',
    hostAvatar: 'https://i.pravatar.cc/150?img=18',
    viewers: 0,
    category: 'Education',
    tags: ['Cooking', 'Food', 'Masterclass'],
    isLive: false,
    scheduledTime: new Date(BASE_TIME + 3 * 24 * 60 * 60 * 1000),
  },
];
