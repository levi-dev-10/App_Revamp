import { useState } from "react";
import { ArrowLeft, Download, MessageSquare, Search, Mic } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { nameToSlug } from "@/pages/CertificateDetail";
import FeedbackModal from "@/components/FeedbackModal";

export interface Certificate {
  name: string;
  issued: string;
  expires: string;
  feedbackPending?: boolean;
}

export const allCertificates: Certificate[] = [
  { name: "STCW Basic Safety", issued: "12/Oct/2024", expires: "15/Nov/2029" },
  { name: "Advanced Navigation", issued: "12/Oct/2024", expires: "20/Oct/2029" },
  { name: "Medical First Aid", issued: "12/Oct/2024", expires: "05/Sep/2029" },
  { name: "Fire Prevention & Firefighting", issued: "12/Oct/2024", expires: "12/Aug/2029", feedbackPending: true },
  { name: "Survival Craft & Rescue", issued: "12/Oct/2024", expires: "28/Jul/2029", feedbackPending: true },
  { name: "Maritime Security Awareness", issued: "12/Oct/2024", expires: "10/Jun/2029" },
];

/** Mini certificate thumbnail matching the reference design */
const CertThumbnail = ({ locked }: { locked?: boolean }) => (
  <div
    className={`w-[110px] flex-shrink-0 rounded-lg border overflow-hidden ${
      locked ? "border-border opacity-50" : "border-border"
    }`}
    style={{ background: "hsl(var(--card))" }}
  >
    {/* Bookmark ribbon */}
    <div className="relative h-5 bg-card flex items-start justify-end pr-1">
      <div
        className="w-5 h-7 flex-shrink-0"
        style={{
          background: locked ? "hsl(var(--muted-foreground))" : "hsl(var(--primary))",
          clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)",
          marginTop: "-2px",
        }}
      />
    </div>

    {/* Logo */}
    <div className="px-2 pb-1">
      <p className="text-[7px] font-bold tracking-wider" style={{ color: locked ? "hsl(var(--muted-foreground))" : "hsl(var(--primary))" }}>
        seaverse
      </p>
    </div>

    {/* Certificate lines */}
    <div className="px-2 pb-2 space-y-1">
      <div className="h-[2px] rounded-full" style={{ background: locked ? "hsl(var(--muted))" : "hsl(var(--primary)/0.3)" }} />
      <div className="h-[1.5px] rounded-full bg-muted w-3/4" />
      <div className="text-[5px] text-center font-semibold text-muted-foreground leading-tight mt-1">
        Maritime Safety And Navigation Safety Course
      </div>
      <div className="space-y-0.5 mt-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-[1px] rounded-full bg-muted" style={{ width: i % 2 === 0 ? "100%" : "80%" }} />
        ))}
      </div>
      {/* Signatures */}
      <div className="flex justify-between items-end mt-2 pt-1 border-t border-muted">
        <div className="text-[4px] text-muted-foreground leading-tight">
          <div className="h-[4px] w-8 bg-muted-foreground/30 rounded mb-0.5" />
          Director
        </div>
        <div className="text-[4px] text-muted-foreground leading-tight text-right">
          <div className="h-[4px] w-8 bg-muted-foreground/30 rounded mb-0.5" />
          Head of Dept
        </div>
      </div>
    </div>
  </div>
);

const Certificates = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [downloaded, setDownloaded] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [feedbackTarget, setFeedbackTarget] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ title: "Not Supported", description: "Voice search is not supported in this browser." });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setIsListening(true);
    recognition.start();
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearch(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  const handleDownload = (name: string) => {
    setDownloaded((prev) => new Set(prev).add(name));
    toast({ title: "Download Complete", description: "All certificates are now available offline." });
  };

  const handleDownloadAll = () => {
    const downloadable = allCertificates.filter((c) => !c.feedbackPending).map((c) => c.name);
    setDownloaded(new Set(downloadable));
    toast({ title: "Download Complete", description: "All certificates are now available offline." });
  };

  const filtered = allCertificates.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-5 pt-6 pb-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/profile")}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">My Achievements</h1>
        </div>

        {/* Search bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by course name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            onClick={handleVoiceSearch}
            className={`absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isListening ? "bg-destructive/10 text-destructive" : "text-muted-foreground hover:text-primary hover:bg-accent"
            }`}
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>

        {/* Count row */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">Issued certificates for you</p>
          <button
            onClick={handleDownloadAll}
            className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
          >
            Download all
          </button>
        </div>

        {/* Certificate list */}
        <div className="space-y-3">
          {filtered.map((cert) => {
            const locked = !!cert.feedbackPending;
            const isDownloaded = downloaded.has(cert.name);
            return (
              <div
                key={cert.name}
                className={`flex items-stretch gap-4 rounded-2xl border bg-card p-4 ${
                  locked ? "border-border opacity-80" : "border-border"
                }`}
              >
                {/* Thumbnail */}
                <button
                  onClick={() => !locked && navigate(`/certificate/${nameToSlug(cert.name)}`)}
                  className="flex-shrink-0"
                  disabled={locked}
                >
                  <CertThumbnail locked={locked} />
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <h3
                    className={`font-semibold text-sm mb-1 truncate ${
                      locked ? "text-muted-foreground" : "text-foreground"
                    }`}
                  >
                    {cert.name}
                  </h3>
                  <p className={`text-xs mb-0.5 ${locked ? "text-muted-foreground/70" : "text-muted-foreground"}`}>
                    Issued on: {cert.issued}
                  </p>
                  <p className={`text-xs ${locked ? "text-muted-foreground/70" : "text-muted-foreground"}`}>
                    Valid till: {cert.expires === "No Expiry" ? "No Expiry" : cert.expires}
                  </p>

                  {/* Feedback pending notice */}
                  {locked && (
                    <div className="flex items-center gap-1.5 mt-2">
                      <MessageSquare className="w-4 h-4 text-primary flex-shrink-0" />
                      <p className="text-xs text-muted-foreground">
                        <span
                          className="font-semibold text-primary underline cursor-pointer"
                          onClick={() => setFeedbackTarget(cert.name)}
                        >
                          Complete feedback
                        </span>{" "}
                        to download
                      </p>
                    </div>
                  )}
                </div>

                {/* Download button */}
                <div className="flex items-center flex-shrink-0">
                  {locked ? (
                    <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center opacity-40">
                      <Download className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ) : isDownloaded ? (
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                      <Download className="w-4 h-4 text-primary opacity-40" />
                    </div>
                  ) : (
                    <button
                      onClick={() => handleDownload(cert.name)}
                      className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-accent transition-colors"
                    >
                      <Download className="w-4 h-4 text-foreground" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feedback modal */}
      {feedbackTarget && (
        <FeedbackModal certName={feedbackTarget} onClose={() => setFeedbackTarget(null)} />
      )}
    </div>
  );
};

export default Certificates;
