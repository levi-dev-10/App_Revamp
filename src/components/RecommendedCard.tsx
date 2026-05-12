import { Clock, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RecommendedCardProps {
  image: string;
  title: string;
  description?: string;
  duration?: string;
  modules?: number;
  rating?: number;
  courseId?: number;
}

const RecommendedCard = ({ image, title, description, duration = "4h 00m", modules = 7, rating = 4.3, courseId }: RecommendedCardProps) => {
  const navigate = useNavigate();
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div
      onClick={() => courseId && navigate(`/course/${courseId}`)}
      className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0 pt-0.5">
        <h3 className="font-bold text-foreground text-sm leading-tight mb-0.5">{title}</h3>
        {description && (
          <p className={`text-xs text-muted-foreground leading-snug mb-1 ${rating > 0 ? 'line-clamp-1' : 'line-clamp-2'}`}>{description}</p>
        )}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>{duration}</span>
          <span>·</span>
          <span>{modules} modules</span>
        </div>
        {rating > 0 && (
          <div className="flex items-center gap-1">
            {Array.from({ length: fullStars }).map((_, i) => (
              <Star key={`f${i}`} className="w-3.5 h-3.5 fill-warning text-warning" />
            ))}
            {hasHalf && <Star className="w-3.5 h-3.5 fill-warning/50 text-warning" />}
            {Array.from({ length: emptyStars }).map((_, i) => (
              <Star key={`e${i}`} className="w-3.5 h-3.5 text-muted-foreground/40" />
            ))}
            <span className="text-xs text-muted-foreground ml-1">{rating}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendedCard;
