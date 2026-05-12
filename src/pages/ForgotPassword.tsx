import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import logoSeaverse from "@/assets/logo-seaverse.png";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [agreedEmail, setAgreedEmail] = useState(false);
  const [touched, setTouched] = useState(false);

  const validateEmail = (value: string) => {
    if (!value.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Email format entered is incorrect";
    return undefined;
  };

  const emailError = touched ? validateEmail(email) : undefined;
  const isFormValid = !validateEmail(email) && agreedEmail;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (isFormValid) {
      // Simulate sending reset link email
      navigate("/reset-password-sent");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col px-6">
      {/* Logo */}
      <div className="flex justify-center pt-12 pb-8">
        <img src={logoSeaverse} alt="Seaverse Marine Learning" className="h-16 object-contain" />
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary mb-1">Forgot password?</h1>
        <p className="text-sm text-muted-foreground">No worries, We'll send you reset link</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col flex-1">
        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-foreground mb-2">
            Email<span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="johndoe@gmail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (touched) setTouched(true);
              }}
              onBlur={() => setTouched(true)}
              className={`w-full h-12 px-4 pr-10 rounded-lg border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-colors ${
                emailError
                  ? "border-destructive focus:ring-destructive/30"
                  : "border-border focus:ring-primary/30 focus:border-primary"
              }`}
            />
            {emailError && (
              <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-destructive" />
            )}
          </div>
          {emailError && (
            <p className="text-xs text-destructive mt-1.5">{emailError}</p>
          )}
        </div>

        {/* Consent checkbox */}
        <label className="flex items-start gap-3 mb-6 cursor-pointer">
          <div
            onClick={() => setAgreedEmail(!agreedEmail)}
            className={`w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-colors mt-0.5 ${
              agreedEmail ? "bg-primary border-primary" : "border-muted-foreground"
            }`}
          >
            {agreedEmail && (
              <svg className="w-3 h-3 text-primary-foreground" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 6l3 3 5-5" />
              </svg>
            )}
          </div>
          <span className="text-sm text-foreground leading-relaxed">
            I agree to my email address being used to send a password reset link.
          </span>
        </label>

        {/* Request reset link */}
        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full h-12 rounded-lg font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-70"
        >
          Request reset link
        </button>

        {/* Back to login */}
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="text-sm font-medium mt-5 text-center text-primary"
        >
          Back to login
        </button>

        {/* Bottom link */}
        <div className="mt-auto pb-8 pt-10">
          <p className="text-sm text-center text-muted-foreground">
            Having trouble logging in?{" "}
            <span onClick={() => navigate("/need-help")} className="font-medium underline text-primary cursor-pointer">Learner help center</span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
