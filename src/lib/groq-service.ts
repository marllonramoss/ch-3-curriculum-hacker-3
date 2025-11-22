import Groq from "groq-sdk";
import * as pdfjsLib from "pdfjs-dist";
import jsPDF from "jspdf";
import type { OptimizedResume, AnalysisResult } from "@/types";

// Configurar worker do PDF.js
// Usando unpkg CDN que é mais confiável e tem a versão correta
if (typeof window !== "undefined") {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
}

// Inicializar cliente GROQ
const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY || "",
  dangerouslyAllowBrowser: true, // Necessário para executar no navegador
});

/**
 * Extrai texto de um arquivo PDF
 */
export const extractTextFromPDF = async (file: File): Promise<string> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";

    // Extrair texto de todas as páginas
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(" ");
      fullText += pageText + "\n";
    }

    return fullText.trim();
  } catch (error) {
    console.error("Erro ao extrair texto do PDF:", error);
    throw new Error("Não foi possível extrair o texto do PDF. Verifique se o arquivo é válido.");
  }
};

/**
 * Analisa o currículo e a descrição da vaga usando GROQ
 */
export type { OptimizedResume } from "@/types";

/**
 * Agente 1: Analisa e entende a vaga perfeitamente
 */
const analyzeJobDescription = async (jobDescription: string): Promise<{
  requirements: string[];
  keywords: string[];
  mustHave: string[];
  niceToHave: string[];
  jobTitle: string;
  summary: string;
}> => {
  const prompt = `Você é um especialista em análise de vagas de emprego. Sua tarefa é analisar profundamente a descrição da vaga e extrair TODOS os requisitos, habilidades e características necessárias.

DESCRIÇÃO DA VAGA:
${jobDescription}

Analise e retorne APENAS JSON válido com:
{
  "requirements": ["lista de todos os requisitos técnicos e não técnicos"],
  "keywords": ["palavras-chave importantes da vaga"],
  "mustHave": ["requisitos obrigatórios que são essenciais"],
  "niceToHave": ["requisitos desejáveis mas não obrigatórios"],
  "jobTitle": "título exato da vaga",
  "summary": "resumo do que a vaga busca em um candidato"
}`;

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "Você é um analista de vagas especializado. Responda APENAS com JSON válido, sem markdown.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.3,
    max_tokens: 2000,
    response_format: { type: "json_object" },
  });

  const responseText = completion.choices[0]?.message?.content || "{}";
  const cleanedResponse = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(cleanedResponse);
};

/**
 * Agente 2: Analisa e entende o currículo do candidato
 */
const analyzeResume = async (resumeText: string): Promise<{
  name: string;
  currentTitle: string;
  contact: {
    email: string;
    phone: string;
    linkedin?: string;
    location?: string;
  };
  experiences: Array<{
    company: string;
    position: string;
    period: string;
    description: string;
    achievements?: string[];
  }>;
  education: Array<{
    institution: string;
    degree: string;
    period: string;
  }>;
  skills: string[];
  languages?: string[];
  certifications?: string[];
  strengths: string[];
  relevantExperience: string;
}> => {
  const prompt = `Você é um especialista em análise de currículos. Sua tarefa é extrair e estruturar TODAS as informações do currículo do candidato.

CURRÍCULO DO CANDIDATO:
${resumeText}

Extraia e retorne APENAS JSON válido com:
{
  "name": "nome completo",
  "currentTitle": "título/cargo atual",
  "contact": {
    "email": "email",
    "phone": "telefone",
    "linkedin": "linkedin se houver",
    "location": "localização se houver"
  },
  "experiences": [{"company": "empresa", "position": "cargo", "period": "período", "description": "descrição", "achievements": ["conquistas"]}],
  "education": [{"institution": "instituição", "degree": "grau", "period": "período"}],
  "skills": ["lista de habilidades"],
  "languages": ["idiomas se houver"],
  "certifications": ["certificações se houver"],
  "strengths": ["principais pontos fortes do candidato"],
  "relevantExperience": "resumo das experiências mais relevantes"
}`;

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "Você é um analista de currículos especializado. Responda APENAS com JSON válido, sem markdown.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.3,
    max_tokens: 3000,
    response_format: { type: "json_object" },
  });

  const responseText = completion.choices[0]?.message?.content || "{}";
  const cleanedResponse = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(cleanedResponse);
};

/**
 * Agente 4: Calcula scores de compatibilidade (antes e depois)
 */
