import React, { useState, useRef } from "react";
import { DailyGame, Question } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, XCircle, ArrowRight, Star, Volume2, Mic, MicOff } from "lucide-react";
import confetti from "canvas-confetti";

interface GameViewProps {
  game: DailyGame;
  onComplete: (totalPoints: number, categoricalScores: Record<string, number>) => void;
}

const CORRECT_SOUND = "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3";
const INCORRECT_SOUND = "https://assets.mixkit.co/active_storage/sfx/951/951-preview.mp3";
const COMPLETE_SOUND = "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3";

export default function GameView({ game, onComplete }: GameViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [shouldShake, setShouldShake] = useState(false);
  const [showRedFlash, setShowRedFlash] = useState(false);
  const [totalPoints, setTotalPoints] = useState(0);
  const [categoricalScores, setCategoricalScores] = useState<Record<string, number>>({
    dictation: 0,
    pronunciation: 0,
    grammar: 0,
    science: 0
  });
  const [showExplanation, setShowExplanation] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  // Preload audio objects
  const correctAudio = useRef(new Audio(CORRECT_SOUND));
  const incorrectAudio = useRef(new Audio(INCORRECT_SOUND));
  const completeAudio = useRef(new Audio(COMPLETE_SOUND));

  const currentQuestion = game.questions[currentIndex];

  const playSound = (type: "correct" | "incorrect" | "complete") => {
    let audio;
    if (type === "correct") audio = correctAudio.current;
    else if (type === "incorrect") audio = incorrectAudio.current;
    else audio = completeAudio.current;
    
    audio.currentTime = 0;
    audio.play().catch(e => console.log("Audio play failed", e));
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support speech recognition. Please try Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      handleAnswer(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return;

    setSelectedAnswer(answer);
    const correct = answer.toLowerCase().trim() === currentQuestion.answer.toLowerCase().trim();
    setIsCorrect(correct);
    
    if (correct) {
      setTotalPoints((p) => p + currentQuestion.points);
      setCategoricalScores(prev => ({
        ...prev,
        [currentQuestion.type]: (prev[currentQuestion.type] || 0) + currentQuestion.points
      }));
      playSound("correct");
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#3B82F6", "#60A5FA", "#93C5FD"],
      });
    } else {
      setShouldShake(true);
      setShowRedFlash(true);
      playSound("incorrect");
      setTimeout(() => {
        setShouldShake(false);
        setShowRedFlash(false);
      }, 500);
    }
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentIndex < game.questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setShowExplanation(false);
    } else {
      playSound("complete");
      onComplete(totalPoints, categoricalScores);
    }
  };

  return (
    <motion.div 
      animate={shouldShake ? { x: [-10, 10, -10, 10, 0] } : {}}
      transition={{ duration: 0.4 }}
      className={`max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border-4 relative transition-colors duration-300 ${
        showRedFlash ? "border-red-500 bg-red-50" : "border-blue-50"
      }`}
    >
      
      {/* Feedback Overlay */}
      <AnimatePresence>
        {selectedAnswer && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              className={`px-8 py-4 rounded-full text-4xl font-black shadow-2xl flex items-center gap-4 ${
                isCorrect ? "bg-green-500 text-white" : "bg-red-500 text-white"
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 size={48} />
                  CORRECT!
                </>
              ) : (
                <>
                  <XCircle size={48} />
                  INCORRECT
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-blue-600 p-6 text-white">
        <div className="flex justify-between items-center mb-4">
          <span className="bg-blue-500 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <Star size={14} className="fill-current" />
            {currentQuestion.points} pts
          </span>
          <span className="font-bold">
            Question {currentIndex + 1} of {game.questions.length}
          </span>
        </div>
        <h2 className="text-2xl font-bold">{game.title}</h2>
        <p className="text-blue-100 mt-2">{game.instructions}</p>
      </div>

      <div className="p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-xl font-bold text-gray-800 leading-relaxed">
              {currentQuestion.question}
            </div>

            {(currentQuestion.audioText || currentQuestion.word) && (
              <div className="flex justify-center gap-4 py-4">
                <button
                  onClick={() => speak(currentQuestion.audioText || currentQuestion.word!)}
                  className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors shadow-lg shadow-blue-100"
                >
                  <Volume2 size={40} />
                </button>

                {currentQuestion.word && (
                  <button
                    onClick={startListening}
                    disabled={!!selectedAnswer || isListening}
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-lg ${
                      isListening 
                        ? "bg-red-500 text-white animate-pulse" 
                        : "bg-green-100 text-green-600 hover:bg-green-200 shadow-green-100"
                    }`}
                  >
                    {isListening ? <MicOff size={40} /> : <Mic size={40} />}
                  </button>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.word && selectedAnswer && (
                <div className="text-center p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                  <p className="text-sm text-gray-500 mb-1">You said:</p>
                  <p className="text-2xl font-black text-blue-600 italic">"{selectedAnswer}"</p>
                </div>
              )}

              {currentQuestion.options ? (
                currentQuestion.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option)}
                    disabled={!!selectedAnswer}
                    className={`w-full p-4 rounded-2xl text-left font-semibold transition-all border-2 ${
                      selectedAnswer === option
                        ? isCorrect
                          ? "bg-green-50 border-green-500 text-green-700"
                          : "bg-red-50 border-red-500 text-red-700"
                        : selectedAnswer && option === currentQuestion.answer
                        ? "bg-green-50 border-green-500 text-green-700"
                        : "bg-gray-50 border-gray-200 hover:border-blue-400 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {selectedAnswer === option && (
                        isCorrect ? <CheckCircle2 className="text-green-500" /> : <XCircle className="text-red-500" />
                      )}
                    </div>
                  </button>
                ))
              ) : currentQuestion.word ? (
                <div className="text-center py-4">
                  {!selectedAnswer && (
                    <p className="text-gray-500 animate-bounce">Tap the green microphone and speak!</p>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                   <input
                    type="text"
                    disabled={!!selectedAnswer}
                    placeholder="Type your answer here..."
                    className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-blue-400 focus:outline-none font-semibold"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAnswer((e.target as HTMLInputElement).value);
                    }}
                  />
                  <button 
                    onClick={(e) => {
                      const input = (e.currentTarget.previousSibling as HTMLInputElement);
                      handleAnswer(input.value);
                    }}
                    disabled={!!selectedAnswer}
                    className="w-full bg-blue-600 text-white p-4 rounded-2xl font-bold hover:bg-blue-700 transition-colors"
                  >
                    Submit Answer
                  </button>
                </div>
              )}
            </div>

            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-2xl ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-blue-50 text-blue-800'}`}
              >
                <p className="font-bold mb-1">{isCorrect ? 'Great job!' : 'Keep learning!'}</p>
                <p className="text-sm opacity-90">{currentQuestion.explanation || `The correct answer is: ${currentQuestion.answer}`}</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {selectedAnswer && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={nextQuestion}
            className="mt-8 w-full flex items-center justify-center gap-2 bg-gray-800 text-white p-4 rounded-2xl font-bold hover:bg-gray-900 transition-all"
          >
            {currentIndex < game.questions.length - 1 ? 'Next Question' : 'Finish Challenge'}
            <ArrowRight size={20} />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
