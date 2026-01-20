import React, { useState, useEffect } from 'react';
import { PLANETS } from '../constants';
import { HelpCircle, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface Question {
  text: string;
  options: string[];
  correct: string;
}

const PlanetQuiz: React.FC<{ onComplete: (score: number) => void; onHome: () => void }> = ({ onComplete, onHome }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [strikes, setStrikes] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const generateQuiz = () => {
    const qList: Question[] = [
      { text: "Which planet is closest to the Sun?", options: ["Mercury", "Venus", "Earth", "Mars"], correct: "Mercury" },
      { text: "Which planet has the most moons?", options: ["Jupiter", "Saturn", "Uranus", "Neptune"], correct: "Saturn" },
      { text: "Which planet is known as the 'Red Planet'?", options: ["Mars", "Venus", "Jupiter", "Saturn"], correct: "Mars" },
      { text: "Which is the largest planet in our solar system?", options: ["Jupiter", "Saturn", "Neptune", "Earth"], correct: "Jupiter" },
      { text: "Which planet is often called the 'Morning Star'?", options: ["Venus", "Mars", "Mercury", "Jupiter"], correct: "Venus" },
    ];
    setQuestions(qList.sort(() => Math.random() - 0.5));
    setCurrentIdx(0);
    setScore(0);
    setStrikes(0);
    setGameOver(false);
  };

  useEffect(() => { generateQuiz(); }, []);

  const handleAnswer = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    if (opt === questions[currentIdx].correct) {
      setScore(s => s + 10);
    } else {
      setStrikes(s => s + 1);
      if (strikes + 1 >= 3) {
          setTimeout(() => setGameOver(true), 1000);
      }
    }

    setTimeout(() => {
      if (currentIdx < questions.length - 1) {
        setCurrentIdx(c => c + 1);
        setSelected(null);
      } else {
        setGameOver(true);
        onComplete(score);
      }
    }, 1200);
  };

  if (gameOver) {
    return (
      <div className="text-center p-12 bg-white/5 rounded-[3rem] border border-white/10 max-w-xl mx-auto mt-12 animate-fade-in">
        <h2 className="text-4xl font-black mb-4 uppercase">Mission Report</h2>
        <div className="text-7xl mb-6">{score >= 30 ? '🎖️' : '🔭'}</div>
        <p className="text-2xl font-mono text-blue-400 mb-8">Score: {score}</p>
        <div className="flex gap-4 justify-center">
            <button onClick={generateQuiz} className="bg-blue-600 px-6 py-3 rounded-xl font-bold flex items-center">
                <RotateCcw className="mr-2" size={20}/> Retry
            </button>
            <button onClick={onHome} className="bg-gray-700 px-6 py-3 rounded-xl font-bold">Return Home</button>
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  if (!q) return null;

  return (
    <div className="max-w-2xl mx-auto p-6 mt-12 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-2">
            <HelpCircle className="text-blue-400" />
            <h3 className="font-bold text-xl uppercase tracking-widest">Planet Quiz</h3>
        </div>
        <div className="flex space-x-2">
            {[...Array(3)].map((_, i) => (
                <div key={i} className={`w-3 h-3 rounded-full ${i < strikes ? 'bg-red-500' : 'bg-gray-700'}`}></div>
            ))}
        </div>
      </div>

      <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/10 shadow-2xl">
        <h4 className="text-2xl font-bold mb-8 text-center">{q.text}</h4>
        <div className="grid gap-4">
            {q.options.map(opt => (
                <button 
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  disabled={!!selected}
                  className={`p-4 rounded-xl font-bold text-lg transition-all border-2 ${
                    selected === opt 
                      ? (opt === q.correct ? 'bg-green-500/20 border-green-500' : 'bg-red-500/20 border-red-500')
                      : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-blue-500'
                  }`}
                >
                    {opt}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default PlanetQuiz;