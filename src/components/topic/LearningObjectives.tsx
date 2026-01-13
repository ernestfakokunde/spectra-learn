import React from 'react'
import { MdCheckCircle } from "react-icons/md";

interface LearningObjectivesProps {
  objectives: string[];
}

const LearningObjectives = ({ objectives }: LearningObjectivesProps) => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <MdCheckCircle className="text-blue-600" />
        Learning Objectives
      </h2>
      <ul className="space-y-3">
        {objectives.map((objective, index) => (
          <li key={index} className="flex items-start gap-3">
            <MdCheckCircle className="text-blue-600 shrink-0 mt-0.5" />
            <span className="text-gray-700 leading-relaxed">{objective}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default LearningObjectives

