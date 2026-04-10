export type Grade = "1-2" | "3-4" | "5-6" | "6+";

export interface PerformanceScores {
  pronunciation: number;
  grammar: number;
  science: number;
  dictation: number;
}

export interface CheckInRecord {
  date: string; // ISO date
  pointsEarned: number;
  penaltyApplied: boolean;
  scores: PerformanceScores;
}

export interface StudentInfo {
  uid?: string;
  name: string;
  age: number;
  grade: Grade;
  className: string;
  points: number;
  streak: number;
  lastCheckIn: string | null; // ISO date string
  level: string;
  rank: string;
  role: "student";
  // New tracking fields
  totalCheckInDays: number;
  missedDays: number;
  attendanceRate: number;
  performance: PerformanceScores;
  history: CheckInRecord[];
}

export interface Question {
  id: string;
  type: string;
  question: string;
  options?: string[];
  answer: string;
  explanation?: string;
  audioText?: string; // For dictation/listening
  word?: string; // For pronunciation/speaking
  points: number; // Points for this specific question
}

export interface DailyGame {
  type: string;
  title: string;
  instructions: string;
  questions: Question[];
}

export const LEVELS = [
  { name: "Bronze", minPoints: 0 },
  { name: "Silver", minPoints: 100 },
  { name: "Gold", minPoints: 300 },
  { name: "Platinum", minPoints: 600 },
  { name: "Diamond", minPoints: 1000 },
  { name: "Master", minPoints: 2000 },
];

export const RANKS = ["Novice", "Apprentice", "Explorer", "Scholar", "Sage", "Legend"];
