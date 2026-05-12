import { useNavigate } from "react-router-dom";
import { WifiOff, CheckCircle, PlayCircle, Clock, ChevronRight, Bell, Download, BookOpen, TrendingUp } from "lucide-react";
import BottomNav from "./BottomNav";
import { useDownload } from "@/contexts/DownloadContext";

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "GOOD MORNING";
  if (h < 17) return "GOOD AFTERNOON";
  return "GOOD EVENING";
};

import courseStcw from "@/assets/course-stcw.jpg";
import courseFirePrevention from "@/assets/course-fire-prevention.jpg";
import courseNavigation from "@/assets/course-navigation.jpg";
import courseEcdis from "@/assets/course-ecdis.jpg";
import courseFireSafety from "@/assets/course-fire-safety.jpg";

interface OfflineCourse {
  id: number;
  title: string;
  image: string;
  status: "Completed" | "In Progress" | "Pending";
  progress?: number;
  duration: string;
}

const allCourses: OfflineCourse[] = [
  { id: 1, title: "STCW Basic Safety Training", image: courseStcw, status: "In Progress", progress: 40, duration: "4h 30m" },
  { id: 2, title: "Fire Prevention & Fire Fighting", image: courseFirePrevention, status: "Completed", progress: 100, duration: "3h 15m" },
  { id: 3, title: "Advanced Navigation Systems", image: courseNavigation, status: "In Progress", progress: 65, duration: "6h 00m" },
  { id: 4, title: "ECDIS Type-Specific Training", image: courseEcdis, status: "Completed", progress: 100, duration: "5h 45m" },
  { id: 9, title: "Personal Safety & Social Responsibility", image: courseFireSafety, status: "Pending", duration: "2h 45m" },
];

const statusConfig = {
  Completed: { icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/10" },
  "In Progress": { icon: PlayCircle, color: "text-primary", bg: "bg-primary/10" },
  Pending: { icon: Clock, color: "text-muted-foreground", bg: "bg-muted" },
};

const OfflineHome = () => {
  const navigate = useNavigate();
  const { downloadedCourses } = useDownload();

  const downloadedList = allCourses.filter((c) => downloadedCourses.has(c.id));

  const completed = downloadedList.filter((c) => c.status === "Completed");
  const inProgress = downloadedList.filter((c) => c.status === "In Progress");
  const pending = downloadedList.filter((c) => c.status === "Pending");

  const groups = [
    { label: "In Progress", courses: inProgress, count: inProgress.length },
    { label: "Completed", courses: completed, count: completed.length },
    { label: "Pending", courses: pending, count: pending.length },
  ].filter((g) => g.courses.length > 0);

  // Compute KPI values
  const savedCount = downloadedList.length;
  const coursesCount = downloadedList.length;
  // Total offline learning time — sum hours from durations like "4h 30m"
  const totalMinutes = downloadedList.reduce((acc, c) => {
    const m = c.duration.match(/(\d+)h\s*(\d+)?m?/);
    if (!m) return acc;
    return acc + parseInt(m[1]) * 60 + (m[2] ? parseInt(m[2]) : 0);
  }, 0);
  const totalLabel = totalMinutes >= 60 ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m` : `${totalMinutes}m`;
  const offlineHours = (totalMinutes / 60).toFixed(1);

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="max-w-2xl mx-auto px-5 pt-6">
        {/* Header — same as online but with Offline Mode indicator */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-muted overflow-hidden flex items-center justify-center">
              <span className="text-2xl">👤</span>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest text-muted-foreground">{getGreeting()}</p>
              <p className="text-lg font-bold text-foreground">OM Prakash</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <WifiOff className="w-3.5 h-3.5 text-green-600" />
                <span className="text-[11px] font-medium text-green-600">Offline Mode</span>
              </div>
            </div>
          </div>
          <button className="relative w-11 h-11 rounded-xl bg-muted flex items-center justify-center">
            <Bell className="w-6 h-6 text-navy" />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
              7
            </span>
          </button>
        </div>

        {/* Offline Banner */}
        <div className="flex items-center gap-2.5 rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 mb-6">
          <WifiOff className="w-4 h-4 text-warning flex-shrink-0" />
          <p className="text-xs font-medium text-foreground">You're offline — showing downloaded courses only</p>
        </div>

        {/* Your Highlights */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-foreground">Your Highlights</h2>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <TrendingUp className="w-4 h-4" />
            <span>{offlineHours}h offline time</span>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card divide-x divide-border grid grid-cols-3 mb-6">
          <div className="flex items-center justify-center gap-2 py-4 px-2">
            <Download className="w-5 h-5 text-green-600" />
            <p className="text-base font-bold text-foreground">{savedCount}</p>
            <p className="text-sm text-muted-foreground">Saved</p>
          </div>
          <div className="flex items-center justify-center gap-2 py-4 px-2">
            <Clock className="w-5 h-5 text-purple-soft" />
            <p className="text-base font-bold text-foreground">{totalLabel}</p>
            <p className="text-sm text-muted-foreground">Total</p>
          </div>
          <div className="flex items-center justify-center gap-2 py-4 px-2">
            <BookOpen className="w-5 h-5 text-warning" />
            <p className="text-base font-bold text-foreground">{coursesCount}</p>
            <p className="text-sm text-muted-foreground">Courses</p>
          </div>
        </div>

        {/* Course Groups */}
        {groups.map((group) => (
          <div key={group.label} className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-foreground">{group.label}</h2>
              <span className="text-xs font-medium text-muted-foreground">{group.count} course{group.count !== 1 ? "s" : ""}</span>
            </div>
            <div className="flex flex-col gap-3">
              {group.courses.map((course) => {
                const config = statusConfig[course.status];
                const Icon = config.icon;
                return (
                  <button
                    key={course.id}
                    onClick={() => navigate(`/course/${course.id}`)}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 text-left w-full hover:bg-accent/50 transition-colors"
                  >
                    <img src={course.image} alt={course.title} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{course.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Icon className={`w-3.5 h-3.5 ${config.color}`} />
                        <span className={`text-xs font-medium ${config.color}`}>{course.status}</span>
                        {course.progress !== undefined && course.status === "In Progress" && (
                          <>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-xs text-muted-foreground">{course.progress}%</span>
                          </>
                        )}
                      </div>
                      {course.status === "In Progress" && course.progress !== undefined && (
                        <div className="w-full h-1.5 rounded-full bg-secondary mt-2">
                          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${course.progress}%` }} />
                        </div>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {downloadedList.length === 0 && (
          <div className="text-center py-12">
            <p className="text-sm text-muted-foreground">No downloaded courses available.</p>
            <p className="text-xs text-muted-foreground mt-1">Connect to the internet to download courses.</p>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
};

export default OfflineHome;
