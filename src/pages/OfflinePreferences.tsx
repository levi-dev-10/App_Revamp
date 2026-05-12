import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Globe, Check, ChevronDown, X, Download } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const languages = [
  { value: "english", label: "English" },
  { value: "hindi", label: "Hindi" },
  { value: "tamil", label: "Tamil" },
  { value: "marathi", label: "Marathi" },
  { value: "bengali", label: "Bengali" },
  { value: "telugu", label: "Telugu" },
  { value: "kannada", label: "Kannada" },
  { value: "malayalam", label: "Malayalam" },
  { value: "gujarati", label: "Gujarati" },
  { value: "punjabi", label: "Punjabi" },
];

const videoQualities = [
  { value: "480p", label: "480p" },
  { value: "720p", label: "720p" },
  { value: "1080p", label: "1080p" },
];

const OfflinePreferences = () => {
  const navigate = useNavigate();
  const [downloadLanguages, setDownloadLanguages] = useState<Set<string>>(new Set(["english"]));
  const [videoQuality, setVideoQuality] = useState("720p");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDownloadLang = (value: string) => {
    setDownloadLanguages((prev) => {
      const next = new Set(prev);
      if (next.has(value)) {
        if (next.size > 1) next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  };

  const removeLang = (value: string) => {
    setDownloadLanguages((prev) => {
      if (prev.size <= 1) return prev;
      const next = new Set(prev);
      next.delete(value);
      return next;
    });
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const selectedLabels = languages.filter((l) => downloadLanguages.has(l.value));

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="max-w-2xl mx-auto px-5 pt-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/profile")}
            className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <h1 className="text-xl font-bold text-foreground">Download Settings</h1>
        </div>

        {/* Offline Video Quality */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 mb-4">
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
            <Download className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground text-sm">Offline Video Quality</h3>
            <p className="text-xs text-muted-foreground">Set quality for downloads</p>
          </div>
          <Select value={videoQuality} onValueChange={setVideoQuality}>
            <SelectTrigger className="w-[90px] h-9 rounded-lg border-border bg-background text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {videoQualities.map((q) => (
                <SelectItem key={q.value} value={q.value}>{q.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Download Languages */}
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <Globe className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground text-sm">Download Languages</h3>
              <p className="text-xs text-muted-foreground">Languages for offline content</p>
            </div>
          </div>

          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 text-sm hover:bg-muted/50 transition-colors"
            >
              <span className="text-muted-foreground">
                {downloadLanguages.size} language{downloadLanguages.size !== 1 ? "s" : ""} selected
              </span>
              <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute z-50 mt-1 w-full rounded-lg border border-border bg-popover shadow-md max-h-60 overflow-y-auto">
                {languages.map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => toggleDownloadLang(lang.value)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-accent transition-colors"
                  >
                    <div
                      className={`rounded border-2 flex items-center justify-center transition-colors ${
                        downloadLanguages.has(lang.value)
                          ? "bg-primary border-primary"
                          : "border-border bg-background"
                      }`}
                      style={{ width: 18, height: 18 }}
                    >
                      {downloadLanguages.has(lang.value) && (
                        <Check className="w-3 h-3 text-primary-foreground" />
                      )}
                    </div>
                    <span className="text-foreground">{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {selectedLabels.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {selectedLabels.map((lang) => (
                <span
                  key={lang.value}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-foreground"
                >
                  {lang.label}
                  {downloadLanguages.size > 1 && (
                    <button
                      onClick={() => removeLang(lang.value)}
                      className="hover:text-destructive transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default OfflinePreferences;
