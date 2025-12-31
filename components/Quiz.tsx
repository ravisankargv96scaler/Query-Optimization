import React, { useState } from 'react';
import { GraduationCap, CheckCircle, XCircle, RefreshCw, Trophy, ArrowRight } from 'lucide-react';
import { Question } from '../types';

const questions: Question[] = [
  {
    id: 1,
    text: "What is the Big O time complexity of a Full Table Scan?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N^2)"],
    correctAnswer: 2,
    explanation: "O(N) means the time taken grows linearly with the number of rows. 1 million rows = 1 million checks."
  },
  {
    id: 2,
    text: "Which data structure is most commonly used for database indexes?",
    options: ["Linked List", "B-Tree", "Hash Map", "Array"],
    correctAnswer: 1,
    explanation: "B-Trees (Balanced Trees) are efficient for disk storage, allowing log(N) lookups, insertions, and deletions."
  },
  {
    id: 3,
    text: "Why is the query 'WHERE name LIKE %data' considered non-SARGable?",
    options: ["Because 'name' is a string", "It contains a syntax error", "Leading wildcards prevent index seeking", "It returns too many rows"],
    correctAnswer: 2,
    explanation: "A leading wildcard ('%') means the match could be anywhere. The index is sorted by the first letter, so the DB can't use the sort order to skip data."
  }
];

const Quiz: React.FC = () => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleOptionSelect = (optionIdx: number) => {
    setAnswers(prev => ({ ...prev, [currentQuestionIdx]: optionIdx }));
  };

  const handleNext = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentQuestionIdx(0);
    setShowResults(false);
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) score++;
    });
    return score;
  };

  if (showResults) {
    const score = calculateScore();
    const isPerfect = score === questions.length;

    return (
      <div className="p-6 md:p-8 flex flex-col items-center justify-center h-full text-center">
        <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 max-w-lg w-full">
           <Trophy className={`w-16 h-16 mx-auto mb-6 ${isPerfect ? 'text-yellow-400' : 'text-slate-500'}`} />
           <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
           <p className="text-slate-400 mb-8">You scored {score} out of {questions.length}</p>
           
           <div className="space-y-4 mb-8 text-left">
             {questions.map((q, idx) => (
               <div key={q.id} className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                 <div className="flex items-center gap-2 mb-2 font-bold text-white">
                   {answers[idx] === q.correctAnswer ? (
                     <CheckCircle className="text-emerald-500 w-5 h-5" />
                   ) : (
                     <XCircle className="text-red-500 w-5 h-5" />
                   )}
                   Question {idx + 1}
                 </div>
                 <p className="text-sm text-slate-300 mb-2">{q.text}</p>
                 <p className="text-xs text-slate-500">
                   <span className="font-bold">Correct Answer:</span> {q.options[q.correctAnswer]}
                 </p>
               </div>
             ))}
           </div>

           <button 
             onClick={resetQuiz}
             className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2 w-full transition-colors"
           >
             <RefreshCw className="w-5 h-5" /> Try Again
           </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIdx];
  const hasAnswered = answers[currentQuestionIdx] !== undefined;

  return (
    <div className="p-6 md:p-8 flex flex-col h-full items-center">
      <div className="max-w-2xl w-full">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center justify-center gap-2">
            <GraduationCap className="text-blue-400" />
            Knowledge Check
          </h2>
          <div className="flex justify-center gap-2 mt-4">
            {questions.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-2 w-12 rounded-full transition-colors ${
                  idx === currentQuestionIdx ? 'bg-blue-500' : 
                  idx < currentQuestionIdx ? 'bg-blue-900' : 'bg-slate-800'
                }`} 
              />
            ))}
          </div>
        </div>

        <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl min-h-[400px] flex flex-col">
           <h3 className="text-xl font-semibold text-white mb-6">
             {currentQuestionIdx + 1}. {currentQ.text}
           </h3>

           <div className="space-y-3 flex-grow">
             {currentQ.options.map((option, idx) => {
               const isSelected = answers[currentQuestionIdx] === idx;
               return (
                 <button
                   key={idx}
                   onClick={() => handleOptionSelect(idx)}
                   className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                     isSelected 
                       ? 'bg-blue-600 border-blue-500 text-white ring-2 ring-blue-500/30' 
                       : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600'
                   }`}
                 >
                   <span className="inline-block w-6 font-mono opacity-50 mr-2">{String.fromCharCode(65 + idx)}.</span>
                   {option}
                 </button>
               );
             })}
           </div>

           <div className="mt-8 flex justify-end">
             <button
               onClick={handleNext}
               disabled={!hasAnswered}
               className="bg-blue-500 hover:bg-blue-400 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg font-bold transition-all flex items-center gap-2"
             >
               {currentQuestionIdx === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
               <ArrowRight className="w-4 h-4" />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;