import PillarCard from '@/components/PillarCard';
import { Trees, Waves, Zap } from 'lucide-react';

const pillarsData = [
  {
    icon: Trees,
    title: "Combate às Ilhas de Calor",
    description: "Transformamos Maranguape I com mais áreas verdes e soluções inteligentes, aliviando o calor, purificando o ar e elevando a qualidade de vida da comunidade.",
    imageUrl: "https://i.ibb.co/v4Zf28B1/Combate-s-Ilhas-de-Calor.jpg",
    imageAlt: "Corredor verde com árvores em área urbana para combate às ilhas de calor",
    imageHint: "urban greening",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/heat-islands",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Apoio: ONGs, viveiros. Retorno: Redução de gastos com energia/saúde.",
  },
  {
    icon: Waves,
    title: "Naturalização do Rio Paratibe",
    description: "Revitalizamos o Rio Paratibe, restaurando suas margens com mata ciliar e criando um oásis ecológico para a natureza e um espaço de convívio para as pessoas.",
    imageUrl: "https://i.ibb.co/WWWHp5VQ/Naturaliza-o-do-Rio-Paratibe.jpg",
    imageAlt: "Margens de rio com vegetação restaurada, representando a naturalização",
    imageHint: "river restoration",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/paratibe-river",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Apoio: ONGs, PSA. Retorno: Valorização urbana, potencial turístico.",
  },
  {
    icon: Zap,
    title: "Democratização da Energia Solar",
    description: "Levamos energia solar limpa e acessível às comunidades, combatendo a pobreza energética, reduzindo custos e capacitando moradores para um futuro autônomo.",
    imageUrl: "https://i.ibb.co/p6Zhg19X/Democratiza-o-da-Energia-Solar.jpg",
    imageAlt: "Painéis solares instalados no telhado de uma casa em comunidade",
    imageHint: "solar panels community",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/clean-energy",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Apoio: Editais, fundos. Retorno: Redução de custos de energia, empregos.",
  },
];

export default function PillarsSection() {
  return (
    <section id="pillars" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Sinergia para um Futuro Sustentável
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto">
            Nossos eixos de atuação são interdependentes e se fortalecem mutuamente. Mais áreas verdes e um rio revitalizado melhoram o clima e a qualidade de vida, enquanto a energia solar acessível promove justiça social e econômica. Juntos, impulsionam uma transformação completa em Paulista. Explore cada pilar:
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
