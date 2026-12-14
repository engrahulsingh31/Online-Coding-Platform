import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axiosClient from "../utils/axoisCLient";
import { NavLink, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { TOPIC_NAMES } from "../utils/topics";
import { AlertCircle, ArrowLeft, Plus, Trash2 } from "lucide-react";

const problemSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  difficulty: z.enum(["easy", "medium", "hard"]),
  tags: z.string().min(1, "Topic is required"),
  timeComplexity: z.string().optional(),
  spaceComplexity: z.string().optional(),
  editorial: z.string().optional(),
  visibleTestCases: z
    .array(
      z.object({
        input: z.string().min(1, "Input is required"),
        output: z.string().min(1, "Output is required"),
        explanation: z.string().optional(),
      })
    )
    .min(1, "At least one visible test case required"),
  hiddenTestCases: z
    .array(
      z.object({
        input: z.string().min(1, "Input is required"),
        output: z.string().min(1, "Output is required"),
      })
    )
    .min(1, "At least one hidden test case required"),
  startCode: z
    .array(
      z.object({
        language: z.enum(["C++", "Java", "JavaScript"]),
        initialCode: z.string().min(1, "Initial code is required"),
      })
    )
    .length(3, "All three languages required"),
  referenceSolution: z
    .array(
      z.object({
        language: z.enum(["C++", "Java", "JavaScript"]),
        completeCode: z.string().min(1, "Complete code is required"),
      })
    )
    .length(3, "All three languages required"),
});

