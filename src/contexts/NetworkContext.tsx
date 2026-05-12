import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface NetworkContextType {
  isOnline: boolean;
  toggleOnline: () => void;
}

const NetworkContext = createContext<NetworkContextType>({ isOnline: true, toggleOnline: () => {} });

export const useNetwork = () => useContext(NetworkContext);

export const NetworkProvider = ({ children }: { children: ReactNode }) => {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  const toggleOnline = () => setIsOnline(prev => !prev);

  return (
    <NetworkContext.Provider value={{ isOnline, toggleOnline }}>
      {children}
    </NetworkContext.Provider>
  );
};
