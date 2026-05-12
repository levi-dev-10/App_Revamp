import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, PartyPopper, CheckCircle2 } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { MOCK_NOTIFICATIONS, type Notification } from "@/components/NotificationPopup";

const iconForType = (type: Notification["type"]) => {
  switch (type) {
    case "completed":
      return <PartyPopper className="w-5 h-5 text-primary" />;
    case "assigned":
      return <BookOpen className="w-5 h-5 text-primary" />;
    case "reset":
      return <BookOpen className="w-5 h-5 text-primary" />;
    default:
      return <CheckCircle2 className="w-5 h-5 text-primary" />;
  }
};

const iconBg = (type: Notification["type"]) => {
  if (type === "completed") return "bg-primary/10";
  return "bg-muted";
};

const Notifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background border-b border-border">
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/")} className="text-foreground hover:text-muted-foreground">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-base font-bold text-foreground">
              All Notifications({notifications.length})
            </h1>
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              <CheckCircle2 className="w-4 h-4" />
              Mark all as read
            </button>
          )}
        </div>
      </div>

      {/* Notification list */}
      <div className="divide-y divide-border">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex gap-3 px-5 py-4 ${!n.read ? "bg-primary/[0.03]" : ""}`}
          >
            <div className={`w-10 h-10 rounded-full ${iconBg(n.type)} flex items-center justify-center flex-shrink-0 mt-0.5`}>
              {iconForType(n.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-foreground">{n.title}</p>
                  
                </div>
                {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-success flex-shrink-0" />}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-1.5">
                {n.message}
                {n.type === "completed" && n.linkText && n.linkUrl && (
                  <>
                    {" "}
                    <button
                      onClick={() => navigate(n.linkUrl!)}
                      className="text-primary font-semibold hover:underline"
                    >
                      {n.linkText}
                    </button>
                  </>
                )}
              </p>
              {n.type === "assigned" && n.linkText && n.linkUrl && (
                <button
                  onClick={() => navigate(n.linkUrl!)}
                  className="mt-1 text-xs font-semibold text-success hover:underline"
                >
                  {n.linkText}
                </button>
              )}
              <span className="text-[11px] text-muted-foreground mt-1.5 block">{n.time}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Notifications;
