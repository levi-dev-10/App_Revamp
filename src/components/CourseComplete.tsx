import { Trophy, Download, Home, Star, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CourseCompleteProps {
  courseTitle: string;
  quizScore: number;
  quizTotal: number;
  onClose: () => void;
}

const CourseComplete = ({ courseTitle, quizScore, quizTotal, onClose }: CourseCompleteProps) => {
  const navigate = useNavigate();
  const pct = Math.round((quizScore / quizTotal) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center px-5">
      <div className="text-center max-w-sm w-full">
        {/* Celebration icon */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping" />
          <div className="relative w-24 h-24 bg-gradient-to-br from-primary to-accent-foreground rounded-full flex items-center justify-center">
            <Trophy className="w-12 h-12 text-primary-foreground" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">🎉 Congratulations!</h1>
        <p className="text-muted-foreground text-sm mb-2">You've completed</p>
        <p className="text-foreground font-semibold mb-6">{courseTitle}</p>

        {/* Score card */}
        <div className="bg-card border border-border rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={`w-5 h-5 ${s <= Math.ceil(pct / 20) ? "text-warning fill-warning" : "text-muted"}`} />
            ))}
          </div>
          <div className="text-3xl font-bold text-foreground mb-1">{quizScore}/{quizTotal}</div>
          <p className="text-sm text-muted-foreground">Quiz Score ({pct}%)</p>
          <div className="h-2 bg-muted rounded-full overflow-hidden mt-3">
            <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* Certificate */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6 flex items-center gap-3">
          <Award className="w-10 h-10 text-primary flex-shrink-0" />
          <div className="text-left flex-1">
            <p className="text-sm font-semibold text-foreground">Certificate Ready</p>
            <p className="text-xs text-muted-foreground">Your completion certificate is available</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors">
            <Download className="w-4 h-4" />
            Download Certificate
          </button>
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-muted text-foreground rounded-xl font-semibold text-sm hover:bg-muted/80 transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseComplete;
