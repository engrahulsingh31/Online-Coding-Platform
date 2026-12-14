import { useState, useEffect, useRef, useMemo } from "react";
import Editor from "@monaco-editor/react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axiosClient from "../utils/axoisCLient";
import { markProblemSolved } from "../authSlice";
import SubmissionHistory from "../Components/SubmissionHistory";
import ChatAI from "../Components/ChatAI";
import Editorial from "../Components/Editorial";
import AuthGateCard from "../Components/AuthGateCard";
import { formatDifficultyLabel, getDifficultyBadge, getTopicByName } from "../utils/topics";
import {
  ArrowLeft,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  FileText,
  History,
  Lightbulb,
  Play,
  RotateCcw,
  Send,
  Terminal,
  Video,
  XCircle,
} from "lucide-react";

const LANGUAGE_META = {
  javascript: { label: "JavaScript", monaco: "javascript", dbNames: ["javascript", "js"] },
  cpp: { label: "C++", monaco: "cpp", dbNames: ["c++", "cpp"] },
  java: { label: "Java", monaco: "java", dbNames: ["java"] },
};

function findCodeForLang(list, langKey, fieldName) {
  if (!Array.isArray(list)) return "";
  const targets = LANGUAGE_META[langKey]?.dbNames || [langKey];
  const found = list.find((item) =>
    targets.includes(String(item.language || "").toLowerCase())
  );
  return found?.[fieldName] ?? found?.initialCode ?? found?.initialcode ?? "";
}

