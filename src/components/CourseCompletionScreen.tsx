import { Star } from "lucide-react";

interface CourseCompletionScreenProps {
  onContinueToFeedback: () => void;
  onViewAnswers: () => void;
  isLastContentQuiz: boolean;
}

const CourseCompletionScreen = ({ onContinueToFeedback, onViewAnswers, isLastContentQuiz }: CourseCompletionScreenProps) => {
  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Content centered */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        {/* Stars decoration */}
        <div className="relative mb-6">
          <div className="flex items-end justify-center gap-3">
            <Star className="w-10 h-10 text-warning" strokeWidth={2} />
            <Star className="w-14 h-14 text-warning mb-1" strokeWidth={2} />
            <Star className="w-10 h-10 text-warning" strokeWidth={2} />
          </div>
          {/* Decorative dots */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-warning/70 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-primary/40 inline-block" />
            <span className="w-2 h-2 rounded-full bg-destructive/30 inline-block" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-foreground mt-8 mb-3">Congratulations!</h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
          You have successfully completed the course content. Please share your feedback to help us improve.
        </p>

        {/* Actions */}
        <div className="w-full max-w-sm mt-10 flex flex-col gap-3">
          <button
            onClick={onContinueToFeedback}
            className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
          >
            Continue to Feedback
          </button>
          {isLastContentQuiz && (
            <button
              onClick={onViewAnswers}
              className="w-full py-3 text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
            >
              View Answers
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCompletionScreen;
