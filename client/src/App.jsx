import { Routes, Route, Navigate } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import TasksPage from "./pages/TasksPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import AdminPage from "./pages/AdminPage";
import PlaceholderPage from "./pages/PlaceholderPage";
export default function App(){return <Routes>
 <Route element={<PublicLayout/>}><Route path="/login" element={<AuthPage/>}/><Route path="/signup" element={<AuthPage signup/>}/></Route>
 <Route element={<ProtectedRoute/>}><Route element={<AppLayout/>}><Route path="/tasks" element={<TasksPage/>}/><Route path="/tasks/:id" element={<TaskDetailPage/>}/><Route path="/analytics" element={<PlaceholderPage title="Analytics"/>}/><Route path="/settings" element={<PlaceholderPage title="Settings"/>}/></Route></Route>
 <Route element={<ProtectedRoute admin/>}><Route element={<AppLayout/>}><Route path="/admin" element={<AdminPage/>}/></Route></Route>
 <Route path="*" element={<Navigate to="/tasks" replace/>}/>
 </Routes>}
