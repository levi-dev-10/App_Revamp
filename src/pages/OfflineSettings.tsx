import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, X } from "lucide-react";

const qualityOptions = ["360p", "480p", "720p", "1080p"];
const languageOptions = ["English", "Tagalog", "Mandarin", "Hindi", "Tamil"];

const OfflineSettings = () => {
  const navigate = useNavigate();

  const [quality, setQuality] = useState("480p");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(["English"]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [qualityOpen, setQualityOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const qualityRef = useRef<HTMLDivElement>(null);

  // Track initial state for dirty check
  const [initialQuality] = useState("480p");
  const [initialLanguages] = useState<string[]>(["English"]);

  const isDirty =
    quality !== initialQuality ||
    JSON.stringify([...selectedLanguages].sort()) !== JSON.stringify([...initialLanguages].sort());

  const toggleLanguage = (lang: string) => {
    if (lang === "English") return; // English is default, can't remove
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
      if (qualityRef.current && !qualityRef.current.contains(e.target as Node)) {
        setQualityOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleUpdate = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <button onClick={() => navigate(-1)} className="text-foreground">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Offline Settings</h1>
      </div>

      <div className="h-[3px] bg-gradient-to-r from-primary to-teal" />

      <div className="flex-1 px-5 pt-6">
        {/* Video download quality */}
        <div className="mb-6" ref={qualityRef}>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Video download quality
          </label>
          <button
            onClick={() => setQualityOpen(!qualityOpen)}
            className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-left text-sm text-muted-foreground"
          >
            {quality}
          </button>
          {qualityOpen && (
            <div className="mt-1 rounded-lg border border-border bg-card shadow-sm">
              {qualityOptions.map((q) => (
                <button
                  key={q}
                  onClick={() => { setQuality(q); setQualityOpen(false); }}
                  className={`w-full px-4 py-3 text-left text-sm hover:bg-muted/50 transition-colors ${q === quality ? "font-semibold text-primary" : "text-foreground"}`}
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Select Preferred Languages */}
        <div ref={dropdownRef}>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Select Preferred Languages
          </label>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-full rounded-lg border border-border bg-muted px-3 py-3 text-left flex items-center gap-2 flex-wrap min-h-[48px]"
          >
            {selectedLanguages.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center gap-1 bg-border/60 text-foreground text-xs font-medium px-2.5 py-1 rounded-md"
              >
                {lang === "English" ? "English (Default)" : lang}
                {lang !== "English" && (
                  <X
                    className="w-3 h-3 cursor-pointer text-muted-foreground hover:text-foreground"
                    onClick={(e) => { e.stopPropagation(); toggleLanguage(lang); }}
                  />
                )}
              </span>
            ))}
            <span className="text-muted-foreground text-sm">
              {selectedLanguages.length === 1 ? "Select languages" : ""}
            </span>
          </button>

          {showDropdown && (
            <div className="mt-1 rounded-lg border border-border bg-card shadow-sm">
              {languageOptions.map((lang) => {
                const isSelected = selectedLanguages.includes(lang);
                const isDefault = lang === "English";
                return (
                  <button
                    key={lang}
                    onClick={() => toggleLanguage(lang)}
                    className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50 transition-colors"
                  >
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                        isSelected
                          ? "bg-primary border-primary"
                          : "border-border bg-background"
                      } ${isDefault ? "opacity-60" : ""}`}
                    >
                      {isSelected && (
                        <svg className="w-3 h-3 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm text-foreground">{lang}</span>
                  </button>
                );
              })}
            </div>
          )}

          <p className="text-xs text-muted-foreground mt-2">
            Courses not in your preferred language will download in English.
          </p>
        </div>
      </div>

      {/* Update Button */}
      <div className="px-5 pb-8 pt-4">
        <button
          onClick={handleUpdate}
          disabled={!isDirty}
          className={`w-full py-4 rounded-xl text-sm font-semibold transition-colors ${
            isDirty
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default OfflineSettings;
