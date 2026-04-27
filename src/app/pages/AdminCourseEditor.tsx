import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, GripVertical, Link2, Moon, Plus, Save, Sun, Trash2 } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useTheme } from '../components/ThemeProvider';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  createAdminCourse,
  DEFAULT_COURSE_THUMBNAIL,
  type AdminCourseLesson,
} from '../lib/adminCourses';

type LessonField = keyof AdminCourseLesson;

const DEFAULT_LESSON: AdminCourseLesson = {
  id: 1,
  title: '',
  videoUrl: '',
  duration: '',
};

export default function AdminCourseEditor() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [courseDuration, setCourseDuration] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [difficulty, setDifficulty] = useState('Бастапқы');
  const [lessons, setLessons] = useState<AdminCourseLesson[]>([DEFAULT_LESSON]);
  const [titleError, setTitleError] = useState('');
  const [saveError, setSaveError] = useState('');

  const addLesson = () => {
    setLessons((prev) => [
      ...prev,
      { id: Date.now(), title: '', videoUrl: '', duration: '' },
    ]);
  };

  const removeLesson = (id: number) => {
    setLessons((prev) => {
      if (prev.length === 1) {
        return prev;
      }

      return prev.filter((lesson) => lesson.id !== id);
    });
  };

  const updateLesson = (id: number, field: LessonField, value: string) => {
    setLessons((prev) =>
      prev.map((lesson) => (lesson.id === id ? { ...lesson, [field]: value } : lesson)),
    );
  };

  const resetForm = () => {
    setCourseTitle('');
    setCourseDescription('');
    setCourseDuration('');
    setImageUrl('');
    setDifficulty('Бастапқы');
    setLessons([DEFAULT_LESSON]);
    setTitleError('');
    setSaveError('');
  };

  const handleSaveCourse = () => {
    const trimmedTitle = courseTitle.trim();

    if (!trimmedTitle) {
      setTitleError('Курс атауын енгізіңіз');
      return;
    }

    const preparedLessons = lessons
      .map((lesson, index) => ({
        id: index + 1,
        title: lesson.title.trim(),
        videoUrl: lesson.videoUrl.trim(),
        duration: lesson.duration.trim(),
      }))
      .filter((lesson) => lesson.title || lesson.videoUrl || lesson.duration);

    createAdminCourse({
      id: Date.now(),
      title: trimmedTitle,
      description: courseDescription.trim() || 'Курс сипаттамасы кейін толықтырылады.',
      duration: courseDuration.trim() || 'Ұзақтығы көрсетілмеген',
      difficulty,
      thumbnail: imageUrl.trim() || DEFAULT_COURSE_THUMBNAIL,
      lessons:
        preparedLessons.length > 0
          ? preparedLessons
          : [
              {
                id: 1,
                title: 'Кіріспе сабақ',
                videoUrl: '',
                duration: '10:00',
              },
            ],
      createdAt: new Date().toISOString(),
    });

    window.alert('Курс сәтті сақталды');
    resetForm();
    navigate('/admin');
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
            <Button
              size="sm"
              onClick={handleSaveCourse}
              className="bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-8 text-xs"
            >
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
                <Label htmlFor="title" className="text-xs text-slate-700 dark:text-slate-300">
                  Курс атауы
                </Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="SQL негіздері"
                  value={courseTitle}
                  onChange={(event) => {
                    setCourseTitle(event.target.value);
                    if (titleError) {
                      setTitleError('');
                    }
                  }}
                  className={`mt-1 h-9 text-sm ${
                    titleError ? 'border-red-500 focus-visible:ring-red-500' : ''
                  }`}
                />
                {titleError && <p className="text-red-500 text-xs mt-1">{titleError}</p>}
              </div>

              <div>
                <Label htmlFor="description" className="text-xs text-slate-700 dark:text-slate-300">
                  Сипаттама
                </Label>
                <Textarea
                  id="description"
                  placeholder="Курс туралы қысқаша жазыңыз..."
                  value={courseDescription}
                  onChange={(event) => setCourseDescription(event.target.value)}
                  className="mt-1 min-h-[80px] text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="duration" className="text-xs text-slate-700 dark:text-slate-300">
                    Ұзақтығы
                  </Label>
                  <Input
                    id="duration"
                    type="text"
                    placeholder="8 сағат"
                    value={courseDuration}
                    onChange={(event) => setCourseDuration(event.target.value)}
                    className="mt-1 h-9 text-sm"
                  />
                </div>

                <div>
                  <Label htmlFor="difficulty" className="text-xs text-slate-700 dark:text-slate-300">
                    Қиындық деңгейі
                  </Label>
                  <select
                    id="difficulty"
                    value={difficulty}
                    onChange={(event) => setDifficulty(event.target.value)}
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
            <h2 className="text-base font-medium text-slate-900 dark:text-white mb-3">Курс суреті</h2>
            <div className="space-y-3">
              <div>
                <Label htmlFor="image-url" className="text-xs text-slate-700 dark:text-slate-300">
                  Сурет сілтемесі
                </Label>
                <div className="relative mt-1">
                  <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                  <Input
                    id="image-url"
                    type="url"
                    placeholder="https://example.com/course-cover.jpg"
                    value={imageUrl}
                    onChange={(event) => setImageUrl(event.target.value)}
                    className="pl-10 h-9 text-sm"
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Сурет жүктеудің орнына жай ғана дайын ссылка қоя аласыз
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40">
                <div className="aspect-video">
                  <ImageWithFallback
                    src={imageUrl.trim() || DEFAULT_COURSE_THUMBNAIL}
                    alt={courseTitle.trim() || 'Курс суреті'}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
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
                    <button type="button" className="mt-2 text-slate-400 dark:text-slate-500 cursor-grab">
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
                          onChange={(event) => updateLesson(lesson.id, 'title', event.target.value)}
                          className="flex-1 h-8 text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        <Input
                          type="url"
                          placeholder="YouTube немесе видео сілтемесі"
                          value={lesson.videoUrl}
                          onChange={(event) => updateLesson(lesson.id, 'videoUrl', event.target.value)}
                          className="md:col-span-2 h-8 text-sm"
                        />
                        <Input
                          type="text"
                          placeholder="15:30"
                          value={lesson.duration}
                          onChange={(event) => updateLesson(lesson.id, 'duration', event.target.value)}
                          className="h-8 text-sm"
                        />
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      type="button"
                      onClick={() => removeLesson(lesson.id)}
                      disabled={lessons.length === 1}
                      className="mt-1 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 h-7 w-7 disabled:opacity-40"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {saveError && (
            <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm px-4 py-3">
              {saveError}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              onClick={handleSaveCourse}
              className="flex-1 bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-10 text-sm"
            >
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
