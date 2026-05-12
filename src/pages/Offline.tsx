import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HardDrive, CheckCircle, Clock, Trash2, Search, Mic, WifiOff,
  CloudOff, RefreshCw, AlertCircle, Loader2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNetwork } from "@/contexts/NetworkContext";
import BottomNav from "@/components/BottomNav";

import courseStcw from "@/assets/course-stcw.jpg";
import courseNavigation from "@/assets/course-navigation.jpg";
import courseEcdis from "@/assets/course-ecdis.jpg";
import courseEmergency from "@/assets/course-emergency.jpg";
import courseMedical from "@/assets/course-medical.jpg";
import courseEngineering from "@/assets/course-engineering.jpg";

type CourseStatus = "Downloaded" | "Downloading" | "Queued" | "Syncing" | "Error";

interface OfflineCourse {
  id: number;
  title: string;
  image: string;
  size: string;
  duration: string;
  status: CourseStatus;
  progress?: number;
  syncedAgo?: string;
}

const allCourses: OfflineCourse[] = [
  { id: 5, title: "Maritime Law Fundamentals", image: courseEngineering, size: "312 MB", duration: "6h 15m", status: "Downloading", progress: 45 },
  { id: 6, title: "Emergency Response Procedures", image: courseEmergency, size: "245 MB", duration: "4h 30m", status: "Queued" },
  { id: 1, title: "STCW Basic Safety Training", image: courseStcw, size: "245 MB", duration: "4h 30m", status: "Downloaded", syncedAgo: "2h ago" },
  { id: 3, title: "Advanced Navigation Systems", image: courseNavigation, size: "312 MB", duration: "6h 15m", status: "Downloaded", syncedAgo: "1d ago" },
  { id: 4, title: "ECDIS Operations", image: courseEcdis, size: "280 MB", duration: "5h 00m", status: "Syncing" },
  { id: 7, title: "Medical First Aid at Sea", image: courseMedical, size: "198 MB", duration: "4h 00m", status: "Error" },
];

const statusConfig: Record<CourseStatus, { icon: React.ElementType; color: string; bgColor: string; label: string }> = {
  Downloaded: { icon: CheckCircle, color: "text-primary", bgColor: "bg-accent", label: "Downloaded" },
  Downloading: { icon: Loader2, color: "text-[hsl(var(--primary))]", bgColor: "bg-primary/10", label: "Downloading" },
  Queued: { icon: Clock, color: "text-warning", bgColor: "bg-warning/10", label: "Queued" },
  Syncing: { icon: RefreshCw, color: "text-muted-foreground", bgColor: "bg-muted", label: "Syncing" },
  Error: { icon: AlertCircle, color: "text-destructive", bgColor: "bg-destructive/10", label: "Error" },
};

type FilterKey = "All" | CourseStatus;

