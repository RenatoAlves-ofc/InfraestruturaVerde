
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
    viabilityDetails: "Ações de baixo custo com arborização participativa (ONGs/viveiros), pintura refletiva (doações) e jardins de chuva (fundos escolares). Retorno em economia de energia e saúde."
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
    viabilityDetails: "Replantio com ONGs (PSA), revitalização de várzeas com apoio público/privado, e biofiltros com suporte técnico de universidades/governo. Beneficia o meio ambiente e a comunidade."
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
    viabilityDetails: "Miniusinas via editais e fundos, educação energética (ANEEL/universidades) e fomento a cooperativas locais, gerando empregos verdes e autonomia."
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
            Nossos três pilares, cocriados com a comunidade, não são independentes: eles se fortalecem mutuamente. Mais verde e um rio revitalizado melhoram o clima local e a qualidade de vida, enquanto a energia solar acessível traz justiça social e econômica. Juntos, esses eixos impulsionam uma transformação completa e sustentável em Paulista. Mergulhe em cada um para entender essa visão integrada.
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

