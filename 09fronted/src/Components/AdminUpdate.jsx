import { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import axiosClient from "../utils/axoisCLient";
import Navbar from "./Navbar";
import { TOPIC_NAMES, formatDifficultyLabel, getDifficultyBadge } from "../utils/topics";
import { AlertCircle, ArrowLeft, Edit, Plus, Search, Trash2 } from "lucide-react";

function AdminUpdate() {
  const { problemId } = useParams();
  const navigate = useNavigate();

  const [problems, setProblems] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const { register, control, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      description: "",
      difficulty: "easy",
      tags: TOPIC_NAMES[0],
      timeComplexity: "",
      spaceComplexity: "",
      editorial: "",
      visibleTestCases: [],
      hiddenTestCases: [],
      startCode: [
        { language: "C++", initialCode: "" },
        { language: "Java", initialCode: "" },
        { language: "JavaScript", initialCode: "" },
      ],
      referenceSolution: [
        { language: "C++", completeCode: "" },
        { language: "Java", completeCode: "" },
        { language: "JavaScript", completeCode: "" },
      ],
    },
  });

  const { fields: visibleFields, append: appendVisible, remove: removeVisible } =
    useFieldArray({ control, name: "visibleTestCases" });
  const { fields: hiddenFields, append: appendHidden, remove: removeHidden } =
    useFieldArray({ control, name: "hiddenTestCases" });

  useEffect(() => {
    if (!problemId) {
      setLoading(true);
      axiosClient
        .get("/problem/getAllproblem")
        .then((res) => setProblems(Array.isArray(res.data) ? res.data : []))
        .catch(() => setError("Failed to load problems"))
        .finally(() => setLoading(false));
      return;
    }

    setLoading(true);
    axiosClient
      .get(`/problem/admin/problemById/${problemId}`)
      .then((res) => {
        const p = res.data;
        const findStart = (lang) =>
          p.startcode?.find((s) => s.language?.toLowerCase() === lang.toLowerCase())?.initialcode ||
          "";
        const findSol = (lang) =>
          p.referenceSolution?.find((s) => s.language?.toLowerCase() === lang.toLowerCase())
            ?.completeCode || "";

        reset({
          title: p.title || "",
          description: p.description || "",
          difficulty: p.difficulty || "easy",
          tags: p.tags || TOPIC_NAMES[0],
          timeComplexity: p.timeComplexity || "",
          spaceComplexity: p.spaceComplexity || "",
          editorial: p.editorial || "",
          visibleTestCases: (p.visiableTestCase || []).map((t) => ({
            input: t.input,
            output: t.output,
            explanation: t.explanation || "",
          })),
          hiddenTestCases: (p.hiddenTestCase || []).map((t) => ({
            input: t.input,
            output: t.output,
          })),
          startCode: [
            { language: "C++", initialCode: findStart("C++") },
            { language: "Java", initialCode: findStart("Java") },
            { language: "JavaScript", initialCode: findStart("JavaScript") },
          ],
          referenceSolution: [
            { language: "C++", completeCode: findSol("C++") },
            { language: "Java", completeCode: findSol("Java") },
            { language: "JavaScript", completeCode: findSol("JavaScript") },
          ],
        });
      })
      .catch((err) => setError(err.response?.data?.message || "Failed to load problem details"))
      .finally(() => setLoading(false));
  }, [problemId, reset]);

  const onSubmit = async (data) => {
    setSaving(true);
    setError("");
    try {
      await axiosClient.put(`/problem/update/${problemId}`, data);
      navigate("/admin/update");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (!problemId) {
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
              <h1 className="text-2xl font-bold text-white">Update Problems</h1>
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
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filtered.map((problem, idx) => (
                    <tr key={problem._id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-4 font-mono text-xs text-slate-400">
                        {problem.problemNumber || idx + 1}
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
                      <td className="py-3 px-4 text-right">
                        <NavLink
                          to={`/admin/update/${problem._id}`}
                          className="btn btn-xs bg-amber-600 hover:bg-amber-500 border-0 text-white gap-1"
                        >
                          <Edit className="w-3 h-3" /> Edit
                        </NavLink>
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
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <NavLink
            to="/admin/update"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Problem List
          </NavLink>
          <h1 className="text-2xl font-bold text-white">Edit Problem</h1>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-indigo-400" />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#111827]/90 p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Title</label>
                <input
                  {...register("title", { required: true })}
                  className="input input-bordered w-full bg-[#0b101b] border-white/10 text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Description</label>
                <textarea
                  {...register("description", { required: true })}
                  rows={5}
                  className="textarea textarea-bordered w-full bg-[#0b101b] border-white/10 text-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Difficulty</label>
                  <select
                    {...register("difficulty")}
                    className="select select-bordered w-full bg-[#0b101b] border-white/10 text-white"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Topic</label>
                  <select
                    {...register("tags")}
                    className="select select-bordered w-full bg-[#0b101b] border-white/10 text-white"
                  >
                    {TOPIC_NAMES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  {...register("timeComplexity")}
                  placeholder="Time Complexity"
                  className="input input-bordered input-sm bg-[#0b101b] border-white/10 text-white"
                />
                <input
                  {...register("spaceComplexity")}
                  placeholder="Space Complexity"
                  className="input input-bordered input-sm bg-[#0b101b] border-white/10 text-white"
                />
              </div>
              <textarea
                {...register("editorial")}
                rows={3}
                placeholder="Editorial explanation"
                className="textarea textarea-bordered w-full bg-[#0b101b] border-white/10 text-white"
              />
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111827]/90 p-6 space-y-5">
              <div className="flex justify-between items-center">
                <h2 className="text-base font-semibold text-white">Visible Test Cases</h2>
                <button
                  type="button"
                  onClick={() => appendVisible({ input: "", output: "", explanation: "" })}
                  className="btn btn-xs bg-indigo-600 border-0 text-white gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
              {visibleFields.map((field, index) => (
                <div key={field.id} className="p-3 rounded-xl bg-[#0b101b] border border-white/10 space-y-2">
                  <div className="flex justify-end">
                    <button type="button" onClick={() => removeVisible(index)} className="btn btn-xs btn-ghost text-rose-400">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea {...register(`visibleTestCases.${index}.input`)} rows={2} placeholder="Input" className="textarea textarea-bordered textarea-sm w-full font-mono bg-[#090d16] border-white/10" />
                  <textarea {...register(`visibleTestCases.${index}.output`)} rows={2} placeholder="Output" className="textarea textarea-bordered textarea-sm w-full font-mono bg-[#090d16] border-white/10" />
                  <input {...register(`visibleTestCases.${index}.explanation`)} placeholder="Explanation" className="input input-bordered input-sm w-full bg-[#090d16] border-white/10" />
                </div>
              ))}

              <div className="flex justify-between items-center pt-2">
                <h2 className="text-base font-semibold text-white">Hidden Test Cases</h2>
                <button
                  type="button"
                  onClick={() => appendHidden({ input: "", output: "" })}
                  className="btn btn-xs bg-indigo-600 border-0 text-white gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
              {hiddenFields.map((field, index) => (
                <div key={field.id} className="p-3 rounded-xl bg-[#0b101b] border border-white/10 space-y-2">
                  <div className="flex justify-end">
                    <button type="button" onClick={() => removeHidden(index)} className="btn btn-xs btn-ghost text-rose-400">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea {...register(`hiddenTestCases.${index}.input`)} rows={2} placeholder="Input" className="textarea textarea-bordered textarea-sm w-full font-mono bg-[#090d16] border-white/10" />
                  <textarea {...register(`hiddenTestCases.${index}.output`)} rows={2} placeholder="Output" className="textarea textarea-bordered textarea-sm w-full font-mono bg-[#090d16] border-white/10" />
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111827]/90 p-6 space-y-5">
              <h2 className="text-base font-semibold text-white">Code Templates &amp; Solutions</h2>
              {["C++", "Java", "JavaScript"].map((lang, idx) => (
                <div key={lang} className="p-4 rounded-xl bg-[#0b101b] border border-white/10 space-y-2">
                  <h3 className="text-sm font-semibold text-indigo-300">{lang}</h3>
                  <textarea {...register(`startCode.${idx}.initialCode`)} rows={4} className="textarea textarea-bordered w-full font-mono text-xs bg-[#090d16] border-white/10" />
                  <textarea {...register(`referenceSolution.${idx}.completeCode`)} rows={5} className="textarea textarea-bordered w-full font-mono text-xs bg-[#090d16] border-white/10" />
                </div>
              ))}
            </div>

            <button type="submit" disabled={saving} className="btn w-full bg-amber-600 hover:bg-amber-500 border-0 text-white font-semibold rounded-xl">
              {saving ? "Validating & Updating..." : "Save Changes"}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}

export default AdminUpdate;