const Offline = () => {
  const [search, setSearch] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<OfflineCourse | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const { toast } = useToast();
  const { isOnline } = useNetwork();
  const navigate = useNavigate();

  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ title: "Not Supported", description: "Voice search is not supported in this browser." });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setIsListening(true);
    recognition.start();
    recognition.onresult = (event: any) => {
      setSearch(event.results[0][0].transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  // Online: show all courses; Offline: only downloaded
  const baseCourses = isOnline ? allCourses : allCourses.filter((c) => c.status === "Downloaded");

  const filteredCourses = baseCourses
    .filter((c) => activeFilter === "All" || c.status === activeFilter)
    .filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));

  // Filter chip counts (online only)
  const filterChips: { key: FilterKey; count: number; color: string; bgColor: string }[] = isOnline
    ? [
        { key: "All", count: baseCourses.length, color: "text-primary-foreground", bgColor: "bg-foreground" },
        { key: "Downloaded", count: baseCourses.filter((c) => c.status === "Downloaded").length, color: "text-primary", bgColor: "bg-accent" },
        { key: "Downloading", count: baseCourses.filter((c) => c.status === "Downloading").length, color: "text-[hsl(var(--primary))]", bgColor: "bg-primary/10" },
        { key: "Queued", count: baseCourses.filter((c) => c.status === "Queued").length, color: "text-warning", bgColor: "bg-warning/10" },
        { key: "Syncing", count: baseCourses.filter((c) => c.status === "Syncing").length, color: "text-muted-foreground", bgColor: "bg-muted" },
        { key: "Error", count: baseCourses.filter((c) => c.status === "Error").length, color: "text-destructive", bgColor: "bg-destructive/10" },
      ]
    : [];

  const sectionLabel = isOnline
    ? `All Courses (${filteredCourses.length})`
    : `Downloaded Courses (${filteredCourses.length})`;

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="max-w-2xl mx-auto px-5 pt-6">
        <h1 className="text-xl font-bold text-foreground mb-4">Downloads</h1>

        {!isOnline && (
          <div className="flex items-center gap-2.5 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 mb-4">
            <WifiOff className="w-4 h-4 text-warning flex-shrink-0" />
            <p className="text-xs font-medium text-foreground">You're offline — only downloaded content is available</p>
          </div>
        )}

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search downloaded courses"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            onClick={handleVoiceSearch}
            className={`absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isListening ? "bg-destructive/10 text-destructive" : "text-muted-foreground hover:text-primary hover:bg-accent"
            }`}
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>

        {/* Storage */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 mb-4">
          <HardDrive className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-muted-foreground">746 MB / 2 GB used</span>
              <span className="font-semibold text-foreground">37%</span>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-teal" style={{ width: "37%" }} />
            </div>
          </div>
        </div>

        {/* Filter chips (online only) */}
        {isOnline && (
          <div className="flex flex-wrap gap-2 mb-4">
            {filterChips.map((chip) => {
              const isActive = activeFilter === chip.key;
              const Icon = chip.key !== "All" ? statusConfig[chip.key as CourseStatus]?.icon : null;
              return (
                <button
                  key={chip.key}
                  onClick={() => setActiveFilter(chip.key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-foreground text-background"
                      : `${chip.bgColor} ${chip.color} hover:opacity-80`
                  }`}
                >
                  {Icon && <Icon className={`w-3 h-3 ${chip.key === "Downloading" || chip.key === "Syncing" ? "animate-spin" : ""}`} />}
                  {chip.key === "All" ? `All (${chip.count})` : `${chip.count} ${chip.key}`}
                </button>
              );
            })}
          </div>
        )}

        {/* Section Header */}
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">{sectionLabel}</p>

        {/* Course list */}
        <div className="flex flex-col gap-2.5">
          {filteredCourses.map((course) => {
            const config = statusConfig[course.status];
            const StatusIcon = config.icon;
            return (
              <div
                key={course.id}
                className="rounded-xl border border-border bg-card p-3.5 cursor-pointer"
                onClick={() => course.status === "Downloaded" && navigate(`/course/${course.id}`)}
              >
                <div className="flex items-center gap-3.5">
                  {/* Thumbnail */}
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                    {course.status === "Downloaded" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
                        <div className="w-7 h-7 rounded-full bg-card/80 flex items-center justify-center">
                          <svg className="w-3.5 h-3.5 text-foreground ml-0.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21" /></svg>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground text-sm leading-tight truncate">{course.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${config.bgColor} ${config.color}`}>
                        <StatusIcon className={`w-3 h-3 ${course.status === "Downloading" || course.status === "Syncing" ? "animate-spin" : ""}`} />
                        {config.label}
                      </span>
                      <span className="text-xs text-muted-foreground">{course.size} · {course.duration}</span>
                    </div>
                    {course.syncedAgo && (
                      <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Synced {course.syncedAgo}
                      </p>
                    )}
                  </div>

                  {/* Action */}
                  <div className="flex-shrink-0">
                    {course.status === "Downloaded" ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); setDeleteTarget(course); }}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ) : course.status === "Downloading" || course.status === "Queued" ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); }}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1.5"
                      >
                        <CloudOff className="w-4 h-4" />
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* Progress bar for downloading */}
                {course.status === "Downloading" && course.progress !== undefined && (
                  <div className="mt-2.5 ml-[66px]">
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${course.progress}%` }} />
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">{course.progress}% complete</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center px-6">
          <div className="bg-card rounded-2xl p-6 w-full max-w-sm text-center shadow-xl">
            <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-7 h-7 text-destructive" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Delete Download</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Are you sure you want to delete "<span className="font-semibold text-foreground">{deleteTarget.title}</span>"?
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              This will free up {deleteTarget.size} of storage.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-3 rounded-xl border border-primary text-primary font-semibold text-sm hover:bg-accent transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toast({ title: "Download Deleted", description: `${deleteTarget.title} has been removed.` });
                  setDeleteTarget(null);
                }}
                className="flex-1 py-3 rounded-xl bg-destructive text-destructive-foreground font-semibold text-sm hover:bg-destructive/90 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default Offline;
