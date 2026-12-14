import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { checkAuth } from "./authSlice";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Homepage from "./pages/Homepage";
import TopicsPage from "./pages/TopicsPage";
import ProfilePage from "./pages/ProfilePage";
import ProblemPage from "./pages/ProblemPage";
import Admin from "./pages/Admin";
import AdminPanel from "./Components/AdminPanel";
import AdminUpdate from "./Components/AdminUpdate";
import AdminDelete from "./Components/AdminDelete";
import AdminVideo from "./Components/AdminVideo";
import AdminUpload from "./Components/AdminUpload";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user, checkingAuth } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#090d16] flex flex-col items-center justify-center gap-3 text-slate-300">
        <span className="loading loading-spinner loading-lg text-indigo-400" />
        <span className="text-xs tracking-wider uppercase text-slate-500">Loading AceCode</span>
      </div>
    );
  }

  const isAdmin = isAuthenticated && user?.role === "admin";

  return (
    <Routes>
      {/* Guests can freely browse problems, topic sections, and write/run code */}
      <Route path="/" element={<Homepage />} />
      <Route path="/topics" element={<TopicsPage />} />
      <Route path="/topics/:slug" element={<TopicsPage />} />
      <Route path="/problem/:problemId" element={<ProblemPage />} />

      {/* Auth routes */}
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/" /> : <Signup />} />

      {/* Authenticated user progress */}
      <Route path="/profile" element={isAuthenticated ? <ProfilePage /> : <Navigate to="/login" />} />

      {/* Admin routes */}
      <Route path="/admin" element={isAdmin ? <Admin /> : <Navigate to="/" />} />
      <Route path="/admin/create" element={isAdmin ? <AdminPanel /> : <Navigate to="/" />} />
      <Route path="/admin/update" element={isAdmin ? <AdminUpdate /> : <Navigate to="/" />} />
      <Route
        path="/admin/update/:problemId"
        element={isAdmin ? <AdminUpdate /> : <Navigate to="/" />}
      />
      <Route path="/admin/delete" element={isAdmin ? <AdminDelete /> : <Navigate to="/" />} />
      <Route path="/admin/video" element={isAdmin ? <AdminVideo /> : <Navigate to="/" />} />
      <Route
        path="/admin/upload/:problemId"
        element={isAdmin ? <AdminUpload /> : <Navigate to="/" />}
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
