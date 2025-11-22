import { Link as LinkIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface JobDescriptionCardProps {
  jobDescription: string;
  onDescriptionChange: (value: string) => void;
}

export const JobDescriptionCard = ({ jobDescription, onDescriptionChange }: JobDescriptionCardProps) => {
  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LinkIcon className="h-5 w-5 text-primary" />
          Descrição da Vaga
        </CardTitle>
        <CardDescription>
          Cole a descrição completa da vaga
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="Cole aqui a descrição completa da vaga..."
          className="min-h-[200px] resize-none"
          value={jobDescription}
          onChange={(e) => onDescriptionChange(e.target.value)}
        />
      </CardContent>
    </Card>
  );
};

