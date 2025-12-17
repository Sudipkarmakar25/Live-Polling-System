import { useSelector } from "react-redux";
import RoleSelect from "./pages/RoleSelect";
import StudentJoin from "./components/student/StudentJoin";
import TeacherDashboard from "./components/teacher/TeacherDashboard";

export default function App() {
  const { role } = useSelector((s) => s.auth);

  if (!role) return <RoleSelect />;

  // 🔑 STRICT SEPARATION
  if (role === "student") return <StudentJoin />;
  if (role === "teacher") return <TeacherDashboard />;

  return null;
}