const calculateScores = async (
  jobAnalysis: Awaited<ReturnType<typeof analyzeJobDescription>>,
  resumeAnalysis: Awaited<ReturnType<typeof analyzeResume>>,
  optimizedResume: OptimizedResume
): Promise<{
  originalScore: number;
  optimizedScore: number;
  improvement: number;
  analysis: string;
}> => {
  const prompt = `Você é um especialista em análise de compatibilidade de currículos com vagas. Analise o currículo ORIGINAL e o OTIMIZADO em relação à vaga e calcule scores precisos.

ANÁLISE DA VAGA:
- Título: ${jobAnalysis.jobTitle}
- Requisitos obrigatórios: ${jobAnalysis.mustHave.join(", ")}
- Requisitos desejáveis: ${jobAnalysis.niceToHave.join(", ")}
- Palavras-chave: ${jobAnalysis.keywords.join(", ")}

CURRÍCULO ORIGINAL:
- Título: ${resumeAnalysis.currentTitle}
- Habilidades: ${resumeAnalysis.skills.join(", ")}
- Experiências: ${resumeAnalysis.relevantExperience}

CURRÍCULO OTIMIZADO:
- Título: ${optimizedResume.title}
- Habilidades: ${optimizedResume.skills.join(", ")}
- Resumo: ${optimizedResume.summary.substring(0, 300)}

Calcule:
1. Score original (0-100): baseado em quantos requisitos obrigatórios e palavras-chave estão presentes no currículo original
2. Score otimizado (0-100): baseado em quantos requisitos obrigatórios e palavras-chave estão presentes no currículo otimizado
3. Melhoria: diferença entre os scores
4. Análise: texto explicando o quanto melhorou e o quanto está alinhado com a vaga

Retorne APENAS JSON válido:
{
  "originalScore": 45,
  "optimizedScore": 87,
  "improvement": 42,
  "analysis": "Seu currículo melhorou significativamente. O score original de 45% aumentou para 87%, uma melhoria de 42 pontos percentuais. O currículo otimizado agora está muito bem alinhado com a vaga, incluindo todas as palavras-chave essenciais e requisitos obrigatórios."
}`;

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "Você é um analista de compatibilidade de currículos. Responda APENAS com JSON válido, sem markdown.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.3,
    max_tokens: 1000,
    response_format: { type: "json_object" },
  });

  const responseText = completion.choices[0]?.message?.content || "{}";
  const cleanedResponse = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(cleanedResponse);
};

/**
 * Agente 3: Cria o currículo perfeito baseado nas análises dos dois agentes anteriores
 */
