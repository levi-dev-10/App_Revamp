import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, Image, Trash2 } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { useToast } from "@/hooks/use-toast";

const EditProfile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showMenu, setShowMenu] = useState(false);

  const handleOption = (option: string) => {
    setShowMenu(false);
    toast({ title: option, description: `${option} action triggered.` });
  };

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <button onClick={() => navigate("/profile")} className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-lg font-bold text-foreground">Edit Profile</h1>
      </div>

      <div className="max-w-2xl mx-auto px-5">
        {/* Avatar */}
        <div className="flex flex-col items-center pt-4 pb-6">
        <div className="relative w-24 h-24 mb-2">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-teal to-navy flex items-center justify-center text-primary-foreground font-bold text-2xl border-4 border-card">
              OP
            </div>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-md"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <button onClick={() => setShowMenu(!showMenu)} className="text-sm font-medium text-primary">
            Change Picture
          </button>

          {showMenu && (
            <div className="mt-2 w-48 rounded-xl border border-border bg-card shadow-lg overflow-hidden">
              <button onClick={() => handleOption("Gallery")} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-foreground hover:bg-muted/50 transition-colors">
                <Image className="w-4 h-4 text-muted-foreground" /> Gallery
              </button>
              <button onClick={() => handleOption("Camera")} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-foreground hover:bg-muted/50 transition-colors border-t border-border">
                <Camera className="w-4 h-4 text-muted-foreground" /> Camera
              </button>
              <button onClick={() => handleOption("Delete")} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-destructive hover:bg-muted/50 transition-colors border-t border-border">
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          )}
        </div>

        {/* Form Fields (read-only) */}
        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">First Name</label>
            <div className="h-11 w-full rounded-xl border border-border bg-muted/50 px-4 flex items-center text-sm text-muted-foreground">
              OM
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Last Name</label>
            <div className="h-11 w-full rounded-xl border border-border bg-muted/50 px-4 flex items-center text-sm text-muted-foreground">
              Prakash
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Employee ID</label>
            <div className="h-11 w-full rounded-xl border border-border bg-muted/50 px-4 flex items-center text-sm text-muted-foreground">
              #SW1242
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address</label>
            <div className="h-11 w-full rounded-xl border border-border bg-muted/50 px-4 flex items-center text-sm text-muted-foreground">
              om.prakash@maritime.com
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Mobile Number (Optional)</label>
            <div className="h-11 w-full rounded-xl border border-border bg-muted/50 px-4 flex items-center text-sm text-muted-foreground gap-2">
              <span className="font-medium text-foreground">IN ▾</span>
              <span>+91 98776 54321</span>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Content Language</label>
            <div className="h-11 w-full rounded-xl border border-border bg-muted/50 px-4 flex items-center text-sm text-muted-foreground">
              English
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default EditProfile;
