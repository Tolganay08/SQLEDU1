import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { ArrowLeft, CheckCircle2, Circle, Download, Code, FileQuestion, Moon, Sun } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

const courseData = {
  1: {
    title: 'SQL негіздері',
    description: 'SQL тілінің негізгі ұғымдарын үйреніңіз. Деректер базасымен жұмыс істеудің қарапайым тәсілдерін меңгеріңіз.',
    videoId: 'HXV3zeQKqGY',
    lessons: [
      { id: 1, title: 'SQL-ға кіріспе', duration: '15:23', completed: true },
      { id: 2, title: 'Деректер базасы', duration: '12:45', completed: true },
      { id: 3, title: 'MySQL орнату', duration: '18:30', completed: false },
      { id: 4, title: 'Кестені құру', duration: '20:15', completed: false },
      { id: 5, title: 'INSERT команда', duration: '14:50', completed: false },
      { id: 6, title: 'SELECT команда', duration: '16:40', completed: false },
    ],
    resources: [
      { name: 'SQL негіздері - конспект.pdf', size: '2.4 MB', url: '#' },
      { name: 'Практикалық тапсырмалар.docx', size: '856 KB', url: '#' },
      { name: 'Деректер базасы схемасы.png', size: '342 KB', url: '#' },
    ],
  },
};

export default function CourseLearning() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { courseId } = useParams<{ courseId: string }>();
  const [currentLesson, setCurrentLesson] = useState(0);

  const course = courseData[Number(courseId) as keyof typeof courseData] || courseData[1];
  const completedCount = course.lessons.filter(l => l.completed).length;
  const progressPercent = Math.round((completedCount / course.lessons.length) * 100);

  const handleDownload = (fileName: string) => {
    const element = document.createElement('a');
    const file = new Blob([`Бұл ${fileName} файлының мазмұны`], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = fileName;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col transition-colors">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/student')}
              className="text-slate-600 dark:text-slate-400"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-sm font-medium text-slate-900 dark:text-white">{course.title}</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {completedCount} / {course.lessons.length} сабақ
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-32 hidden sm:block">
              <Progress value={progressPercent} className="h-1" />
            </div>
            <span className="text-xs font-medium text-red-600 dark:text-red-400">{progressPercent}%</span>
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

      <div className="flex-1 flex">
        <main className="flex-1 p-4 overflow-y-auto">
          <div className="bg-black rounded-lg overflow-hidden mb-4">
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${course.videoId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800 mb-4">
            <h2 className="text-base font-medium text-slate-900 dark:text-white mb-2">
              {course.lessons[currentLesson].title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              {course.description}
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => navigate(`/quiz/${courseId}`)}
                size="sm"
                className="bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white h-8 text-xs"
              >
                <FileQuestion className="w-3 h-3 mr-1" />
                Тест
              </Button>
              <Button
                onClick={() => navigate(`/playground/${courseId}`)}
                variant="outline"
                size="sm"
                className="border-red-600 dark:border-red-500 text-red-600 dark:text-red-400 h-8 text-xs"
              >
                <Code className="w-3 h-3 mr-1" />
                Практика
              </Button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Download className="w-4 h-4 text-red-600 dark:text-red-400" />
              Материалдар
            </h3>
            <div className="space-y-2">
              {course.resources.map((resource, index) => (
                <button
                  key={index}
                  onClick={() => handleDownload(resource.name)}
                  className="w-full text-left px-3 py-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors flex items-center justify-between group"
                >
                  <div>
                    <p className="text-sm text-slate-900 dark:text-white">{resource.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{resource.size}</p>
                  </div>
                  <Download className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-red-600 dark:group-hover:text-red-400" />
                </button>
              ))}
            </div>
          </div>
        </main>

        <aside className="w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 overflow-y-auto hidden lg:block">
          <div className="p-4">
            <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-3">Сабақтар</h3>
            <div className="space-y-2">
              {course.lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  onClick={() => setCurrentLesson(index)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    currentLesson === index
                      ? 'bg-red-600 dark:bg-red-500 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5">
                      {lesson.completed ? (
                        <CheckCircle2 className={`w-4 h-4 ${currentLesson === index ? 'text-white' : 'text-green-500'}`} />
                      ) : (
                        <Circle className={`w-4 h-4 ${currentLesson === index ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs opacity-70">Сабақ {lesson.id}</span>
                        <span className="text-xs opacity-70">{lesson.duration}</span>
                      </div>
                      <p className="text-sm font-medium">{lesson.title}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
