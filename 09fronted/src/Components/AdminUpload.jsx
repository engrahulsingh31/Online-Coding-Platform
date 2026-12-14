import { NavLink, useParams } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import axiosClient from "../utils/axoisCLient";
import Navbar from "./Navbar";
import { ArrowLeft, CheckCircle2, Upload, Video } from "lucide-react";

function AdminUpload() {
  const { problemId } = useParams();

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedVideo, setUploadedVideo] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
    setError,
    clearErrors,
  } = useForm();

  const selectedFile = watch("videoFile")?.[0];

  const onSubmit = async (data) => {
    const file = data.videoFile[0];
    setUploading(true);
    setUploadProgress(0);
    clearErrors();

    try {
      const signatureResponse = await axiosClient.get(`/video/create/${problemId}`);
      const { signature, timestamp, public_id, api_key, upload_url } =
        signatureResponse.data;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("signature", signature);
      formData.append("timestamp", timestamp);
      formData.append("public_id", public_id);
      formData.append("api_key", api_key);

      const uploadResponse = await axios.post(upload_url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          const total = progressEvent.total || file.size || 1;
          setUploadProgress(Math.round((progressEvent.loaded * 100) / total));
        },
      });

      const cloudinaryResult = uploadResponse.data;

      const metadataResponse = await axiosClient.post("/video/save", {
        problemId,
        cloudinaryPublicId: cloudinaryResult.public_id,
        secureUrl: cloudinaryResult.secure_url,
        duration: cloudinaryResult.duration || 0,
      });

      setUploadedVideo(metadataResponse.data.videoSolution);
      reset();
    } catch (err) {
      console.error("Upload error:", err);
      setError("root", {
        type: "manual",
        message:
          err.response?.data?.error ||
          err.response?.data?.message ||
          err.message ||
          "Upload failed. Please try again.",
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor((seconds || 0) / 60);
    const secs = Math.floor((seconds || 0) % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar />
      <main className="max-w-lg mx-auto px-4 py-10 space-y-5">
        <NavLink
          to="/admin/video"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Video Manager
        </NavLink>

        <div className="rounded-2xl border border-white/10 bg-[#111827]/95 p-7 shadow-2xl space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Upload Solution Video</h2>
              <p className="text-xs text-slate-400">Direct signed upload to Cloudinary</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Choose Video File (MP4 / WebM, max 100MB)
              </label>
              <input
                type="file"
                accept="video/*"
                {...register("videoFile", {
                  required: "Please select a video file",
                  validate: {
                    isVideo: (files) =>
                      files?.[0]?.type?.startsWith("video/") || "Please select a valid video file",
                    fileSize: (files) =>
                      !files?.[0] ||
                      files[0].size <= 100 * 1024 * 1024 ||
                      "File size must be less than 100MB",
                  },
                })}
                className="file-input file-input-bordered w-full bg-[#0b101b] border-white/10 text-slate-200"
                disabled={uploading}
              />
              {errors.videoFile && (
                <p className="text-rose-400 text-xs mt-1">{errors.videoFile.message}</p>
              )}
            </div>

            {selectedFile && (
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs space-y-1">
                <div className="font-semibold text-white">{selectedFile.name}</div>
                <div className="text-slate-400">Size: {formatFileSize(selectedFile.size)}</div>
              </div>
            )}

            {uploading && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Uploading to Cloudinary...</span>
                  <span className="font-mono">{uploadProgress}%</span>
                </div>
                <progress
                  className="progress progress-primary w-full"
                  value={uploadProgress}
                  max="100"
                />
              </div>
            )}

            {errors.root && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {errors.root.message}
              </div>
            )}

            {uploadedVideo && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Video Uploaded Successfully!
                </div>
                <div>Duration: {formatDuration(uploadedVideo.duration)}</div>
                <NavLink
                  to={`/problem/${problemId}`}
                  className="inline-block mt-2 text-indigo-300 underline"
                >
                  View Problem Editorial →
                </NavLink>
              </div>
            )}

            <button
              type="submit"
              disabled={uploading}
              className="btn w-full bg-indigo-600 hover:bg-indigo-500 border-0 text-white rounded-xl gap-2"
            >
              <Upload className="w-4 h-4" />
              {uploading ? "Uploading..." : "Upload Video"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AdminUpload;
