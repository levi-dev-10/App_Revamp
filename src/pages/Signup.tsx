import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, Eye, EyeOff, Check, X } from "lucide-react";
import logoSeaverse from "@/assets/logo-seaverse.png";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

type Step = "email" | "otp" | "details";

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("email");

  // Step 1: Email
  const [email, setEmail] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  // Step 2: OTP
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(59);
  const [canResend, setCanResend] = useState(false);

  // Step 3: Details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateEmail = (value: string) => {
    if (!value.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Email format entered is incorrect";
    return undefined;
  };

  const emailError = emailTouched ? validateEmail(email) : undefined;
  const isEmailStepValid = !validateEmail(email) && agreedTerms;

  // OTP countdown
  useEffect(() => {
    if (step !== "otp") return;
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [step, countdown]);

  const handleResendOtp = () => {
    setCountdown(59);
    setCanResend(false);
    setOtp("");
  };

  // Password rules
  const pwRules = [
    { label: "Minimum 8 characters", met: password.length >= 8 },
    { label: "At least one uppercase letter", met: /[A-Z]/.test(password) },
    { label: "At least one number", met: /\d/.test(password) },
    { label: "At least one special character", met: /[^A-Za-z0-9]/.test(password) },
  ];

  const allPwRulesMet = pwRules.every((r) => r.met);
  const isDetailsValid =
    firstName.trim() && password && confirmPassword && allPwRulesMet && password === confirmPassword;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    if (isEmailStepValid) {
      setStep("otp");
      setCountdown(59);
      setCanResend(false);
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) setStep("details");
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isDetailsValid) navigate("/pending-approval");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col px-6">
      {/* Logo */}
      <div className="flex justify-center pt-12 pb-8">
        <img src={logoSeaverse} alt="Seaverse Marine Learning" className="h-16 object-contain" />
      </div>

      {/* Step 1: Email */}
      {step === "email" && (
        <>
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-1" style={{ color: "hsl(215, 50%, 23%)" }}>
              Create an account
            </h1>
          </div>
          <form onSubmit={handleEmailSubmit} className="flex flex-col flex-1">
            <div className="mb-5">
              <label className="block text-sm font-medium text-foreground mb-2">
                Email<span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter email ID"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailTouched) setEmailTouched(true);
                  }}
                  onBlur={() => setEmailTouched(true)}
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
              {emailError && <p className="text-xs text-destructive mt-1.5">{emailError}</p>}
            </div>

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

            <button
              type="submit"
              disabled={!isEmailStepValid}
              className="w-full h-12 rounded-lg font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-40"
            >
              Continue
            </button>

            <div className="mt-auto pb-8 pt-10">
              <p className="text-sm text-center text-foreground">
                Already have an account?{" "}
                <span onClick={() => navigate("/login")} className="font-bold cursor-pointer underline text-primary">
                  Log in
                </span>
              </p>
            </div>
          </form>
        </>
      )}

      {/* Step 2: OTP Verification */}
      {step === "otp" && (
        <>
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-2" style={{ color: "hsl(215, 50%, 23%)" }}>
              Verification
            </h1>
            <p className="text-sm text-muted-foreground">
              We sent a code to your email. Please enter it here to verify.
            </p>
          </div>
          <form onSubmit={handleOtpSubmit} className="flex flex-col flex-1">
            <div className="flex justify-center mb-10">
              <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                <InputOTPGroup className="gap-3">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <InputOTPSlot
                      key={i}
                      index={i}
                      className="w-12 h-14 rounded-lg border-border text-lg"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>

            {!canResend && (
              <p className="text-sm text-center text-muted-foreground mb-6">
                Resend OTP in <span className="font-medium text-foreground">{countdown}s</span>
              </p>
            )}

            <button
              type="submit"
              disabled={otp.length !== 6}
              className="w-full h-12 rounded-lg font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-40"
            >
              Submit
            </button>

            <div className="mt-auto pb-8 pt-10 space-y-4">
              <p className="text-sm text-center text-foreground">
                Incorrect Email?{" "}
                <span onClick={() => setStep("email")} className="font-medium underline cursor-pointer text-primary">
                  Go Back
                </span>{" "}
                and change the email
              </p>
              {canResend && (
                <p className="text-sm text-center text-foreground">
                  Did not receive OTP?{" "}
                  <span onClick={handleResendOtp} className="font-medium underline cursor-pointer text-primary">
                    Resend OTP
                  </span>
                </p>
              )}
            </div>
          </form>
        </>
      )}

      {/* Step 3: Account Details */}
      {step === "details" && (
        <>
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-1" style={{ color: "hsl(215, 50%, 23%)" }}>
              Create an account
            </h1>
          </div>
          <form onSubmit={handleDetailsSubmit} className="flex flex-col flex-1">
            {/* First Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-2">
                First Name<span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter first name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>

            {/* Last Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
              <input
                type="text"
                placeholder="Enter last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>

            {/* New Password */}
            <div className="mb-2">
              <label className="block text-sm font-medium text-foreground mb-2">
                New Password<span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 px-4 pr-10 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Password rules */}
            {password && (
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-4">
                {pwRules.map((rule) => (
                  <div key={rule.label} className="flex items-center gap-1.5">
                    {rule.met ? (
                      <Check className="w-3.5 h-3.5 text-primary" />
                    ) : (
                      <X className="w-3.5 h-3.5 text-destructive" />
                    )}
                    <span className={`text-xs ${rule.met ? "text-primary" : "text-muted-foreground"}`}>
                      {rule.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Confirm Password */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-2">
                Confirm New Password<span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-12 px-4 pr-10 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-destructive mt-1.5">Passwords do not match</p>
              )}
            </div>

            <button
              type="submit"
              disabled={!isDetailsValid}
              className="w-full h-12 rounded-lg font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-40"
            >
              Continue
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default Signup;
