import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { AnalysisResult, ImprovementItem } from "@/types";

export const useResultsAnalysis = () => {
  const location = useLocation();
  const {
    resume,
    resumeFileBase64,
    resumeFileName,
    resumeFileType,
    jobDescription,
    originalResumeText,
    optimizedResume,
    score,
    originalScore,
    improvement,
    scoreAnalysis,
    keywords,
    suggestions,
  } = location.state || {};

  const [originalIssues, setOriginalIssues] = useState<string[]>([]);
  const [optimizedImprovements, setOptimizedImprovements] = useState<ImprovementItem[]>([]);

  useEffect(() => {
    if (originalResumeText && jobDescription && keywords?.length > 0) {
      const missingKeywords = keywords
        .filter((kw: { word: string; present: boolean }) => !kw.present)
        .map((kw: { word: string; present: boolean }) => kw.word);

      const issues: string[] = [];

      if (missingKeywords.length > 0) {
        issues.push(
          `Faltam palavras-chave importantes: ${missingKeywords.slice(0, 5).join(", ")}`
        );
      }

      if (
        originalResumeText.toLowerCase().includes("profissional") &&
        !originalResumeText
          .toLowerCase()
          .includes(jobDescription.toLowerCase().substring(0, 20))
      ) {
        issues.push("Resumo profissional muito genérico, não menciona requisitos da vaga");
      }

      const skillsSection = originalResumeText
        .toLowerCase()
        .match(/(habilidades|skills|competências)/);
      if (!skillsSection) {
        issues.push("Seção de habilidades não está clara ou destacada");
      }

      const hasNumbers = /\d+/.test(originalResumeText);
      if (!hasNumbers) {
        issues.push("Faltam resultados quantificados e métricas de impacto");
      }

      const jobKeywords = jobDescription
        .toLowerCase()
        .split(/\s+/)
        .filter((w: string) => w.length > 4);
      const resumeLower = originalResumeText.toLowerCase();
      const missingJobKeywords = jobKeywords
        .filter((kw: string) => !resumeLower.includes(kw))
        .slice(0, 3);

      if (missingJobKeywords.length > 0) {
        issues.push(
          `Não menciona termos específicos da vaga: ${missingJobKeywords.join(", ")}`
        );
      }

      setOriginalIssues(issues.length > 0 ? issues : ["Currículo básico, mas pode ser melhorado"]);
    }
  }, [originalResumeText, jobDescription, keywords]);

  useEffect(() => {
    if (optimizedResume && jobDescription) {
      const improvements: ImprovementItem[] = [];

      const presentKeywords = keywords
        ?.filter((kw: { word: string; present: boolean }) => kw.present)
        .map((kw: { word: string; present: boolean }) => kw.word) || [];

      if (presentKeywords.length > 0) {
        improvements.push({
          improvement: `Inclui ${presentKeywords.length} palavras-chave essenciais da vaga`,
          relation: `Aumenta a compatibilidade com sistemas ATS que filtram por: ${presentKeywords.slice(0, 3).join(", ")}`,
        });
      }

      if (typeof optimizedResume === "object" && optimizedResume.title) {
        const jobTitle = jobDescription.toLowerCase();
        if (jobTitle.includes(optimizedResume.title.toLowerCase().substring(0, 10))) {
          improvements.push({
            improvement: "Título profissional alinhado com a vaga",
            relation: "Recrutadores identificam imediatamente o fit para a posição",
          });
        }
      }

      if (typeof optimizedResume === "object" && optimizedResume.summary) {
        improvements.push({
          improvement: "Resumo profissional personalizado para a vaga",
          relation: "Conecta diretamente suas experiências com os requisitos do cargo",
        });
      }

      if (typeof optimizedResume === "object" && optimizedResume.experience) {
        improvements.push({
          improvement: "Descrições de experiência reescritas para destacar relevância",
          relation: "Destaque de responsabilidades e resultados que se alinham com a vaga",
        });
      }

      if (typeof optimizedResume === "object" && optimizedResume.skills) {
        improvements.push({
          improvement: "Habilidades técnicas priorizadas e organizadas",
          relation: "Tecnologias mencionadas na vaga aparecem em destaque",
        });
      }

      setOptimizedImprovements(
        improvements.length > 0
          ? improvements
          : [
              {
                improvement: "Currículo otimizado para a vaga",
                relation: "Maior compatibilidade com sistemas ATS",
              },
            ]
      );
    }
  }, [optimizedResume, jobDescription, keywords]);

  return {
    resume,
    resumeFileBase64,
    resumeFileName,
    resumeFileType,
    jobDescription,
    originalResumeText: originalResumeText || "",
    optimizedResume: optimizedResume || "",
    score: score ?? 0,
    originalScore: originalScore ?? 0,
    improvement: improvement ?? 0,
    scoreAnalysis: scoreAnalysis || "",
    keywords: keywords || [],
    suggestions: suggestions || [],
    originalIssues,
    optimizedImprovements,
  };
};

