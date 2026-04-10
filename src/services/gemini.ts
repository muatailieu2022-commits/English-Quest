import { DailyGame, Grade, Question } from "../types";
import { CHALLENGES_DATA, getGradeLevel, mapChallengeToQuestion } from "../data/challenges";

export async function generateDailyGame(grade: Grade): Promise<DailyGame> {
  const level = getGradeLevel(grade);
  const levelChallenges = CHALLENGES_DATA.filter(c => c.level === level);

  // Pick one of each type
  const types = ["dictation", "pronunciation", "grammar", "science"];
  const selected: Question[] = [];

  types.forEach((type, i) => {
    const typeChallenges = levelChallenges.filter(c => c.type === type);
    if (typeChallenges.length > 0) {
      const randomChallenge = typeChallenges[Math.floor(Math.random() * typeChallenges.length)];
      const question = mapChallengeToQuestion(randomChallenge, i);
      question.points = 5; // Fixed 5 points as per requirement
      selected.push(question);
    }
  });

  if (selected.length === 4) {
    return {
      type: "Daily Challenge",
      title: `Level ${level} English Quest`,
      instructions: "Complete these 4 tasks: Dictation, Pronunciation, Grammar, and Science!",
      questions: selected,
    };
  }

  // If we couldn't find one of each type, just pick 4 random questions from the level
  if (levelChallenges.length >= 4) {
    const shuffled = [...levelChallenges].sort(() => 0.5 - Math.random());
    const fallbackSelected = shuffled.slice(0, 4).map((c, i) => {
      const q = mapChallengeToQuestion(c, i);
      q.points = 5;
      return q;
    });

    return {
      type: "Daily Challenge",
      title: `Level ${level} English Quest`,
      instructions: "Complete these 4 challenges to earn points!",
      questions: fallbackSelected,
    };
  }

  // Fallback to AI if static data is insufficient
  const GAME_TYPES = [
    "Vocabulary quiz",
    "Grammar quiz",
    "Fill in the blank",
    "Sentence building",
    "Reading mini challenge",
    "Word matching",
    "Speed quiz",
    "Dictation",
    "Pronunciation",
    "Science quiz",
  ];
  
  const gameType = GAME_TYPES[Math.floor(Math.random() * GAME_TYPES.length)];
  
  const prompt = `You are an expert English teacher for Vietnamese primary students. 
  Generate a mini English game that STRICTLY follows the "GLOBAL SUCCESS" (Vietnam National Curriculum) textbook series for Grade ${grade}.
  
  Target Grade: ${grade}
  Game Type: ${gameType}
  
  Curriculum Guidelines (STRICT ADHERENCE REQUIRED):
  - Grade 1-2: Focus on phonics (letters a-z), basic colors, numbers 1-10, family members, body parts, and simple classroom objects. Use very short phrases (e.g., "This is a...", "I have a...").
  - Grade 3-4: Focus on school subjects, daily routines, hobbies, weather, and locations in the school. Use simple present tense and basic questions (e.g., "What are you doing?", "Where is the...?").
  - Grade 5-6: Focus on past experiences (simple past), future plans (going to), health problems, directions, and describing people/places.
  - Grade 6+: Follow the Global Success Grade 6/7 curriculum focusing on community service, environment, and hobbies.
  
  Difficulty Adjustment & Scoring:
  - The students are Vietnamese children learning English as a second language. 
  - Keep vocabulary simple and directly from the Global Success units.
  - Avoid complex idioms or advanced academic words.
  - Instructions must be very clear and simple.
  - For each question, assign a "points" value based on its difficulty:
    - Easy: 10 points
    - Medium: 15 points
    - Hard: 20 points
  - Mix easy, medium, and hard questions in the game.
 
  The game must contain 5 to 7 questions.
  Provide a title and clear instructions for the student.
  
  For "Word matching", provide pairs (e.g., English word and its Vietnamese meaning).
  For "Sentence building", provide 3-5 scrambled words.
  For "Dictation", provide the "audioText" (the word or phrase to be dictated) and set "question" to "Listen and write the word/phrase".
  For "Pronunciation", provide the "word" to be pronounced, set "question" to "Listen and pronounce the word", and set "answer" to the same word.
  For "Science quiz", provide a multiple-choice question about basic science or nature in English (CLIL approach).
  `;

  const responseSchema = {
    type: "object",
    properties: {
      type: { type: "string" },
      title: { type: "string" },
      instructions: { type: "string" },
      questions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            type: { type: "string" },
            question: { type: "string" },
            options: {
              type: "array",
              items: { type: "string" },
            },
            answer: { type: "string" },
            explanation: { type: "string" },
            audioText: { type: "string" },
            word: { type: "string" },
            points: { type: "integer" },
          },
          required: ["id", "type", "question", "answer", "points"],
        },
      },
    },
    required: ["type", "title", "instructions", "questions"],
  };

  const apiResponse = await fetch("/api/gemini", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt,
      responseSchema,
    }),
  });

  if (!apiResponse.ok) {
    const errorData = await apiResponse.json();
    throw new Error(errorData.error || "Failed to generate game content");
  }

  const data = await apiResponse.json();
  return JSON.parse(data.text) as DailyGame;
}
