import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '../components/ui/button';
import { ArrowLeft, Play, RotateCcw, CheckCircle2, AlertCircle, Moon, Sun } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

const exercises = [
  {
    id: 1,
    title: 'SELECT негіздері',
    description: 'Барлық студенттерді таңдау үшін SELECT командасын жазыңыз.',
    task: '`students` кестесінен барлық деректерді таңдаңыз.',
    hint: 'SELECT * FROM students;',
    solution: 'select * from students;',
  },
  {
    id: 2,
    title: 'WHERE фильтрі',
    description: 'Белгілі бір шартты қанағаттандыратын деректерді таңдаңыз.',
    task: '18 жастан үлкен студенттерді таңдаңыз.',
    hint: 'WHERE age > 18',
    solution: 'select * from students where age > 18;',
  },
];

export default function SQLPlayground() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { courseId } = useParams<{ courseId: string }>();
  const [currentExercise, setCurrentExercise] = useState(0);
  const [code, setCode] = useState('');
  const [result, setResult] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const exercise = exercises[currentExercise];

  const handleRun = () => {
    const trimmedCode = code.trim().toLowerCase().replace(/\s+/g, ' ');
    const trimmedSolution = exercise.solution.toLowerCase().replace(/\s+/g, ' ');

    if (trimmedCode === trimmedSolution) {
      setResult('success');
      setFeedback('Дұрыс! Код жақсы жазылды.');
    } else {
      setResult('error');
      setFeedback('Қате. Қайта көріңіз.');
    }
  };

  const handleReset = () => {
    setCode('');
    setResult('idle');
    setFeedback('');
  };

  const handleNext = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      handleReset();
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col transition-colors">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(`/course/${courseId}`)}
              className="text-slate-600 dark:text-slate-400"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-sm font-medium text-slate-900 dark:text-white">SQL Практика</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {currentExercise + 1} / {exercises.length}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-slate-600 dark:text-slate-400"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset} className="h-8 text-xs">
              <RotateCcw className="w-3 h-3 mr-1" />
              Тазалау
            </Button>
            <Button onClick={handleRun} size="sm" className="bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-8 text-xs">
              <Play className="w-3 h-3 mr-1" />
              Жіберу
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-96 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-y-auto">
          <div className="p-4">
            <div className="mb-4">
              <div className="inline-block px-2 py-1 bg-red-600 dark:bg-red-500 text-white text-xs rounded mb-2">
                Тапсырма {exercise.id}
              </div>
              <h2 className="text-base font-medium text-slate-900 dark:text-white mb-2">
                {exercise.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">{exercise.description}</p>
            </div>

            <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mb-4">
              <h3 className="text-xs font-medium text-amber-900 dark:text-amber-300 mb-1">Тапсырма</h3>
              <p className="text-sm text-amber-800 dark:text-amber-400">{exercise.task}</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3 mb-4">
              <h3 className="text-xs font-medium text-slate-900 dark:text-white mb-1">Кеңес</h3>
              <code className="text-xs text-slate-700 dark:text-slate-300 font-mono">{exercise.hint}</code>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
              <h3 className="text-xs font-medium text-slate-900 dark:text-white mb-2">Деректер</h3>
              <div className="bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-slate-700 overflow-hidden">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-800">
                    <tr>
                      <th className="px-3 py-2 text-left text-slate-700 dark:text-slate-300">ID</th>
                      <th className="px-3 py-2 text-left text-slate-700 dark:text-slate-300">Аты</th>
                      <th className="px-3 py-2 text-left text-slate-700 dark:text-slate-300">Жасы</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-200 dark:border-slate-700">
                      <td className="px-3 py-2 text-slate-900 dark:text-white">1</td>
                      <td className="px-3 py-2 text-slate-900 dark:text-white">Айдар</td>
                      <td className="px-3 py-2 text-slate-900 dark:text-white">20</td>
                    </tr>
                    <tr className="border-t border-slate-200 dark:border-slate-700">
                      <td className="px-3 py-2 text-slate-900 dark:text-white">2</td>
                      <td className="px-3 py-2 text-slate-900 dark:text-white">Гүлнар</td>
                      <td className="px-3 py-2 text-slate-900 dark:text-white">17</td>
                    </tr>
                    <tr className="border-t border-slate-200 dark:border-slate-700">
                      <td className="px-3 py-2 text-slate-900 dark:text-white">3</td>
                      <td className="px-3 py-2 text-slate-900 dark:text-white">Ерлан</td>
                      <td className="px-3 py-2 text-slate-900 dark:text-white">22</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col bg-slate-900 dark:bg-black">
          <div className="flex-1 p-4">
            <div className="h-full bg-slate-950 dark:bg-slate-900 rounded-lg border border-slate-700 dark:border-slate-800 overflow-hidden flex flex-col">
              <div className="bg-slate-800 dark:bg-slate-800 px-4 py-2 border-b border-slate-700 dark:border-slate-700 flex items-center justify-between">
                <span className="text-slate-400 text-xs font-mono">query.sql</span>
              </div>
              <div className="flex-1 p-4">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="-- SQL кодын жазыңыз...&#10;SELECT * FROM students;"
                  className="w-full h-full bg-transparent text-green-400 font-mono text-sm resize-none focus:outline-none placeholder:text-slate-600"
                  spellCheck={false}
                />
              </div>
            </div>
          </div>

          {result !== 'idle' && (
            <div className="p-4 pt-0">
              <div className={`rounded-lg p-4 border ${result === 'success' ? 'bg-green-900 dark:bg-green-950 border-green-700 dark:border-green-800' : 'bg-red-900 dark:bg-red-950 border-red-700 dark:border-red-800'}`}>
                <div className="flex items-start gap-3">
                  {result === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${result === 'success' ? 'text-green-100' : 'text-red-100'}`}>
                      {feedback}
                    </p>
                  </div>
                  {result === 'success' && currentExercise < exercises.length - 1 && (
                    <Button
                      onClick={handleNext}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white h-7 text-xs"
                    >
                      Келесі
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
