import { Play, Clock, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDownload } from "@/contexts/DownloadContext";

interface CourseCardProps {
  image: string;
  badge: string;
  chapter: string;
  title: string;
  description: string;
  progress: number;
  timeLeft: string;
  courseId?: number;
}

const CourseCard = ({ image, badge, chapter, title, description, progress, timeLeft, courseId }: CourseCardProps) => {
  const navigate = useNavigate();
  const { downloadedCourses } = useDownload();
  const isDownloaded = courseId !== undefined && downloadedCourses.has(courseId);
  return (
    <div onClick={() => courseId && navigate(`/course/${courseId}`)} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Play className="w-4 h-4 text-primary-foreground ml-0.5" />
          </div>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="px-2 py-0.5 rounded text-xs font-semibold bg-accent text-primary uppercase tracking-wide">
            {badge}
          </span>
          <span className="text-xs text-muted-foreground">{chapter}</span>
          {isDownloaded && (
            <CheckCircle className="w-4 h-4 ml-auto text-green-600" />
          )}
        </div>
        <h3 className="font-semibold text-foreground text-sm leading-tight mb-1 overflow-hidden text-ellipsis whitespace-nowrap w-full">{title}</h3>
        <p className="text-xs text-muted-foreground mb-2 overflow-hidden text-ellipsis whitespace-nowrap w-full">{description}...</p>
        <div className="flex items-center gap-2 text-xs mb-2">
          <span className="font-medium text-primary">{progress}% done</span>
          <span className="text-muted-foreground">·</span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-3 h-3" />
            {timeLeft} left
          </span>
        </div>
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
