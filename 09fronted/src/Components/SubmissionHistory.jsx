import { useState, useEffect } from "react";
import axiosClient from "../utils/axoisCLient";
import { Code, Clock, Cpu, CheckCircle2, XCircle, AlertTriangle, RotateCcw } from "lucide-react";

const SubmissionHistory = ({ problemId, refreshKey = 0, onLoadCode }) => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        const response = await axiosClient.get(`/problem/submittedProblem/${problemId}`);
        setSubmissions(Array.isArray(response.data) ? response.data : []);
        setError(null);
      } catch (err) {
        setError("Failed to fetch submission history");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [problemId, refreshKey]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "accepted":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "wrong":
        return "bg-rose-500/15 text-rose-400 border-rose-500/30";
      case "error":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      default:
        return "bg-slate-500/15 text-slate-300 border-slate-500/30";
    }
  };

  const formatMemory = (memory) => {
    if (!memory) return "0 KB";
    if (memory < 1024) return `${memory} KB`;
    return `${(memory / 1024).toFixed(2)} MB`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48">
        <span className="loading loading-spinner loading-md text-indigo-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
        {error}
      </div>
    );
  }

  if (submissions.length === 0) {
    return (
      <div className="p-8 text-center rounded-xl border border-white/10 bg-white/[0.02] space-y-2">
        <p className="text-sm font-medium text-slate-300">No submissions yet</p>
        <p className="text-xs text-slate-500">
          Submit your solution to see runtime, memory, and test-case pass metrics here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.03] text-slate-400 uppercase tracking-wider">
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3">Language</th>
              <th className="py-2.5 px-3">Runtime</th>
              <th className="py-2.5 px-3">Memory</th>
              <th className="py-2.5 px-3">Cases</th>
              <th className="py-2.5 px-3">When</th>
              <th className="py-2.5 px-3 text-right">Code</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {submissions.map((sub) => (
              <tr key={sub._id} className="hover:bg-white/[0.03]">
                <td className="py-2.5 px-3">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-medium capitalize ${getStatusStyle(
                      sub.status
                    )}`}
                  >
                    {sub.status === "accepted" ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : sub.status === "wrong" ? (
                      <XCircle className="w-3 h-3" />
                    ) : (
                      <AlertTriangle className="w-3 h-3" />
                    )}
                    {sub.status}
                  </span>
                </td>
                <td className="py-2.5 px-3 font-mono text-slate-300 uppercase">
                  {sub.language}
                </td>
                <td className="py-2.5 px-3 font-mono text-slate-300">
                  {sub.runtime ?? 0}s
                </td>
                <td className="py-2.5 px-3 font-mono text-slate-300">
                  {formatMemory(sub.memory)}
                </td>
                <td className="py-2.5 px-3 font-mono text-slate-300">
                  {sub.testCasesPassed}/{sub.testCasesTotal}
                </td>
                <td className="py-2.5 px-3 text-slate-400">
                  {new Date(sub.createdAt).toLocaleString()}
                </td>
                <td className="py-2.5 px-3 text-right">
                  <button
                    className="btn btn-xs bg-white/5 hover:bg-indigo-600 border-white/10 text-slate-200 hover:text-white gap-1"
                    onClick={() => setSelectedSubmission(sub)}
                  >
                    <Code className="w-3 h-3" /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedSubmission && (
        <div className="modal modal-open">
          <div className="modal-box w-11/12 max-w-4xl bg-[#111827] border border-white/10 text-slate-100">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-bold text-lg capitalize">
                Submission — {selectedSubmission.language}
              </h3>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs border font-semibold capitalize ${getStatusStyle(
                  selectedSubmission.status
                )}`}
              >
                {selectedSubmission.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 mb-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                Runtime: {selectedSubmission.runtime ?? 0}s
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                Memory: {formatMemory(selectedSubmission.memory)}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                Passed: {selectedSubmission.testCasesPassed}/{selectedSubmission.testCasesTotal}
              </span>
            </div>

            {selectedSubmission.errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono whitespace-pre-wrap">
                {selectedSubmission.errorMessage}
              </div>
            )}

            <pre className="p-4 bg-[#090d16] border border-white/10 text-slate-100 rounded-xl text-xs font-mono overflow-x-auto max-h-96">
              <code>{selectedSubmission.code}</code>
            </pre>

            <div className="modal-action">
              {onLoadCode && (
                <button
                  className="btn btn-sm bg-indigo-600 hover:bg-indigo-500 border-0 text-white gap-1.5"
                  onClick={() => {
                    onLoadCode(selectedSubmission.code, selectedSubmission.language);
                    setSelectedSubmission(null);
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Load into Editor
                </button>
              )}
              <button
                className="btn btn-sm bg-white/10 border-white/10 text-slate-200"
                onClick={() => setSelectedSubmission(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmissionHistory;
