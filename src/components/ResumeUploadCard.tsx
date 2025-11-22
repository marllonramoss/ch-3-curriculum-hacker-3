import { Upload, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ResumeUploadCardProps {
  resume: File | null;
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ResumeUploadCard = ({ resume, onFileSelect }: ResumeUploadCardProps) => {
  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Seu Currículo
        </CardTitle>
        <CardDescription>
          Faça upload do seu currículo em PDF ou DOCX
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <input
              type="file"
              id="resume-upload"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={onFileSelect}
            />
            <label htmlFor="resume-upload" className="cursor-pointer">
              <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm font-medium">
                {resume ? resume.name : "Clique para fazer upload"}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                PDF ou DOCX (máx. 5MB)
              </p>
            </label>
          </div>
          {resume && (
            <div className="flex items-center gap-2 p-3 bg-success/10 text-success rounded-lg">
              <FileText className="h-4 w-4" />
              <span className="text-sm font-medium">{resume.name}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

