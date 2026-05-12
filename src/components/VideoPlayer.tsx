import { useState, useRef } from "react";
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Maximize, X, CheckCircle, Video, FileText, HelpCircle, RotateCcw, Globe, Captions } from "lucide-react";

interface UpNextItem {
  title: string;
  type: "video" | "pdf" | "quiz";
  duration: string;
  lessonTitle: string;
}

interface VideoPlayerProps {
  title: string;
  description?: string;
  onClose: () => void;
  onComplete: () => void;
  upNext?: UpNextItem[];
  onUpNextClick?: (index: number) => void;
}

const typeIcons: Record<string, React.ElementType> = {
  video: Video,
  pdf: FileText,
  quiz: HelpCircle,
};

const SUBTITLE_OPTIONS = ["Off", "English", "Filipino", "Hindi", "Indonesian", "Korean", "Russian", "Chinese"];
const LANGUAGE_OPTIONS = ["English", "Bahasa Indonesia", "Tagalog", "中文 (Chinese)", "हिन्दी (Hindi)"];

const VideoPlayer = ({ title, description, onClose, onComplete, upNext = [], onUpNextClick }: VideoPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [selectedSubtitle, setSelectedSubtitle] = useState("Off");
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showSubtitleMenu, setShowSubtitleMenu] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const togglePlay = () => {
    if (isPlaying) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsPlaying(false);
            setCompleted(true);
            return 100;
          }
          return prev + 0.5;
        });
      }, 100);
    }
  };

  const handleComplete = () => {
    onComplete();
  };

  const skip = (delta: number) => {
    setProgress((prev) => Math.max(0, Math.min(100, prev + delta)));
  };

  const formatTime = (pct: number) => {
    const totalSec = Math.round((pct / 100) * 300);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // --- Fullscreen mode ---
  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-[60] bg-foreground/95 flex items-center justify-center">
        {/* Close button */}
        <button
          onClick={() => setIsFullscreen(false)}
          className="absolute top-5 right-5 z-30 w-10 h-10 rounded-lg bg-background/20 backdrop-blur-sm flex items-center justify-center"
        >
          <X className="w-5 h-5 text-primary-foreground" />
        </button>

        {/* Title on right side, rotated */}
        <div className="absolute right-5 top-1/2 -translate-y-1/2 z-20">
          <p className="text-primary-foreground/80 font-semibold text-sm writing-vertical"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            {title}
          </p>
        </div>

        {/* Center play/pause controls */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          {completed ? (
            <div className="flex flex-col items-center gap-3">
              <CheckCircle className="w-20 h-20 text-primary" />
              <p className="text-primary-foreground font-semibold text-lg">Complete</p>
            </div>
          ) : (
            <div className="flex items-center gap-10">
              <button onClick={() => skip(-10)} className="text-primary-foreground/50 hover:text-primary-foreground">
                <SkipBack className="w-8 h-8" />
              </button>
              <button onClick={togglePlay} className="w-20 h-20 rounded-full bg-primary/80 flex items-center justify-center hover:bg-primary transition-colors">
                {isPlaying ? <Pause className="w-9 h-9 text-primary-foreground" /> : <Play className="w-9 h-9 text-primary-foreground ml-1" />}
              </button>
              <button onClick={() => skip(10)} className="text-primary-foreground/50 hover:text-primary-foreground">
                <SkipForward className="w-8 h-8" />
              </button>
            </div>
          )}
        </div>

        {/* Left side vertical progress bar + controls */}
        <div className="absolute left-4 top-12 bottom-12 z-20 flex flex-col items-center gap-3">
          <button onClick={() => setIsMuted(!isMuted)} className="text-primary-foreground/60 hover:text-primary-foreground">
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <div
            className="flex-1 w-1 bg-primary-foreground/20 rounded-full cursor-pointer relative"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = ((e.clientY - rect.top) / rect.height) * 100;
              setProgress(Math.max(0, Math.min(100, pct)));
            }}
          >
            <div className="absolute top-0 left-0 w-full bg-primary rounded-full transition-all" style={{ height: `${progress}%` }} />
          </div>
          <span className="text-[10px] text-primary-foreground/60">{formatTime(progress)}</span>
          <span className="text-[10px] text-primary-foreground/40">/ 5:00</span>
        </div>

        {/* Bottom left replay */}
        <div className="absolute bottom-4 left-4 z-20">
          <button onClick={() => { setProgress(0); setCompleted(false); }} className="text-primary-foreground/60 hover:text-primary-foreground">
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

      </div>
    );
  }

  // --- Normal mode ---
  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col overflow-y-auto">
      {/* Top bar */}
      <div className="flex items-center gap-3 p-4 sticky top-0 z-10 bg-background/80 backdrop-blur-sm">
        <button onClick={onClose} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-sm font-semibold text-foreground flex-1 truncate">{title}</h2>
      </div>

      {/* Video area wrapper with popover anchor */}
      <div className="px-4 relative">
        <div className="w-full aspect-video bg-foreground/95 rounded-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5" />
          <div className="absolute inset-0 flex items-center justify-center z-10">
            {completed ? (
              <div className="flex flex-col items-center gap-3">
                <CheckCircle className="w-16 h-16 text-primary" />
                <p className="text-primary-foreground font-semibold">Video Complete</p>
              </div>
            ) : (
              <button onClick={togglePlay} className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                {isPlaying ? <Pause className="w-9 h-9 text-primary-foreground/60" /> : <Play className="w-9 h-9 text-primary-foreground/60 ml-1" />}
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-14 left-0 right-0 px-4 z-20">
            <div className="flex items-center gap-3">
              <span className="text-xs text-primary-foreground/80 font-medium tabular-nums">{formatTime(progress)}</span>
              <div
                className="flex-1 h-1.5 bg-primary-foreground/20 rounded-full cursor-pointer relative"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setProgress(((e.clientX - rect.left) / rect.width) * 100);
                }}
              >
                <div className="h-full bg-primary rounded-full transition-all relative" style={{ width: `${progress}%` }}>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-primary-foreground rounded-full shadow-md" />
                </div>
              </div>
              <span className="text-xs text-primary-foreground/80 font-medium tabular-nums">-{formatTime(100 - progress)}</span>
            </div>
          </div>

          {/* Bottom controls bar */}
          <div className="absolute bottom-0 left-0 right-0 px-3 pb-3 z-20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => skip(-10)} className="text-primary-foreground/70 hover:text-primary-foreground">
                  <SkipBack className="w-5 h-5" />
                </button>
                <button onClick={togglePlay} className="text-primary-foreground/70 hover:text-primary-foreground">
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>
                <button onClick={() => skip(10)} className="text-primary-foreground/70 hover:text-primary-foreground">
                  <SkipForward className="w-5 h-5" />
                </button>
                <button onClick={() => setIsMuted(!isMuted)} className="text-primary-foreground/70 hover:text-primary-foreground">
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <button onClick={() => { setProgress(0); setCompleted(false); }} className="text-primary-foreground/70 hover:text-primary-foreground">
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => { setShowLanguageMenu(!showLanguageMenu); setShowSubtitleMenu(false); }}
                  className="flex items-center gap-1.5 text-primary-foreground/70 hover:text-primary-foreground"
                >
                  <Globe className="w-5 h-5" />
                  <span className="text-xs font-medium">{selectedLanguage}</span>
                </button>
                <button
                  onClick={() => { setShowSubtitleMenu(!showSubtitleMenu); setShowLanguageMenu(false); }}
                  className="text-primary-foreground/70 hover:text-primary-foreground"
                >
                  <Captions className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Language selection popover - floats over content below */}
        {showLanguageMenu && (
          <div className="absolute left-4 right-4 top-full mt-1 bg-card rounded-xl shadow-2xl border border-border overflow-hidden z-50">
            <div className="py-2 max-h-72 overflow-y-auto">
              {LANGUAGE_OPTIONS.map((lang) => (
                <button
                  key={lang}
                  onClick={() => { setSelectedLanguage(lang); setShowLanguageMenu(false); }}
                  className="flex items-center gap-3 w-full px-5 py-3 text-left hover:bg-muted/50 transition-colors"
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedLanguage === lang ? "border-foreground" : "border-muted-foreground/40"}`}>
                    {selectedLanguage === lang && <div className="w-2.5 h-2.5 rounded-full bg-foreground" />}
                  </div>
                  <span className="text-sm font-medium text-foreground">{lang}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Subtitle selection popover - floats over content below */}
        {showSubtitleMenu && (
          <div className="absolute left-4 right-4 top-full mt-1 bg-card rounded-xl shadow-2xl border border-border overflow-hidden z-50">
            <div className="py-2 max-h-72 overflow-y-auto">
              {SUBTITLE_OPTIONS.map((sub) => (
                <button
                  key={sub}
                  onClick={() => { setSelectedSubtitle(sub); setShowSubtitleMenu(false); }}
                  className="flex items-center gap-3 w-full px-5 py-3 text-left hover:bg-muted/50 transition-colors"
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedSubtitle === sub ? "border-foreground" : "border-muted-foreground/40"}`}>
                    {selectedSubtitle === sub && <div className="w-2.5 h-2.5 rounded-full bg-foreground" />}
                  </div>
                  <span className="text-sm font-medium text-foreground">{sub}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Content info below video */}
      {description && (
        <div className="px-5 pt-5 pb-3">
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      )}


      {/* Up Next */}
      {upNext.length > 0 && (
        <div className="px-5 pb-8">
          <div className="border-t border-border pt-4">
            <h4 className="text-sm font-bold text-foreground mb-3">Up Next</h4>
            <div className="flex flex-col gap-2">
              {upNext.map((item, idx) => {
                const TypeIcon = typeIcons[item.type];
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/30"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <TypeIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.lessonTitle} · {item.duration}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Next Button */}
      <div className="sticky bottom-0 bg-background border-t border-border p-4">
        <button
          onClick={handleComplete}
          disabled={!completed && progress < 100}
          className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/90"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
