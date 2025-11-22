import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ScoreCardProps {
  originalScore: number;
  optimizedScore: number;
  improvement: number;
  scoreAnalysis: string;
}

export const ScoreCard = ({
  originalScore,
  optimizedScore,
  improvement,
  scoreAnalysis,
}: ScoreCardProps) => {
  const getAlignmentStatus = (score: number) => {
    if (score >= 80) return { text: "Excelente alinhamento com a vaga", color: "bg-success" };
    if (score >= 70) return { text: "Bom alinhamento com a vaga", color: "bg-success" };
    if (score >= 50) return { text: "Alinhamento moderado com a vaga", color: "bg-primary" };
    return { text: "Alinhamento baixo - veja as melhorias abaixo", color: "bg-destructive" };
  };

  const alignment = getAlignmentStatus(optimizedScore);

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Score de Compatibilidade
        </CardTitle>
        <CardDescription>
          Análise baseada em palavras-chave e requisitos da vaga
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Versão Original</span>
              <span className="text-2xl font-bold text-destructive">{originalScore}%</span>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-destructive transition-all duration-500 ease-out"
                style={{ width: `${originalScore}%` }}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Versão Otimizada</span>
              <span className="text-2xl font-bold text-success">{optimizedScore}%</span>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-success transition-all duration-500 ease-out"
                style={{ width: `${optimizedScore}%` }}
              />
            </div>
          </div>
        </div>

        {improvement > 0 && (
          <div className="bg-success/10 border border-success/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <span className="font-bold text-success text-lg">
                +{improvement} pontos de melhoria
              </span>
            </div>
            <p className="text-sm text-foreground">
              Seu currículo melhorou de {originalScore}% para {optimizedScore}% de compatibilidade com a vaga.
            </p>
          </div>
        )}

        {scoreAnalysis && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-foreground leading-relaxed">{scoreAnalysis}</p>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm">
          <div className={`h-2 w-2 rounded-full ${alignment.color}`}></div>
          <span className="text-muted-foreground">{alignment.text}</span>
        </div>
      </CardContent>
    </Card>
  );
};

