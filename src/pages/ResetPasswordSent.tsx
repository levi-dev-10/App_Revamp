import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import logoSeaverse from "@/assets/logo-seaverse.png";

const ResetPasswordSent = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <div className="w-8 h-8" />
      </div>

      <div className="h-px bg-border" />

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 bg-accent/30">
        <div className="flex flex-col items-center max-w-sm w-full">
          <img src={logoSeaverse} alt="Seaverse" className="h-14 mb-10 object-contain" />

          <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center mb-6">
            <Mail className="w-9 h-9 text-primary" />
          </div>

          <h2 className="text-xl font-bold text-primary mb-2">Check your mail.</h2>
          <p className="text-sm text-muted-foreground text-center leading-relaxed mb-10">
            Password reset link has been sent to your registered email address.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="w-full h-12 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Go to login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordSent;
