import { useNavigate } from "react-router-dom";
import { ClipboardCheck } from "lucide-react";

const PendingApproval = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-border">
        <span
          onClick={() => navigate("/login")}
          className="text-lg font-bold cursor-pointer"
          style={{ color: "hsl(215, 50%, 23%)" }}
        >
          seaverse
        </span>
      </div>

      {/* Welcome */}
      <div className="px-6 pt-6">
        <h1 className="text-xl font-bold text-primary">Welcome John,</h1>
        <p className="text-sm text-muted-foreground">You're signed in and ready to learn</p>
      </div>

      {/* Centered Pending Approval */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 -mt-10">
        {/* Illustration */}
        <div className="w-40 h-40 mb-6 flex items-center justify-center">
          <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-60">
            <circle cx="80" cy="80" r="70" fill="hsl(215, 30%, 93%)" />
            <rect x="50" y="40" width="70" height="16" rx="4" fill="hsl(215, 20%, 85%)" />
            <rect x="50" y="62" width="70" height="16" rx="4" fill="hsl(215, 20%, 85%)" />
            <rect x="50" y="84" width="70" height="16" rx="4" fill="hsl(215, 20%, 85%)" />
            <circle cx="46" cy="48" r="8" fill="hsl(0, 60%, 70%)" />
            <path d="M43 48l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="46" cy="70" r="8" fill="hsl(150, 50%, 55%)" />
            <path d="M43 70l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="46" cy="92" r="8" fill="hsl(0, 60%, 70%)" />
            <path d="M43 92l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <h2 className="text-xl font-bold mb-3" style={{ color: "hsl(215, 50%, 23%)" }}>
          Pending Approval
        </h2>
        <p className="text-sm text-muted-foreground text-center max-w-xs leading-relaxed">
          Thank you for signing up! Your account is currently pending for approval. You will receive an email once your request is approved.
        </p>
      </div>
    </div>
  );
};

export default PendingApproval;
