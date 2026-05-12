import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, ChevronDown, Search, X, Mic } from "lucide-react";

interface PdfPage {
  title: string;
  content: string;
}

interface PdfDocument {
  name: string;
  subtitle: string;
  pages: PdfPage[];
}

interface QuickReferencePdfSheetProps {
  document: PdfDocument;
  onClose: () => void;
  onSwitchDoc?: () => void;
}

const QuickReferencePdfSheet = ({ document, onClose, onSwitchDoc }: QuickReferencePdfSheetProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const page = document.pages[currentPage];
  const totalPages = document.pages.length;

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (!showSearch) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    } else {
      setSearchQuery("");
    }
  };

  // Highlight matching text
  const highlightText = (text: string) => {
    if (!searchQuery.trim()) return text;
    const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part)
        ? `<mark class="bg-warning/40 rounded px-0.5">${part}</mark>`
        : part
    ).join("");
  };

  const renderContent = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-3" />;

      // Bold headers (lines ending with :)
      if (trimmed.endsWith(":") && trimmed.length < 60) {
        return (
          <h3
            key={i}
            className="text-base font-bold text-foreground mt-4 mb-2"
            dangerouslySetInnerHTML={{ __html: highlightText(trimmed) }}
          />
        );
      }

      // Chapter titles (all caps or starts with CHAPTER)
      if (trimmed.startsWith("CHAPTER") || (trimmed === trimmed.toUpperCase() && trimmed.length > 3 && trimmed.length < 80)) {
        return (
          <h2
            key={i}
            className="text-lg font-bold text-foreground mt-5 mb-3"
            dangerouslySetInnerHTML={{ __html: highlightText(trimmed) }}
          />
        );
      }

      // Bullet points
      if (trimmed.startsWith("• ") || trimmed.startsWith("- ")) {
        return (
          <li
            key={i}
            className="text-sm text-muted-foreground leading-relaxed ml-4 list-disc"
            dangerouslySetInnerHTML={{ __html: highlightText(trimmed.slice(2)) }}
          />
        );
      }

      // Regular paragraph
      return (
        <p
          key={i}
          className="text-sm text-muted-foreground leading-relaxed"
          dangerouslySetInnerHTML={{ __html: highlightText(trimmed) }}
        />
      );
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[70] bg-black/40" onClick={onClose} />

      {/* Bottom Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-[80] bg-background rounded-t-2xl max-h-[85vh] flex flex-col shadow-xl animate-in slide-in-from-bottom duration-300">
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>

        {/* Header */}
        <div className="px-5 pb-3">
          {showSearch ? (
            <div className="flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-2.5">
              <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              <Mic className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <button onClick={toggleSearch}>
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <button
                onClick={onSwitchDoc}
                className="flex items-center gap-1.5 text-lg font-bold text-foreground"
              >
                {document.name}
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
              <div className="flex items-center gap-3">
                <button onClick={toggleSearch}>
                  <Search className="w-5 h-5 text-foreground" />
                </button>
                <button onClick={onClose}>
                  <X className="w-5 h-5 text-foreground" />
                </button>
              </div>
            </div>
          )}
          <p className="text-xs text-muted-foreground mt-1">{document.subtitle}</p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 pb-4">
          {renderContent(page.content)}
        </div>

        {/* Page navigation */}
        <div className="flex items-center justify-center gap-4 py-3 border-t border-border">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center disabled:opacity-30 hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-foreground" />
          </button>
          <span className="text-sm font-medium text-foreground">{currentPage + 1}/{totalPages}</span>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages - 1}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center disabled:opacity-30 hover:bg-muted transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </div>
    </>
  );
};

export default QuickReferencePdfSheet;