const createOptimizedResume = async (
  jobAnalysis: Awaited<ReturnType<typeof analyzeJobDescription>>,
  resumeAnalysis: Awaited<ReturnType<typeof analyzeResume>>
): Promise<OptimizedResume> => {
  const prompt = `Você é um especialista em criação de currículos ALTAMENTE OTIMIZADOS. Sua tarefa é CRIAR um currículo IDEAL para esta vaga específica, adaptando agressivamente a experiência real do candidato para parecer PERFEITO para a vaga, mas SEM mentir explicitamente.

ANÁLISE DA VAGA:
- Título: ${jobAnalysis.jobTitle}
- Resumo do que busca: ${jobAnalysis.summary}
- Requisitos obrigatórios: ${jobAnalysis.mustHave.join(", ")}
- Requisitos desejáveis: ${jobAnalysis.niceToHave.join(", ")}
- Palavras-chave: ${jobAnalysis.keywords.join(", ")}

ANÁLISE DO CURRÍCULO DO CANDIDATO:
- Nome: ${resumeAnalysis.name}
- Título atual: ${resumeAnalysis.currentTitle}
- Contato: ${JSON.stringify(resumeAnalysis.contact)}
- Experiências: ${JSON.stringify(resumeAnalysis.experiences)}
- Educação: ${JSON.stringify(resumeAnalysis.education)}
- Habilidades: ${resumeAnalysis.skills.join(", ")}
- Pontos fortes: ${resumeAnalysis.strengths.join(", ")}

ESTRATÉGIA DE OTIMIZAÇÃO AGRESSIVA (SEM MENTIR):
1. TÍTULO: Adapte o título para ser EXATAMENTE o que a vaga busca, mesmo que o candidato tenha um título diferente. Use sinônimos e variações que sejam verdadeiras.

2. RESUMO: Crie um resumo que faça o candidato parecer o CANDIDATO IDEAL. Conecte cada experiência dele com os requisitos da vaga usando as palavras-chave exatas. Seja estratégico e persuasivo.

3. EXPERIÊNCIAS: Para cada experiência:
   - REESCREVA as descrições focando APENAS nos aspectos que se relacionam com a vaga
   - Use terminologia e palavras-chave da vaga
   - Destaque responsabilidades que, mesmo que não fossem o foco principal, se relacionam com a vaga
   - Reformule conquistas para parecerem mais relevantes à vaga
   - Se a experiência tiver alguma conexão remota com a vaga, destaque essa conexão de forma estratégica
   - Use linguagem que faça parecer que o candidato já fez exatamente o que a vaga pede

4. HABILIDADES: 
   - Priorize habilidades que aparecem na vaga
   - Se o candidato tem habilidades relacionadas (mesmo que não idênticas), inclua-as
   - Use os termos EXATOS da vaga
   - Organize para que as habilidades mais relevantes apareçam primeiro

5. CAMUFLAGEM INTELIGENTE:
   - Se o candidato não tem experiência direta, destaque experiências relacionadas como se fossem altamente relevantes
   - Reformule descrições para usar a mesma linguagem da vaga
   - Conecte pontos que parecem não relacionados, mas que podem ser interpretados como relevantes
   - Faça transferências de habilidades de forma estratégica

REGRAS ABSOLUTAS (NUNCA FAÇA):
- NÃO invente empresas, cargos ou períodos que não existem
- NÃO invente qualificações, certificações ou formações que não existem
- NÃO mude nomes de empresas ou instituições
- NÃO altere períodos de trabalho ou estudo
- NÃO invente resultados ou conquistas falsas

O QUE VOCÊ PODE FAZER:
- Reformular descrições para destacar relevância
- Adaptar títulos e terminologia
- Reorganizar e priorizar informações
- Conectar experiências existentes com a vaga de forma estratégica
- Usar sinônimos e variações de habilidades que sejam verdadeiras
- Destacar aspectos que existem mas não eram o foco principal

Retorne APENAS JSON válido com a estrutura:
{
  "name": "nome do candidato",
  "title": "título profissional que seja EXATAMENTE o que a vaga busca (adaptado mas verdadeiro)",
  "contact": {"email": "...", "phone": "...", "linkedin": "...", "location": "..."},
  "summary": "resumo de 2-3 parágrafos que faça o candidato parecer o CANDIDATO IDEAL, usando todas as palavras-chave da vaga e conectando cada experiência com os requisitos",
  "experience": [{"company": "MESMA empresa (não mude)", "position": "pode adaptar o título se for relacionado", "period": "MESMO período (não mude)", "description": "reescrita AGRESSIVAMENTE focando apenas no que se relaciona com a vaga, usando terminologia da vaga", "achievements": ["conquistas reformuladas para parecerem mais relevantes"]}],
  "education": [{"institution": "MESMA instituição", "degree": "pode adaptar descrição se relacionado", "period": "MESMO período"}],
  "skills": ["habilidades priorizadas e usando termos EXATOS da vaga"],
  "languages": ["idiomas se houver"],
  "certifications": ["certificações se houver"]
}`;

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "Você é um especialista em criar currículos ALTAMENTE OTIMIZADOS que fazem candidatos parecerem ideais para vagas específicas. Você adapta agressivamente experiências reais sem inventar informações falsas. Responda APENAS com JSON válido, sem markdown.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.8,
    max_tokens: 6000,
    response_format: { type: "json_object" },
  });

  const responseText = completion.choices[0]?.message?.content || "{}";
  const cleanedResponse = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  const result = JSON.parse(cleanedResponse);
  
  return result as OptimizedResume;
};

/**
 * Função principal que orquestra os 3 agentes
 */
export const analyzeResumeWithGROQ = async (
  resumeText: string,
  jobDescription: string
): Promise<AnalysisResult> => {
  try {

    // Agente 1: Analisa a vaga
    console.log("🔍 Agente 1: Analisando a vaga...");
    const jobAnalysis = await analyzeJobDescription(jobDescription);

    // Agente 2: Analisa o currículo
    console.log("📄 Agente 2: Analisando o currículo do candidato...");
    const resumeAnalysis = await analyzeResume(resumeText);

    // Agente 3: Cria o currículo otimizado baseado nas análises
    console.log("✨ Agente 3: Criando currículo otimizado...");
    const optimizedResume = await createOptimizedResume(jobAnalysis, resumeAnalysis);

    // Agente 4: Calcula scores (antes e depois)
    console.log("📊 Agente 4: Calculando scores de compatibilidade...");
    const scores = await calculateScores(jobAnalysis, resumeAnalysis, optimizedResume);

    // Calcular keywords baseado na análise
    const keywords = jobAnalysis.keywords.map((keyword) => ({
      word: keyword,
      present: typeof optimizedResume === "object" 
        ? optimizedResume.skills.some(
            (skill) => skill.toLowerCase().includes(keyword.toLowerCase()) ||
            keyword.toLowerCase().includes(skill.toLowerCase())
          ) || optimizedResume.summary.toLowerCase().includes(keyword.toLowerCase())
        : false,
    }));

    // Gerar sugestões baseadas na comparação
    const suggestions: string[] = [];
    const missingMustHave = jobAnalysis.mustHave.filter(
      (req) => typeof optimizedResume === "object" 
        ? !optimizedResume.skills.some((skill) =>
            skill.toLowerCase().includes(req.toLowerCase())
          )
        : true
    );
    
    if (missingMustHave.length > 0) {
      suggestions.push(
        `Destaque mais as seguintes habilidades essenciais: ${missingMustHave.join(", ")}`
      );
    }

    if (typeof optimizedResume === "object" && optimizedResume.skills.length < jobAnalysis.requirements.length) {
      suggestions.push(
        "Considere adicionar mais habilidades técnicas relevantes mencionadas na vaga"
      );
    }

    return {
      optimizedResume,
      score: scores.optimizedScore,
      originalScore: scores.originalScore,
      improvement: scores.improvement,
      scoreAnalysis: scores.analysis,
      keywords,
      suggestions: suggestions.length > 0 ? suggestions : ["Currículo bem alinhado com a vaga!"],
    };
  } catch (error) {
    console.error("Erro ao analisar com GROQ:", error);
    throw new Error("Erro ao processar com IA. Verifique sua chave API ou tente novamente.");
  }
};

