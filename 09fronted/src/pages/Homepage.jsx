import { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axiosClient from "../utils/axoisCLient";
import Navbar from "../Components/Navbar";
import {
  TOPICS,
  formatDifficultyLabel,
  getDifficultyBadge,
  getTopicByName,
} from "../utils/topics";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Flame,
  Layers,
  Search,
  Shuffle,
  Sparkles,
  Video,
} from "lucide-react";

const PAGE_SIZE = 20;

function Homepage() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [topicStats, setTopicStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    search: "",
    difficulty: "all",
    tag: "all",
    status: "all",
  });

  useEffect(() => {
    let active = true;
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [probRes, solvedRes, topicRes] = await Promise.all([
          axiosClient.get("/problem/getAllproblem"),
          user
            ? axiosClient.get("/problem/problemSolvedbyuser").catch(() => ({ data: [] }))
            : Promise.resolve({ data: [] }),
          axiosClient.get("/problem/topics").catch(() => ({ data: [] })),
        ]);
        if (!active) return;
        setProblems(Array.isArray(probRes.data) ? probRes.data : []);
        setSolvedProblems(Array.isArray(solvedRes.data) ? solvedRes.data : []);
        setTopicStats(Array.isArray(topicRes.data) ? topicRes.data : []);
      } catch (error) {
        console.error("Error loading problems:", error);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchAll();
    return () => {
      active = false;
    };
  }, [user]);

  const solvedSet = useMemo(
    () => new Set(solvedProblems.map((sp) => sp._id)),
    [solvedProblems]
  );

  const mergedTopics = useMemo(() => {
    const statMap = new Map(topicStats.map((t) => [t.topic, t]));
    return TOPICS.map((meta) => {
      const s = statMap.get(meta.name);
      if (s) return { ...meta, ...s };
      const inTopic = problems.filter((p) => p.tags === meta.name);
      return {
        ...meta,
        total: inTopic.length,
        solved: inTopic.filter((p) => solvedSet.has(p._id)).length,
        easy: inTopic.filter((p) => p.difficulty === "easy").length,
        medium: inTopic.filter((p) => p.difficulty === "medium").length,
        hard: inTopic.filter((p) => p.difficulty === "hard").length,
      };
    });
  }, [topicStats, problems, solvedSet]);

  const difficultyCounts = useMemo(() => {
    const counts = {
      easy: { total: 0, solved: 0 },
      medium: { total: 0, solved: 0 },
      hard: { total: 0, solved: 0 },
    };
    for (const p of problems) {
      const d = p.difficulty?.toLowerCase();
      if (counts[d]) {
        counts[d].total++;
        if (solvedSet.has(p._id)) counts[d].solved++;
      }
    }
    return counts;
  }, [problems, solvedSet]);

  const filteredProblems = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return problems.filter((problem) => {
      const isSolved = solvedSet.has(problem._id);
      const difficultyMatch =
        filters.difficulty === "all" || problem.difficulty === filters.difficulty;
      const tagMatch = filters.tag === "all" || problem.tags === filters.tag;
      const statusMatch =
        filters.status === "all" ||
        (filters.status === "solved" && isSolved) ||
        (filters.status === "unsolved" && !isSolved);
      const searchMatch =
        !q ||
        problem.title.toLowerCase().includes(q) ||
        String(problem.problemNumber || "").includes(q) ||
        problem.tags?.toLowerCase().includes(q);
      return difficultyMatch && tagMatch && statusMatch && searchMatch;
    });
  }, [problems, solvedSet, filters]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / PAGE_SIZE));
  const paginatedProblems = filteredProblems.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const handleRandomProblem = () => {
    const pool = filteredProblems.length > 0 ? filteredProblems : problems;
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    navigate(`/problem/${pick._id}`);
  };

  const totalPct =
    problems.length > 0 ? Math.round((solvedSet.size / problems.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero & Progress Summary */}
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#111827] via-[#0d1322] to-[#0b101b] p-6 sm:p-8 shadow-xl">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                {problems.length} Curated DSA Problems Across 18 Topics
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {user ? `Welcome back, ${user.firstName}` : "Master Algorithms & Data Structures"}
              </h1>
              <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
                {user
                  ? "Pick a topic roadmap below or filter the full problem bank. Execute code in C++, Java, or JavaScript with instant AI tutoring and video editorials."
                  : "Browse all 108+ problems, explore 18 topic roadmaps, and write & run code in C++, Java, or JavaScript for free. Create an account to submit solutions, use the AI DSA Tutor, and watch video editorials."}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handleRandomProblem}
                  disabled={problems.length === 0}
                  className="btn btn-sm h-10 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 border-0 text-white font-semibold gap-2"
                >
                  <Shuffle className="w-4 h-4" />
                  Pick Random Problem
                </button>
                <NavLink
                  to="/topics"
                  className="btn btn-sm h-10 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-medium gap-2"
                >
                  <Layers className="w-4 h-4 text-cyan-400" />
                  Browse All 18 Topic Sections
                </NavLink>
              </div>
            </div>

            {/* Stats Card */}
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Solved</span>
                  <Flame className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="mt-1.5 text-2xl font-bold text-white">
                  {solvedSet.size}
                  <span className="text-sm font-normal text-slate-400"> / {problems.length}</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all"
                    style={{ width: `${totalPct}%` }}
                  />
                </div>
              </div>

              {[
                { key: "easy", label: "Easy", color: "text-emerald-400", bar: "bg-emerald-400" },
                { key: "medium", label: "Medium", color: "text-amber-400", bar: "bg-amber-400" },
                { key: "hard", label: "Hard", color: "text-rose-400", bar: "bg-rose-400" },
              ].map((d) => {
                const stat = difficultyCounts[d.key];
                const pct = stat.total ? Math.round((stat.solved / stat.total) * 100) : 0;
                return (
                  <div key={d.key} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className={`text-xs font-semibold ${d.color}`}>{d.label}</div>
                    <div className="mt-1.5 text-xl font-bold text-white">
                      {stat.solved}
                      <span className="text-xs font-normal text-slate-400"> / {stat.total}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                      <div className={`h-full ${d.bar} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Topic Sections Quick Explorer */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-400" />
                Topic Sections
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Jump into a dedicated topic hub or click a chip to filter the list below.
              </p>
            </div>
            <NavLink
              to="/topics"
              className="text-sm text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center gap-1"
            >
              All 18 topics <ArrowRight className="w-4 h-4" />
            </NavLink>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {mergedTopics.map((topic) => {
              const pct = topic.total ? Math.round((topic.solved / topic.total) * 100) : 0;
              return (
                <NavLink
                  key={topic.slug}
                  to={`/topics/${topic.slug}`}
                  className="group p-3.5 rounded-xl bg-[#111827]/80 hover:bg-[#151e30] border border-white/10 hover:border-indigo-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white group-hover:text-indigo-300 transition-colors truncate">
                        {topic.name}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 shrink-0">
                        {topic.solved}/{topic.total}
                      </span>
                    </div>
                    <div className="w-full h-1 bg-white/10 rounded-full mt-2.5 overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </NavLink>
              );
            })}
          </div>
        </section>

        {/* Problems Filter & Table */}
        <section className="rounded-2xl border border-white/10 bg-[#111827]/80 overflow-hidden shadow-xl">
          <div className="p-4 sm:p-5 border-b border-white/10 flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by problem name, #number, or topic..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0b101b] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                className="select select-sm h-9 rounded-xl bg-[#0b101b] border-white/10 text-slate-200 text-xs"
                value={filters.tag}
                onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
              >
                <option value="all">All Topics ({problems.length})</option>
                {TOPICS.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>

              <select
                className="select select-sm h-9 rounded-xl bg-[#0b101b] border-white/10 text-slate-200 text-xs"
                value={filters.difficulty}
                onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>

              <select
                className="select select-sm h-9 rounded-xl bg-[#0b101b] border-white/10 text-slate-200 text-xs"
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              >
                <option value="all">All Status</option>
                <option value="solved">Solved</option>
                <option value="unsolved">Todo / Unsolved</option>
              </select>

              {(filters.search || filters.tag !== "all" || filters.difficulty !== "all" || filters.status !== "all") && (
                <button
                  onClick={() =>
                    setFilters({ search: "", difficulty: "all", tag: "all", status: "all" })
                  }
                  className="btn btn-ghost btn-xs text-slate-400 hover:text-white"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="p-16 flex flex-col items-center justify-center gap-3 text-slate-400">
              <span className="loading loading-spinner loading-lg text-indigo-400" />
              <span className="text-sm">Loading coding problems...</span>
            </div>
          ) : filteredProblems.length === 0 ? (
            <div className="p-14 text-center space-y-2">
              <p className="text-slate-300 font-medium">No problems match your filters.</p>
              <p className="text-xs text-slate-500">Try clearing your search or switching topics.</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400 bg-white/[0.02]">
                      <th className="py-3 px-4 w-14">Status</th>
                      <th className="py-3 px-4 w-16">#</th>
                      <th className="py-3 px-4">Title</th>
                      <th className="py-3 px-4">Topic</th>
                      <th className="py-3 px-4 w-28">Difficulty</th>
                      <th className="py-3 px-4 hidden md:table-cell">Complexity</th>
                      <th className="py-3 px-4 text-right w-28">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-sm">
                    {paginatedProblems.map((problem, idx) => {
                      const isSolved = solvedSet.has(problem._id);
                      const topicMeta = getTopicByName(problem.tags);
                      return (
                        <tr
                          key={problem._id}
                          className="hover:bg-white/[0.03] transition-colors group"
                        >
                          <td className="py-3.5 px-4">
                            {isSolved ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-600" />
                            )}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-slate-400">
                            {problem.problemNumber || (page - 1) * PAGE_SIZE + idx + 1}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <NavLink
                                to={`/problem/${problem._id}`}
                                className="font-medium text-slate-100 group-hover:text-indigo-400 transition-colors"
                              >
                                {problem.title}
                              </NavLink>
                              {problem.hasVideo && (
                                <span
                                  title="HD Video Editorial Available"
                                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[10px]"
                                >
                                  <Video className="w-3 h-3" /> Video
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            {topicMeta ? (
                              <NavLink
                                to={`/topics/${topicMeta.slug}`}
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${topicMeta.pill} hover:opacity-85`}
                              >
                                {problem.tags}
                              </NavLink>
                            ) : (
                              <span className="badge badge-sm badge-outline">{problem.tags}</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDifficultyBadge(
                                problem.difficulty
                              )}`}
                            >
                              {formatDifficultyLabel(problem.difficulty)}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 hidden md:table-cell font-mono text-xs text-slate-400">
                            {problem.timeComplexity || "—"}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <NavLink
                              to={`/problem/${problem._id}`}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/5 hover:bg-indigo-600 text-xs font-medium text-slate-200 hover:text-white border border-white/10 hover:border-indigo-500 transition-all"
                            >
                              Solve
                            </NavLink>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination Footer */}
              <div className="px-4 py-3.5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
                <div>
                  Showing{" "}
                  <span className="text-slate-200 font-medium">
                    {(page - 1) * PAGE_SIZE + 1}
                  </span>
                  –
                  <span className="text-slate-200 font-medium">
                    {Math.min(page * PAGE_SIZE, filteredProblems.length)}
                  </span>{" "}
                  of{" "}
                  <span className="text-slate-200 font-medium">{filteredProblems.length}</span>{" "}
                  problems
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="btn btn-xs bg-white/5 border-white/10 text-slate-200 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`btn btn-xs ${
                        p === page
                          ? "bg-indigo-600 border-indigo-500 text-white"
                          : "bg-white/5 border-white/10 text-slate-300"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="btn btn-xs bg-white/5 border-white/10 text-slate-200 disabled:opacity-40"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default Homepage;
