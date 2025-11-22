import { STATUS_MESSAGES } from "@/lib/constants";

interface LoadingScreenProps {
  currentStatus: string;
  progress: number;
}

export const LoadingScreen = ({ currentStatus, progress }: LoadingScreenProps) => {
  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center animate-fade-in">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5"></div>

      <div className="relative z-10 max-w-lg w-full mx-4">
        <div className="flex flex-col items-center gap-8">
          <div className="relative">
            <div className="absolute inset-0 blur-2xl bg-primary/30 rounded-full animate-pulse"></div>
            <div className="relative">
              <div className="h-20 w-20 border-2 border-primary/20 rounded-full"></div>
              <div className="absolute inset-0 h-20 w-20 border-2 border-transparent border-t-primary rounded-full animate-spin"></div>
            </div>
          </div>

          <div className="text-center space-y-6 w-full">
            <div className="space-y-2">
              <p className="text-2xl font-light text-foreground tracking-tight transition-all duration-500">
                {currentStatus || STATUS_MESSAGES[0]}
              </p>
              <div className="flex items-center justify-center gap-1.5">
                {STATUS_MESSAGES.map((msg, index) => {
                  const currentIndex = STATUS_MESSAGES.findIndex(m => m === currentStatus);
                  const isActive = currentIndex >= 0 && index <= currentIndex;
                  return (
                    <div
                      key={index}
                      className={`h-1 rounded-full transition-all duration-500 ${
                        isActive
                          ? 'bg-primary w-3'
                          : 'bg-muted-foreground/20 w-1'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="w-full space-y-2">
              <div className="w-full h-1 bg-border/20 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-primary via-primary to-primary/80 rounded-full transition-all duration-300 ease-out relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                  <div className="absolute right-0 top-0 h-full w-8 bg-primary blur-md opacity-50"></div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground/60 font-light">
                {Math.round(progress)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

