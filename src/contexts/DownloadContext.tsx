import { createContext, useContext, useState, useCallback, useRef, ReactNode } from "react";

interface DownloadContextType {
  downloadedCourses: Set<number>;
  isDownloading: boolean;
  downloadAllCourses: (courseIds: number[]) => void;
  downloadCourse: (courseId: number) => void;
  allDownloaded: (courseIds: number[]) => boolean;
}

const DownloadContext = createContext<DownloadContextType | null>(null);

export const useDownload = () => {
  const ctx = useContext(DownloadContext);
  if (!ctx) throw new Error("useDownload must be used within DownloadProvider");
  return ctx;
};

export const DownloadProvider = ({ children }: { children: ReactNode }) => {
  const [downloadedCourses, setDownloadedCourses] = useState<Set<number>>(new Set([1, 3]));
  const [isDownloading, setIsDownloading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const simulateDownload = useCallback((ids: number[]) => {
    setIsDownloading(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDownloadedCourses((prev) => {
        const next = new Set(prev);
        ids.forEach((id) => next.add(id));
        return next;
      });
      setIsDownloading(false);
    }, 10000);
  }, []);

  const downloadAllCourses = useCallback((courseIds: number[]) => {
    const remaining = courseIds.filter((id) => !downloadedCourses.has(id));
    if (remaining.length > 0) simulateDownload(remaining);
  }, [downloadedCourses, simulateDownload]);

  const downloadCourse = useCallback((courseId: number) => {
    if (!downloadedCourses.has(courseId)) simulateDownload([courseId]);
  }, [downloadedCourses, simulateDownload]);

  const allDownloaded = useCallback((courseIds: number[]) => {
    return courseIds.every((id) => downloadedCourses.has(id));
  }, [downloadedCourses]);

  return (
    <DownloadContext.Provider value={{ downloadedCourses, isDownloading, downloadAllCourses, downloadCourse, allDownloaded }}>
      {children}
    </DownloadContext.Provider>
  );
};