function AdminPanel() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(problemSchema),
    defaultValues: {
      difficulty: "easy",
      tags: TOPIC_NAMES[0],
      visibleTestCases: [{ input: "", output: "", explanation: "" }],
      hiddenTestCases: [{ input: "", output: "" }],
      startCode: [
        { language: "C++", initialCode: "#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    return 0;\n}" },
        { language: "Java", initialCode: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n    }\n}" },
        { language: "JavaScript", initialCode: "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n" },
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

  const onSubmit = async (data) => {
    setSubmitting(true);
    setServerError("");
    try {
      await axiosClient.post("/problem/create", data);
      navigate("/admin");
    } catch (error) {
      setServerError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Failed to create problem"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <NavLink
            to="/admin"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Admin
          </NavLink>
          <h1 className="text-2xl font-bold text-white">Create New Problem</h1>
        </div>

        {serverError && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#111827]/90 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-white">Basic Information</h2>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Title</label>
              <input
                {...register("title")}
                placeholder="e.g. Two Sum"
                className="input input-bordered w-full bg-[#0b101b] border-white/10 text-white"
              />
              {errors.title && <p className="text-rose-400 text-xs mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Description</label>
              <textarea
                {...register("description")}
                rows={5}
                placeholder="Problem statement and I/O format..."
                className="textarea textarea-bordered w-full bg-[#0b101b] border-white/10 text-white"
              />
              {errors.description && (
                <p className="text-rose-400 text-xs mt-1">{errors.description.message}</p>
              )}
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
                <label className="block text-xs font-medium text-slate-300 mb-1">Topic Section</label>
                <select
                  {...register("tags")}
                  className="select select-bordered w-full bg-[#0b101b] border-white/10 text-white"
                >
                  {TOPIC_NAMES.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Time Complexity (Optional)
                </label>
                <input
                  {...register("timeComplexity")}
                  placeholder="e.g. O(n)"
                  className="input input-bordered input-sm w-full bg-[#0b101b] border-white/10 text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Space Complexity (Optional)
                </label>
                <input
                  {...register("spaceComplexity")}
                  placeholder="e.g. O(1)"
                  className="input input-bordered input-sm w-full bg-[#0b101b] border-white/10 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Editorial Explanation (Optional)
              </label>
              <textarea
                {...register("editorial")}
                rows={3}
                placeholder="High-level intuition and optimal algorithm..."
                className="textarea textarea-bordered w-full bg-[#0b101b] border-white/10 text-white"
              />
            </div>
          </div>

          {/* Test Cases */}
          <div className="rounded-2xl border border-white/10 bg-[#111827]/90 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-white">Test Cases</h2>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-slate-300">Visible Test Cases</h3>
                <button
                  type="button"
                  onClick={() => appendVisible({ input: "", output: "", explanation: "" })}
                  className="btn btn-xs bg-indigo-600 hover:bg-indigo-500 border-0 text-white gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Visible
                </button>
              </div>
              {visibleFields.map((field, index) => (
                <div key={field.id} className="p-4 rounded-xl border border-white/10 bg-[#0b101b] space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-slate-400">Visible #{index + 1}</span>
                    {visibleFields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeVisible(index)}
                        className="btn btn-xs btn-ghost text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <textarea
                    {...register(`visibleTestCases.${index}.input`)}
                    rows={2}
                    placeholder="stdin input"
                    className="textarea textarea-bordered textarea-sm w-full font-mono bg-[#090d16] border-white/10 text-white"
                  />
                  {errors.visibleTestCases?.[index]?.input && (
                    <p className="text-rose-400 text-xs">{errors.visibleTestCases[index].input.message}</p>
                  )}
                  <textarea
                    {...register(`visibleTestCases.${index}.output`)}
                    rows={2}
                    placeholder="expected stdout output"
                    className="textarea textarea-bordered textarea-sm w-full font-mono bg-[#090d16] border-white/10 text-white"
                  />
                  {errors.visibleTestCases?.[index]?.output && (
                    <p className="text-rose-400 text-xs">{errors.visibleTestCases[index].output.message}</p>
                  )}
                  <input
                    {...register(`visibleTestCases.${index}.explanation`)}
                    placeholder="Explanation (optional)"
                    className="input input-bordered input-sm w-full bg-[#090d16] border-white/10 text-white"
                  />
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-slate-300">Hidden Test Cases</h3>
                <button
                  type="button"
                  onClick={() => appendHidden({ input: "", output: "" })}
                  className="btn btn-xs bg-indigo-600 hover:bg-indigo-500 border-0 text-white gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Hidden
                </button>
              </div>
              {hiddenFields.map((field, index) => (
                <div key={field.id} className="p-4 rounded-xl border border-white/10 bg-[#0b101b] space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-slate-400">Hidden #{index + 1}</span>
                    {hiddenFields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeHidden(index)}
                        className="btn btn-xs btn-ghost text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <textarea
                    {...register(`hiddenTestCases.${index}.input`)}
                    rows={2}
                    placeholder="stdin input"
                    className="textarea textarea-bordered textarea-sm w-full font-mono bg-[#090d16] border-white/10 text-white"
                  />
                  {errors.hiddenTestCases?.[index]?.input && (
                    <p className="text-rose-400 text-xs">{errors.hiddenTestCases[index].input.message}</p>
                  )}
                  <textarea
                    {...register(`hiddenTestCases.${index}.output`)}
                    rows={2}
                    placeholder="expected stdout output"
                    className="textarea textarea-bordered textarea-sm w-full font-mono bg-[#090d16] border-white/10 text-white"
                  />
                  {errors.hiddenTestCases?.[index]?.output && (
                    <p className="text-rose-400 text-xs">{errors.hiddenTestCases[index].output.message}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Code Templates */}
          <div className="rounded-2xl border border-white/10 bg-[#111827]/90 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-white">Starter Code &amp; Reference Solutions</h2>
            {["C++", "Java", "JavaScript"].map((lang, index) => (
              <div key={lang} className="p-4 rounded-xl border border-white/10 bg-[#0b101b] space-y-3">
                <h3 className="font-semibold text-indigo-300 text-sm">{lang}</h3>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Starter Code</label>
                  <textarea
                    {...register(`startCode.${index}.initialCode`)}
                    rows={5}
                    className="textarea textarea-bordered w-full font-mono text-xs bg-[#090d16] border-white/10 text-white"
                  />
                  {errors.startCode?.[index]?.initialCode && (
                    <p className="text-rose-400 text-xs mt-1">{errors.startCode[index].initialCode.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">
                    Reference Solution (Validated via Judge0)
                  </label>
                  <textarea
                    {...register(`referenceSolution.${index}.completeCode`)}
                    rows={6}
                    placeholder={`Complete working ${lang} solution...`}
                    className="textarea textarea-bordered w-full font-mono text-xs bg-[#090d16] border-white/10 text-white"
                  />
                  {errors.referenceSolution?.[index]?.completeCode && (
                    <p className="text-rose-400 text-xs mt-1">{errors.referenceSolution[index].completeCode.message}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn w-full bg-indigo-600 hover:bg-indigo-500 border-0 text-white font-semibold rounded-xl"
          >
            {submitting ? "Validating & Saving Problem..." : "Create Problem"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default AdminPanel;
