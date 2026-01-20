import React, { useState, useEffect } from 'react';
import { CONSTELLATIONS } from '../constants';
import { getConstellationStory } from '../services/aiService';
import { Check, X, RotateCcw, HelpCircle } from 'lucide-react';
import { ConstellationQuestion } from '../types';

interface ConstellationQuizProps {
  onComplete: (score: number) => void;
  onHome: () => void;
}

const ConstellationQuiz: React.FC<ConstellationQuizProps> = ({ onComplete, onHome }) => {
  // Game State
  const [questions, setQuestions] = useState<ConstellationQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [story, setStory] = useState<string | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [loadingStory, setLoadingStory] = useState(false);

  // Initialization - Shuffle Questions
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    // Fisher-Yates shuffle
    const shuffled = [...CONSTELLATIONS];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setQuestions(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setQuizFinished(false);
    setSelectedOption(null);
    setIsCorrect(null);
    setStory(null);
  };

  const currentQuestion = questions[currentIndex];

  const handleAnswer = async (option: string) => {
    if (selectedOption) return; // Prevent double clicking
    setSelectedOption(option);

    const correct = option === currentQuestion.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 10);
      setLoadingStory(true);
      const fact = await getConstellationStory(currentQuestion.name);
      setStory(fact);
      setLoadingStory(false);
    } else {
      // Immediate feedback, but user can read story on "Next"
      setStory(`The pattern shown is ${currentQuestion.correctAnswer}. ${currentQuestion.shapeDescription}`);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setStory(null);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setQuizFinished(true);
    // Determine score percentage
    // Note: Score is accumulated during play. Max score is questions.length * 10
    const finalPercentage = Math.round((score / (questions.length * 10)) * 100);
    onComplete(finalPercentage);
  }

  // Loading state
  if (questions.length === 0) return <div className="text-center p-10">Initializing Navigation Systems...</div>;

  if (quizFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 bg-white/5 rounded-3xl border border-white/10 max-w-2xl mx-auto mt-10 animate-fade-in">
        <h2 className="text-4xl font-bold mb-4 text-yellow-400">Mission Complete!</h2>
        <p className="text-2xl mb-8">Final Score: <span className="font-mono text-blue-300">{score}</span> / {questions.length * 10}</p>

        {score >= (questions.length * 10 * 0.6) ? (
          <div className="mb-8 text-8xl animate-bounce">🏆</div>
        ) : (
          <div className="mb-8 text-8xl">🔭</div>
        )}

        <p className="mb-8 text-gray-300 max-w-md">
          {score >= 60 ? "Amazing work, Star Detective! You successfully identified the constellations." : "Good practice! Keep scanning the skies!"}
        </p>

        <div className="flex gap-4">
          <button onClick={startNewGame} className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold flex items-center transition-transform hover:scale-105 shadow-lg shadow-blue-600/20">
            <RotateCcw className="mr-2" size={20} /> Play Again
          </button>
          <button onClick={onHome} className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition-colors">
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-3">
          <div className="bg-purple-600 p-2 rounded-lg"><HelpCircle size={24} /></div>
          <h2 className="text-2xl font-bold text-purple-100">Star Detective</h2>
        </div>
        <div className="bg-blue-900/50 px-4 py-2 rounded-lg font-mono border border-blue-500/30 text-blue-200">
          Score: {score}
        </div>
      </div>

      <div className="bg-gray-900/60 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-gray-700 shadow-2xl relative overflow-hidden">
        {/* Progress Bar */}
        <div
          className="absolute top-0 left-0 h-1.5 bg-gradient-to-r from-blue-600 to-purple-500 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        ></div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Visualization */}
          <div className="flex flex-col items-center">
            <div className="relative w-full aspect-square bg-black rounded-2xl border border-white/10 shadow-inner overflow-hidden mb-4 group">
              {/* Star Field Background */}
              <div className="absolute inset-0 opacity-50 starfield-bg"></div>

              {/* The Constellation Drawing */}
              <svg className="absolute inset-0 w-full h-full p-8" viewBox="0 0 100 100">
                {/* Connecting Lines */}
                <polyline
                  points={currentQuestion.starCoordinates.map(p => `${p.x},${p.y}`).join(' ')}
                  fill="none"
                  stroke="rgba(59, 130, 246, 0.5)"
                  strokeWidth="1"
                  strokeDasharray="4"
                  className="animate-pulse"
                />
                {/* Stars */}
                {currentQuestion.starCoordinates.map((coord, idx) => (
                  <circle
                    key={idx}
                    cx={coord.x}
                    cy={coord.y}
                    r="2"
                    className="fill-white drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]"
                  />
                ))}
              </svg>

              <div className="absolute bottom-4 left-0 right-0 text-center">
                <span className="text-xs text-gray-500 uppercase tracking-widest">Telescope View</span>
              </div>
            </div>
          </div>

          {/* Right: Question */}
          <div>
            <div className="mb-6">
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider bg-white/5 px-3 py-1 rounded-full">Question {currentIndex + 1} of {questions.length}</span>
              <h3 className="text-3xl font-bold mt-4 mb-2">Identify the Constellation</h3>
              <p className="text-gray-400 italic">"Can you match this star pattern to its name?"</p>
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                let btnClass = "w-full p-4 rounded-xl text-left font-semibold transition-all border-2 flex justify-between items-center ";

                if (selectedOption === option) {
                  if (option === currentQuestion.correctAnswer) {
                    btnClass += "bg-green-500/20 border-green-500 text-green-300 shadow-[0_0_20px_rgba(34,197,94,0.2)]";
                  } else {
                    btnClass += "bg-red-500/20 border-red-500 text-red-300";
                  }
                } else if (selectedOption && option === currentQuestion.correctAnswer) {
                  // Show correct answer
                  btnClass += "bg-green-500/10 border-green-500/30 text-green-300 opacity-60";
                } else if (selectedOption) {
                  // Fade out others
                  btnClass += "bg-white/5 border-transparent text-gray-600 opacity-30";
                } else {
                  btnClass += "bg-white/5 border-white/5 hover:bg-white/10 hover:border-blue-500/50 hover:shadow-lg text-gray-200";
                }

                return (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    disabled={!!selectedOption}
                    className={btnClass}
                  >
                    {option}
                    {selectedOption === option && option === currentQuestion.correctAnswer && <Check size={20} />}
                    {selectedOption === option && option !== currentQuestion.correctAnswer && <X size={20} />}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div className="mt-6 animate-fade-in">
                <div className={`p-4 rounded-lg mb-4 text-sm leading-relaxed border ${isCorrect ? 'bg-green-900/20 border-green-500/20 text-green-200' : 'bg-red-900/20 border-red-500/20 text-red-200'}`}>
                  <div className="font-bold mb-1">{isCorrect ? 'Correct Analysis!' : 'Target Mismatch.'}</div>
                  {loadingStory ? 'Accessing Database...' : story}
                </div>
                <button
                  onClick={nextQuestion}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-3 rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-lg"
                >
                  {currentIndex === questions.length - 1 ? 'Complete Mission' : 'Next Sector ->'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConstellationQuiz;