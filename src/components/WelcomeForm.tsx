import React, { useState } from "react";
import { Grade, StudentInfo } from "../types";
import { motion } from "motion/react";
import { BookOpen, User, Calendar, Hash } from "lucide-react";

interface WelcomeFormProps {
  onRegister: (info: Omit<StudentInfo, "points" | "streak" | "lastCheckIn" | "level" | "rank" | "uid" | "totalCheckInDays" | "missedDays" | "attendanceRate" | "performance" | "history">) => void;
}

export default function WelcomeForm({ onRegister }: WelcomeFormProps) {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(6);
  const [grade, setGrade] = useState<Grade>("1-2");
  const [className, setClassName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && age && grade && className) {
      onRegister({ name, age, grade, className, role: "student" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-xl border-4 border-school-orange"
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black text-orange-600 mb-2 tracking-tight">WELCOME!</h1>
        <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Start your English Quest</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
            <User size={18} className="text-orange-500" /> Student Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-orange-400 focus:outline-none font-bold transition-colors"
            placeholder="Enter student name"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                  <Calendar size={18} className="text-orange-500" /> Age
                </label>
                <input
                  type="number"
                  min="6"
                  max="15"
                  required
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value))}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-orange-400 focus:outline-none font-bold transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                  <BookOpen size={18} className="text-orange-500" /> Grade
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value as Grade)}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-orange-400 focus:outline-none font-bold transition-colors appearance-none bg-white"
                >
                  <option value="1-2">Grade 1-2</option>
                  <option value="3-4">Grade 3-4</option>
                  <option value="5-6">Grade 5-6</option>
                  <option value="6+">Grade 6+</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                <Hash size={18} className="text-orange-500" /> Class
              </label>
              <input
                type="text"
                required
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full px-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-orange-400 focus:outline-none font-bold transition-colors"
                placeholder="e.g. 3A1"
              />
            </div>

        <button
          type="submit"
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-5 rounded-2xl shadow-lg shadow-orange-200 transition-all transform hover:scale-[1.02] active:scale-[0.98] tracking-widest"
        >
          START MY QUEST!
        </button>
      </form>
    </motion.div>
  );
}
