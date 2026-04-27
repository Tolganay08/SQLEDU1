import { createBrowserRouter, redirect } from 'react-router';
import AuthPage from './pages/AuthPage';
import StudentDashboard from './pages/StudentDashboard';
import CourseLearning from './pages/CourseLearning';
import QuizPage from './pages/QuizPage';
import SQLPlayground from './pages/SQLPlayground';
import AdminDashboard from './pages/AdminDashboard';
import AdminStudents from './pages/AdminStudents';
import AdminCourseEditor from './pages/AdminCourseEditor';
import { getCurrentUser, type UserRole } from './lib/auth';

const redirectAuthenticatedUser = () => {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return null;
  }

  throw redirect(currentUser.role === 'admin' ? '/admin' : '/student');
};

const requireRole = (role: UserRole) => () => {
  const currentUser = getCurrentUser();

  if (!currentUser || currentUser.role !== role) {
    throw redirect('/');
  }

  return null;
};

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AuthPage,
    loader: redirectAuthenticatedUser,
  },
  {
    path: '/student',
    Component: StudentDashboard,
    loader: requireRole('student'),
  },
  {
    path: '/course/:courseId',
    Component: CourseLearning,
    loader: requireRole('student'),
  },
  {
    path: '/quiz/:courseId',
    Component: QuizPage,
    loader: requireRole('student'),
  },
  {
    path: '/playground/:courseId',
    Component: SQLPlayground,
    loader: requireRole('student'),
  },
  {
    path: '/admin',
    Component: AdminDashboard,
    loader: requireRole('admin'),
  },
  {
    path: '/admin/students',
    Component: AdminStudents,
    loader: requireRole('admin'),
  },
  {
    path: '/admin/courses',
    Component: AdminCourseEditor,
    loader: requireRole('admin'),
  },
]);
