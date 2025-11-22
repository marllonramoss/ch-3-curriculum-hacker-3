import { CheckCircle2, AlertCircle, X, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { OriginalResumePreview } from "@/components/OriginalResumePreview";
import { formatResumeToText } from "@/lib/groq-service";
import type { OptimizedResume, ImprovementItem } from "@/types";

interface ComparisonViewProps {
  originalResumeText: string;
  optimizedResume: OptimizedResume | string;
  resumeFileBase64?: string;
  resumeFileName?: string;
  resumeFileType?: string;
  originalIssues: string[];
  optimizedImprovements: ImprovementItem[];
}

export const ComparisonView = ({
  originalResumeText,
  optimizedResume,
  resumeFileBase64,
  resumeFileName,
  resumeFileType,
  originalIssues,
  optimizedImprovements,
}: ComparisonViewProps) => {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Versão Original */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <X className="h-5 w-5 text-destructive" />
          <h2 className="text-2xl font-bold">Versão Original</h2>
        </div>

        <Card className="border-2 border-destructive/20">
          <CardContent className="pt-6">
            <div className="bg-gray-100 p-4 rounded-lg">
              <div className="bg-white shadow-lg rounded overflow-hidden" style={{ maxHeight: "600px", overflowY: "auto" }}>
                <OriginalResumePreview
                  fileBase64={resumeFileBase64}
                  fileName={resumeFileName}
                  fileType={resumeFileType}
                  resumeText={originalResumeText}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Pontos que Prejudicam
            </CardTitle>
            <CardDescription>
              Aspectos que reduzem suas chances com esta vaga
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {originalIssues.map((issue, index) => (
                <li key={index} className="flex gap-3 text-sm">
                  <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{issue}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Versão Otimizada */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <h2 className="text-2xl font-bold">Versão Otimizada</h2>
        </div>

        <Card className="border-2 border-success/20">
          <CardContent className="pt-6">
            <div className="bg-gray-100 p-4 rounded-lg">
              <div className="bg-white shadow-lg rounded overflow-hidden" style={{ maxHeight: "600px", overflowY: "auto" }}>
                {optimizedResume ? (
                  <div className="p-8 font-mono text-sm text-gray-900 whitespace-pre-wrap leading-relaxed">
                    {typeof optimizedResume === "string"
                      ? optimizedResume
                      : formatResumeToText(optimizedResume)}
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    <p>Nenhum currículo otimizado disponível</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-success/30 bg-success/5">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              Melhorias Implementadas
            </CardTitle>
            <CardDescription>
              Como essas mudanças aumentam suas chances
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {optimizedImprovements.map((item, index) => (
                <li key={index} className="space-y-1">
                  <div className="flex gap-2 items-start">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{item.improvement}</p>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <ArrowRight className="h-3 w-3" />
                        {item.relation}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

