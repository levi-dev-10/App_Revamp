import { WifiOff, RefreshCw } from "lucide-react";
import BottomNav from "./BottomNav";

const NoConnection = () => {
  return (
    <div className="min-h-screen bg-background pb-28 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        {/* Illustration */}
        <div className="relative mb-8">
          <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center">
              <WifiOff className="w-12 h-12 text-muted-foreground" />
            </div>
          </div>
          {/* Decorative dots */}
          <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-destructive/20" />
          <div className="absolute -bottom-1 -left-3 w-3 h-3 rounded-full bg-warning/30" />
          <div className="absolute top-1/2 -right-6 w-2 h-2 rounded-full bg-primary/20" />
        </div>

        <h2 className="text-xl font-bold text-foreground mb-2">You're Offline</h2>
        <p className="text-sm text-muted-foreground mb-6 max-w-xs leading-relaxed">
          Looks like the connection has drifted away. Reconnect to continue exploring this section.
        </p>

        <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-primary text-sm font-medium">
          <RefreshCw className="w-4 h-4 animate-spin" />
          Trying to reconnect…
        </div>

        <p className="text-xs text-muted-foreground mt-6">
          While you're offline, you can still access <span className="font-semibold text-foreground">Library</span> and <span className="font-semibold text-foreground">Downloads</span>.
        </p>
      </div>
      <BottomNav />
    </div>
  );
};

export default NoConnection;
