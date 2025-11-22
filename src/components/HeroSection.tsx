import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="container flex flex-col items-center justify-center py-12 text-center animate-fade-in px-4 md:px-6 lg:px-8">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center rounded-full border border-foreground/20 bg-foreground/5 px-5 py-2 text-sm font-medium text-foreground/70 backdrop-blur-sm">
          <span className="mr-2 text-lg">🚀</span>
          CH-3: Curriculum Hacker 3
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
          Garanta{" "}
          <span className="inline-block text-primary">
            3x mais
          </span>
          {" "}respostas
        </h1>

        <p className="text-xl text-foreground/70 max-w-2xl mx-auto font-medium">
          O currículo <span className="text-foreground font-bold">CH-3</span> garante que você receba resposta dos recrutadores. 
          <span className="text-foreground font-bold"> Candidatos com currículo CH-3 recebem 3x mais respostas e garantem entrevistas.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-base">
            <Link to="/optimize">
              Começar agora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative flex flex-col items-center gap-4 p-8 rounded-2xl bg-gradient-to-br from-surface-elevated via-surface-elevated to-surface-elevated/50 border border-border/50 hover:border-foreground/30 transition-all duration-300 hover:shadow-2xl hover:shadow-foreground/5 hover:-translate-y-2 overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}
            >
              {/* Background gradient effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-foreground/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-foreground/10 to-foreground/5 group-hover:from-foreground/15 group-hover:to-foreground/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg shadow-foreground/10">
                <feature.icon className="h-7 w-7 text-foreground/80 group-hover:text-foreground group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="relative font-bold text-lg text-foreground group-hover:text-foreground transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="relative text-sm text-muted-foreground text-center leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                {feature.description}
              </p>
              
              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const features = [
  {
    icon: CheckCircle2,
    title: "Garantia de Resposta",
    description: "Currículo CH-3 garante que você receba resposta dos recrutadores",
  },
  {
    icon: CheckCircle2,
    title: "3x Mais Entrevistas",
    description: "Candidatos com CH-3 recebem 3x mais convites para entrevistas",
  },
  {
    icon: CheckCircle2,
    title: "Currículo CH-3",
    description: "Receba seu currículo CH-3 otimizado e pronto para download em PDF",
  },
];
