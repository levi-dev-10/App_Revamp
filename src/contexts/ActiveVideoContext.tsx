import { createContext, useContext, useState, ReactNode } from "react";

interface ActiveVideoInfo {
  title: string;
  courseTitle: string;
  lessonTitle: string;
}

interface ActiveVideoContextType {
  activeVideo: ActiveVideoInfo | null;
  setActiveVideo: (video: ActiveVideoInfo | null) => void;
}

const ActiveVideoContext = createContext<ActiveVideoContextType>({
  activeVideo: null,
  setActiveVideo: () => {},
});

export const useActiveVideo = () => useContext(ActiveVideoContext);

export const ActiveVideoProvider = ({ children }: { children: ReactNode }) => {
  const [activeVideo, setActiveVideo] = useState<ActiveVideoInfo | null>(null);

  return (
    <ActiveVideoContext.Provider value={{ activeVideo, setActiveVideo }}>
      {children}
    </ActiveVideoContext.Provider>
  );
};
