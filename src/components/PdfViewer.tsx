import { useState, useRef, useCallback } from "react";
import { ArrowLeft, ZoomIn, ZoomOut, CheckCircle, FileText, X, RefreshCw } from "lucide-react";

interface PdfViewerProps {
  title: string;
  onClose: () => void;
  onComplete: () => void;
  isGroupTraining?: boolean;
}

const PdfViewer = ({ title, onClose, onComplete, isGroupTraining = false }: PdfViewerProps) => {
  const [zoom, setZoom] = useState(100);
  const [showSyncDialog, setShowSyncDialog] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const totalPages = 8;

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const threshold = 40;
    if (el.scrollHeight - el.scrollTop - el.clientHeight <= threshold) {
      setHasScrolledToBottom(true);
    }
  }, []);

  const pageContent: Record<number, { heading: string; body: string }> = {
    1: { heading: "Introduction", body: "This document covers the essential concepts and procedures you need to understand. Read through each section carefully and ensure you comprehend the material before moving on." },
    2: { heading: "Key Concepts", body: "Understanding the fundamental principles is critical for safe operations. This section outlines the core terminology and definitions that form the foundation of this subject area." },
    3: { heading: "Safety Procedures", body: "Follow all safety procedures as outlined in this guide. Failure to comply with safety regulations may result in serious injury or equipment damage. Always prioritize safety above all else." },
    4: { heading: "Equipment Overview", body: "Familiarize yourself with all equipment mentioned in this section. Regular maintenance and proper handling procedures are essential for optimal performance and longevity." },
    5: { heading: "Operational Guidelines", body: "These operational guidelines must be followed during all relevant activities. They have been developed based on industry best practices and regulatory requirements." },
    6: { heading: "Emergency Protocols", body: "In the event of an emergency, follow these protocols in the exact order specified. Quick and decisive action can prevent escalation and minimize harm to personnel and equipment." },
    7: { heading: "Assessment Criteria", body: "You will be assessed on the material covered in this document. Ensure you understand all key concepts, procedures, and emergency protocols before attempting the assessment." },
    8: { heading: "Summary & References", body: "This concludes the essential material for this module. Refer back to this document as needed. Additional references and resources are available through your training coordinator." },
  };

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-3 p-4 border-b border-border">
        <button onClick={() => isGroupTraining ? setShowSyncDialog(true) : onClose()} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-sm font-semibold text-foreground flex-1 truncate">{title}</h2>
      </div>

      {/* Zoom controls */}
      <div className="flex items-center justify-center gap-4 py-2 border-b border-border">
        <button onClick={() => setZoom(Math.max(50, zoom - 25))} className="p-1.5 rounded-lg hover:bg-muted">
          <ZoomOut className="w-4 h-4 text-muted-foreground" />
        </button>
        <span className="text-xs text-muted-foreground font-medium w-12 text-center">{zoom}%</span>
        <button onClick={() => setZoom(Math.min(200, zoom + 25))} className="p-1.5 rounded-lg hover:bg-muted">
          <ZoomIn className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Scrollable document area */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-auto p-5"
      >
        <div
          className="max-w-lg mx-auto space-y-6"
          style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
            const page = pageContent[pageNum];
            return (
              <div
                key={pageNum}
                className="bg-card border border-border rounded-xl p-6 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4 text-primary">
                  <FileText className="w-5 h-5" />
                  <span className="text-xs font-medium uppercase tracking-wider">Page {pageNum} of {totalPages}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-4">{page.heading}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{page.body}</p>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-3 bg-muted rounded-full" style={{ width: `${90 - i * 15}%` }} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom - Mark as Complete (only after scrolling to bottom) */}
      {hasScrolledToBottom && (
        <div className="px-5 pb-6 pt-3 border-t border-border">
          <button onClick={onComplete} className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors">
            <CheckCircle className="w-4 h-4" /> Mark as Complete
          </button>
        </div>
      )}

      {/* Sync Progress Dialog */}
      {showSyncDialog && (
        <>
          <div className="fixed inset-0 z-[60] bg-black/40" onClick={() => setShowSyncDialog(false)} />
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-8">
            <div className="bg-background rounded-2xl shadow-2xl w-full max-w-[340px] p-6 relative text-center">
              <button onClick={() => setShowSyncDialog(false)} className="absolute top-3 right-3 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="w-7 h-7 text-primary" />
              </div>
              <p className="text-base font-semibold text-foreground mb-6">
                Do you want to sync the progress so far to individual profiles?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => { setShowSyncDialog(false); onClose(); }}
                  className="flex-1 h-11 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  No
                </button>
                <button
                  onClick={() => { setShowSyncDialog(false); onClose(); }}
                  className="flex-1 h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PdfViewer;
