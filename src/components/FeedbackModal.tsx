import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Download, Home, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

// ── Question types ──────────────────────────────────────────────
type QuestionType = "star" | "text" | "multi" | "single";

interface FeedbackQuestion {
  id: number;
  type: QuestionType;
  question: string;
  mandatory: boolean;
  options?: string[];
  maxChars?: number;
}

const FEEDBACK_QUESTIONS: FeedbackQuestion[] = [
  {
    id: 1,
    type: "star",
    question: "How would you rate the overall quality of this course?",
    mandatory: true,
  },
  {
    id: 2,
    type: "text",
    question: "What did you enjoy most about this course?",
    mandatory: false,
    maxChars: 500,
  },
  {
    id: 3,
    type: "text",
    question: "What could be improved in this course?",
    mandatory: false,
    maxChars: 500,
  },
  {
    id: 4,
    type: "multi",
    question: "Which topics would you like to see covered in future courses?",
    mandatory: false,
    options: ["Advanced Safety Procedures", "Emergency Response", "Navigation Systems", "Maritime Law", "Environmental Regulations"],
  },
  {
    id: 5,
    type: "single",
    question: "Would you recommend this course to your colleagues?",
    mandatory: true,
    options: ["Definitely Yes", "Probably Yes", "Not Sure", "Probably No", "Definitely No"],
  },
];

// ── Sub-components ──────────────────────────────────────────────
const StarRating = ({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) => {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex items-center justify-center gap-4 py-6">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          onMouseEnter={() => setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(s)}
          className="transition-transform hover:scale-110"
        >
          <Star
            className={`w-10 h-10 transition-colors ${
              s <= (hovered || value)
                ? "text-warning fill-warning"
                : "text-muted-foreground"
            }`}
            strokeWidth={1.5}
          />
        </button>
      ))}
    </div>
  );
};

// ── Final certificate popup ─────────────────────────────────────
const FinalPopup = ({ onHome, onDownload }: { onHome: () => void; onDownload: () => void }) => (
  <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center px-5">
    <div className="bg-card rounded-3xl p-8 w-full max-w-sm text-center shadow-2xl">
      {/* Stars */}
      <div className="flex items-end justify-center gap-2 mb-1">
        <Star className="w-8 h-8 text-warning" strokeWidth={1.5} />
        <Star className="w-11 h-11 text-warning fill-warning mb-0.5" strokeWidth={1.5} />
        <Star className="w-8 h-8 text-warning" strokeWidth={1.5} />
      </div>
      {/* Confetti lines */}
      <div className="flex items-center justify-center gap-1 mb-4 opacity-60">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="w-px bg-warning rounded-full"
            style={{ height: `${14 + (i % 3) * 6}px`, transform: `rotate(${-15 + i * 6}deg)` }}
          />
        ))}
      </div>

      <h2 className="text-xl font-bold text-foreground mb-2">Congratulations!!!</h2>
      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
        Your dedication and hard work have paid off! Download your certificate and celebrate your achievement.
      </p>

      <div className="flex flex-col gap-3">
        <button
          onClick={onDownload}
          className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Certificate
        </button>
        <button
          onClick={onHome}
          className="w-full py-3.5 border border-border text-foreground rounded-xl font-semibold text-sm hover:bg-muted transition-colors"
        >
          Home
        </button>
      </div>
    </div>
  </div>
);

// ── Main FeedbackModal ──────────────────────────────────────────
interface FeedbackModalProps {
  onClose: () => void;
  certName?: string;
  isGroupTraining?: boolean;
}

