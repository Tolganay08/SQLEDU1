import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { BookOpen, Clock, Flame, LogOut, Moon, Sparkles, Sun, UserCircle2 } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

const courses = [
  {
    id: 1,
    title: 'SQL негіздері',
    thumbnail: 'https://images.unsplash.com/photo-1637937459053-c788742455be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhYmFzZSUyMHByb2dyYW1taW5nJTIwY29kZXxlbnwxfHx8fDE3NzY4MzYxMzR8MA&ixlib=rb-4.1.0&q=80&w=400',
    duration: '6 сағат',
    lessons: 24,
    difficulty: 'Бастапқы',
    progress: 0,
  },
  {
    id: 2,
    title: 'Деректер сұрауы',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkYXRhYmFzZSUyMHByb2dyYW1taW5nJTIwY29kZXxlbnwxfHx8fDE3NzY4MzYxMzR8MA&ixlib=rb-4.1.0&q=80&w=400',
    duration: '8 сағат',
    lessons: 32,
    difficulty: 'Бастапқы',
    progress: 65,
  },
  {
    id: 3,
    title: 'JOIN операциялары',
    thumbnail: 'https://images.unsplash.com/photo-1742072593996-ebdc5d605a54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkYXRhYmFzZSUyMHByb2dyYW1taW5nJTIwY29kZXxlbnwxfHx8fDE3NzY4MzYxMzR8MA&ixlib=rb-4.1.0&q=80&w=400',
    duration: '10 сағат',
    lessons: 28,
    difficulty: 'Орта',
    progress: 30,
  },
  {
    id: 4,
    title: 'Деректерді өңдеу',
    thumbnail: 'https://images.unsplash.com/photo-1576444356170-66073046b1bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxkYXRhYmFzZSUyMHByb2dyYW1taW5nJTIwY29kZXxlbnwxfHx8fDE3NzY4MzYxMzR8MA&ixlib=rb-4.1.0&q=80&w=400',
    duration: '7 сағат',
    lessons: 22,
    difficulty: 'Орта',
    progress: 0,
  },
  {
    id: 5,
    title: 'Оптимизация',
    thumbnail: 'https://images.unsplash.com/photo-1610758758803-e97eb9837638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxkYXRhYmFzZSUyMHByb2dyYW1taW5nJTIwY29kZXxlbnwxfHx8fDE3NzY4MzYxMzR8MA&ixlib=rb-4.1.0&q=80&w=400',
    duration: '12 сағат',
    lessons: 36,
    difficulty: 'Жоғары',
    progress: 0,
  },
  {
    id: 6,
    title: 'Қауіпсіздік',
    thumbnail: 'https://images.unsplash.com/photo-1619115445441-d6e75309000d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxkYXRhYmFzZSUyMHByb2dyYW1taW5nJTIwY29kZXxlbnwxfHx8fDE3NzY4MzYxMzR8MA&ixlib=rb-4.1.0&q=80&w=400',
    duration: '9 сағат',
    lessons: 26,
    difficulty: 'Жоғары',
    progress: 0,
  },
];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const savedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || '{}') as { name?: string; email?: string };
    } catch {
      return {};
    }
  })();
  const userName = savedUser.name || 'Пайдаланушы';
  const userEmail = savedUser.email || 'student@sqledu.kz';
  const activeCourses = courses.filter((c) => c.progress > 0 && c.progress < 100);
  const totalProgress =
    Math.round(courses.reduce((acc, course) => acc + course.progress, 0) / courses.length) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 transition-colors">
      <header className="sticky top-0 z-20 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-red-600 dark:bg-red-500 rounded-xl flex items-center justify-center shadow-sm shadow-red-500/30">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-slate-900 dark:text-white">SQL-EDU</h1>
          </div>
          <nav className="hidden md:flex items-center rounded-full border border-slate-200 dark:border-slate-700 p-1 bg-white dark:bg-slate-900">
            <Button variant="ghost" size="sm" className="rounded-full text-slate-700 dark:text-slate-300">
              Басты бет
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full text-slate-700 dark:text-slate-300"
              onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Курстар
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full text-slate-700 dark:text-slate-300"
              onClick={() => navigate('/playground/1')}
            >
              Практика
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full text-slate-700 dark:text-slate-300"
              onClick={() => document.getElementById('profile')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Профиль
            </Button>
          </nav>
          <div className="hidden md:flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5">
            <UserCircle2 className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span className="text-sm text-slate-700 dark:text-slate-300">{userName}</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-slate-600 dark:text-slate-400 rounded-full"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/')}
              className="text-slate-600 dark:text-slate-400 rounded-full"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="inline-flex items-center gap-2 mb-4 rounded-full px-3 py-1 text-xs bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300">
              <Sparkles className="w-3.5 h-3.5" />
              Жаңа оқу маусымы
            </div>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-1">
              Қош келдіңіз, {userName}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Бүгін 30 минут практика жасап, белсенді курсты аяқтауға жақындаңыз.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button className="bg-red-600 hover:bg-red-700 text-white rounded-full px-5">
                Оқуды жалғастыру
              </Button>
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => navigate('/playground/1')}
              >
                Практикаға өту
              </Button>
            </div>
          </div>
          <div className="rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Жалпы прогресс</p>
            <p className="text-3xl font-semibold text-slate-900 dark:text-white mb-3">{totalProgress}%</p>
            <Progress value={totalProgress} className="h-2 mb-4" />
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>7 күндік streak белсенді</span>
            </div>
          </div>
        </div>

        {activeCourses.length > 0 && (
          <section className="mb-8">
            <h3 className="text-base font-medium text-slate-900 dark:text-white mb-4">
              Белсенді курстар
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 hover:border-red-600 dark:hover:border-red-500 transition-all cursor-pointer shadow-sm"
                  onClick={() => navigate(`/course/${course.id}`)}
                >
                  <div className="aspect-video rounded overflow-hidden mb-3">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-2">
                    {course.title}
                  </h4>
                  <Progress value={course.progress} className="h-1 mb-1" />
                  <p className="text-xs text-slate-600 dark:text-slate-400">{course.progress}% аяқталды</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section id="courses">
          <h3 className="text-base font-medium text-slate-900 dark:text-white mb-4">
            Барлық курстар
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-red-600 dark:hover:border-red-500 transition-all cursor-pointer shadow-sm"
                onClick={() => navigate(`/course/${course.id}`)}
              >
                <div className="aspect-video overflow-hidden">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-2">
                    {course.title}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      <span>{course.lessons} сабақ</span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="w-full bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-8 text-xs rounded-full"
                  >
                    {course.progress > 0 ? 'Жалғастыру' : 'Бастау'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="profile" className="mt-10">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="text-base font-medium text-slate-900 dark:text-white mb-4">Профиль</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <p className="text-slate-500 dark:text-slate-400">Аты-жөні</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-white">{userName}</p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <p className="text-slate-500 dark:text-slate-400">Рөл</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-white">Student</p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <p className="text-slate-500 dark:text-slate-400">Email</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-white">{userEmail}</p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <p className="text-slate-500 dark:text-slate-400">Аяқталған курстар</p>
                <p className="mt-1 font-medium text-slate-900 dark:text-white">
                  {courses.filter((course) => course.progress === 100).length}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">SQL-EDU</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              SQL үйренуге арналған заманауи оқу платформасы.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Навигация</h4>
            <div className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-left hover:text-red-600">
                Басты бет
              </button>
              <button onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })} className="text-left hover:text-red-600">
                Курстар
              </button>
              <button onClick={() => navigate('/playground/1')} className="text-left hover:text-red-600">
                Практика
              </button>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Байланыс</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">support@sqledu.kz</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">+7 (700) 123-45-67</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
