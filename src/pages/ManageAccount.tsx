import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ManageAccount = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [agreed, setAgreed] = useState(false);

  const handleDelete = () => {
    if (!agreed) return;
    toast({ title: "Request Submitted", description: "Your account deletion request has been sent to our admins." });
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Delete Account</h1>
      </div>

      <div className="h-px bg-border" />

      <div className="bg-accent/30 min-h-[calc(100vh-70px)]">
        <div className="max-w-2xl mx-auto px-5 pt-8 space-y-6">
          <h2 className="text-lg font-bold text-foreground leading-snug">
            Are you sure you want to delete your account?
          </h2>

          <p className="text-sm text-muted-foreground">
            Once confirmed, your request will be sent for review.
          </p>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-foreground">What happens next:</p>

            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">1. Request Submitted</span>{"\n"}Your deletion request will be sent to our team.
            </p>

            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">2. You'll Be Logged Out</span>{"\n"}You'll be signed out immediately after submitting.
            </p>

            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">3. Review Process</span>{"\n"}Our team will review and process your request.
            </p>
          </div>

          <p className="text-sm text-muted-foreground">
            After deletion, your data will be permanently removed, and you won't be able to access your account.
          </p>

          {/* Checkbox */}
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-5 h-5 rounded border-border accent-primary"
            />
            <span className="text-sm text-muted-foreground">
              I agree to the{" "}
              <button className="font-semibold text-foreground underline underline-offset-2">
                Terms & Privacy Policy
              </button>
            </span>
          </label>

          {/* Delete Button */}
          <button
            onClick={handleDelete}
            disabled={!agreed}
            className={`w-full h-12 rounded-xl text-sm font-semibold transition-colors ${
              agreed
                ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManageAccount;
