import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ArrowLeft, Search, Trash2, Moon, Sun } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

type Student = {
  id: number;
  name: string;
  email: string;
  courses: number;
  progress: number;
  status: 'active' | 'inactive';
  source: 'seed' | 'registered';
};

const seedStudents: Student[] = [
  { id: 1, name: 'Айдар Нұрлан', email: 'aidar@email.kz', courses: 3, progress: 68, status: 'active', source: 'seed' },
  { id: 2, name: 'Гүлнар Асанова', email: 'gulnar@email.kz', courses: 2, progress: 45, status: 'active', source: 'seed' },
  { id: 3, name: 'Ерлан Қасымов', email: 'erlan@email.kz', courses: 5, progress: 92, status: 'active', source: 'seed' },
  { id: 4, name: 'Аяулым Смағұл', email: 'ayaulym@email.kz', courses: 1, progress: 15, status: 'active', source: 'seed' },
  { id: 5, name: 'Нұрлан Бекетов', email: 'nurlan@email.kz', courses: 4, progress: 78, status: 'active', source: 'seed' },
  { id: 6, name: 'Асель Тоқтар', email: 'asel@email.kz', courses: 2, progress: 34, status: 'inactive', source: 'seed' },
];

const loadStudents = (): Student[] => {
  const registeredRaw = localStorage.getItem('registeredStudents');
  const registered: Student[] = registeredRaw
    ? JSON.parse(registeredRaw).map((student: Omit<Student, 'source'>) => ({ ...student, source: 'registered' }))
    : [];

  const byEmail = new Map<string, Student>();
  [...seedStudents, ...registered].forEach((student) => {
    byEmail.set(student.email.toLowerCase(), student);
  });

  return Array.from(byEmail.values());
};

const persistRegisteredStudents = (students: Student[]) => {
  const registeredOnly = students
    .filter((student) => student.source === 'registered')
    .map(({ source, ...student }) => student);
  localStorage.setItem('registeredStudents', JSON.stringify(registeredOnly));
};

export default function AdminStudents() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [studentList, setStudentList] = useState<Student[]>(loadStudents);

  const filteredStudents = studentList.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteStudent = (id: number) => {
    const target = studentList.find((student) => student.id === id);
    if (!target) return;

    const isConfirmed = window.confirm(`${target.name} студентін өшіресіз бе?`);
    if (!isConfirmed) return;

    setStudentList((prev) => {
      const updated = prev.filter((student) => student.id !== id);
      persistRegisteredStudents(updated);
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/admin')}
              className="text-slate-600 dark:text-slate-400"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-lg font-medium text-slate-900 dark:text-white">Студенттер</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">{filteredStudents.length} студент</p>
            </div>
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
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
            <Input
              type="text"
              placeholder="Іздеу..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-9 text-sm"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-900 dark:text-white">Студент</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-900 dark:text-white">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-900 dark:text-white">Курстар</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-900 dark:text-white">Прогресс</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-900 dark:text-white">Әрекеттер</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-red-100 dark:bg-red-950 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-red-600 dark:text-red-400 text-xs font-medium">
                            {student.name.charAt(0)}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{student.email}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-1 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded text-xs">
                        {student.courses}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 max-w-[100px]">
                          <div
                            className="bg-red-600 dark:bg-red-500 h-1.5 rounded-full"
                            style={{ width: `${student.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-700 dark:text-slate-300 w-8">{student.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="destructive"
                          size="sm"
                          className="h-8 text-xs"
                          onClick={() => handleDeleteStudent(student.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                          Өшіру
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
