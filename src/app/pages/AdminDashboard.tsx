import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Users, BookOpen, TrendingUp, DollarSign, LogOut, Moon, Sun } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

const stats = [
  { title: 'Студенттер', value: '1,247', change: '+12%', icon: Users },
  { title: 'Курстар', value: '18', change: '+3', icon: BookOpen },
  { title: 'Орташа балл', value: '85%', change: '+2%', icon: TrendingUp },
  { title: 'Табыс', value: '₸2.4M', change: '+18%', icon: DollarSign },
];

const recentActivity = [
  { student: 'Айдар Нұрлан', action: 'SQL негіздері аяқтады', time: '5 мин' },
  { student: 'Гүлнар Асанова', action: 'JOIN курсына тіркелді', time: '15 мин' },
  { student: 'Ерлан Қасымов', action: 'Тест 95%', time: '32 мин' },
  { student: 'Аяулым Смағұл', action: 'Курс бастады', time: '1 сағ' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-medium text-slate-900 dark:text-white">Әкімші панелі</h1>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/admin/students')}
              className="h-8 text-xs"
            >
              <Users className="w-3 h-3 mr-1" />
              Студенттер
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/admin/courses')}
              className="h-8 text-xs"
            >
              <BookOpen className="w-3 h-3 mr-1" />
              Курстар
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-slate-600 dark:text-slate-400"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/')}
              className="text-slate-600 dark:text-slate-400"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800">
              <div className="flex items-start justify-between mb-3">
                <stat.icon className="w-5 h-5 text-red-600 dark:text-red-400" />
                <span className="text-green-600 dark:text-green-400 text-xs bg-green-50 dark:bg-green-950 px-2 py-0.5 rounded">
                  {stat.change}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">{stat.title}</p>
              <p className="text-2xl font-medium text-slate-900 dark:text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-medium text-slate-900 dark:text-white">Соңғы белсенділік</h3>
          </div>
          <div className="p-4">
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="w-8 h-8 bg-red-100 dark:bg-red-950 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-red-600 dark:text-red-400 text-xs font-medium">
                      {activity.student.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{activity.student}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{activity.action}</p>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
