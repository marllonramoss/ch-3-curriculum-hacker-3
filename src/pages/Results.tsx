import { useNavigate } from "react-router-dom";
import { Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { toast } from "sonner";
import { generatePDFFromText } from "@/lib/groq-service";
import { ScoreCard } from "@/components/ScoreCard";
import { ComparisonView } from "@/components/ComparisonView";
import { useResultsAnalysis } from "@/hooks/use-results-analysis";
import { useScoreAnimation } from "@/hooks/use-score-animation";

const Results = () => {
  const navigate = useNavigate();
  const {
    resume,
    resumeFileBase64,
    resumeFileName,
    resumeFileType,
    originalResumeText,
    optimizedResume,
    score,
    originalScore,
    improvement,
    scoreAnalysis,
    originalIssues,
    optimizedImprovements,
  } = useResultsAnalysis();

  const { animatedScore, animatedOriginalScore } = useScoreAnimation({
    originalScore,
    optimizedScore: score,
  });

  const handleDownload = () => {
    if (!optimizedResume) {
      toast.error("Currículo otimizado não disponível");
      return;
    }

    try {
      const filename = resume
        ? `curriculo-otimizado-${resume.replace(/\.[^/.]+$/, "")}.pdf`
        : "curriculo-otimizado.pdf";

      generatePDFFromText(optimizedResume, filename);
      toast.success("Currículo otimizado baixado com sucesso!");
    } catch (error) {
      toast.error("Erro ao gerar PDF. Tente novamente.");
      console.error("Erro ao baixar:", error);
    }
  };

  if (!resume) {
    navigate("/optimize");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-12">
        <div className="max-w-7xl mx-auto space-y-8 animate-slide-up">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => navigate("/optimize")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Baixar Currículo Otimizado
            </Button>
          </div>

          <ScoreCard
            originalScore={animatedOriginalScore}
            optimizedScore={animatedScore}
            improvement={improvement}
            scoreAnalysis={scoreAnalysis}
          />

          <ComparisonView
            originalResumeText={originalResumeText}
            optimizedResume={optimizedResume}
            resumeFileBase64={resumeFileBase64}
            resumeFileName={resumeFileName}
            resumeFileType={resumeFileType}
            originalIssues={originalIssues}
            optimizedImprovements={optimizedImprovements}
          />
        </div>
      </main>
    </div>
  );
};

export default Results;