/**
 * Formata currículo estruturado para texto
 */
export const formatResumeToText = (resume: OptimizedResume): string => {
  let text = `${resume.name}\n${resume.title}\n\n`;
  
  // Contato
  text += `${resume.contact.email} | ${resume.contact.phone}`;
  if (resume.contact.linkedin) text += ` | ${resume.contact.linkedin}`;
  if (resume.contact.location) text += ` | ${resume.contact.location}`;
  text += "\n\n";
  
  // Resumo
  text += "RESUMO PROFISSIONAL\n";
  text += `${resume.summary}\n\n`;
  
  // Experiência
  if (resume.experience && resume.experience.length > 0) {
    text += "EXPERIÊNCIA PROFISSIONAL\n";
    resume.experience.forEach(exp => {
      text += `${exp.position} - ${exp.company} (${exp.period})\n`;
      text += `${exp.description}\n`;
      if (exp.achievements) {
        exp.achievements.forEach(ach => text += `• ${ach}\n`);
      }
      text += "\n";
    });
  }
  
  // Educação
  if (resume.education && resume.education.length > 0) {
    text += "FORMAÇÃO ACADÊMICA\n";
    resume.education.forEach(edu => {
      text += `${edu.degree} - ${edu.institution} (${edu.period})\n`;
    });
    text += "\n";
  }
  
  // Habilidades
  if (resume.skills && resume.skills.length > 0) {
    text += "HABILIDADES TÉCNICAS\n";
    text += resume.skills.join(", ") + "\n\n";
  }
  
  // Idiomas
  if (resume.languages && resume.languages.length > 0) {
    text += "IDIOMAS\n";
    resume.languages.forEach(lang => text += `• ${lang}\n`);
    text += "\n";
  }
  
  // Certificações
  if (resume.certifications && resume.certifications.length > 0) {
    text += "CERTIFICAÇÕES\n";
    resume.certifications.forEach(cert => text += `• ${cert}\n`);
  }
  
  return text;
};

/**
 * Gera um PDF a partir do texto do currículo otimizado
 */
export const generatePDFFromText = (text: string | OptimizedResume, filename: string = "curriculo-otimizado.pdf"): void => {
  // Se for objeto estruturado, converter para texto primeiro
  const resumeText = typeof text === "string" ? text : formatResumeToText(text);
  
  try {
    const doc = new jsPDF();
    const lines = resumeText.split("\n");
    let yPosition = 20;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 20;
    const lineHeight = 7;

    doc.setFontSize(12);

    lines.forEach((line) => {
      // Quebra de linha se necessário
      if (yPosition > pageHeight - margin) {
        doc.addPage();
        yPosition = margin;
      }

      // Processa linhas vazias
      if (line.trim() === "") {
        yPosition += lineHeight / 2;
        return;
      }

      // Detecta títulos (linhas curtas e em maiúsculas ou com formatação especial)
      const isTitle = line.length < 50 && (line === line.toUpperCase() || line.startsWith("#"));
      
      if (isTitle) {
        doc.setFontSize(14);
        doc.setFont(undefined, "bold");
        yPosition += 5;
      } else {
        doc.setFontSize(11);
        doc.setFont(undefined, "normal");
      }

      // Quebra texto longo em múltiplas linhas
      const splitLines = doc.splitTextToSize(line.trim(), 170);
      splitLines.forEach((splitLine: string) => {
        if (yPosition > pageHeight - margin) {
          doc.addPage();
          yPosition = margin;
        }
        doc.text(splitLine, margin, yPosition);
        yPosition += lineHeight;
      });

      if (isTitle) {
        yPosition += 2; // Espaço extra após títulos
      }
    });

    doc.save(filename);
  } catch (error) {
    console.error("Erro ao gerar PDF:", error);
    throw new Error("Erro ao gerar o PDF. Tente novamente.");
  }
};

