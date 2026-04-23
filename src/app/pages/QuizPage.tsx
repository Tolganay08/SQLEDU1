import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { ArrowLeft, CheckCircle2, XCircle, Trophy, Moon, Sun } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

const quizData = [
  {
    question: 'SQL аббревиатурасы нені білдіреді?',
    options: ['Structured Query Language', 'Simple Question Language', 'Standard Query Logic', 'System Query Language'],
    correct: 0,
  },
  {
    question: 'Деректерді оқу командасы?',
    options: ['GET', 'SELECT', 'READ', 'FETCH'],
    correct: 1,
  },
  {
    question: 'Жазба қосу командасы?',
    options: ['ADD', 'INSERT', 'CREATE', 'NEW'],
    correct: 1,
  },
  {
    question: 'Деректерді өшіру командасы?',
    options: ['REMOVE', 'DROP', 'DELETE', 'ERASE'],
    correct: 2,
  },
  {
    question: 'WHERE операторы не істейді?',
    options: ['Сұрыптау', 'Фильтрлеу', 'Біріктіру', 'Санау'],
    correct: 1,
  },
];

export default function QuizPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { courseId } = useParams<{ courseId: string }>();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(quizData.length).fill(false));

  const handleAnswer = () => {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === quizData[currentQuestion].correct;
    if (isCorrect && !answeredQuestions[currentQuestion]) {
      setScore(score + 1);
    }
    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestion] = true;
    setAnsweredQuestions(newAnswered);
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const isCorrect = selectedAnswer === quizData[currentQuestion].correct;
  const progressPercent = Math.round(((currentQuestion + 1) / quizData.length) * 100);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(`/course/${courseId}`)}
            className="text-slate-600 dark:text-slate-400"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1 mx-6">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {currentQuestion + 1} / {quizData.length}
              </span>
              <span className="text-xs text-red-600 dark:text-red-400">{progressPercent}%</span>
            </div>
            <Progress value={progressPercent} className="h-1" />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-medium text-slate-900 dark:text-white">{score}/{quizData.length}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-slate-600 dark:text-slate-400"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {currentQuestion < quizData.length ? (
          <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
            <div className="mb-6">
              <h2 className="text-lg font-medium text-slate-900 dark:text-white mb-1">
                {quizData[currentQuestion].question}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">Дұрыс жауапты таңдаңыз</p>
            </div>

            <div className="space-y-2 mb-6">
              {quizData[currentQuestion].options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrectOption = index === quizData[currentQuestion].correct;
                let buttonClass = 'w-full text-left p-4 rounded-lg border transition-all text-sm';

                if (showResult) {
                  if (isCorrectOption) {
                    buttonClass += ' border-green-500 bg-green-50 dark:bg-green-950 text-green-900 dark:text-green-300';
                  } else if (isSelected && !isCorrectOption) {
                    buttonClass += ' border-red-500 bg-red-50 dark:bg-red-950 text-red-900 dark:text-red-300';
                  } else {
                    buttonClass += ' border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                  }
                } else if (isSelected) {
                  buttonClass += ' border-red-600 dark:border-red-500 bg-red-50 dark:bg-red-950 text-red-900 dark:text-red-100';
                } else {
                  buttonClass += ' border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700';
                }

                return (
                  <button
                    key={index}
                    onClick={() => !showResult && setSelectedAnswer(index)}
                    disabled={showResult}
                    className={buttonClass}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showResult && isCorrectOption && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                      {showResult && isSelected && !isCorrectOption && <XCircle className="w-5 h-5 text-red-600" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div className={`p-3 rounded-lg mb-4 border ${isCorrect ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'}`}>
                <p className={`text-sm font-medium ${isCorrect ? 'text-green-900 dark:text-green-300' : 'text-red-900 dark:text-red-300'}`}>
                  {isCorrect ? '✓ Дұрыс!' : '✗ Қате'}
                </p>
              </div>
            )}

            {!showResult ? (
              <Button
                onClick={handleAnswer}
                disabled={selectedAnswer === null}
                className="w-full bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-10 text-sm"
              >
                Тексеру
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                className="w-full bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-10 text-sm"
              >
                {currentQuestion < quizData.length - 1 ? 'Келесі' : 'Аяқтау'}
              </Button>
            )}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-8 text-center">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-950 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-amber-500" />
            </div>
            <h2 className="text-xl font-medium text-slate-900 dark:text-white mb-2">Аяқталды!</h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mb-6">
              Нәтиже: {score} / {quizData.length} ({Math.round((score / quizData.length) * 100)}%)
            </p>
            <Button
              onClick={() => navigate(`/course/${courseId}`)}
              className="bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white px-6 h-10 text-sm"
            >
              Курсқа оралу
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
