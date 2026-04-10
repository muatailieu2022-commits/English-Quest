import React, { useState, useEffect, useCallback } from "react";
import { StudentInfo, DailyGame, LEVELS, RANKS } from "./types";
import { generateDailyGame } from "./services/gemini";
import WelcomeForm from "./components/WelcomeForm";
import StatusCard from "./components/StatusCard";
import GameView from "./components/GameView";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, LogOut, Loader2, AlertCircle, CheckCircle2, Home } from "lucide-react";
import confetti from "canvas-confetti";
import { db, doc, setDoc, getDoc, updateDoc } from "./lib/firebase";

const STORAGE_KEY = "english_quest_student_data";

export default function App() {
  const [student, setStudent] = useState<StudentInfo | null>(null);
  const [game, setGame] = useState<DailyGame | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gameStatus, setGameStatus] = useState<"idle" | "playing" | "completed">("idle");
  const [lastScore, setLastScore] = useState(0);
  const [showConfirm, setShowConfirm] = useState<{
    message: string;
    onConfirm: () => void;
  } | null>(null);

  // Load student data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsedData: StudentInfo = JSON.parse(savedData);
      
      // Check for missed days and apply point reduction
      if (parsedData.lastCheckIn) {
        const lastDate = new Date(parsedData.lastCheckIn);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays > 1) {
          // Missed days! Reduce points by 5% per day missed
          const reductionFactor = Math.min(0.5, (diffDays - 1) * 0.05);
          const pointsLost = Math.floor(parsedData.points * reductionFactor);
          const newPoints = parsedData.points - pointsLost;
          
          parsedData.points = newPoints;
          parsedData.streak = 0; // Reset streak
          parsedData.missedDays += (diffDays - 1);
          
          // Add penalty records to history
          for (let i = 1; i < diffDays; i++) {
            const missedDate = new Date(lastDate);
            missedDate.setDate(lastDate.getDate() + i);
            
            const penaltyRecord = {
              date: missedDate.toISOString(),
              pointsEarned: 0,
              penaltyApplied: true,
              scores: {
                pronunciation: 0,
                grammar: 0,
                science: 0,
                dictation: 0
              }
            };
            parsedData.history = [penaltyRecord, ...parsedData.history].slice(0, 30);
          }
          
          // Update level and rank based on new points
          const newLevel = LEVELS.reduce((prev, curr) => 
            newPoints >= curr.minPoints ? curr.name : prev, LEVELS[0].name);
          const newRank = RANKS[Math.min(RANKS.length - 1, Math.floor(newPoints / 500))];
          
          parsedData.level = newLevel;
          parsedData.rank = newRank;
          parsedData.attendanceRate = Math.min(100, Math.round((parsedData.totalCheckInDays / (parsedData.totalCheckInDays + parsedData.missedDays)) * 100));
          
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsedData));
          
          // Sync to Firestore if enabled
          if (db && parsedData.uid) {
            setDoc(doc(db, "students", parsedData.uid), parsedData).catch(console.error);
          }
        }
      }
      setStudent(parsedData);
    }
  }, []);

  const handleRegister = (info: Omit<StudentInfo, "points" | "streak" | "lastCheckIn" | "level" | "rank" | "uid" | "totalCheckInDays" | "missedDays" | "attendanceRate" | "performance" | "history">) => {
    const newStudent: StudentInfo = {
      ...info,
      points: 0,
      streak: 0,
      lastCheckIn: null,
      level: LEVELS[0].name,
      rank: RANKS[0],
      uid: "local-user-" + Date.now(), // Placeholder for local users
      role: info.role || "student",
      totalCheckInDays: 0,
      missedDays: 0,
      attendanceRate: 0,
      performance: {
        pronunciation: 0,
        grammar: 0,
        science: 0,
        dictation: 0
      },
      history: []
    };
    setStudent(newStudent);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newStudent));
  };

  const startDailyChallenge = async () => {
    if (!student) return;
    
    setLoading(true);
    setError(null);
    try {
      const newGame = await generateDailyGame(student.grade);
      setGame(newGame);
      setGameStatus("playing");
    } catch (err) {
      setError("Oops! Something went wrong while preparing your challenge. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGameComplete = async (totalPoints: number, categoricalScores: Record<string, number>) => {
    if (!student) return;

    setLastScore(totalPoints);
    const pointsEarned = totalPoints;
    const newPoints = student.points + pointsEarned;
    
    // Update streak
    const today = new Date().toISOString().split('T')[0];
    const lastCheckIn = student.lastCheckIn?.split('T')[0];
    const newStreak = lastCheckIn === today ? student.streak : student.streak + 1;

    const newLevel = LEVELS.reduce((prev, curr) => 
      newPoints >= curr.minPoints ? curr.name : prev, LEVELS[0].name);
    const newRank = RANKS[Math.min(RANKS.length - 1, Math.floor(newPoints / 500))];

    const dailyScores = {
      pronunciation: categoricalScores.pronunciation || 0,
      grammar: categoricalScores.grammar || 0,
      science: categoricalScores.science || 0,
      dictation: categoricalScores.dictation || 0,
    };

    const newHistoryRecord = {
      date: new Date().toISOString(),
      pointsEarned,
      penaltyApplied: false,
      scores: dailyScores
    };

    const updatedStudent: StudentInfo = {
      ...student,
      points: newPoints,
      streak: newStreak,
      lastCheckIn: new Date().toISOString(),
      level: newLevel,
      rank: newRank,
      totalCheckInDays: student.totalCheckInDays + 1,
      attendanceRate: Math.min(100, Math.round(((student.totalCheckInDays + 1) / (student.totalCheckInDays + student.missedDays + 1)) * 100)),
      performance: {
        pronunciation: Math.round((student.performance.pronunciation + dailyScores.pronunciation) / 2),
        grammar: Math.round((student.performance.grammar + dailyScores.grammar) / 2),
        science: Math.round((student.performance.science + dailyScores.science) / 2),
        dictation: Math.round((student.performance.dictation + dailyScores.dictation) / 2),
      },
      history: [newHistoryRecord, ...student.history].slice(0, 30)
    };

    setStudent(updatedStudent);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStudent));
    
    // Sync to Firestore if enabled
    if (db && student.uid) {
      try {
        await setDoc(doc(db, "students", student.uid), updatedStudent);
        
        // Also save to daily_scores collection
        const scoreId = `${student.uid}_${today}`;
        await setDoc(doc(db, "daily_scores", scoreId), {
          date: today,
          student_id: student.uid,
          dictation: dailyScores.dictation,
          pronunciation: dailyScores.pronunciation,
          grammar: dailyScores.grammar,
          science: dailyScores.science,
          daily_score: pointsEarned,
          attendance: "present",
          penalty: false
        });
      } catch (err) {
        console.error("Error syncing to Firestore:", err);
      }
    }

    setGameStatus("completed");

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#3B82F6", "#60A5FA", "#93C5FD", "#FBBF24"],
    });
  };

  const handleLogout = () => {
    setShowConfirm({
      message: "Bạn có chắc chắn muốn thoát không? Tiến trình của bạn đã được lưu lại.",
      onConfirm: () => {
        localStorage.removeItem(STORAGE_KEY);
        setStudent(null);
        setGame(null);
        setGameStatus("idle");
        setShowConfirm(null);
      }
    });
  };

  if (!student) {
    return (
      <div className="min-h-screen bg-school-yellow py-12 px-4">
        <WelcomeForm onRegister={handleRegister} />
      </div>
    );
  }

  const hasCompletedToday = student.lastCheckIn?.split('T')[0] === new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-school-yellow pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-school-orange sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-orange-600 p-2 rounded-xl text-white">
              <Sparkles size={24} />
            </div>
            <h1 className="text-2xl font-black text-orange-600 tracking-tight">ENGLISH QUEST</h1>
          </div>
          <div className="flex items-center gap-4">
            {gameStatus !== "idle" && (
              <button
                onClick={() => {
                  if (gameStatus === "playing") {
                    setShowConfirm({
                      message: "Bạn có chắc chắn muốn quay về không? Kết quả của thử thách này sẽ không được lưu.",
                      onConfirm: () => {
                        setGameStatus("idle");
                        setGame(null);
                        setShowConfirm(null);
                      }
                    });
                  } else {
                    setGameStatus("idle");
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 font-bold rounded-xl hover:bg-orange-100 transition-colors"
              >
                <Home size={20} />
                <span className="hidden sm:inline">HOME</span>
              </button>
            )}
            <div className="hidden md:block text-right">
              <p className="font-bold text-gray-800">{student.name} ({student.className})</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 hover:bg-red-50 text-gray-500 hover:text-red-600 rounded-xl transition-colors font-bold text-sm"
              title="Thoát"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline">THOÁT</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        <StatusCard student={student} />

        <AnimatePresence mode="wait">
          {gameStatus === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-8 rounded-3xl shadow-xl border-4 border-school-orange text-center"
            >
              {hasCompletedToday ? (
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800">Challenge Complete!</h2>
                  <p className="text-gray-500 max-w-md mx-auto">
                    You've already completed today's English Quest. Come back tomorrow for a new challenge and keep your streak alive!
                  </p>
                  <div className="bg-blue-50 p-4 rounded-2xl inline-block">
                    <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-1">Next Challenge In</p>
                    <p className="text-2xl font-black text-blue-800">Tomorrow Morning</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-gray-800">Ready for Today's Challenge?</h2>
                  <p className="text-gray-500 max-w-md mx-auto">
                    Complete a small English game to check in and earn points. Remember, missing a day will reduce your points!
                  </p>
                  
                  {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 max-w-md mx-auto">
                      <AlertCircle size={20} />
                      <p className="text-sm font-medium">{error}</p>
                    </div>
                  )}

                  <button
                    onClick={startDailyChallenge}
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-12 rounded-2xl shadow-lg shadow-blue-200 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:transform-none flex items-center gap-3 mx-auto"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin" />
                        Preparing Quest...
                      </>
                    ) : (
                      <>
                        <Sparkles />
                        Start Today's Challenge
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {gameStatus === "playing" && game && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <GameView game={game} onComplete={handleGameComplete} />
            </motion.div>
          )}

          {gameStatus === "completed" && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-12 rounded-3xl shadow-xl border-4 border-green-100 text-center"
            >
              <div className="space-y-6">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-4xl font-black text-gray-800">Awesome Job!</h2>
                <div className="flex justify-center gap-8 py-6">
                  <div className="text-center">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">Points Earned</p>
                    <p className="text-4xl font-black text-yellow-500">+{lastScore}</p>
                  </div>
                </div>
                <p className="text-gray-500 max-w-md mx-auto">
                  You've successfully checked in for today. Your streak is now <span className="font-bold text-orange-500">{student.streak} days</span>!
                </p>
                <button
                  onClick={() => setGameStatus("idle")}
                  className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-4 px-12 rounded-2xl transition-all transform hover:scale-105 active:scale-95"
                >
                  Back to Dashboard
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="max-w-4xl mx-auto px-4 mt-12 text-center text-gray-400 text-sm">
        <p>© 2026 English Quest - Making English Fun Every Day!</p>
      </footer>

      {/* Custom Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirm(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center border-4 border-blue-50"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{showConfirm.message}</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(null)}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={showConfirm.onConfirm}
                  className="flex-1 px-6 py-3 rounded-xl font-bold bg-blue-600 text-white hover:bg-blue-700 transition-shadow shadow-lg shadow-blue-200"
                >
                  Xác nhận
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
