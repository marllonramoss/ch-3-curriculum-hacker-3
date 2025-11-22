import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { extractTextFromPDF, analyzeResumeWithGROQ } from "@/lib/groq-service";
import { fileToBase64 } from "@/lib/file-utils";
import { STATUS_MESSAGES, TOTAL_LOADING_TIME, MESSAGE_INTERVAL } from "@/lib/constants";
import type { ResumeAnalysisState } from "@/types";

export const useResumeAnalysis = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<ResumeAnalysisState>({
    resume: null,
    jobDescription: "",
    isProcessing: false,
    currentStatus: "",
    progress: 0,
  });

  const setResume = useCallback((resume: File | null) => {
    setState(prev => ({ ...prev, resume }));
  }, []);

  const setJobDescription = useCallback((jobDescription: string) => {
    setState(prev => ({ ...prev, jobDescription }));
  }, []);

  const analyze = useCallback(async () => {
    if (!state.resume) {
      toast.error("Por favor, faça upload do seu currículo");
      return;
    }

    if (!state.jobDescription.trim()) {
      toast.error("Por favor, insira a descrição da vaga");
      return;
    }

    setState(prev => ({ ...prev, isProcessing: true }));

    try {
      if (!import.meta.env.VITE_GROQ_API_KEY) {
        toast.error("Chave API GROQ não configurada. Configure VITE_GROQ_API_KEY no arquivo .env");
        setState(prev => ({ ...prev, isProcessing: false }));
        return;
      }

      const resumeText = await extractTextFromPDF(state.resume);

      if (!resumeText.trim()) {
        setState(prev => ({ ...prev, isProcessing: false, currentStatus: "", progress: 0 }));
        toast.error("Não foi possível extrair texto do PDF. Verifique se o arquivo é válido.");
        return;
      }

      const resumeFileBase64 = await fileToBase64(state.resume);

      setState(prev => ({
        ...prev,
        currentStatus: STATUS_MESSAGES[0],
        progress: 0,
      }));

      const analysisPromise = analyzeResumeWithGROQ(resumeText, state.jobDescription);

      const progressSteps = TOTAL_LOADING_TIME / 50;
      const progressIncrement = 100 / progressSteps;
      let currentProgress = 0;

      const progressInterval = setInterval(() => {
        currentProgress += progressIncrement;
        if (currentProgress >= 100) {
          setState(prev => ({ ...prev, progress: 100 }));
          clearInterval(progressInterval);
        } else {
          setState(prev => ({ ...prev, progress: currentProgress }));
        }
      }, 50);

      let messageIndex = 0;
      setState(prev => ({ ...prev, currentStatus: STATUS_MESSAGES[0] }));

      const messageInterval = setInterval(() => {
        messageIndex++;
        if (messageIndex < STATUS_MESSAGES.length) {
          setState(prev => ({ ...prev, currentStatus: STATUS_MESSAGES[messageIndex] }));
        } else {
          clearInterval(messageInterval);
        }
      }, MESSAGE_INTERVAL);

      await new Promise(resolve => setTimeout(resolve, TOTAL_LOADING_TIME));

      clearInterval(progressInterval);
      clearInterval(messageInterval);

      const analysisResult = await analysisPromise;

      setState(prev => ({
        ...prev,
        progress: 100,
        currentStatus: "Currículo otimizado com sucesso!",
      }));

      await new Promise(resolve => setTimeout(resolve, 500));

      setState(prev => ({ ...prev, isProcessing: false }));

      navigate("/results", {
        state: {
          resume: state.resume.name,
          resumeFileBase64,
          resumeFileName: state.resume.name,
          resumeFileType: state.resume.type,
          jobDescription: state.jobDescription,
          originalResumeText: resumeText,
          optimizedResume: analysisResult.optimizedResume,
          score: analysisResult.score,
          originalScore: analysisResult.originalScore,
          improvement: analysisResult.improvement,
          scoreAnalysis: analysisResult.scoreAnalysis,
          keywords: analysisResult.keywords,
          suggestions: analysisResult.suggestions,
        },
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        isProcessing: false,
        currentStatus: "",
        progress: 0,
      }));
      const errorMessage = error instanceof Error ? error.message : "Erro ao processar. Tente novamente.";
      toast.error(errorMessage);
      console.error("Erro ao analisar:", error);
    }
  }, [state.resume, state.jobDescription, navigate]);

  return {
    ...state,
    setResume,
    setJobDescription,
    analyze,
  };
};

