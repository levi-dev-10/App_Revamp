import { useEffect, useState, useRef } from "react";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Award, Clock, BookOpen, TrendingUp, Bell, Sparkles, BookOpenCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import SignalBars from "@/components/SignalBars";
import { useNetwork } from "@/contexts/NetworkContext";
import OfflineHome from "@/components/OfflineHome";
import CourseCard from "@/components/CourseCard";
import RecommendedCard from "@/components/RecommendedCard";
import BottomNav from "@/components/BottomNav";
import NotificationPopup from "@/components/NotificationPopup";

import courseNavigation from "@/assets/course-navigation.jpg";
import courseFireSafety from "@/assets/course-fire-safety.jpg";
import courseFirePrevention from "@/assets/course-fire-prevention.jpg";
import courseEcdis from "@/assets/course-ecdis.jpg";
import courseExtinguisher from "@/assets/course-extinguisher.jpg";
import courseEmergency from "@/assets/course-emergency.jpg";

const getGreeting = () => {
  return "WELCOME BACK";
};

const Index = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("seaverse_logged_in") === "true";
  const { toast } = useToast();
  const { isOnline } = useNetwork();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);
  const isFirstLogin = localStorage.getItem("seaverse_has_progress") !== "true";

  useEffect(() => {
    const handleOffline = () => {
      toast({
        variant: "destructive",
        title: "You're offline",
        description: "Internet connection lost. Some features may be unavailable.",
      });
    };
    const handleOnline = () => {
      toast({
        title: "Back online",
        description: "Your internet connection has been restored.",
      });
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [toast]);

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (!isOnline) {
    return <OfflineHome />;
  }

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="max-w-2xl mx-auto px-5 pt-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-muted overflow-hidden flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
              
            </div>
            <div>
              <button
                onClick={() => setShowEmpty((p) => !p)}
                className="text-xs font-semibold tracking-widest text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              >
                {getGreeting()}
              </button>
              <p className="text-lg font-bold text-foreground">OM Prakash</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <SignalBars strength={2} />
                <span className="text-[11px] font-medium text-primary">5.45 Mbps</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowNotifications((p) => !p)}
              className="relative w-11 h-11 rounded-xl bg-muted flex items-center justify-center hover:bg-border transition-colors"
            >
              <Bell className="w-6 h-6 text-navy" />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
                3
              </span>
            </button>
            {showNotifications && <NotificationPopup onClose={() => setShowNotifications(false)} />}
          </div>
        </div>

        {/* Your Highlights - only shown for returning users */}
        {!showEmpty && !isFirstLogin && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-foreground">Your Learning Journey</h2>
              <div className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                <TrendingUp className="w-4 h-4" />
                18h This Month
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3">
              <div className="flex items-center gap-2 text-sm">
                <Award className="w-4 h-4 text-primary" />
                <span className="font-semibold text-foreground">12</span>
                <span className="text-muted-foreground">Certs</span>
              </div>
              <div className="w-px h-5 bg-border" />
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-purple-soft" />
                <span className="font-semibold text-foreground">156h</span>
                <span className="text-muted-foreground">Total</span>
              </div>
              <div className="w-px h-5 bg-border" />
              <div className="flex items-center gap-2 text-sm">
                <BookOpen className="w-4 h-4 text-warning" />
                <span className="font-semibold text-foreground">24</span>
                <span className="text-muted-foreground">Courses</span>
              </div>
            </div>
          </div>
        )}

        {showEmpty ? (
          <div className="flex flex-col items-center justify-center text-center px-6 min-h-[calc(100vh-280px)]">
            <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center mb-5">
              <BookOpenCheck className="w-12 h-12 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1.5">No courses yet</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              You don't have any courses assigned. Check back later or explore the library.
            </p>
          </div>
        ) : (
          <>
        {/* Assigned Courses / Continue Learning */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">{isFirstLogin ? "Assigned Courses" : "Continue Learning"}</h2>
            <button onClick={() => navigate("/courses?status=In+Progress")} className="text-sm font-medium text-primary hover:underline">See all &rsaquo;</button>
          </div>
          <div className="flex flex-col gap-3">
            <CourseCard
              image={courseNavigation}
              badge={isFirstLogin ? "Start" : "Resume"}
              chapter={isFirstLogin ? "" : "Chapter 2"}
              title="Advanced Navigation Systems"
              description="Learn advanced electronic chart display and navigation techniques"
              progress={isFirstLogin ? 0 : 65}
              timeLeft={isFirstLogin ? "90m" : "45m"}
              courseId={3}
            />
            <CourseCard
              image={courseFireSafety}
              badge={isFirstLogin ? "Start" : "Resume"}
              chapter={isFirstLogin ? "" : "Chapter 3"}
              title="STCW Basic Safety Training"
              description="Comprehensive safety training covering fire prevention and survival"
              progress={isFirstLogin ? 0 : 40}
              timeLeft={isFirstLogin ? "180m" : "120m"}
              courseId={1}
            />
            <CourseCard
              image={courseFirePrevention}
              badge={isFirstLogin ? "Start" : "Resume"}
              chapter={isFirstLogin ? "" : "Chapter 1"}
              title="Fire Prevention & Fighting"
              description="Master fire prevention strategies and firefighting techniques onboard"
              progress={isFirstLogin ? 0 : 100}
              timeLeft={isFirstLogin ? "90m" : "90m"}
              courseId={2}
            />
          </div>
        </div>


        {/* Recommended Next */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">Recommended For You</h2>
          </div>
          <div className="flex flex-col gap-3">
            <RecommendedCard
              image={courseEcdis}
              title="ECDIS Type-Specific Training"
              description="Master electronic chart display and information systems for safe navigation"
              duration="6h 30m"
              modules={10}
              rating={0}
              courseId={4}
            />
            <RecommendedCard
              image={courseExtinguisher}
              title="STCW Basic Safety Training"
              description="Comprehensive safety training covering fire prevention and survival"
              duration="8h 00m"
              modules={15}
              rating={3.9}
              courseId={1}
            />
            <RecommendedCard
              image={courseEmergency}
              title="Fire Prevention & Fighting"
              description="Master fire prevention strategies and firefighting techniques onboard"
              duration="4h 00m"
              modules={7}
              rating={4.6}
              courseId={2}
            />
          </div>
        </div>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Index;
