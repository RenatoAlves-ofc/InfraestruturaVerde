import PillarCard from '@/components/PillarCard';
import { Trees, Waves, Zap } from 'lucide-react';

const pillarsData = [
  {
    icon: Trees,
    title: "Combate às Ilhas de Calor",
    description: "Implementação de arborização urbana estratégica e fomento à agricultura regenerativa em Maranguape I para reduzir temperaturas locais, melhorar a qualidade do ar e aumentar a biodiversidade.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Árvores em área urbana",
    imageHint: "urban greening",
    ctaText: "Saiba Mais",
    ctaHref: "#", // Placeholder link
  },
  {
    icon: Waves,
    title: "Naturalização do Rio Paratibe",
    description: "Revitalização do Rio Paratibe utilizando soluções baseadas na natureza, como a restauração de matas ciliares e a criação de zonas úmidas, para melhorar a qualidade da água e a resiliência a inundações.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Rio sendo naturalizado",
    imageHint: "river restoration",
    ctaText: "Baixar Relatório Técnico",
    ctaHref: "/reports/rio-paratibe-tecnico.pdf", // Placeholder PDF link
  },
  {
    icon: Zap,
    title: "Democratização da Energia Solar",
    description: "Promoção do acesso à energia solar fotovoltaica nos bairros de Maranguape I e Janga, visando combater a pobreza energética, reduzir custos para as famílias e incentivar o uso de energia limpa.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Painéis solares em telhados",
    imageHint: "solar panels infographic",
    ctaText: "Ver Projetos Solares",
    ctaHref: "#", // Placeholder link
  },
];

export default function PillarsSection() {
  return (
    <section id="pillars" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Nossos Eixos de Atuação Interconectados
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto">
            Nossos eixos de atuação não são isolados; eles se interconectam para criar um impacto sinérgico e abrangente. O combate às ilhas de calor, através da arborização e agricultura regenerativa, melhora a qualidade do ar e do solo, o que beneficia diretamente a naturalização do Rio Paratibe. Ambos os eixos fortalecem a resiliência ambiental e a biodiversidade local. Paralelamente, a democratização da energia solar promove a justiça social e energética, reduzindo custos para as famílias e fomentando um futuro mais sustentável, complementando os benefícios ambientais alcançados.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillarsData.map((pillar, index) => (
            <div key={pillar.title} className="animate-fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
              <PillarCard {...pillar} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
