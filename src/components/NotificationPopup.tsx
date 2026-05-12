import { useNavigate } from "react-router-dom";
import { BookOpen, PartyPopper, CheckCircle2, MoreHorizontal, X } from "lucide-react";

export interface Notification {
  id: number;
  type: "assigned" | "reset" | "completed" | "general";
  title: string;
  message: string;
  linkText?: string;
  linkUrl?: string;
  time: string;
  read: boolean;
}

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 1, type: "assigned", title: "You're enrolled!", message: "You've joined Advanced Navigation Techniques.", linkText: "View Course", linkUrl: "/course/3", time: "Just now", read: false },
  { id: 2, type: "completed", title: "Course Completed", message: "The Advanced Navigation Techniques course has been successfully completed.", time: "2 hours ago", read: false },
  { id: 3, type: "completed", title: "Congratulations!!", message: "Certificate for the Advanced Navigation Techniques has been issued.", linkText: "View certificate", linkUrl: "/certificates", time: "2 hours ago", read: false },
  { id: 4, type: "assigned", title: "You're enrolled!", message: "You've joined STCW Basic Safety Training.", linkText: "View Course", linkUrl: "/course/1", time: "1 day ago", read: false },
  { id: 5, type: "completed", title: "Course Completed", message: "The Fire Prevention & Firefighting course has been successfully completed.", time: "2 weeks ago", read: true },
  { id: 6, type: "completed", title: "Congratulations!!", message: "Certificate for the Fire Prevention & Firefighting has been issued.", linkText: "View certificate", linkUrl: "/certificates", time: "2 weeks ago", read: true },
  { id: 7, type: "completed", title: "Congratulations!!", message: "Certificate for the Maritime Security Awareness has been issued.", linkText: "View certificate", linkUrl: "/certificates", time: "1 month ago", read: true },
];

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

interface NotificationPopupProps {
  onClose: () => void;
}

const NotificationPopup = ({ onClose }: NotificationPopupProps) => {
  const navigate = useNavigate();
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;
  const preview = MOCK_NOTIFICATIONS.slice(0, 4);

  return (
    <div className="absolute right-0 top-full mt-2 w-[340px] bg-card rounded-2xl shadow-2xl border border-border z-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h3 className="text-sm font-bold text-foreground">
          Notifications{unreadCount > 0 && <span className="text-muted-foreground font-normal"> ({unreadCount})</span>}
        </h3>
        <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-muted transition-colors">
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Items */}
      <div className="max-h-[360px] overflow-y-auto">
        {preview.map((n) => (
          <div
            key={n.id}
            className={`flex gap-3 px-4 py-3.5 border-b border-border last:border-b-0 ${!n.read ? "bg-primary/[0.03]" : ""}`}
          >
            {/* Unread dot + icon */}
            <div className="flex flex-col items-center gap-1 pt-0.5">
              <div className={`w-9 h-9 rounded-full ${iconBg(n.type)} flex items-center justify-center flex-shrink-0`}>
                {iconForType(n.type)}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-sm font-semibold text-foreground truncate">{n.title}</p>
                {!n.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{n.message}</p>
              <div className="flex items-center justify-between mt-1.5">
                {n.linkText && n.linkUrl ? (
                  <button
                    onClick={() => { onClose(); navigate(n.linkUrl!); }}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    {n.linkText}
                  </button>
                ) : <span />}
                <span className="text-[11px] text-muted-foreground">{n.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-border px-4 py-3">
        <button
          onClick={() => { onClose(); navigate("/notifications"); }}
          className="w-full text-center text-sm font-semibold text-primary hover:underline"
        >
          See all notifications
        </button>
      </div>
    </div>
  );
};

export default NotificationPopup;
