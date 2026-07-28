export type VehicleType = 'car' | 'rocket' | 'horse';

export interface VehicleOption {
  id: VehicleType;
  name: string;
  emoji: string;
  soundEffect?: string;
  speedLabel: string;
  color: string;
}

export interface TyperacerScore {
  id?: string;
  name: string;
  wpm: number;
  accuracy: number;
  errors: number;
  vehicle: VehicleType;
  quoteId?: string;
  createdAt: any; // Timestamp or ISO string
}

export interface PlayerProgress {
  id: string;
  name: string;
  vehicle: VehicleType;
  progress: number; // 0 to 100
  wpm: number;
  errors: number;
  accuracy: number;
  isHost?: boolean;
  isReady?: boolean;
  finished: boolean;
  finishedAt?: number;
  place?: number;
}

export interface MultiplayerRoom {
  id: string;
  code: string;
  hostId: string;
  hostName: string;
  status: 'waiting' | 'countdown' | 'racing' | 'finished';
  quote: string;
  quoteTitle?: string;
  createdAt: any;
  countdownStart?: number;
  raceStartTimestamp?: number;
  players: Record<string, PlayerProgress>;
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  category: 'mongolian' | 'basketball' | 'chess' | 'coding' | 'philosophy' | 'typing' | 'name' | 'custom' | string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  icon: string;
  featured?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'temuulen';
  text: string;
  timestamp: string;
}
