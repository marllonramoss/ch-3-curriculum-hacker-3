export const STATUS_MESSAGES = [
  "Analisando requisitos da vaga",
  "Extraindo informações do seu currículo",
  "Criando currículo expert personalizado",
  "Garantindo semelhança perfeita com a vaga",
  "Otimizando palavras-chave para ATS",
  "Garantindo que vão te chamar",
  "Finalizando formatação profissional",
] as const;

export const TOTAL_LOADING_TIME = 8000; // 8 segundos fixos
export const MESSAGE_INTERVAL = TOTAL_LOADING_TIME / STATUS_MESSAGES.length;
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export const ANIMATION_CONFIG = {
  originalScoreSteps: 30,
  optimizedScoreSteps: 40,
  stepInterval: 30,
} as const;

