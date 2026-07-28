import { Quote } from '../types';

export const SAMPLE_QUOTES: Quote[] = [
  {
    id: 'en-1',
    text: 'Basketball is not just a sport. It is a way of life that teaches discipline and teamwork.',
    author: 'Temuulen',
    category: 'basketball',
    difficulty: 'Easy'
  },
  {
    id: 'en-2',
    text: 'Every chess game is a new adventure where a single mistake can teach you a great lesson.',
    author: 'Chess Master',
    category: 'chess',
    difficulty: 'Medium'
  },
  {
    id: 'en-3',
    text: 'Fast typing is not only about finger speed, but about expressing your thoughts seamlessly.',
    author: 'Typeracer',
    category: 'typing',
    difficulty: 'Medium'
  },
  {
    id: 'en-[#]',
    text: 'I have failed over and over again in my life and that is why I succeed.',
    author: 'Michael Jordan',
    category: 'basketball',
    difficulty: 'Medium'
  },
  {
    id: 'en-5',
    text: 'Hard work beats talent when talent fails to work hard.',
    author: 'Kevin Durant',
    category: 'basketball',
    difficulty: 'Easy'
  },
  {
    id: 'en-6',
    text: 'Chess is mental fortitude. Every move you make can lead to victory or instant regret.',
    author: 'Garry Kasparov',
    category: 'chess',
    difficulty: 'Medium'
  },
  {
    id: 'en-7',
    text: 'First, solve the problem. Then, write the clean code with speed and precision.',
    author: 'John Johnson',
    category: 'coding',
    difficulty: 'Easy'
  },
  {
    id: 'en-8',
    text: 'Practice makes progress. Never give up on your dreams no matter how hard it gets.',
    author: 'Temuulen',
    category: 'philosophy',
    difficulty: 'Easy'
  },
  {
    id: 'en-9',
    text: 'Coding and playing basketball both require continuous practice and great team collaboration.',
    author: 'Temuulen',
    category: 'coding',
    difficulty: 'Medium'
  },
  {
    id: 'en-10',
    text: 'Stay focused and keep pushing forward until you reach your goals.',
    author: 'Motivation',
    category: 'philosophy',
    difficulty: 'Easy'
  }
];

export const getRandomQuote = (): Quote => {
  const index = Math.floor(Math.random() * SAMPLE_QUOTES.length);
  return SAMPLE_QUOTES[index];
};