const ProblemPage = () => {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [problem, setProblem] = useState(null);
  const [allProblems, setAllProblems] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [pageLoading, setPageLoading] = useState(true);
  const [executing, setExecuting] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [activeLeftTab, setActiveLeftTab] = useState("description");
  const [activeRightTab, setActiveRightTab] = useState("code");
  const [selectedTestCaseIdx, setSelectedTestCaseIdx] = useState(0);
  const [openHints, setOpenHints] = useState({});
  const [solutionLang, setSolutionLang] = useState("javascript");
  const [copiedSol, setCopiedSol] = useState(false);
  const [submissionRefreshKey, setSubmissionRefreshKey] = useState(0);
  const [fontSize, setFontSize] = useState(14);
  const [splitPct, setSplitPct] = useState(48);

  const editorRef = useRef(null);
  const draggingRef = useRef(false);
  const selectedLangRef = useRef(selectedLanguage);
  selectedLangRef.current = selectedLanguage;

  useEffect(() => {
    axiosClient
      .get("/problem/getAllproblem")
      .then((res) => setAllProblems(Array.isArray(res.data) ? res.data : []))
      .catch(() => {});
  }, []);

  const getInitialOrDraftCode = (prob, langKey) => {
    try {
      const saved = localStorage.getItem(`acecode_draft_${prob._id}_${langKey}`);
      if (saved !== null) return saved;
    } catch {
      // ignore storage failures
    }
    return findCodeForLang(prob.startcode, langKey, "initialcode");
  };

  useEffect(() => {
    let active = true;
    const fetchProblem = async () => {
      setPageLoading(true);
      setRunResult(null);
      setSubmitResult(null);
      setOpenHints({});
      setSelectedTestCaseIdx(0);
      try {
        const response = await axiosClient.get(`/problem/problemById/${problemId}`);
        if (!active) return;
        const data = response.data;
        setProblem(data);
        setCode(getInitialOrDraftCode(data, selectedLangRef.current));
      } catch (error) {
        console.error("Error fetching problem:", error);
      } finally {
        if (active) setPageLoading(false);
      }
    };
    fetchProblem();
    return () => {
      active = false;
    };
  }, [problemId]);

  useEffect(() => {
    if (problem) {
      setCode(getInitialOrDraftCode(problem, selectedLanguage));
    }
  }, [selectedLanguage, problem]);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!draggingRef.current) return;
      const pct = (e.clientX / window.innerWidth) * 100;
      if (pct >= 28 && pct <= 72) setSplitPct(pct);
    };
    const onMouseUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  const { prevProblem, nextProblem } = useMemo(() => {
    const idx = allProblems.findIndex((p) => p._id === problemId);
    if (idx === -1) return { prevProblem: null, nextProblem: null };
    return {
      prevProblem: idx > 0 ? allProblems[idx - 1] : null,
      nextProblem: idx + 1 < allProblems.length ? allProblems[idx + 1] : null,
    };
  }, [allProblems, problemId]);

  const handleResetCode = () => {
    if (!problem) return;
    const starter = findCodeForLang(problem.startcode, selectedLanguage, "initialcode");
    setCode(starter);
    try {
      localStorage.removeItem(`acecode_draft_${problem._id}_${selectedLanguage}`);
    } catch {
      // ignore
    }
  };

  const handleCodeChange = (val) => {
    const next = val || "";
    setCode(next);
    if (problem?._id) {
      try {
        localStorage.setItem(`acecode_draft_${problem._id}_${selectedLanguage}`, next);
      } catch {
        // ignore
      }
    }
  };

  const handleRun = async () => {
    setExecuting(true);
    setRunResult(null);
    setSelectedTestCaseIdx(0);
    try {
      const response = await axiosClient.post(`/submission/run/${problemId}`, {
        code,
        language: selectedLanguage,
      });
      setRunResult(response.data);
      setActiveRightTab("testcase");
    } catch (error) {
      setRunResult({
        success: false,
        error:
          error.response?.data?.error ||
          error.response?.data?.message ||
          "Execution failed. Check your Judge0 API configuration or syntax.",
        testCases: [],
      });
      setActiveRightTab("testcase");
    } finally {
      setExecuting(false);
    }
  };

  const handleSubmitCode = async () => {
    if (!isAuthenticated) {
      setActiveRightTab("result");
      return;
    }
    setExecuting(true);
    setSubmitResult(null);
    try {
      const response = await axiosClient.post(`/submission/submit/${problemId}`, {
        code,
        language: selectedLanguage,
      });
      setSubmitResult(response.data);
      setSubmissionRefreshKey((k) => k + 1);
      if (response.data?.accepted) {
        dispatch(markProblemSolved(problemId));
      }
      setActiveRightTab("result");
    } catch (error) {
      const errData = error.response?.data;
      setSubmitResult({
        accepted: false,
        status: errData?.status || "error",
        error: errData?.error || errData?.message || "Submission failed",
        passedTestCases: errData?.passedTestCases ?? 0,
        totalTestCases: errData?.totalTestCases ?? 0,
      });
      setActiveRightTab("result");
    } finally {
      setExecuting(false);
    }
  };

  const handleLoadPastCode = (pastCode, pastLang) => {
    const lower = String(pastLang || "").toLowerCase();
    const mapped = lower === "c++" || lower === "cpp" ? "cpp" : lower === "java" ? "java" : "javascript";
    setSelectedLanguage(mapped);
    setTimeout(() => setCode(pastCode), 0);
    setActiveRightTab("code");
  };

  const topicMeta = getTopicByName(problem?.tags);

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-[#090d16] flex flex-col justify-center items-center gap-3 text-slate-300">
        <span className="loading loading-spinner loading-lg text-indigo-400" />
        <span className="text-sm">Loading problem workspace...</span>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="min-h-screen bg-[#090d16] flex flex-col justify-center items-center gap-4 text-slate-200 p-6">
        <p className="text-lg font-semibold">Problem not found</p>
        <NavLink to="/" className="btn btn-primary btn-sm">
          Back to Problems
        </NavLink>
      </div>
    );
  }

  const solutionCode = findCodeForLang(problem.referenceSolution, solutionLang, "completeCode");

  return (
    <div className="h-screen flex flex-col bg-[#090d16] text-slate-100 overflow-hidden">
      {/* Top IDE Workspace Bar */}
      <header className="h-13 shrink-0 px-3 sm:px-4 border-b border-white/10 bg-[#0b101b] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <NavLink
            to="/"
            className="btn btn-xs h-8 px-2.5 bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 rounded-lg gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Problems</span>
          </NavLink>

          <div className="flex items-center gap-1">
            <button
              disabled={!prevProblem}
              onClick={() => prevProblem && navigate(`/problem/${prevProblem._id}`)}
              className="btn btn-xs h-8 w-8 p-0 bg-white/5 border-white/10 text-slate-300 disabled:opacity-30 rounded-lg"
              title="Previous Problem"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={!nextProblem}
              onClick={() => nextProblem && navigate(`/problem/${nextProblem._id}`)}
              className="btn btn-xs h-8 w-8 p-0 bg-white/5 border-white/10 text-slate-300 disabled:opacity-30 rounded-lg"
              title="Next Problem"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs text-slate-400 shrink-0">
              #{problem.problemNumber || "—"}
            </span>
            <h1 className="font-bold text-sm sm:text-base text-white truncate">
              {problem.title}
            </h1>
            <span
              className={`hidden md:inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium ${getDifficultyBadge(
                problem.difficulty
              )}`}
            >
              {formatDifficultyLabel(problem.difficulty)}
            </span>
            {topicMeta && (
              <NavLink
                to={`/topics/${topicMeta.slug}`}
                className={`hidden lg:inline-flex px-2 py-0.5 rounded-full text-[11px] border ${topicMeta.pill}`}
              >
                {problem.tags}
              </NavLink>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isAuthenticated && (
            <NavLink
              to="/signup"
              state={{ from: `/problem/${problemId}` }}
              className="hidden sm:inline-flex btn btn-xs h-8 px-3 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300"
            >
              Sign Up
            </NavLink>
          )}
          <button
            onClick={handleRun}
            disabled={executing}
            className="btn btn-xs h-8 px-3 rounded-lg bg-white/10 hover:bg-white/15 border-white/10 text-slate-100 gap-1.5"
          >
            {executing ? (
              <span className="loading loading-spinner loading-xs" />
            ) : (
              <Play className="w-3.5 h-3.5 text-emerald-400" />
            )}
            Run
          </button>
          <button
            onClick={handleSubmitCode}
            disabled={executing}
            className="btn btn-xs h-8 px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 border-0 text-white font-semibold gap-1.5"
          >
            {executing ? (
              <span className="loading loading-spinner loading-xs" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            Submit
          </button>
        </div>
      </header>

      {/* Split Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left Panel */}
        <div
          className="flex flex-col min-h-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0d121d] w-full lg:w-[var(--left-pane-width)]"
          style={{ "--left-pane-width": `${splitPct}%` }}
        >
          {/* Left Tabs */}
          <div className="px-3 pt-2 border-b border-white/10 bg-[#0b101b] flex items-center gap-1 overflow-x-auto shrink-0">
            {[
              { id: "description", label: "Description", icon: FileText },
              { id: "editorial", label: "Editorial & Video", icon: Video },
              { id: "solutions", label: "Solutions", icon: Code2 },
              { id: "submissions", label: "Submissions", icon: History },
              { id: "chatAI", label: "AI Tutor", icon: Bot },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeLeftTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveLeftTab(tab.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-t-lg border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    active
                      ? "border-indigo-500 text-white bg-white/[0.04]"
                      : "border-transparent text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Left Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {activeLeftTab === "description" && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getDifficultyBadge(
                        problem.difficulty
                      )}`}
                    >
                      {formatDifficultyLabel(problem.difficulty)}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs border ${
                        topicMeta?.pill || "bg-indigo-500/15 text-indigo-300 border-indigo-500/30"
                      }`}
                    >
                      {problem.tags}
                    </span>
                    {problem.subTags?.map((st) => (
                      <span
                        key={st}
                        className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-300"
                      >
                        {st}
                      </span>
                    ))}
                  </div>

                  <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {problem.description}
                  </div>
                </div>

                {/* Examples */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Examples
                  </h3>
                  {(problem.visiableTestCase || []).map((example, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-white/10 bg-[#0b101b] p-4 space-y-2 text-xs font-mono"
                    >
                      <div className="text-indigo-300 font-sans font-semibold text-xs mb-1">
                        Example {index + 1}
                      </div>
                      <div>
                        <span className="text-slate-400">Input:</span>
                        <pre className="mt-1 p-2.5 rounded-lg bg-white/[0.03] text-slate-200 whitespace-pre-wrap">
                          {example.input}
                        </pre>
                      </div>
                      <div>
                        <span className="text-slate-400">Output:</span>
                        <pre className="mt-1 p-2.5 rounded-lg bg-white/[0.03] text-emerald-300 whitespace-pre-wrap">
                          {example.output}
                        </pre>
                      </div>
                      {example.explanation && (
                        <div className="font-sans text-slate-400 pt-1">
                          <span className="text-slate-300 font-medium">Explanation: </span>
                          {example.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                {problem.constraints?.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Constraints
                    </h3>
                    <ul className="space-y-1.5 text-xs font-mono text-slate-300">
                      {problem.constraints.map((c, idx) => (
                        <li
                          key={idx}
                          className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Progressive Hints */}
                {problem.hints?.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-amber-400" />
                      Hints
                    </h3>
                    {problem.hints.map((hint, idx) => {
                      const isOpen = !!openHints[idx];
                      return (
                        <div
                          key={idx}
                          className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden"
                        >
                          <button
                            onClick={() =>
                              setOpenHints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                            }
                            className="w-full px-4 py-2.5 text-left text-xs font-semibold text-slate-200 flex items-center justify-between cursor-pointer hover:bg-white/[0.03]"
                          >
                            <span>Hint {idx + 1}</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-3 text-xs text-slate-300 leading-relaxed border-t border-white/5 pt-2.5">
                              {hint}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeLeftTab === "editorial" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">
                    Video &amp; Approach Editorial
                  </h2>
                  <p className="text-xs text-slate-400">
                    Watch the solution walkthrough and study the optimal complexity breakdown.
                  </p>
                </div>

                {isAuthenticated ? (
                  <>
                    <Editorial
                      problem={problem}
                      secureUrl={problem.secureUrl}
                      thumbnailUrl={problem.thumbnailUrl}
                      duration={problem.duration}
                    />

                    {problem.editorial && (
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                        <h3 className="text-sm font-bold text-white">Written Explanation</h3>
                        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                          {problem.editorial}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <AuthGateCard
                    title="Sign up to watch solution videos"
                    description="Create a free account or sign in to watch HD solution videos and interactive step-by-step walkthroughs."
                  />
                )}
              </div>
            )}

            {activeLeftTab === "solutions" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <h2 className="text-lg font-bold text-white">Reference Solutions</h2>
                  <div className="flex gap-1.5">
                    {Object.entries(LANGUAGE_META).map(([key, meta]) => (
                      <button
                        key={key}
                        onClick={() => setSolutionLang(key)}
                        className={`btn btn-xs rounded-lg ${
                          solutionLang === key
                            ? "bg-indigo-600 border-indigo-500 text-white"
                            : "bg-white/5 border-white/10 text-slate-300"
                        }`}
                      >
                        {meta.label}
                      </button>
                    ))}
                  </div>
                </div>

                {solutionCode ? (
                  <div className="rounded-xl border border-white/10 bg-[#090d16] overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-white/10 bg-white/[0.03] flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-300">
                        {LANGUAGE_META[solutionLang].label} Reference Solution
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(solutionCode);
                          setCopiedSol(true);
                          setTimeout(() => setCopiedSol(false), 1800);
                        }}
                        className="btn btn-xs bg-white/5 border-white/10 text-slate-200 gap-1"
                      >
                        {copiedSol ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                      <code>{solutionCode}</code>
                    </pre>
                  </div>
                ) : (
                  <p className="text-sm text-slate-400">
                    No reference solution available for this language.
                  </p>
                )}
              </div>
            )}

            {activeLeftTab === "submissions" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white">Submission History</h2>
                {isAuthenticated ? (
                  <SubmissionHistory
                    problemId={problemId}
                    refreshKey={submissionRefreshKey}
                    onLoadCode={handleLoadPastCode}
                  />
                ) : (
                  <AuthGateCard
                    title="Sign up to track your submissions"
                    description="Create a free account or sign in to submit solutions and review your past attempts."
                  />
                )}
              </div>
            )}

            {activeLeftTab === "chatAI" &&
              (isAuthenticated ? (
                <ChatAI
                  problem={problem}
                  userCode={code}
                  selectedLanguage={selectedLanguage}
                />
              ) : (
                <AuthGateCard
                  title="Sign up to chat with the AI DSA Tutor"
                  description="Create a free account or sign in to get context-aware hints, debugging feedback, and complexity analysis powered by Gemini."
                />
              ))}
          </div>
        </div>

        {/* Resizable Divider */}
        <div
          onMouseDown={() => {
            draggingRef.current = true;
          }}
          className="hidden lg:block w-1.5 bg-white/5 hover:bg-indigo-500/60 cursor-col-resize transition-colors shrink-0"
          title="Drag to resize panels"
        />

        {/* Right Panel: Editor + Testcase/Result */}
        <div className="flex-1 flex flex-col min-h-0 bg-[#0b101b]">
          <div className="px-3 pt-2 border-b border-white/10 bg-[#0b101b] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1">
              {[
                { id: "code", label: "Code Editor", icon: Code2 },
                { id: "testcase", label: "Test Results", icon: Terminal },
                { id: "result", label: "Submission Result", icon: CheckCircle2 },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeRightTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveRightTab(tab.id)}
                    className={`px-3 py-2 text-xs font-medium rounded-t-lg border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                      active
                        ? "border-indigo-500 text-white bg-white/[0.04]"
                        : "border-transparent text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 flex flex-col min-h-0">
            {activeRightTab === "code" && (
              <div className="flex-1 flex flex-col min-h-0">
                {/* Editor Toolbar */}
                <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-[#0d1320] shrink-0">
                  <div className="flex items-center gap-1.5">
                    {Object.entries(LANGUAGE_META).map(([key, meta]) => (
                      <button
                        key={key}
                        onClick={() => setSelectedLanguage(key)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          selectedLanguage === key
                            ? "bg-indigo-600 text-white"
                            : "bg-white/5 text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        {meta.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                      className="select select-xs bg-white/5 border-white/10 text-slate-300 rounded-lg"
                      title="Font Size"
                    >
                      {[12, 13, 14, 15, 16, 18].map((sz) => (
                        <option key={sz} value={sz}>
                          {sz}px
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleResetCode}
                      className="btn btn-xs bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 gap-1 rounded-lg"
                      title="Reset to starter code"
                    >
                      <RotateCcw className="w-3 h-3" /> Reset
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-h-0">
                  <Editor
                    height="100%"
                    language={LANGUAGE_META[selectedLanguage].monaco}
                    value={code}
                    onChange={handleCodeChange}
                    onMount={(editor) => {
                      editorRef.current = editor;
                    }}
                    theme="vs-dark"
                    options={{
                      fontSize,
                      fontFamily: "'JetBrains Mono', monospace",
                      minimap: { enabled: false },
                      scrollBeyondLastLine: false,
                      automaticLayout: true,
                      tabSize: 2,
                      insertSpaces: true,
                      wordWrap: "on",
                      padding: { top: 14 },
                    }}
                  />
                </div>
              </div>
            )}

            {activeRightTab === "testcase" && (
              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base">Run Code Results</h3>
                  {runResult && (
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        runResult.success
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                      }`}
                    >
                      {runResult.success ? "All Sample Cases Passed" : "Sample Case Failed"}
                    </span>
                  )}
                </div>

                {runResult ? (
                  <div className="space-y-4">
                    {runResult.error && (
                      <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono whitespace-pre-wrap">
                        {runResult.error}
                      </div>
                    )}

                    {(runResult.runtime !== undefined || runResult.memory !== undefined) && (
                      <div className="flex gap-3 text-xs text-slate-300">
                        <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-mono">
                          Runtime: {runResult.runtime ?? 0}s
                        </span>
                        <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-mono">
                          Memory: {runResult.memory ?? 0} KB
                        </span>
                      </div>
                    )}

                    {Array.isArray(runResult.testCases) && runResult.testCases.length > 0 && (
                      <>
                        <div className="flex gap-2 flex-wrap">
                          {runResult.testCases.map((tc, i) => (
                            <button
                              key={i}
                              onClick={() => setSelectedTestCaseIdx(i)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-mono border flex items-center gap-1.5 cursor-pointer ${
                                selectedTestCaseIdx === i
                                  ? "bg-indigo-600/25 border-indigo-500 text-white"
                                  : "bg-white/5 border-white/10 text-slate-300"
                              }`}
                            >
                              {tc.status_id === 3 ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5 text-rose-400" />
                              )}
                              Case {i + 1}
                            </button>
                          ))}
                        </div>

                        {runResult.testCases[selectedTestCaseIdx] && (
                          <div className="rounded-xl border border-white/10 bg-[#090d16] p-4 space-y-3 text-xs font-mono">
                            <div>
                              <div className="text-slate-400 mb-1">Input</div>
                              <pre className="p-2.5 rounded-lg bg-white/[0.04] text-slate-200 whitespace-pre-wrap">
                                {runResult.testCases[selectedTestCaseIdx].stdin}
                              </pre>
                            </div>
                            <div>
                              <div className="text-slate-400 mb-1">Expected Output</div>
                              <pre className="p-2.5 rounded-lg bg-white/[0.04] text-emerald-300 whitespace-pre-wrap">
                                {runResult.testCases[selectedTestCaseIdx].expected_output}
                              </pre>
                            </div>
                            <div>
                              <div className="text-slate-400 mb-1">Your Output</div>
                              <pre
                                className={`p-2.5 rounded-lg bg-white/[0.04] whitespace-pre-wrap ${
                                  runResult.testCases[selectedTestCaseIdx].status_id === 3
                                    ? "text-emerald-300"
                                    : "text-rose-300"
                                }`}
                              >
                                {runResult.testCases[selectedTestCaseIdx].stdout || "(empty)"}
                              </pre>
                            </div>
                            {(runResult.testCases[selectedTestCaseIdx].stderr ||
                              runResult.testCases[selectedTestCaseIdx].compile_output) && (
                              <div>
                                <div className="text-rose-400 mb-1">Compiler / Stderr</div>
                                <pre className="p-2.5 rounded-lg bg-rose-500/10 text-rose-300 whitespace-pre-wrap">
                                  {runResult.testCases[selectedTestCaseIdx].compile_output ||
                                    runResult.testCases[selectedTestCaseIdx].stderr}
                                </pre>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ) : (
                  <div className="p-10 text-center rounded-xl border border-white/10 bg-white/[0.02] text-sm text-slate-400">
                    Click <span className="text-white font-semibold">Run</span> to execute your code against the visible sample test cases.
                  </div>
                )}
              </div>
            )}

            {activeRightTab === "result" && (
              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                <h3 className="font-bold text-white text-base">Submission Verdict</h3>

                {!isAuthenticated ? (
                  <AuthGateCard
                    title="Sign up to submit your solution"
                    description="You can read problems and write & run code freely. Create a free account or sign in to submit against hidden test cases and save your solved progress."
                  />
                ) : submitResult ? (
                  <div
                    className={`rounded-2xl border p-6 space-y-4 ${
                      submitResult.accepted
                        ? "bg-emerald-500/10 border-emerald-500/30"
                        : "bg-rose-500/10 border-rose-500/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {submitResult.accepted ? (
                        <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                      ) : (
                        <XCircle className="w-7 h-7 text-rose-400" />
                      )}
                      <div>
                        <h4
                          className={`text-xl font-bold ${
                            submitResult.accepted ? "text-emerald-300" : "text-rose-300"
                          }`}
                        >
                          {submitResult.accepted
                            ? "Accepted!"
                            : submitResult.status === "error"
                            ? "Runtime / Compile Error"
                            : "Wrong Answer"}
                        </h4>
                        <p className="text-xs text-slate-300 mt-0.5">
                          Passed {submitResult.passedTestCases} / {submitResult.totalTestCases} hidden test cases
                        </p>
                      </div>
                    </div>

                    {submitResult.accepted ? (
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
                          <div className="text-xs text-slate-400 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-cyan-400" /> Runtime
                          </div>
                          <div className="text-lg font-mono font-bold text-white mt-1">
                            {submitResult.runtime ?? 0} s
                          </div>
                        </div>
                        <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
                          <div className="text-xs text-slate-400">Memory</div>
                          <div className="text-lg font-mono font-bold text-white mt-1">
                            {submitResult.memory ?? 0} KB
                          </div>
                        </div>
                      </div>
                    ) : (
                      submitResult.error && (
                        <pre className="p-3.5 rounded-xl bg-black/40 border border-rose-500/20 text-xs font-mono text-rose-200 whitespace-pre-wrap">
                          {submitResult.error}
                        </pre>
                      )
                    )}
                  </div>
                ) : (
                  <div className="p-10 text-center rounded-xl border border-white/10 bg-white/[0.02] text-sm text-slate-400">
                    Click <span className="text-emerald-400 font-semibold">Submit</span> to evaluate your solution against all hidden edge-case tests.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemPage;
