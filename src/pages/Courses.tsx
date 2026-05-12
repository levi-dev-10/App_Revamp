import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Search, Bell, BookOpen, Shield, Compass, Wrench, Heart, Lock,
  LayoutGrid, List, ChevronDown, Play, Clock, CheckCircle, Sparkles,
  PlayCircle, Star, Download, ArrowDownCircle, Mic, MicOff, WifiOff,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import CourseFilter from "@/components/CourseFilter";
import { useDownload } from "@/contexts/DownloadContext";
import { useNetwork } from "@/contexts/NetworkContext";

import courseStcw from "@/assets/course-stcw.jpg";
import courseFirePrevention from "@/assets/course-fire-prevention.jpg";
import courseNavigation from "@/assets/course-navigation.jpg";
import courseEcdis from "@/assets/course-ecdis.jpg";
import courseEngineering from "@/assets/course-engineering.jpg";
import courseMedical from "@/assets/course-medical.jpg";
import courseSecurity from "@/assets/course-security.jpg";
import courseSurvival from "@/assets/course-survival.jpg";
import courseFireSafety from "@/assets/course-fire-safety.jpg";
import courseCommunication from "@/assets/course-communication.jpg";

type CourseStatus = "In Progress" | "Completed" | "New" | "Yet to Start";
type Category = "All" | "Safety" | "Navigation" | "Engineering" | "Medical" | "Security";

type AssignmentType = "Assigned" | "Recommended";

interface Course {
  id: number;
  title: string;
  category: Category;
  status: CourseStatus;
  required: boolean;
  duration: string;
  modules: number;
  progress?: number;
  image: string;
  rating: number;
  assignmentType: AssignmentType;
}

const courses: Course[] = [
  { id: 4, title: "ECDIS Type-Specific Training", category: "Navigation", status: "Completed", required: true, duration: "5h 45m", modules: 10, image: courseEcdis, rating: 0, assignmentType: "Assigned" },
  { id: 1, title: "STCW Basic Safety Training", category: "Safety", status: "In Progress", required: true, duration: "4h 30m", modules: 8, progress: 40, image: courseStcw, rating: 4.5, assignmentType: "Assigned" },
  { id: 2, title: "Fire Prevention & Fire Fighting", category: "Safety", status: "Completed", required: true, duration: "3h 15m", modules: 6, progress: 100, image: courseFirePrevention, rating: 4.2, assignmentType: "Assigned" },
  { id: 3, title: "Advanced Navigation Systems", category: "Navigation", status: "In Progress", required: false, duration: "6h 00m", modules: 12, progress: 65, image: courseNavigation, rating: 0, assignmentType: "Recommended" },
  { id: 5, title: "Marine Engineering Fundamentals", category: "Engineering", status: "Yet to Start", required: false, duration: "8h 00m", modules: 15, image: courseEngineering, rating: 3.9, assignmentType: "Recommended" },
  { id: 6, title: "Medical First Aid at Sea", category: "Medical", status: "Yet to Start", required: true, duration: "4h 00m", modules: 7, image: courseMedical, rating: 4.6, assignmentType: "Assigned" },
  { id: 7, title: "Ship Security Officer Training", category: "Security", status: "New", required: true, duration: "3h 30m", modules: 6, image: courseSecurity, rating: 4.3, assignmentType: "Assigned" },
  { id: 8, title: "Survival Craft & Rescue Boats", category: "Safety", status: "Completed", required: false, duration: "5h 00m", modules: 9, image: courseSurvival, rating: 4.7, assignmentType: "Recommended" },
  { id: 9, title: "Personal Safety & Social Responsibility", category: "Safety", status: "In Progress", required: false, duration: "2h 45m", modules: 5, progress: 20, image: courseFireSafety, rating: 4.1, assignmentType: "Recommended" },
  { id: 10, title: "Maritime Communication Systems", category: "Navigation", status: "Yet to Start", required: false, duration: "3h 00m", modules: 8, image: courseCommunication, rating: 3.8, assignmentType: "Recommended" },
];

