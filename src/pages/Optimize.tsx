import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { Header } from "@/components/Header";
import { LoadingScreen } from "@/components/LoadingScreen";
import { ResumeUploadCard } from "@/components/ResumeUploadCard";
import { JobDescriptionCard } from "@/components/JobDescriptionCard";
import { useResumeAnalysis } from "@/hooks/use-resume-analysis";
import { useFileUpload } from "@/hooks/use-file-upload";

const Optimize = () => {
  const {
    resume,
    jobDescription,
    isProcessing,
    currentStatus,
    progress,
    setResume,
    setJobDescription,
    analyze,
  } = useResumeAnalysis();

  const { handleFileUpload } = useFileUpload({
    onSuccess: (file) => setResume(file),
  });

  return (
    <div className="min-h-screen bg-background relative">
      {isProcessing && (
        <LoadingScreen currentStatus={currentStatus} progress={progress} />
      )}

      <Header />

      <main
        className={`container py-12 transition-opacity duration-300 ${
          isProcessing ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="max-w-4xl mx-auto space-y-8 animate-slide-up">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">Otimize seu Currículo</h1>
            <p className="text-muted-foreground text-lg">
              Faça upload do seu currículo e da descrição da vaga para começar
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <ResumeUploadCard resume={resume} onFileSelect={handleFileUpload} />
            <JobDescriptionCard
              jobDescription={jobDescription}
              onDescriptionChange={setJobDescription}
            />
          </div>

          <div className="flex justify-center">
            <Button
              size="lg"
              className="text-base px-8"
              onClick={analyze}
              disabled={isProcessing || !resume || !jobDescription.trim()}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  <span>Processando...</span>
                </>
              ) : (
                "Analisar e Otimizar"
              )}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Optimize;
