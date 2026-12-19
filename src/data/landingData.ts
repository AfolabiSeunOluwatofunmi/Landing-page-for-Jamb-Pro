export const CTA_URL = 'https://jamb-pass-pro.ai.studio/';

export interface PainPointItem {
  id: string;
  question: string;
  subtext: string;
}

export const PAIN_POINTS: PainPointItem[] = [
  {
    id: 'timer',
    question: 'You read but you never practice with timer?',
    subtext: 'Exam pressure feels different when seconds are counting down on screen.',
  },
  {
    id: 'computer',
    question: 'You fear computer will waste your time?',
    subtext: 'Clicking options, switching subjects, and checking unanswered questions takes practice.',
  },
  {
    id: 'score',
    question: 'You don’t know if you are ready for 250+?',
    subtext: 'Guessing your readiness is risky. A timed practice test shows your true level early.',
  },
];

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '1',
    title: 'Click Start Free',
    description: 'Open the CBT practice screen right on your phone. No card needed.',
  },
  {
    number: '2',
    title: 'Choose Your 4 Subjects',
    description: 'Pick English plus the exact three subjects for your course.',
  },
  {
    number: '3',
    title: 'Write & See Your Score Instantly',
    description: 'Submit when done and view your score right away with zero waiting.',
  },
];

export type SubjectTrack = 'All' | 'Science' | 'Art' | 'Commercial';

export interface SubjectItem {
  name: string;
  tracks: Exclude<SubjectTrack, 'All'>[];
  shortNote: string;
}

export const SUBJECTS: SubjectItem[] = [
  { name: 'English', tracks: ['Science', 'Art', 'Commercial'], shortNote: 'Compulsory for all' },
  { name: 'Mathematics', tracks: ['Science', 'Commercial'], shortNote: 'Core calculation' },
  { name: 'Biology', tracks: ['Science'], shortNote: 'Science track' },
  { name: 'Chemistry', tracks: ['Science'], shortNote: 'Science track' },
  { name: 'Physics', tracks: ['Science'], shortNote: 'Science track' },
  { name: 'Literature in English', tracks: ['Art'], shortNote: 'Art track' },
  { name: 'Government', tracks: ['Art', 'Commercial'], shortNote: 'Art & Commercial' },
  { name: 'CRS', tracks: ['Art'], shortNote: 'Art track' },
  { name: 'Economics', tracks: ['Art', 'Commercial', 'Science'], shortNote: 'Popular choice' },
  { name: 'Commerce', tracks: ['Commercial'], shortNote: 'Commercial track' },
  { name: 'Geography', tracks: ['Science', 'Art'], shortNote: 'Science & Art' },
  { name: 'Agricultural Science', tracks: ['Science'], shortNote: 'Science track' },
];

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    id: 'format',
    title: 'Real JAMB CBT format with timer',
    description: 'Get used to timed questions before exam day so the clock never surprises you.',
  },
  {
    id: 'instant',
    title: 'Instant result, no waiting',
    description: 'Tap submit and see your score immediately on the same screen.',
  },
  {
    id: 'phone',
    title: 'Works perfectly on your phone',
    description: 'Smooth on Android and iPhone with small data usage.',
  },
  {
    id: 'anytime',
    title: 'Practice anytime, anywhere',
    description: 'After school, at home, or during a short break — take a test when it suits you.',
  },
  {
    id: 'weak',
    title: 'Know your weak subjects early',
    description: 'See which subject needs more reading while you still have time to improve.',
  },
];

export const PROMISE_ITEMS: string[] = [
  'Free first test, no card required',
  'No hidden payment to see your first result',
  'Questions arranged in real CBT style',
  'Instant score after you submit',
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'free',
    question: 'Is it really free?',
    answer: 'Yes, your first CBT test is free to start.',
  },
  {
    id: 'laptop',
    question: 'Do I need a laptop?',
    answer: 'No, it works on your phone.',
  },
  {
    id: 'subjects',
    question: 'Which subjects can I practice?',
    answer: 'English and your other JAMB subjects.',
  },
  {
    id: 'result',
    question: 'When will I see my result?',
    answer: 'Immediately after you submit.',
  },
];

export interface MockQuestion {
  id: number;
  subject: string;
  numberLabel: string;
  prompt: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
}

export const MOCK_QUESTIONS: MockQuestion[] = [
  {
    id: 1,
    subject: 'Use of English',
    numberLabel: 'Question 1 of 40',
    prompt: 'Choose the option that best completes the sentence: Neither the teacher nor the students ____ aware of the new timetable.',
    options: [
      { key: 'A', text: 'is' },
      { key: 'B', text: 'was' },
      { key: 'C', text: 'were' },
      { key: 'D', text: 'has been' },
    ],
    correctKey: 'C',
  },
  {
    id: 2,
    subject: 'Mathematics',
    numberLabel: 'Question 2 of 40',
    prompt: 'If 3x − 5 = 16, what is the value of x?',
    options: [
      { key: 'A', text: '5' },
      { key: 'B', text: '7' },
      { key: 'C', text: '9' },
      { key: 'D', text: '11' },
    ],
    correctKey: 'B',
  },
  {
    id: 3,
    subject: 'Biology',
    numberLabel: 'Question 3 of 40',
    prompt: 'Which organelle is responsible for producing energy inside a living cell?',
    options: [
      { key: 'A', text: 'Ribosome' },
      { key: 'B', text: 'Nucleus' },
      { key: 'C', text: 'Mitochondrion' },
      { key: 'D', text: 'Golgi body' },
    ],
    correctKey: 'C',
  },
];
