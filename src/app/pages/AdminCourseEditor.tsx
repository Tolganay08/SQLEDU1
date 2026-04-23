import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { ArrowLeft, Plus, Save, Upload, Trash2, GripVertical, Moon, Sun } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

export default function AdminCourseEditor() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [courseDuration, setCourseDuration] = useState('');
  const [difficulty, setDifficulty] = useState('Бастапқы');
  const [lessons, setLessons] = useState([{ id: 1, title: '', videoUrl: '', duration: '' }]);

  const addLesson = () => {
    setLessons([...lessons, { id: lessons.length + 1, title: '', videoUrl: '', duration: '' }]);
  };

  const removeLesson = (id: number) => {
    setLessons(lessons.filter((lesson) => lesson.id !== id));
  };

  const updateLesson = (id: number, field: string, value: string) => {
    setLessons(lessons.map((lesson) => (lesson.id === id ? { ...lesson, [field]: value } : lesson)));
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
              <h1 className="text-lg font-medium text-slate-900 dark:text-white">Курс редакторы</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">Жаңа курс қосу</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-slate-600 dark:text-slate-400"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
            <Button size="sm" className="bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-8 text-xs">
              <Save className="w-3 h-3 mr-1" />
              Сақтау
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-medium text-slate-900 dark:text-white mb-4">Негізгі ақпарат</h2>
            <div className="space-y-3">
              <div>
                <Label htmlFor="title" className="text-xs text-slate-700 dark:text-slate-300">Курс атауы</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="SQL негіздері"
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  className="mt-1 h-9 text-sm"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-xs text-slate-700 dark:text-slate-300">Сипаттама</Label>
                <Textarea
                  id="description"
                  placeholder="Курс туралы..."
                  value={courseDescription}
                  onChange={(e) => setCourseDescription(e.target.value)}
                  className="mt-1 min-h-[80px] text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="duration" className="text-xs text-slate-700 dark:text-slate-300">Ұзақтығы</Label>
                  <Input
                    id="duration"
                    type="text"
                    placeholder="8 сағат"
                    value={courseDuration}
                    onChange={(e) => setCourseDuration(e.target.value)}
                    className="mt-1 h-9 text-sm"
                  />
                </div>

                <div>
                  <Label htmlFor="difficulty" className="text-xs text-slate-700 dark:text-slate-300">Қиындық</Label>
                  <select
                    id="difficulty"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="mt-1 w-full h-9 px-3 text-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 dark:focus:ring-red-500"
                  >
                    <option value="Бастапқы">Бастапқы</option>
                    <option value="Орта">Орта</option>
                    <option value="Жоғары">Жоғары</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-medium text-slate-900 dark:text-white mb-3">Сурет</h2>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-6 text-center hover:border-red-600 dark:hover:border-red-500 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto mb-2" />
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-0.5">Суретті жүктеу</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">PNG, JPG (макс 2MB)</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-medium text-slate-900 dark:text-white">Сабақтар</h2>
              <Button
                onClick={addLesson}
                variant="outline"
                size="sm"
                className="h-8 text-xs border-red-600 dark:border-red-500 text-red-600 dark:text-red-400"
              >
                <Plus className="w-3 h-3 mr-1" />
                Қосу
              </Button>
            </div>

            <div className="space-y-3">
              {lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className="border border-slate-200 dark:border-slate-800 rounded-lg p-3"
                >
                  <div className="flex items-start gap-3">
                    <button className="mt-2 text-slate-400 dark:text-slate-500 cursor-grab">
                      <GripVertical className="w-4 h-4" />
                    </button>

                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="flex-shrink-0 w-6 h-6 bg-red-600 dark:bg-red-500 text-white rounded text-xs flex items-center justify-center font-medium">
                          {index + 1}
                        </span>
                        <Input
                          type="text"
                          placeholder="Сабақ атауы"
                          value={lesson.title}
                          onChange={(e) => updateLesson(lesson.id, 'title', e.target.value)}
                          className="flex-1 h-8 text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <Input
                          type="text"
                          placeholder="YouTube URL"
                          value={lesson.videoUrl}
                          onChange={(e) => updateLesson(lesson.id, 'videoUrl', e.target.value)}
                          className="col-span-2 h-8 text-sm"
                        />
                        <Input
                          type="text"
                          placeholder="15:30"
                          value={lesson.duration}
                          onChange={(e) => updateLesson(lesson.id, 'duration', e.target.value)}
                          className="h-8 text-sm"
                        />
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeLesson(lesson.id)}
                      className="mt-1 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 h-7 w-7"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1 bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-10 text-sm">
              <Save className="w-4 h-4 mr-1" />
              Сақтау
            </Button>
            <Button
              variant="outline"
              className="px-6 h-10 text-sm"
              onClick={() => navigate('/admin')}
            >
              Болдырмау
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
