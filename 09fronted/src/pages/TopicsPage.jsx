import { useEffect, useMemo, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axiosClient from "../utils/axoisCLient";
import Navbar from "../Components/Navbar";
import {
  TOPICS,
  formatDifficultyLabel,
  getDifficultyBadge,
  getTopicBySlug,
} from "../utils/topics";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Layers,
  Sparkles,
  Video,
} from "lucide-react";

function TopicsPage() {
  const { slug } = useParams();
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const [pRes, sRes] = await Promise.all([
          axiosClient.get("/problem/getAllproblem"),
          user
            ? axiosClient.get("/problem/problemSolvedbyuser").catch(() => ({ data: [] }))
            : Promise.resolve({ data: [] }),
        ]);
        if (!active) return;
        setProblems(Array.isArray(pRes.data) ? pRes.data : []);
        setSolvedProblems(Array.isArray(sRes.data) ? sRes.data : []);
      } catch (err) {
        console.error("Failed loading topic data:", err);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user]);

  const solvedSet = useMemo(
    () => new Set(solvedProblems.map((p) => p._id)),
    [solvedProblems]
  );

  const selectedTopic = slug ? getTopicBySlug(slug) : null;

  const topicCards = useMemo(() => {
    return TOPICS.map((topic) => {
      const list = problems.filter((p) => p.tags === topic.name);
      const solved = list.filter((p) => solvedSet.has(p._id)).length;
      return {
        ...topic,
        problems: list,
        total: list.length,
        solved,
        easy: list.filter((p) => p.difficulty === "easy").length,
        medium: list.filter((p) => p.difficulty === "medium").length,
        hard: list.filter((p) => p.difficulty === "hard").length,
      };
    });
  }, [problems, solvedSet]);

  if (slug && selectedTopic) {
    const topicData = topicCards.find((t) => t.slug === slug) || {
      ...selectedTopic,
      problems: [],
      total: 0,
      solved: 0,
      easy: 0,
      medium: 0,
      hard: 0,
    };
    const visibleList = topicData.problems.filter(
      (p) => difficultyFilter === "all" || p.difficulty === difficultyFilter
    );
    const pct = topicData.total
      ? Math.round((topicData.solved / topicData.total) * 100)
      : 0;

    return (
      <div className="min-h-screen bg-[#090d16] text-slate-100">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <NavLink
              to="/topics"
              className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Topic Sections
            </NavLink>
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((t) => (
                <NavLink
                  key={t.slug}
                  to={`/topics/${t.slug}`}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                    t.slug === slug
                      ? "bg-indigo-600 text-white border-indigo-500"
                      : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                  }`}
                >
                  {t.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Topic Header Banner */}
          <section
            className={`rounded-2xl border bg-gradient-to-br p-6 sm:p-8 ${topicData.accent}`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold">
                  <BookOpen className="w-4 h-4" /> Topic Section
                </div>
                <h1 className="text-3xl font-extrabold text-white">{topicData.name}</h1>
                <p className="text-slate-200/80 text-sm sm:text-base">{topicData.shortDesc}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {topicData.keyPatterns.map((pattern) => (
                    <span
                      key={pattern}
                      className="px-2.5 py-1 rounded-lg bg-black/30 border border-white/10 text-xs text-slate-200"
                    >
                      {pattern}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-[#0b101b]/80 border border-white/10 rounded-xl p-5 min-w-[240px] space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Topic Progress</span>
                  <span className="font-mono text-white font-semibold">{pct}%</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {topicData.solved}{" "}
                  <span className="text-sm font-normal text-slate-400">/ {topicData.total} solved</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-emerald-400">{topicData.easy} Easy</span>
                  <span className="text-amber-400">{topicData.medium} Med</span>
                  <span className="text-rose-400">{topicData.hard} Hard</span>
                </div>
              </div>
            </div>
          </section>

          {/* Topic Problems List */}
          <section className="rounded-2xl border border-white/10 bg-[#111827]/85 overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between flex-wrap gap-3">
              <h2 className="font-bold text-white text-base">
                {topicData.name} Problems ({visibleList.length})
              </h2>
              <div className="flex gap-1.5">
                {["all", "easy", "medium", "hard"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficultyFilter(d)}
                    className={`btn btn-xs rounded-lg capitalize ${
                      difficultyFilter === d
                        ? "bg-indigo-600 border-indigo-500 text-white"
                        : "bg-white/5 border-white/10 text-slate-300"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="p-12 flex justify-center">
                <span className="loading loading-spinner loading-lg text-indigo-400" />
              </div>
            ) : visibleList.length === 0 ? (
              <div className="p-10 text-center text-slate-400 text-sm">
                No problems found for this filter.
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {visibleList.map((problem) => {
                  const isSolved = solvedSet.has(problem._id);
                  return (
                    <NavLink
                      key={problem._id}
                      to={`/problem/${problem._id}`}
                      className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors group"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        {isSolved ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-600 shrink-0" />
                        )}
                        <span className="font-mono text-xs text-slate-400 w-8 shrink-0">
                          #{problem.problemNumber || "—"}
                        </span>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-100 group-hover:text-indigo-400 transition-colors truncate flex items-center gap-2">
                            <span>{problem.title}</span>
                            {problem.hasVideo && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[10px]">
                                <Video className="w-3 h-3" /> Video
                              </span>
                            )}
                          </div>
                          {problem.timeComplexity && (
                            <div className="text-xs text-slate-400 font-mono mt-0.5">
                              Target: {problem.timeComplexity} · Space: {problem.spaceComplexity || "O(1)"}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getDifficultyBadge(
                            problem.difficulty
                          )}`}
                        >
                          {formatDifficultyLabel(problem.difficulty)}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </NavLink>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              <Sparkles className="w-4 h-4" /> Structured Curriculum
            </div>
            <h1 className="text-3xl font-extrabold text-white mt-1 flex items-center gap-2.5">
              <Layers className="w-7 h-7 text-indigo-400" />
              All DSA Topic Sections
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Explore {problems.length} coding problems organized across 18 core Data Structures &amp; Algorithms topics.
            </p>
          </div>
          <NavLink
            to="/"
            className="btn btn-sm bg-white/5 hover:bg-white/10 border-white/10 text-slate-200 rounded-xl"
          >
            View All Problems Table
          </NavLink>
        </div>

        {loading ? (
          <div className="p-20 flex justify-center">
            <span className="loading loading-spinner loading-lg text-indigo-400" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {topicCards.map((topic) => {
              const pct = topic.total ? Math.round((topic.solved / topic.total) * 100) : 0;
              return (
                <NavLink
                  key={topic.slug}
                  to={`/topics/${topic.slug}`}
                  className="group rounded-2xl border border-white/10 bg-[#111827]/85 hover:bg-[#151e30] hover:border-indigo-500/40 p-6 transition-all flex flex-col justify-between shadow-lg"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {topic.name}
                      </h2>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono border ${topic.pill}`}>
                        {topic.total} problems
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{topic.shortDesc}</p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {topic.keyPatterns.slice(0, 3).map((pat) => (
                        <span
                          key={pat}
                          className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] text-slate-300"
                        >
                          {pat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex gap-2.5">
                        <span className="text-emerald-400">{topic.easy} E</span>
                        <span className="text-amber-400">{topic.medium} M</span>
                        <span className="text-rose-400">{topic.hard} H</span>
                      </div>
                      <span className="font-mono text-slate-300">
                        {topic.solved}/{topic.total} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </NavLink>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default TopicsPage;