const FeedbackModal = ({ onClose, certName, isGroupTraining }: FeedbackModalProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const total = FEEDBACK_QUESTIONS.length;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [starValues, setStarValues] = useState<Record<number, number>>({});
  const [textValues, setTextValues] = useState<Record<number, string>>({});
  const [multiValues, setMultiValues] = useState<Record<number, string[]>>({});
  const [singleValues, setSingleValues] = useState<Record<number, string>>({});
  const [showFinal, setShowFinal] = useState(false);

  const question = FEEDBACK_QUESTIONS[currentIdx];
  const progressPct = ((currentIdx + 1) / total) * 100;
  const isLast = currentIdx === total - 1;

  // ── Validate mandatory ──
  const isAnswered = (): boolean => {
    if (!question.mandatory) return true;
    if (question.type === "star") return (starValues[question.id] ?? 0) > 0;
    if (question.type === "text") return (textValues[question.id] ?? "").trim().length > 0;
    if (question.type === "multi") return (multiValues[question.id] ?? []).length > 0;
    if (question.type === "single") return !!singleValues[question.id];
    return true;
  };

  const canNext = isAnswered();

  const handleNext = () => {
    if (!canNext) return;
    if (isLast) {
      if (isGroupTraining) {
        // Skip FinalPopup, go directly to attendance review via onClose
        onClose();
      } else {
        setShowFinal(true);
      }
    } else {
      setCurrentIdx((i) => i + 1);
    }
  };

  const handleBack = () => {
    if (currentIdx > 0) setCurrentIdx((i) => i - 1);
  };

  const toggleMulti = (qId: number, option: string) => {
    setMultiValues((prev) => {
      const existing = prev[qId] ?? [];
      return {
        ...prev,
        [qId]: existing.includes(option)
          ? existing.filter((o) => o !== option)
          : [...existing, option],
      };
    });
  };

  if (showFinal) {
    return (
      <FinalPopup
        onHome={() => navigate("/")}
        onDownload={() => {
          toast({ title: "Download Success", description: `${certName ?? "Certificate"} downloaded successfully.` });
          onClose();
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">
      <div className="bg-card rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 pt-5 pb-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium">
              Feedback {currentIdx + 1} of {total}
            </span>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
            >
              <X className="w-4 h-4 text-foreground" />
            </button>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question body */}
        <div className="px-5 pt-5 pb-4 min-h-[260px]">
          <h3 className="text-base font-bold text-foreground leading-snug mb-4">
            {question.question}
            {question.mandatory && (
              <span className="text-destructive ml-1">*</span>
            )}
          </h3>

          {/* Star */}
          {question.type === "star" && (
            <StarRating
              value={starValues[question.id] ?? 0}
              onChange={(v) => setStarValues((p) => ({ ...p, [question.id]: v }))}
            />
          )}

          {/* Text */}
          {question.type === "text" && (
            <div>
              <textarea
                value={textValues[question.id] ?? ""}
                onChange={(e) => {
                  const val = e.target.value.slice(0, question.maxChars);
                  setTextValues((p) => ({ ...p, [question.id]: val }));
                }}
                placeholder="Type your feedback here..."
                className="w-full h-32 px-4 py-3 rounded-xl border border-border bg-muted/30 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <p className="text-right text-xs text-muted-foreground mt-1">
                {(textValues[question.id] ?? "").length}/{question.maxChars}
              </p>
            </div>
          )}

          {/* Multi-choice */}
          {question.type === "multi" && question.options && (
            <div className="flex flex-col gap-2">
              {question.options.map((opt) => {
                const selected = (multiValues[question.id] ?? []).includes(opt);
                return (
                  <button
                    key={opt}
                    onClick={() => toggleMulti(question.id, opt)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                      selected ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-muted/40"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 transition-colors ${
                        selected ? "border-primary bg-primary" : "border-muted-foreground"
                      }`}
                    >
                      {selected && (
                        <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 12 12">
                          <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm text-foreground">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Single-choice */}
          {question.type === "single" && question.options && (
            <div className="flex flex-col gap-2">
              {question.options.map((opt) => {
                const selected = singleValues[question.id] === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => setSingleValues((p) => ({ ...p, [question.id]: opt }))}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                      selected ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-muted/40"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-colors ${
                        selected ? "border-primary" : "border-muted-foreground"
                      }`}
                    >
                      {selected && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                    </div>
                    <span className="text-sm text-foreground">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 pb-5 flex items-center justify-between">
          {/* Back */}
          <button
            onClick={handleBack}
            className={`flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors ${currentIdx === 0 ? "invisible" : ""}`}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          {/* Dots */}
          <div className="flex items-center gap-1.5">
            {FEEDBACK_QUESTIONS.map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all ${
                  i === currentIdx ? "w-2.5 h-2.5 bg-primary" : "w-2 h-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          {/* Next / Submit */}
          <button
            onClick={handleNext}
            disabled={!canNext}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
              canNext
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            {isLast ? "Submit" : "Next"}
            {!isLast && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
