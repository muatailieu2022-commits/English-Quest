import React from "react";
import { StudentInfo } from "../types";
import { Trophy, Flame, Star, Award } from "lucide-react";
import { motion } from "motion/react";

interface StatusCardProps {
  student: StudentInfo;
}

export default function StatusCard({ student }: StatusCardProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-4 rounded-2xl shadow-sm border-2 border-blue-50 border-b-4 border-b-blue-200"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <Trophy size={20} />
          </div>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Level</span>
        </div>
        <div className="text-xl font-bold text-gray-800">{student.level}</div>
      </motion.div>

      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-4 rounded-2xl shadow-sm border-2 border-yellow-50 border-b-4 border-b-yellow-200"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
            <Star size={20} />
          </div>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Points</span>
        </div>
        <div className="text-xl font-bold text-gray-800">{student.points}</div>
      </motion.div>

      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-4 rounded-2xl shadow-sm border-2 border-orange-50 border-b-4 border-b-orange-200"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
            <Flame size={20} />
          </div>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Streak</span>
        </div>
        <div className="text-xl font-bold text-gray-800">{student.streak} Days</div>
      </motion.div>

      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-4 rounded-2xl shadow-sm border-2 border-purple-50 border-b-4 border-b-purple-200"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
            <Award size={20} />
          </div>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Rank</span>
        </div>
        <div className="text-xl font-bold text-gray-800">{student.rank}</div>
      </motion.div>
    </div>
  );
}
