import { createBrowserRouter } from "react-router";
import AuthPage from "./pages/AuthPage";
import StudentDashboard from "./pages/StudentDashboard";
import CourseLearning from "./pages/CourseLearning";
import QuizPage from "./pages/QuizPage";
import SQLPlayground from "./pages/SQLPlayground";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStudents from "./pages/AdminStudents";
import AdminCourseEditor from "./pages/AdminCourseEditor";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AuthPage,
  },
  {
    path: "/student",
    Component: StudentDashboard,
  },
  {
    path: "/course/:courseId",
    Component: CourseLearning,
  },
  {
    path: "/quiz/:courseId",
    Component: QuizPage,
  },
  {
    path: "/playground/:courseId",
    Component: SQLPlayground,
  },
  {
    path: "/admin",
    Component: AdminDashboard,
  },
  {
    path: "/admin/students",
    Component: AdminStudents,
  },
  {
    path: "/admin/courses",
    Component: AdminCourseEditor,
  },
]);
