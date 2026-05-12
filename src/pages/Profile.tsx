import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Clock, Award, BookOpen, ChevronRight, ChevronDown,
  Camera, Sparkles, Edit, Shield, Lock, Download, Bell,
  HelpCircle, Info, FileText, LogOut, Globe,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { useToast } from "@/hooks/use-toast";
import { allCertificates } from "@/pages/Certificates";
import { useDownload } from "@/contexts/DownloadContext";
import { useNetwork } from "@/contexts/NetworkContext";
import NoConnection from "@/components/NoConnection";

const PREVIEW_COUNT = 3;
const certificates = allCertificates.slice(0, PREVIEW_COUNT);

const Profile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isDownloading } = useDownload();
  const { isOnline } = useNetwork();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [certsOpen, setCertsOpen] = useState(false);
  const [downloaded, setDownloaded] = useState<Set<string>>(new Set());
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const offline = !isOnline;
  const disabledClick = () => {
    toast({ title: "Internet connection required", description: "Connect to the internet to use this feature." });
  };

  const handleDownload = (name: string) => {
    setDownloaded((prev) => new Set(prev).add(name));
    toast({ title: "Download Complete", description: "All certificates are now available offline." });
  };

  const handleDownloadAll = () => {
    const downloadable = certificates.filter((c) => !c.feedbackPending).map((c) => c.name);
    setDownloaded(new Set(downloadable));
    toast({ title: "Download Complete", description: "All certificates are now available offline." });
  };

  const accountItems = [
    { icon: Edit, title: "Edit Profile", desc: "Update your personal details", color: "text-primary bg-accent", action: () => navigate("/profile/edit") },
    { icon: Shield, title: "Delete Account", desc: "Manage your account settings", color: "text-purple-soft bg-purple-soft-light", action: () => navigate("/manage-account") },
    { icon: Lock, title: "Change Password", desc: "Keep your account secure", color: "text-destructive bg-destructive/10", action: () => navigate("/change-password") },
  ];

  const appSettings: typeof accountItems = [];

  const supportItems = [
    { icon: HelpCircle, title: "Need Help?", desc: "Get support anytime", color: "text-primary bg-accent", action: () => navigate("/need-help") },
    { icon: HelpCircle, title: "Frequently Asked Questions", desc: "Find answers to common questions", color: "text-primary bg-accent", action: () => navigate("/faq") },
    { icon: Info, title: "About the App", desc: "Learn more about Seaverse", color: "text-purple-soft bg-purple-soft-light", action: () => navigate("/about") },
    { icon: FileText, title: "Privacy Policy", desc: "Read our privacy policy", color: "text-muted-foreground bg-muted", action: () => navigate("/privacy-policy") },
  ];

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="max-w-2xl mx-auto px-5 pt-6">
        {/* Profile Hero Card */}
        <div className="rounded-2xl bg-accent p-6 pt-10 mb-6 text-center">
          <div className="relative w-24 h-24 mx-auto mb-4">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-teal to-navy flex items-center justify-center text-primary-foreground font-bold text-2xl border-4 border-card">
              OP
            </div>
            <button
              onClick={offline ? disabledClick : undefined}
              className={`absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-md ${offline ? "opacity-40 cursor-not-allowed" : ""}`}
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <h2 className="text-xl font-bold text-foreground">Captain OM Prakash</h2>
          <p className="text-sm text-muted-foreground mt-0.5">om.prakash@maritime.com</p>
          <p className="text-xs font-medium text-muted-foreground mt-0.5">#SW1242</p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Master Mariner</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="rounded-xl border border-border bg-card py-4 px-2">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mx-auto mb-2">
                <Clock className="w-4 h-4 text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground">156<span className="text-sm font-medium text-muted-foreground">h</span></p>
              <p className="text-xs text-muted-foreground">Learning</p>
            </div>
            <button onClick={() => navigate("/certificates")} className="rounded-xl border border-border bg-card py-4 px-2 hover:bg-muted/50 transition-colors">
              <div className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: 'hsl(270 30% 95%)' }}>
                <Award className="w-4 h-4" style={{ color: 'hsl(270 40% 60%)' }} />
              </div>
              <p className="text-2xl font-bold text-foreground">12</p>
              <p className="text-xs text-muted-foreground">Certificates</p>
            </button>
            <div className="rounded-xl border border-border bg-card py-4 px-2">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mx-auto mb-2">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold text-foreground">24</p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </div>
        </div>

        {/* App Language */}
        <button
          onClick={offline ? disabledClick : () => navigate("/language-preference")}
          className={`w-full flex items-center gap-4 rounded-xl border border-border bg-card p-4 mb-3 transition-colors ${offline ? "opacity-50 cursor-not-allowed" : "hover:bg-muted/50"}`}
        >
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="font-semibold text-foreground text-sm">App Language</h3>
            <p className="text-xs text-muted-foreground">Choose your preferred language</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Download Settings */}
        <button
          onClick={offline ? disabledClick : () => navigate("/offline-preferences")}
          className={`w-full flex items-center gap-4 rounded-xl border border-border bg-card p-4 mb-3 transition-colors ${offline ? "opacity-50 cursor-not-allowed" : "hover:bg-muted/50"}`}
        >
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
            <Download className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="font-semibold text-foreground text-sm">Download Settings</h3>
            <p className="text-xs text-muted-foreground">Language & video quality for downloads</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>

        <div className={`rounded-xl border border-border bg-card mb-6 ${offline ? "opacity-50" : ""}`}>
          <div
            onClick={offline ? disabledClick : () => setCertsOpen(!certsOpen)}
            className={`w-full flex items-center gap-4 p-4 ${offline ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-foreground text-sm">Your Achievements</h3>
              <p className="text-xs text-muted-foreground">6 certificates earned</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${certsOpen && !offline ? "rotate-180" : ""}`} />
          </div>

          {certsOpen && !offline && (
            <div className="px-4 pb-4 space-y-3">
              {certificates.map((cert) => (
                <div key={cert.name} className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                  <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-sm truncate">{cert.name}</h4>
                    <p className="text-xs text-muted-foreground">Valid till: {cert.expires}</p>
                  </div>
                  {!cert.feedbackPending && !downloaded.has(cert.name) && (
                    <button onClick={() => handleDownload(cert.name)} className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Download className="w-4 h-4 text-primary" />
                    </button>
                  )}
                  {cert.feedbackPending && (
                    <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center flex-shrink-0 opacity-40">
                      <Download className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
              ))}

              <div className="flex items-center justify-between pt-2">
                <button onClick={handleDownloadAll} className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors">
                  <Download className="w-4 h-4" />
                  Download All
                </button>
                <button
                  onClick={() => navigate("/certificates")}
                  className="text-sm font-medium text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
                >
                  See All
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Account */}
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Account</p>
        <div className="rounded-xl border border-border bg-card divide-y divide-border mb-6">
          {accountItems.map((item) => (
            <button
              key={item.title}
              onClick={offline ? disabledClick : ("action" in item ? (item as any).action : undefined)}
              className={`w-full flex items-center gap-4 p-4 transition-colors ${offline ? "opacity-50 cursor-not-allowed" : "hover:bg-muted/50"}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>

        {/* App Settings */}
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">App Settings</p>
        <div className="rounded-xl border border-border bg-card divide-y divide-border mb-6">
          {appSettings.map((item) => (
            <button key={item.title} onClick={"action" in item ? (item as any).action : undefined} className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
          <div className={`flex items-center gap-4 p-4 ${offline ? "opacity-50" : ""}`}>
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
              <Bell className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-foreground text-sm">Notifications</h3>
              <p className="text-xs text-muted-foreground">Push & email notifications</p>
            </div>
            <button
              onClick={offline ? disabledClick : () => setNotificationsOn(!notificationsOn)}
              className={`w-11 h-6 rounded-full transition-colors relative ${notificationsOn ? "bg-primary" : "bg-border"} ${offline ? "cursor-not-allowed" : ""}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-card shadow transition-transform ${notificationsOn ? "left-[22px]" : "left-0.5"}`} />
            </button>
          </div>
        </div>

        {/* Support & Legal */}
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Support & Legal</p>
        <div className="rounded-xl border border-border bg-card divide-y divide-border mb-6">
          {supportItems.map((item) => {
            const isDisabled = offline && item.title === "Need Help?";
            return (
              <button
                key={item.title}
                onClick={isDisabled ? disabledClick : ("action" in item ? (item as any).action : undefined)}
                
                className={`w-full flex items-center gap-4 p-4 transition-colors ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-muted/50"}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            );
          })}
        </div>

        {/* Log Out */}
        <button
          onClick={() => setShowLogoutModal(true)}
          className="w-full flex items-center gap-4 rounded-xl border border-destructive/20 bg-destructive/5 p-4 mb-8 hover:bg-destructive/10 transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
            <LogOut className="w-5 h-5 text-destructive" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="font-semibold text-destructive text-sm">Log Out</h3>
            <p className="text-xs text-muted-foreground">You can log back in anytime</p>
          </div>
          <ChevronRight className="w-4 h-4 text-destructive" />
        </button>

        {/* Footer */}
        <div className="text-center mb-4">
          <p className="text-sm text-muted-foreground">Made with ❤️ for seafarers</p>
          <p className="text-xs text-muted-foreground mt-0.5">© 2024 Seaverse LMS</p>
          <p className="text-xs text-muted-foreground mt-0.5">Version 2.5.0</p>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center px-6">
          <div className="bg-card rounded-2xl p-6 w-full max-w-sm text-center shadow-xl">
            <div className="w-14 h-14 rounded-xl bg-destructive flex items-center justify-center mx-auto mb-4">
              <LogOut className="w-7 h-7 text-destructive-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Logout</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Are you sure you want to log out?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-3 rounded-xl border border-primary text-primary font-semibold text-sm hover:bg-accent transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowLogoutModal(false);
                  localStorage.removeItem("seaverse_logged_in");
                  navigate("/login");
                }}
                className="flex-1 py-3 rounded-xl bg-destructive text-destructive-foreground font-semibold text-sm hover:bg-destructive/90 transition-colors"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default Profile;
