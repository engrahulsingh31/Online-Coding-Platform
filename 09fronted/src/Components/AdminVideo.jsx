import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axiosClient from "../utils/axoisCLient";
import Navbar from "./Navbar";
import { formatDifficultyLabel, getDifficultyBadge } from "../utils/topics";
import { ArrowLeft, CheckCircle2, Search, Trash2, Upload, Video } from "lucide-react";

const AdminVideo = () => {
  const [problems, setProblems] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get("/problem/getAllproblem");
      setProblems(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch problems");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this uploaded video?")) return;
    try {
      await axiosClient.delete(`/video/delete/${id}`);
      setProblems((prev) =>
        prev.map((p) => (p._id === id ? { ...p, hasVideo: false } : p))
      );
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "Failed to delete video");
    }
  };

  const filtered = problems.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tags?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <NavLink
              to="/admin"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Admin
            </NavLink>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Video className="w-6 h-6 text-indigo-400" />
              Video Editorial Manager
            </h1>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search problem..."
              className="input input-sm input-bordered w-full pl-9 bg-[#111827] border-white/10 text-white"
            />
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
            {String(error)}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-indigo-400" />
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#111827]/85 overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase text-slate-400 bg-white/[0.02]">
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-4">Difficulty</th>
                  <th className="py-3 px-4">Topic</th>
                  <th className="py-3 px-4">Video Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((problem, index) => (
                  <tr key={problem._id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4 font-mono text-xs text-slate-400">
                      {problem.problemNumber || index + 1}
                    </td>
                    <td className="py-3 px-4 font-medium text-white">{problem.title}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs ${getDifficultyBadge(
                          problem.difficulty
                        )}`}
                      >
                        {formatDifficultyLabel(problem.difficulty)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-300">{problem.tags}</td>
                    <td className="py-3 px-4">
                      {problem.hasVideo ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs">
                          <CheckCircle2 className="w-3 h-3" /> HD Video
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500">Walkthrough</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <NavLink
                          to={`/admin/upload/${problem._id}`}
                          className="btn btn-xs bg-indigo-600 hover:bg-indigo-500 border-0 text-white gap-1"
                        >
                          <Upload className="w-3 h-3" /> Upload
                        </NavLink>
                        {problem.hasVideo && (
                          <button
                            onClick={() => handleDelete(problem._id)}
                            className="btn btn-xs bg-rose-600 hover:bg-rose-500 border-0 text-white gap-1"
                          >
                            <Trash2 className="w-3 h-3" /> Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminVideo;
