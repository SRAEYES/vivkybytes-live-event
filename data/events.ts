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
    scheduledTime: new Date(Date.now() - 3600000), // started 1 hour ago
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
    scheduledTime: new Date(Date.now() - 7200000),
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
    scheduledTime: new Date(Date.now() - 86400000), // ongoing
  },
  {
    id: 'evt-4',
    title: 'Build a Next.js Fullstack App From Scratch',
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1470&auto=format&fit=crop',
    hostName: 'CodeWithVicky',
    hostAvatar: 'https://i.pravatar.cc/150?img=4',
    viewers: 0,
    category: 'Education',
    tags: ['Coding', 'Tutorial'],
    isLive: false,
    scheduledTime: new Date(Date.now() + 86400000 * 2), // 2 days from now
  },
  {
    id: 'evt-5',
    title: 'AI in 2026: What\'s Next for AGI?',
    thumbnailUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1565&auto=format&fit=crop',
    hostName: 'Tech Innovators',
    hostAvatar: 'https://i.pravatar.cc/150?img=5',
    viewers: 6530,
    category: 'Tech',
    tags: ['AI', 'AGI', 'Future'],
    isLive: true,
    scheduledTime: new Date(Date.now() - 1200000), 
  },
  {
    id: 'evt-6',
    title: 'Live Crypto Trading & Market Analysis',
    thumbnailUrl: 'https://images.unsplash.com/photo-1621504450181-5d156f065317?q=80&w=1374&auto=format&fit=crop',
    hostName: 'Crypto Bull',
    hostAvatar: 'https://i.pravatar.cc/150?img=6',
    viewers: 3200,
    category: 'Crypto',
    tags: ['Bitcoin', 'Trading', 'Finance'],
    isLive: false,
    scheduledTime: new Date(Date.now() + 3600000 * 5),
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
    scheduledTime: new Date(Date.now() - 5400000),
  },
  {
    id: 'evt-8',
    title: 'Web3 & Decentralization Summit',
    thumbnailUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f438ae5?q=80&w=1632&auto=format&fit=crop',
    hostName: 'Web3 Builders',
    hostAvatar: 'https://i.pravatar.cc/150?img=8',
    viewers: 0,
    category: 'Tech',
    tags: ['Blockchain', 'Web3', 'Ethereum'],
    isLive: false,
    scheduledTime: new Date(Date.now() + 86400000 * 5),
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
    scheduledTime: new Date(Date.now() - 2000000),
  },
  {
    id: 'evt-10',
    title: 'Learn English: Conversation Practice',
    thumbnailUrl: 'https://images.unsplash.com/photo-1546410531-ee4cb1270cb2?q=80&w=1470&auto=format&fit=crop',
    hostName: 'Lingua Live',
    hostAvatar: 'https://i.pravatar.cc/150?img=10',
    viewers: 890,
    category: 'Education',
    tags: ['Language', 'English', 'Learning'],
    isLive: true,
    scheduledTime: new Date(Date.now() - 300000),
  },
  {
    id: 'evt-11',
    title: 'Standup Comedy Night',
    thumbnailUrl: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=1470&auto=format&fit=crop',
    hostName: 'Laugh Out Loud',
    hostAvatar: 'https://i.pravatar.cc/150?img=15',
    viewers: 0,
    category: 'Entertainment',
    tags: ['Comedy', 'Live Show', 'Fun'],
    isLive: false,
    scheduledTime: new Date(Date.now() + 86400000 * 7),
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
    scheduledTime: new Date(Date.now() - 4000000),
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
    scheduledTime: new Date(Date.now() - 1000000),
  },
  {
    id: 'evt-14',
    title: 'Cooking Masterclass: Italian Cuisine',
    thumbnailUrl: 'https://images.unsplash.com/photo-1498837167922-41c53bbfbc2a?q=80&w=1470&auto=format&fit=crop',
    hostName: 'Chef Luigi',
    hostAvatar: 'https://i.pravatar.cc/150?img=18',
    viewers: 0,
    category: 'Education',
    tags: ['Cooking', 'Food', 'Masterclass'],
    isLive: false,
    scheduledTime: new Date(Date.now() + 86400000 * 3),
  },
];
