import { useState, useRef, useEffect, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Editorial = ({ problem, secureUrl, thumbnailUrl, duration }) => {
  const { user } = useSelector((state) => state.auth);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(duration || 0);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isHovering, setIsHovering] = useState(false);

  // Interactive walkthrough state (used when no uploaded MP4 exists yet)
  const [slideIdx, setSlideIdx] = useState(0);
  const [walkPlaying, setWalkPlaying] = useState(false);

  const slides = useMemo(() => {
    if (!problem) return [];
    const jsSol =
      problem.referenceSolution?.find((s) => s.language?.toLowerCase() === "javascript")
        ?.completeCode ||
      problem.referenceSolution?.[0]?.completeCode ||
      "";
    const firstExample = problem.visiableTestCase?.[0];
    return [
      {
        title: "1. Understand the Problem",
        badge: "Problem Breakdown",
        body:
          problem.description?.split("\n\n")[0] ||
          `Understand the input/output constraints for ${problem.title}.`,
        highlight: firstExample
          ? `Example Input:\n${firstExample.input}\n\nExpected Output:\n${firstExample.output}`
          : null,
      },
      {
        title: "2. Core Intuition & Pattern",
        badge: problem.tags || "Algorithm",
        body:
          problem.hints?.length > 0
            ? problem.hints.map((h, i) => `Hint ${i + 1}: ${h}`).join("\n\n")
            : "Identify the optimal data structure and invariant to eliminate redundant work.",
        highlight: null,
      },
      {
        title: "3. Optimal Strategy",
        badge: "Step-by-Step Approach",
        body:
          problem.editorial ||
          "Apply the optimal pattern cleanly in a single pass or structured search.",
        highlight:
          problem.timeComplexity || problem.spaceComplexity
            ? `Time Complexity: ${problem.timeComplexity || "Optimal"}\nSpace Complexity: ${
                problem.spaceComplexity || "Optimal"
              }`
            : null,
      },
      {
        title: "4. Reference Implementation",
        badge: "Solution Walkthrough",
        body: "Review the complete working implementation below:",
        code: jsSol,
      },
    ];
  }, [problem]);

  useEffect(() => {
    if (!walkPlaying || slides.length === 0) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => {
        if (prev + 1 >= slides.length) {
          setWalkPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 5500);
    return () => clearInterval(timer);
  }, [walkPlaying, slides.length]);

  const formatTime = (seconds) => {
    if (!seconds || Number.isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const cycleRate = () => {
    const rates = [0.75, 1, 1.25, 1.5, 2];
    const next = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(next);
    if (videoRef.current) videoRef.current.playbackRate = next;
  };

  const handleFullscreen = () => {
    if (containerRef.current?.requestFullscreen) {
      containerRef.current.requestFullscreen();
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTime = () => setCurrentTime(video.currentTime);
    const onLoaded = () => setVideoDuration(video.duration || duration || 0);
    const onEnded = () => setIsPlaying(false);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("loadedmetadata", onLoaded);
    video.addEventListener("ended", onEnded);
    return () => {
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("loadedmetadata", onLoaded);
      video.removeEventListener("ended", onEnded);
    };
  }, [duration, secureUrl]);

  if (secureUrl) {
    return (
      <div className="space-y-4">
        <div
          ref={containerRef}
          className="relative w-full rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <video
            ref={videoRef}
            src={secureUrl}
            poster={thumbnailUrl}
            onClick={togglePlayPause}
            className="w-full aspect-video bg-black cursor-pointer"
          />

          <div
            className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 transition-opacity ${
              isHovering || !isPlaying ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlayPause}
                className="btn btn-circle btn-sm bg-indigo-600 hover:bg-indigo-500 border-0 text-white"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <span className="text-white text-xs font-mono w-10">
                {formatTime(currentTime)}
              </span>

              <input
                type="range"
                min="0"
                max={videoDuration || 1}
                step="0.1"
                value={currentTime}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCurrentTime(val);
                  if (videoRef.current) videoRef.current.currentTime = val;
                }}
                className="range range-primary range-xs flex-1"
              />

              <span className="text-white text-xs font-mono w-10 text-right">
                {formatTime(videoDuration)}
              </span>

              <button
                onClick={cycleRate}
                className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
                title="Playback Speed"
              >
                {playbackRate}x
              </button>

              <button
                onClick={toggleMute}
                className="text-white/90 hover:text-white"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                onClick={handleFullscreen}
                className="text-white/90 hover:text-white"
                aria-label="Fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Interactive Step-by-Step Walkthrough Player fallback when no Cloudinary MP4 is uploaded yet
  const currentSlide = slides[slideIdx] || slides[0];

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-indigo-500/30 bg-[#0b101b] overflow-hidden shadow-xl">
        <div className="px-4 py-3 border-b border-white/10 bg-gradient-to-r from-indigo-500/15 to-cyan-500/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-semibold text-indigo-200">
              Interactive Solution Walkthrough Player
            </span>
          </div>
          {user?.role === "admin" && problem?._id && (
            <NavLink
              to={`/admin/upload/${problem._id}`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-[11px] font-medium text-white"
            >
              <Upload className="w-3 h-3" /> Upload HD Video
            </NavLink>
          )}
        </div>

        {currentSlide && (
          <div className="p-5 min-h-[250px] flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[11px] font-semibold text-indigo-300">
                  {currentSlide.badge}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Step {slideIdx + 1} / {slides.length}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">{currentSlide.title}</h3>
              <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                {currentSlide.body}
              </p>

              {currentSlide.highlight && (
                <pre className="p-3.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-cyan-200 whitespace-pre-wrap">
                  {currentSlide.highlight}
                </pre>
              )}

              {currentSlide.code && (
                <pre className="p-3.5 rounded-lg bg-[#050810] border border-white/10 text-xs font-mono text-emerald-300 overflow-x-auto max-h-60">
                  <code>{currentSlide.code}</code>
                </pre>
              )}
            </div>
          </div>
        )}

        {/* Walkthrough Controls */}
        <div className="px-4 py-3 border-t border-white/10 bg-white/[0.02] flex items-center gap-3">
          <button
            onClick={() => {
              if (!walkPlaying && slideIdx === slides.length - 1) setSlideIdx(0);
              setWalkPlaying(!walkPlaying);
            }}
            className="btn btn-circle btn-xs bg-indigo-600 hover:bg-indigo-500 border-0 text-white"
            aria-label={walkPlaying ? "Pause walkthrough" : "Play walkthrough"}
          >
            {walkPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => {
              setWalkPlaying(false);
              setSlideIdx((i) => Math.max(0, i - 1));
            }}
            disabled={slideIdx === 0}
            className="btn btn-ghost btn-xs text-slate-300 disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 flex gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.title}
                onClick={() => {
                  setWalkPlaying(false);
                  setSlideIdx(i);
                }}
                className={`h-1.5 flex-1 rounded-full transition-all cursor-pointer ${
                  i <= slideIdx ? "bg-indigo-500" : "bg-white/15 hover:bg-white/25"
                }`}
                title={s.title}
              />
            ))}
          </div>

          <button
            onClick={() => {
              setWalkPlaying(false);
              setSlideIdx((i) => Math.min(slides.length - 1, i + 1));
            }}
            disabled={slideIdx === slides.length - 1}
            className="btn btn-ghost btn-xs text-slate-300 disabled:opacity-30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setWalkPlaying(false);
              setSlideIdx(0);
            }}
            className="btn btn-ghost btn-xs text-slate-400 hover:text-white"
            title="Restart"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Complexity Summary Cards */}
      {(problem?.timeComplexity || problem?.spaceComplexity) && (
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              Time Complexity
            </div>
            <div className="font-mono text-sm font-semibold text-white mt-1">
              {problem.timeComplexity || "—"}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              Space Complexity
            </div>
            <div className="font-mono text-sm font-semibold text-white mt-1">
              {problem.spaceComplexity || "—"}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Editorial;
