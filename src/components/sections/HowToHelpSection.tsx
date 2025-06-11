import { Button } from '@/components/ui/button';
import { HandHeart, Users, DollarSign, Briefcase } from 'lucide-react';
import Link from 'next/link';

const helpOptions = [
  {
    icon: HandHeart,
    title: "Voluntariado",
    description: "Junte-se à nossa equipe e participe ativamente das ações em campo.",
    ctaText: "Seja Voluntário",
    ctaHref: "/voluntariado"
  },
  {
    icon: DollarSign,
    title: "Doações",
    description: "Sua contribuição financeira nos ajuda a ampliar nosso impacto.",
    ctaText: "Doe Agora",
    ctaHref: "/doar"
  },
  {
    icon: Briefcase,
    title: "Parcerias",
    description: "Empresas e instituições podem colaborar de diversas formas.",
    ctaText: "Seja Parceiro",
    ctaHref: "/parcerias"
  },
  {
    icon: Users,
    title: "Divulgue",
    description: "Compartilhe nosso projeto e ajude a espalhar a conscientização.",
    ctaText: "Compartilhe",
    ctaHref: "https://example.com/share-links" // Replace with actual share links or functionality
  }
];

export default function HowToHelpSection() {
  return (
    <section id="help" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Como Você Pode Ajudar
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-2xl mx-auto">
            Sua participação é fundamental para o sucesso do Estrutura Verde. Veja como você pode contribuir para um futuro mais sustentável.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {helpOptions.map((option, index) => (
            <div key={option.title} className="bg-card p-6 rounded-lg shadow-md text-center flex flex-col items-center animate-fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
              <option.icon className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-headline text-xl font-semibold text-primary mb-2">{option.title}</h3>
              <p className="font-body text-sm text-foreground/70 mb-4 flex-grow">{option.description}</p>
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
                <Link href={option.ctaHref}>{option.ctaText}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
