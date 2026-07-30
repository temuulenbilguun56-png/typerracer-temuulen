import { Quote } from '../types';

export const SAMPLE_QUOTES: Quote[] = [
  // Short quotes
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
    difficulty: 'Easy'
  },
  {
    id: 'en-4',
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

  // Medium Length Paragraphs (~150 - 250 characters)
  {
    id: 'en-medium-1',
    text: 'Success on the basketball court comes from thousands of hours spent in empty gyms practicing jumper shots, handling the ball, and building endurance when nobody else is watching.',
    author: 'Temuulen',
    category: 'basketball',
    difficulty: 'Medium'
  },
  {
    id: 'en-medium-2',
    text: 'Programming is the art of telling a computer what to do step by step. When you master touch typing, your ideas flow straight into code without any friction or hesitation.',
    author: 'Software Engineer',
    category: 'coding',
    difficulty: 'Medium'
  },
  {
    id: 'en-medium-3',
    text: 'In chess, as in life, opportunity favors the prepared mind. You must calculate several moves ahead, anticipate your opponent strategies, and remain calm under extreme time pressure.',
    author: 'Grandmaster Thoughts',
    category: 'chess',
    difficulty: 'Medium'
  },
  {
    id: 'en-medium-4',
    text: 'Consistency is the secret key to unlocking high typing speeds. When you keep typing daily, muscle memory kicks in and your fingers glide across the keyboard effortlessly.',
    author: 'Keyboard Enthusiast',
    category: 'typing',
    difficulty: 'Medium'
  },

  // Long Paragraphs (~280 - 450 characters)
  {
    id: 'en-long-1',
    text: 'The best basketball players in the world do not just rely on athletic ability. They study game film, understand defensive rotations, communicate with their teammates, and stay physically disciplined every single day to perform at their highest potential during championship moments.',
    author: 'Basketball Mindset',
    category: 'basketball',
    difficulty: 'Hard'
  },
  {
    id: 'en-long-2',
    text: 'Building great modern applications requires a balance between elegant visual design, responsive performance, and robust architecture. When engineers write clean TypeScript code with modular component structures, the end user enjoys a smooth and seamless web application experience.',
    author: 'Fullstack Developer',
    category: 'coding',
    difficulty: 'Hard'
  },
  {
    id: 'en-long-3',
    text: 'Chess is a universal language spoken across generations. Whether you open with a pawn to e4 or control the center with strategic knight placement, every decision shapes the board. Patience, tactical vision, and emotional control define true mastery over the sixty four squares.',
    author: 'Chess Strategy',
    category: 'chess',
    difficulty: 'Hard'
  },
  {
    id: 'en-long-4',
    text: 'Typeracer tests not just raw typing speed, but focus, rhythm, and accuracy under pressure. When racing against opponents in real time, keeping a steady pace without making errors is often far more effective than typing wildly fast with frequent mistypes.',
    author: 'Typeracer Legend',
    category: 'typing',
    difficulty: 'Hard'
  },

  // Extra Long Paragraphs (Full typing challenges ~450 - 650 characters)
  {
    id: 'en-xlong-1',
    text: 'Shooting a three pointer in basketball requires flawless mechanical memory and unwavering confidence. You align your feet with the rim, bend your knees for momentum, lift the ball smoothly through your shot pocket, and snap your wrist with a clean follow through. When the ball sails through the air and swishes cleanly through the net, all the solitary training sessions early in the morning feel completely worth it.',
    author: 'Temuulen',
    category: 'basketball',
    difficulty: 'Hard'
  },
  {
    id: 'en-xlong-2',
    text: 'The evolution of computer programming has transformed how humanity solves complex challenges. From early punch card systems to modern cloud infrastructure, developers craft software that powers global communication, medical technology, and creative platforms. Learning to type fluently allows software creators to keep up with the speed of their own thoughts, turning abstract ideas into execution without breaking focus.',
    author: 'Tech Innovator',
    category: 'coding',
    difficulty: 'Hard'
  },
  {
    id: 'en-xlong-3',
    text: 'Grandmaster games in international chess tournaments highlight the incredible depth of human analytical thinking. A grandmaster evaluates pawn structures, piece activity, king safety, and endgame transitions minutes before they unfold on the board. Calculating variations while keeping composure against tough defenders is what separates casual players from true world class competitors.',
    author: 'Chess History',
    category: 'chess',
    difficulty: 'Hard'
  }
];

export const getRandomQuote = (lengthFilter?: 'all' | 'short' | 'medium' | 'long' | 'xlong'): Quote => {
  let pool = SAMPLE_QUOTES;
  
  if (lengthFilter === 'short') {
    pool = SAMPLE_QUOTES.filter((q) => q.text.length < 120);
  } else if (lengthFilter === 'medium') {
    pool = SAMPLE_QUOTES.filter((q) => q.text.length >= 120 && q.text.length < 260);
  } else if (lengthFilter === 'long') {
    pool = SAMPLE_QUOTES.filter((q) => q.text.length >= 260 && q.text.length < 420);
  } else if (lengthFilter === 'xlong') {
    pool = SAMPLE_QUOTES.filter((q) => q.text.length >= 420);
  }

  if (pool.length === 0) pool = SAMPLE_QUOTES;

  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
};
