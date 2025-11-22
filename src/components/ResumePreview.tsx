import { OptimizedResume } from "@/lib/groq-service";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

interface ResumePreviewProps {
  resume: OptimizedResume | string;
}

export const ResumePreview = ({ resume }: ResumePreviewProps) => {
  // Se for string (formato antigo), renderiza como texto simples
  if (typeof resume === "string") {
    return (
      <div className="whitespace-pre-wrap text-sm text-foreground leading-relaxed">
        {resume}
      </div>
    );
  }

  // Renderiza currículo estruturado
  const { name, title, contact, summary, experience, education, skills, languages, certifications } = resume;

  return (
    <div className="bg-white text-gray-900 p-8 rounded-lg shadow-lg max-w-4xl mx-auto" style={{ minHeight: "800px" }}>
      {/* Header */}
      <div className="text-center border-b-2 border-gray-300 pb-6 mb-6">
        <h1 className="text-3xl font-bold mb-2">{name}</h1>
        <p className="text-xl text-gray-700 mb-4">{title}</p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Mail className="h-4 w-4" />
            <span>{contact.email}</span>
          </div>
          <div className="flex items-center gap-1">
            <Phone className="h-4 w-4" />
            <span>{contact.phone}</span>
          </div>
          {contact.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin className="h-4 w-4" />
              <span>{contact.linkedin}</span>
            </div>
          )}
          {contact.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{contact.location}</span>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      <section className="mb-6">
        <h2 className="text-xl font-bold uppercase border-b-2 border-gray-300 pb-2 mb-3">
          Resumo Profissional
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-line">
          {summary}
        </p>
      </section>

      {/* Experience */}
      {experience && experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold uppercase border-b-2 border-gray-300 pb-2 mb-3">
            Experiência Profissional
          </h2>
          <div className="space-y-4">
            {experience.map((exp, index) => (
              <div key={index} className="mb-4">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-lg">{exp.position}</h3>
                    <p className="text-gray-700 font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-600">{exp.period}</span>
                </div>
                <p className="text-sm text-gray-700 mb-2">{exp.description}</p>
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-inside text-sm text-gray-700 ml-4">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold uppercase border-b-2 border-gray-300 pb-2 mb-3">
            Formação Acadêmica
          </h2>
          <div className="space-y-3">
            {education.map((edu, index) => (
              <div key={index} className="flex justify-between">
                <div>
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="text-gray-700">{edu.institution}</p>
                </div>
                <span className="text-sm text-gray-600">{edu.period}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold uppercase border-b-2 border-gray-300 pb-2 mb-3">
            Habilidades Técnicas
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="bg-gray-100 px-3 py-1 rounded text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {languages && languages.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold uppercase border-b-2 border-gray-300 pb-2 mb-3">
            Idiomas
          </h2>
          <ul className="list-disc list-inside text-sm text-gray-700">
            {languages.map((lang, index) => (
              <li key={index}>{lang}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold uppercase border-b-2 border-gray-300 pb-2 mb-3">
            Certificações
          </h2>
          <ul className="list-disc list-inside text-sm text-gray-700">
            {certifications.map((cert, index) => (
              <li key={index}>{cert}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

