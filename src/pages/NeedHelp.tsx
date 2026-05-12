import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";

const NeedHelp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [touched, setTouched] = useState({ email: false, subject: false, message: false });
  

  const validateEmail = (v: string) => {
    if (!v.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Email format is incorrect";
    return undefined;
  };

  const emailError = touched.email ? validateEmail(email) : undefined;
  const subjectError = touched.subject && !subject.trim() ? "Subject is required" : undefined;
  const messageError = touched.message && !message.trim() ? "Message is required" : undefined;

  const isFormValid =
    !validateEmail(email) && subject.trim() && message.trim() && consent;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, subject: true, message: true });
    if (isFormValid) {
      navigate(-1);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 pb-8">
      {/* Header */}
      <div className="pt-4 flex items-center gap-2 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-foreground">Help & Support</h1>
      </div>

      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Need help? Fill in the details below, and our team will get back to you shortly.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col">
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
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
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

        {/* Subject */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-foreground mb-2">
            Subject<span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter your subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, subject: true }))}
              className={`w-full h-12 px-4 pr-10 rounded-lg border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-colors ${
                subjectError
                  ? "border-destructive focus:ring-destructive/30"
                  : "border-border focus:ring-primary/30 focus:border-primary"
              }`}
            />
            {subjectError && (
              <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-destructive" />
            )}
          </div>
          {subjectError && <p className="text-xs text-destructive mt-1.5">{subjectError}</p>}
        </div>

        {/* Message */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-foreground mb-2">
            Message<span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <textarea
              placeholder="Enter your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, message: true }))}
              rows={4}
              className={`w-full px-4 py-3 rounded-lg border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-colors resize-none ${
                messageError
                  ? "border-destructive focus:ring-destructive/30"
                  : "border-border focus:ring-primary/30 focus:border-primary"
              }`}
            />
          </div>
          {messageError && <p className="text-xs text-destructive mt-1.5">{messageError}</p>}
        </div>

        {/* Consent checkbox */}
        <label className="flex items-start gap-3 mb-8 cursor-pointer">
          <div
            onClick={() => setConsent(!consent)}
            className={`w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-colors mt-0.5 ${
              consent ? "bg-primary border-primary" : "border-muted-foreground"
            }`}
          >
            {consent && (
              <svg className="w-3 h-3 text-primary-foreground" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 6l3 3 5-5" />
              </svg>
            )}
          </div>
          <span className="text-sm text-foreground leading-relaxed">
            I consent to the processing of my personal data to handle my support request.
          </span>
        </label>

        {/* Continue button */}
        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full h-12 rounded-lg font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-40"
        >
          Continue
        </button>
      </form>

    </div>
  );
};

export default NeedHelp;
