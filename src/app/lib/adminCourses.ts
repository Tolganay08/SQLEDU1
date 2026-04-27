export type AdminCourseLesson = {
  id: number;
  title: string;
  videoUrl: string;
  duration: string;
};

export type AdminCourse = {
  id: number;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  thumbnail: string;
  lessons: AdminCourseLesson[];
  createdAt: string;
};

const ADMIN_COURSES_KEY = 'adminCourses';

export const DEFAULT_COURSE_THUMBNAIL =
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80';

export function loadAdminCourses(): AdminCourse[] {
  try {
    const stored = localStorage.getItem(ADMIN_COURSES_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAdminCourses(courses: AdminCourse[]) {
  localStorage.setItem(ADMIN_COURSES_KEY, JSON.stringify(courses));
}

export function createAdminCourse(course: AdminCourse) {
  const courses = loadAdminCourses();
  courses.unshift(course);
  saveAdminCourses(courses);
}
