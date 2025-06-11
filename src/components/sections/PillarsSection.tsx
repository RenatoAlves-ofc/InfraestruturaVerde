
import PillarCard from '@/components/PillarCard';
import { Trees, Waves, Zap } from 'lucide-react';

const pillarsData = [
  {
    icon: Trees,
    title: "Combate às Ilhas de Calor",
    description: "Transformamos Maranguape I com mais áreas verdes e soluções inteligentes, aliviando o calor, purificando o ar e elevando a qualidade de vida da comunidade.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Árvores em área urbana amenizando o calor",
    imageHint: "urban greening",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/heat-islands",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Fontes: ONGs, viveiros (arborização), doações (pintura refletiva), fundos escolares (jardins de chuva). Retorno econômico: Redução de gastos com energia e saúde."
  },
  {
    icon: Waves,
    title: "Naturalização do Rio Paratibe",
    description: "Devolvemos a vida ao Rio Paratibe, restaurando suas margens com mata ciliar e criando um oásis ecológico para a natureza e um espaço de convívio para as pessoas.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Rio com margens naturalizadas e vegetação",
    imageHint: "river restoration",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/paratibe-river",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Fontes: ONGs, PSA (replantio), apoio público/privado (revitalização de várzeas), programas governamentais (biofiltros). Retorno econômico: Valorização urbana e potencial turístico."
  },
  {
    icon: Zap,
    title: "Democratização da Energia Solar",
    description: "Levamos energia solar limpa e acessível às comunidades, combatendo a pobreza energética, reduzindo custos e capacitando moradores para um futuro autônomo.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Painéis solares instalados em telhados comunitários",
    imageHint: "solar panels community",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/clean-energy",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Fontes: Editais, fundos socioambientais (miniusinas), ANEEL/universidades (educação energética). Retorno econômico: Redução de custos de energia e fomento a empregos verdes."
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
            Nossos três eixos, cocriados com a comunidade, atuam em sinergia. Cada avanço impulsiona os demais, tecendo uma rede de transformação socioambiental para Paulista. Explore os pilares e veja como essa visão integrada regenera nosso futuro.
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
