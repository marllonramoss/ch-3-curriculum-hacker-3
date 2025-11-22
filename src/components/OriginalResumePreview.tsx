import { useState, useEffect, useRef } from "react";
import * as pdfjsLib from "pdfjs-dist";
import { FileText, Loader2 } from "lucide-react";

// Configurar worker do PDF.js
if (typeof window !== "undefined") {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
}

interface OriginalResumePreviewProps {
  file?: File | null;
  fileBase64?: string;
  fileName?: string;
  fileType?: string;
  resumeText?: string;
}

interface PDFPageData {
  pageNum: number;
  page: any;
  viewport: any;
}

// Componente para renderizar uma página do PDF
const PDFPageRenderer = ({ pageData }: { pageData: PDFPageData }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRendering, setIsRendering] = useState(true);

  useEffect(() => {
    const renderPage = async () => {
      if (!canvasRef.current || !pageData.page) {
        setIsRendering(false);
        return;
      }

      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      if (!context) {
        setIsRendering(false);
        return;
      }

      try {
        canvas.height = pageData.viewport.height;
        canvas.width = pageData.viewport.width;

        const renderContext = {
          canvasContext: context,
          viewport: pageData.viewport,
        };

        await pageData.page.render(renderContext).promise;
        setIsRendering(false);
      } catch (err) {
        console.error(`Erro ao renderizar página ${pageData.pageNum}:`, err);
        setIsRendering(false);
      }
    };

    renderPage();
  }, [pageData]);

  return (
    <div className="space-y-2">
      <div className="text-xs text-muted-foreground font-medium">
        Página {pageData.pageNum}
      </div>
      <div className="bg-white rounded shadow-sm overflow-hidden border border-gray-200 relative">
        {isRendering && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50/50">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="w-full h-auto block"
          style={{ display: 'block' }}
        />
      </div>
    </div>
  );
};

export const OriginalResumePreview = ({ 
  file, 
  fileBase64, 
  fileName, 
  fileType,
  resumeText 
}: OriginalResumePreviewProps) => {
  const [pdfPages, setPdfPages] = useState<PDFPageData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPDF = async () => {
      let arrayBuffer: ArrayBuffer;

      // Tentar usar arquivo direto primeiro
      if (file && file.type === "application/pdf") {
        arrayBuffer = await file.arrayBuffer();
      } 
      // Se não tiver arquivo, tentar usar base64
      else if (fileBase64 && (fileType === "application/pdf" || fileName?.endsWith(".pdf"))) {
        // Converter base64 para ArrayBuffer
        const base64Data = fileBase64.split(',')[1] || fileBase64;
        const binaryString = atob(base64Data);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        arrayBuffer = bytes.buffer;
      } else {
        setPdfPages([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const pages: PDFPageData[] = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });
          
          pages.push({
            pageNum: i,
            page: page,
            viewport: viewport,
          });
        }

        setPdfPages(pages);
      } catch (err) {
        console.error("Erro ao carregar PDF:", err);
        setError("Erro ao carregar o PDF");
      } finally {
        setIsLoading(false);
      }
    };

    loadPDF();
  }, [file, fileBase64, fileName, fileType]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
          <p className="text-sm text-muted-foreground">Carregando PDF...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>{error}</p>
        {resumeText && (
          <div className="mt-6 text-left">
            <p className="text-sm font-medium mb-2">Conteúdo extraído:</p>
            <div className="whitespace-pre-wrap text-sm text-foreground leading-relaxed p-4 bg-surface-elevated rounded">
              {resumeText.substring(0, 2000)}
              {resumeText.length > 2000 && "..."}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Renderizar PDF visualmente
  if (pdfPages.length > 0) {
    return (
      <div className="space-y-4">
        {pdfPages.map((pageData) => (
          <PDFPageRenderer key={pageData.pageNum} pageData={pageData} />
        ))}
      </div>
    );
  }

  // Fallback para texto extraído
  if (resumeText) {
    return (
      <div className="whitespace-pre-wrap text-sm text-gray-900 leading-relaxed p-6">
        {resumeText.substring(0, 2000)}
        {resumeText.length > 2000 && "..."}
      </div>
    );
  }

  return (
    <div className="p-8 text-center text-muted-foreground">
      <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
      <p>Nenhum conteúdo disponível</p>
    </div>
  );
};
