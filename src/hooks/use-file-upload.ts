import { useCallback } from "react";
import { toast } from "sonner";
import { validateFileSize, validateFileType } from "@/lib/file-utils";
import { MAX_FILE_SIZE } from "@/lib/constants";

interface UseFileUploadOptions {
  maxSize?: number;
  allowedTypes?: string[];
  onSuccess?: (file: File) => void;
  onError?: (error: string) => void;
}

export const useFileUpload = (options: UseFileUploadOptions = {}) => {
  const {
    maxSize = MAX_FILE_SIZE,
    allowedTypes = [".pdf", ".doc", ".docx"],
    onSuccess,
    onError,
  } = options;

  const handleFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!validateFileSize(file, maxSize)) {
        const errorMsg = `Arquivo muito grande. O tamanho máximo é ${maxSize / 1024 / 1024}MB.`;
        toast.error(errorMsg);
        onError?.(errorMsg);
        return;
      }

      if (!validateFileType(file, allowedTypes)) {
        const errorMsg = `Tipo de arquivo não permitido. Tipos permitidos: ${allowedTypes.join(", ")}`;
        toast.error(errorMsg);
        onError?.(errorMsg);
        return;
      }

      toast.success("Arquivo carregado com sucesso!");
      onSuccess?.(file);
    },
    [maxSize, allowedTypes, onSuccess, onError]
  );

  return { handleFileUpload };
};

