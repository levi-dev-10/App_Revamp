import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import logoSeaverse from "@/assets/logo-seaverse.png";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const hasAgreedBefore = localStorage.getItem("seaverse_terms_agreed") === "true";
  const [agreedTerms, setAgreedTerms] = useState(hasAgreedBefore);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});

  const validateEmail = (value: string) => {
    if (!value.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Email format entered is incorrect";
    return undefined;
  };

  const validatePassword = (value: string) => {
    if (!value) return "Password is required";
    if (value.length < 8) return "Password must be 8 or more characters";
    return undefined;
  };

  const handleBlur = (field: "email" | "password") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
    } else {
      setErrors((prev) => ({ ...prev, password: validatePassword(password) }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    setTouched({ email: true, password: true });
    setErrors({ email: emailError, password: passwordError });

    if (!emailError && !passwordError && agreedTerms) {
      localStorage.setItem("seaverse_logged_in", "true");
      localStorage.setItem("seaverse_terms_agreed", "true");
      navigate("/");
    }
  };

  const emailError = touched.email ? errors.email : undefined;
  const passwordError = touched.password ? errors.password : undefined;
  const isFormValid = !validateEmail(email) && !validatePassword(password) && agreedTerms;

  return (
    <div className="min-h-screen bg-background flex flex-col px-6">
      {/* Logo */}
      <div className="flex justify-center pt-12 pb-8">
        <img src={logoSeaverse} alt="Seaverse Marine Learning" className="h-16 object-contain" />
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy mb-1" style={{ color: "hsl(215, 50%, 23%)" }}>
          Login
        </h1>
        <p className="text-sm text-muted-foreground">Enter your credentials</p>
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
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (touched.email) setErrors((prev) => ({ ...prev, email: validateEmail(e.target.value) }));
              }}
              onBlur={() => handleBlur("email")}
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

        {/* Password */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-foreground mb-2">
            Password<span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (touched.password) setErrors((prev) => ({ ...prev, password: validatePassword(e.target.value) }));
              }}
              onBlur={() => handleBlur("password")}
              className={`w-full h-12 px-4 pr-10 rounded-lg border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-colors ${
                passwordError
                  ? "border-destructive focus:ring-destructive/30"
                  : "border-border focus:ring-primary/30 focus:border-primary"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {passwordError ? (
                <AlertCircle className="w-5 h-5 text-destructive" />
              ) : showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {passwordError && (
            <p className="text-xs text-destructive mt-1.5">{passwordError}</p>
          )}
        </div>

        {/* Terms - only show on first login */}
        {!hasAgreedBefore && (
          <label className="flex items-center gap-3 mb-6 cursor-pointer">
            <div
              onClick={() => setAgreedTerms(!agreedTerms)}
              className={`w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-colors ${
                agreedTerms ? "bg-primary border-primary" : "border-muted-foreground"
              }`}
            >
              {agreedTerms && (
                <svg className="w-3 h-3 text-primary-foreground" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 6l3 3 5-5" />
                </svg>
              )}
            </div>
            <span className="text-sm text-foreground">
              I agree to the{" "}
              <span className="underline font-medium text-primary">Terms & Conditions</span>
            </span>
          </label>
        )}

        {/* Login Button */}
        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full h-12 rounded-lg font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-70"
        >
          Login
        </button>

        {/* Forgot Password */}
        <button
          type="button"
          onClick={() => navigate("/forgot-password")}
          className="text-sm font-medium mt-5 text-center text-primary"
        >
          Forgot password?
        </button>

        {/* Bottom links */}
        <div className="mt-auto pb-8 pt-10">
          <p className="text-sm text-center text-foreground mb-4">
            Don't have an account?{" "}
            <span onClick={() => navigate("/signup")} className="font-bold text-primary cursor-pointer">Sign up</span>
          </p>
          <p className="text-sm text-center text-muted-foreground">
            Having trouble logging in?{" "}
            <span onClick={() => navigate("/need-help")} className="font-medium underline text-primary cursor-pointer">Learner help center</span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
