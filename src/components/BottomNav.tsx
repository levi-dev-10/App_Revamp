import { Home, BookOpen, Download, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: BookOpen, label: "Library", path: "/courses" },
  { icon: Download, label: "Downloads", path: "/offline" },
  { icon: User, label: "Profile", path: "/profile" },
];

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 rounded-full bg-card border border-border shadow-lg px-3 py-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 ${
                isActive
                  ? "bg-accent text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {isActive && <span className="text-sm">{item.label}</span>}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