const categories: { label: Category; icon: typeof Shield }[] = [
  { label: "All", icon: BookOpen },
  { label: "Safety", icon: Shield },
  { label: "Navigation", icon: Compass },
  { label: "Engineering", icon: Wrench },
  { label: "Medical", icon: Heart },
  { label: "Security", icon: Lock },
];

type StatusFilter = "All Courses" | "In Progress" | "Completed" | "Yet to Start" | "Newly Added";

const statusFilters: { label: StatusFilter; icon: typeof BookOpen; count: number }[] = [
  { label: "All Courses", icon: BookOpen, count: 10 },
  { label: "In Progress", icon: PlayCircle, count: 3 },
  { label: "Completed", icon: CheckCircle, count: 2 },
  { label: "Yet to Start", icon: Clock, count: 3 },
  { label: "Newly Added", icon: Sparkles, count: 2 },
];

const statusColors: Record<CourseStatus, string> = {
  "In Progress": "bg-accent text-primary",
  "Completed": "bg-accent text-primary",
  "New": "bg-accent text-primary",
  "Yet to Start": "bg-muted text-muted-foreground",
};

const Courses = () => {
  const navigate = useNavigate();
  const { downloadedCourses, isDownloading, downloadAllCourses, downloadCourse, allDownloaded } = useDownload();
  const { isOnline, toggleOnline } = useNetwork();
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchParams] = useSearchParams();
  const initialStatus = searchParams.get("status") as StatusFilter | null;
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(initialStatus || "All Courses");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [downloadAllTriggered, setDownloadAllTriggered] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadSelection, setDownloadSelection] = useState<"all" | "mandatory" | "recommended">("all");

  const mandatoryCourses = useMemo(() => courses.filter(c => c.required), []);
  const recommendedCourses = useMemo(() => courses.filter(c => !c.required), []);

  const selectedDownloadIds = useMemo(() => {
    if (downloadSelection === "mandatory") return mandatoryCourses.map(c => c.id);
    if (downloadSelection === "recommended") return recommendedCourses.map(c => c.id);
    return courses.map(c => c.id);
  }, [downloadSelection, mandatoryCourses, recommendedCourses]);

  const downloadSizeMap: Record<string, string> = {
    all: "6 GB",
    mandatory: "3.5 GB",
    recommended: "2.5 GB",
  };

  // IDs that are considered "downloaded" for offline mode (hardcoded demo: courses 1-4)
  const offlineAvailableIds = new Set([1, 2, 3, 4]);

  const allCourseIds = useMemo(() => courses.map((c) => c.id), []);
  const allDone = allDownloaded(allCourseIds);

  const baseCourses = isOnline ? courses : courses.filter(c => offlineAvailableIds.has(c.id));

  const filtered = useMemo(() => {
    return baseCourses.filter((c) => {
      if (activeCategory !== "All" && c.category !== activeCategory) return false;
      if (searchQuery && !c.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (statusFilter === "In Progress" && c.status !== "In Progress") return false;
      if (statusFilter === "Completed" && c.status !== "Completed") return false;
      if (statusFilter === "Yet to Start" && c.status !== "Yet to Start") return false;
      if (statusFilter === "Newly Added" && c.status !== "New") return false;
      return true;
    });
  }, [activeCategory, searchQuery, statusFilter, baseCourses]);

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="max-w-2xl mx-auto px-5 pt-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-foreground cursor-pointer select-none" onClick={toggleOnline}>Library</h1>
          {isOnline ? (
            <button
              onClick={(e) => { e.stopPropagation(); setShowDownloadModal(true); }}
              disabled={allDone || isDownloading}
              className={`text-sm font-semibold transition-colors ${allDone ? "text-muted-foreground opacity-50 cursor-not-allowed" : isDownloading ? "text-muted-foreground animate-pulse" : "text-primary hover:text-primary/80"}`}
            >
              {isDownloading ? "Downloading..." : allDone ? `Download All(${courses.length})` : `Download All(${courses.length})`}
            </button>
          ) : null}
        </div>

        {/* Offline Banner */}
        {!isOnline && (
          <div className="flex items-center gap-2.5 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 mb-4">
            <WifiOff className="w-4 h-4 text-warning flex-shrink-0" />
            <p className="text-xs font-medium text-foreground">
              You're offline — showing downloaded courses only
            </p>
          </div>
        )}

        {/* Search + Filter */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by course name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm"
            />
            {'webkitSpeechRecognition' in window || 'SpeechRecognition' in window ? (
              <button
                type="button"
                onClick={() => {
                  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                  if (!SpeechRecognition) return;
                  if (isListening) {
                    setIsListening(false);
                    return;
                  }
                  const recognition = new SpeechRecognition();
                  recognition.lang = 'en-US';
                  recognition.interimResults = false;
                  recognition.maxAlternatives = 1;
                  recognition.onstart = () => setIsListening(true);
                  recognition.onresult = (event: any) => {
                    const transcript = event.results[0][0].transcript;
                    setSearchQuery(transcript);
                  };
                  recognition.onend = () => setIsListening(false);
                  recognition.onerror = () => setIsListening(false);
                  recognition.start();
                }}
                className="p-1 rounded-full transition-colors"
                aria-label={isListening ? "Stop voice search" : "Start voice search"}
              >
                {isListening ? (
                  <MicOff className="w-5 h-5 text-destructive animate-pulse" />
                ) : (
                  <Mic className="w-5 h-5 text-muted-foreground" />
                )}
              </button>
            ) : null}
          </div>
          {isOnline && (
            <CourseFilter
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
            />
          )}
        </div>




        {/* Title + View Toggle */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm text-primary">{filtered.length} of {baseCourses.length} courses</p>
          </div>
          <div className="flex items-center border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 transition-colors ${viewMode === "grid" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 transition-colors ${viewMode === "list" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Status Dropdown */}
        <div className="relative mb-5">
          <button
            onClick={() => setShowStatusDropdown(!showStatusDropdown)}
            className="w-full flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium text-foreground text-sm">{statusFilter}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-primary">{filtered.length}</span>
              <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${showStatusDropdown ? "rotate-180" : ""}`} />
            </div>
          </button>

          {showStatusDropdown && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-card border border-border rounded-xl shadow-lg z-20 py-2">
              {statusFilters.map((sf) => (
                <button
                  key={sf.label}
                  onClick={() => { setStatusFilter(sf.label); setShowStatusDropdown(false); }}
                  className={`w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted transition-colors ${statusFilter === sf.label ? "bg-accent" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <sf.icon className={`w-5 h-5 ${statusFilter === sf.label ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`text-sm ${statusFilter === sf.label ? "text-primary font-medium" : "text-foreground"}`}>{sf.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-primary">{sf.count}</span>
                    {statusFilter === sf.label && <CheckCircle className="w-4 h-4 text-primary" />}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Grid View */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-2 gap-4">
            {filtered.map((course) => (
              <div key={course.id} onClick={() => navigate(`/course/${course.id}`)} className="group rounded-xl overflow-hidden border border-border bg-card cursor-pointer hover:shadow-md transition-shadow">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${statusColors[course.status]}`}>
                      {course.status}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-card/80 flex items-center justify-center">
                      <Play className="w-5 h-5 text-foreground ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-start justify-between gap-1 mb-1">
                    <p className={`text-[10px] font-semibold uppercase tracking-wider ${course.assignmentType === "Assigned" ? "text-primary" : "text-warning"}`}>{course.assignmentType}</p>
                    {!isOnline && offlineAvailableIds.has(course.id) ? (
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    ) : downloadedCourses.has(course.id) ? (
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    ) : downloadAllTriggered ? (
                      <ArrowDownCircle className="w-4 h-4 text-muted-foreground animate-pulse flex-shrink-0" />
                    ) : null}
                  </div>
                  <h3 className="text-sm font-semibold text-foreground leading-tight mb-2 line-clamp-2">{course.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{course.duration}</span>
                    <span>·</span>
                    <span>{course.modules} modules</span>
                  </div>
                  {course.rating > 0 && (
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-3 h-3 ${s <= Math.round(course.rating) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"}`} />
                      ))}
                      <span className="text-[10px] text-muted-foreground ml-0.5">{course.rating}</span>
                    </div>
                  )}
                  {course.progress !== undefined && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${course.progress}%` }} />
                      </div>
                      <span className="text-xs font-medium text-primary">{course.progress}%</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List View */}
        {viewMode === "list" && (
          <div className="flex flex-col gap-3">
            {filtered.map((course) => (
              <div key={course.id} onClick={() => navigate(`/course/${course.id}`)} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${statusColors[course.status]}`}>
                      {course.status}
                    </span>
                  </div>
                  <h3 className={`text-sm font-semibold leading-tight mb-1 truncate ${course.status === "New" ? "text-primary" : "text-foreground"}`}>{course.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{course.duration}</span>
                    <span>·</span>
                    <span>{course.modules} modules</span>
                  </div>
                  {course.rating > 0 && (
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-3 h-3 ${s <= Math.round(course.rating) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"}`} />
                      ))}
                      <span className="text-[10px] text-muted-foreground ml-0.5">{course.rating}</span>
                    </div>
                  )}
                  {course.progress !== undefined && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${course.progress}%` }} />
                      </div>
                      <span className="text-xs font-medium text-primary">{course.progress}%</span>
                    </div>
                  )}
                </div>
                {!isOnline && offlineAvailableIds.has(course.id) ? (
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                ) : downloadedCourses.has(course.id) ? (
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                ) : downloadAllTriggered ? (
                  <ArrowDownCircle className="w-5 h-5 text-muted-foreground animate-pulse flex-shrink-0 mt-1" />
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Download All Confirmation Modal */}
      {showDownloadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40">
          <div className="bg-card rounded-2xl shadow-xl mx-8 p-6 w-full max-w-sm">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Download className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2 text-center">Ready to Download?</h3>
            <p className="text-sm text-muted-foreground mb-5 text-center">
              Select the courses you'd like to download for offline use.
            </p>

            <div className="space-y-2.5 mb-5">
              {([
                { value: "all" as const, label: "All Courses", count: courses.length, size: downloadSizeMap.all },
                { value: "mandatory" as const, label: "Mandatory Courses", count: mandatoryCourses.length, size: downloadSizeMap.mandatory },
                { value: "recommended" as const, label: "Recommended Courses", count: recommendedCourses.length, size: downloadSizeMap.recommended },
              ]).map((option) => (
                <button
                  key={option.value}
                  onClick={() => setDownloadSelection(option.value)}
                  className={`w-full flex items-center justify-between rounded-xl border px-4 py-3.5 transition-colors ${
                    downloadSelection === option.value
                      ? "border-primary bg-accent"
                      : "border-border bg-card hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      downloadSelection === option.value ? "border-primary" : "border-muted-foreground"
                    }`}>
                      {downloadSelection === option.value && (
                        <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                      )}
                    </div>
                    <span className={`text-sm font-medium ${downloadSelection === option.value ? "text-primary" : "text-foreground"}`}>
                      {option.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{option.count} courses</span>
                    <span className="text-xs font-semibold text-foreground">{option.size}</span>
                  </div>
                </button>
              ))}
            </div>

            <p className="text-xs text-muted-foreground text-center mb-5">
              This will download <span className="font-bold text-foreground">{downloadSizeMap[downloadSelection]}</span> of content to your device.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => { setShowDownloadModal(false); setDownloadSelection("all"); }}
                className="flex-1 py-3 rounded-xl border border-primary text-primary font-semibold text-sm hover:bg-accent transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => { setShowDownloadModal(false); setDownloadAllTriggered(true); downloadAllCourses(selectedDownloadIds); setDownloadSelection("all"); }}
                className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                Start Download
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default Courses;
