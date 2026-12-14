import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axiosClient from "../utils/axoisCLient";
import Navbar from "../Components/Navbar";
import {
  TOPICS,
  formatDifficultyLabel,
  getDifficultyBadge,
  getTopicByName,
} from "../utils/topics";
import { Award, CheckCircle2, Clock, Flame, History, Target, XCircle } from "lucide-react";

function ProfilePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosClient
      .get("/user/profile")
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load profile"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090d16]">
        <Navbar />
        <div className="flex justify-center items-center h-96">
          <span className="loading loading-spinner loading-lg text-indigo-400" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#090d16] text-slate-100">
        <Navbar />
        <div className="max-w-3xl mx-auto p-8 text-center">
          <p className="text-rose-400">{error || "Profile unavailable"}</p>
        </div>
      </div>
    );
  }

  const { user, stats, recentSubmissions } = data;
  const solvedList = user.problemSolved || [];
  const totalByTopicMap = new Map((stats.byTopic || []).map((t) => [t._id, t.count]));
  const totalProblems = (stats.byDifficulty || []).reduce((acc, d) => acc + d.count, 0);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Profile Header */}
        <section className="rounded-2xl border border-white/10 bg-[#111827]/90 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-2xl font-extrabold text-white uppercase shadow-lg shadow-indigo-500/20">
              {user.firstName?.[0] || "U"}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-sm text-slate-400">{user.emailId}</p>
              <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-xs text-indigo-300 capitalize">
                {user.role}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 w-full md:w-auto">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-xs text-slate-400 flex items-center justify-center gap-1">
                <Flame className="w-3.5 h-3.5 text-indigo-400" /> Solved
              </div>
              <div className="text-2xl font-bold text-white mt-1">
                {stats.totalSolved}
                <span className="text-xs font-normal text-slate-400">/{totalProblems}</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-xs text-slate-400 flex items-center justify-center gap-1">
                <Target className="w-3.5 h-3.5 text-emerald-400" /> Acceptance
              </div>
              <div className="text-2xl font-bold text-white mt-1">{stats.acceptanceRate}%</div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-xs text-slate-400 flex items-center justify-center gap-1">
                <Award className="w-3.5 h-3.5 text-cyan-400" /> Submissions
              </div>
              <div className="text-2xl font-bold text-white mt-1">{stats.totalSubmissions}</div>
            </div>
          </div>
        </section>

        {/* Topic Progress Breakdown */}
        <section className="rounded-2xl border border-white/10 bg-[#111827]/85 p-6 space-y-4">
          <h2 className="text-lg font-bold text-white">Progress by Topic</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {TOPICS.map((topic) => {
              const total = totalByTopicMap.get(topic.name) || 0;
              const solved = solvedList.filter((p) => p.tags === topic.name).length;
              const pct = total ? Math.round((solved / total) * 100) : 0;
              return (
                <NavLink
                  key={topic.slug}
                  to={`/topics/${topic.slug}`}
                  className="p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition-colors space-y-2"
                >
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-white">{topic.name}</span>
                    <span className="font-mono text-slate-400">
                      {solved}/{total}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </NavLink>
              );
            })}
          </div>
        </section>

        {/* Recent Submissions */}
        <section className="rounded-2xl border border-white/10 bg-[#111827]/85 overflow-hidden">
          <div className="p-5 border-b border-white/10 flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Recent Submissions</h2>
          </div>
          {recentSubmissions.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              No submissions yet. Solve your first problem to track progress here!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.02] text-xs uppercase text-slate-400">
                    <th className="py-3 px-4">Problem</th>
                    <th className="py-3 px-4">Topic</th>
                    <th className="py-3 px-4">Difficulty</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Language</th>
                    <th className="py-3 px-4">Runtime</th>
                    <th className="py-3 px-4">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentSubmissions.map((sub) => {
                    const prob = sub.problemId;
                    const topicMeta = getTopicByName(prob?.tags);
                    return (
                      <tr key={sub._id} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4 font-medium">
                          {prob ? (
                            <NavLink
                              to={`/problem/${prob._id}`}
                              className="text-slate-100 hover:text-indigo-400"
                            >
                              #{prob.problemNumber || "—"} {prob.title}
                            </NavLink>
                          ) : (
                            <span className="text-slate-500">Deleted Problem</span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          {prob?.tags && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs border ${
                                topicMeta?.pill || "border-white/10 text-slate-300"
                              }`}
                            >
                              {prob.tags}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          {prob?.difficulty && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs ${getDifficultyBadge(
                                prob.difficulty
                              )}`}
                            >
                              {formatDifficultyLabel(prob.difficulty)}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold capitalize ${
                              sub.status === "accepted" ? "text-emerald-400" : "text-rose-400"
                            }`}
                          >
                            {sub.status === "accepted" ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5" />
                            )}
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs uppercase text-slate-300">
                          {sub.language}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-300">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {sub.runtime ?? 0}s
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-400">
                          {new Date(sub.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default ProfilePage;
