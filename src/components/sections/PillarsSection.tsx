
import PillarCard from '@/components/PillarCard';
import { Trees, Waves, Zap } from 'lucide-react';

const pillarsData = [
  {
    icon: Trees,
    title: "Combate às Ilhas de Calor",
    description: "Maranguape I sofre com superaquecimento devido à urbanização densa e falta de verde. Propomos arborização, telhados verdes e pavimentos permeáveis para resfriar o bairro, melhorar a qualidade do ar e aumentar o bem-estar comunitário.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Árvores em área urbana amenizando o calor",
    imageHint: "urban greening",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/heat-islands",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Soluções de baixo custo e alto impacto como arborização participativa (viveiros públicos/ONGs), pintura refletiva (doações, mutirões) e jardins de chuva. Retorno inclui economia de energia e melhoria da saúde."
  },
  {
    icon: Waves,
    title: "Naturalização do Rio Paratibe",
    description: "O Rio Paratibe enfrenta degradação pela poluição e canalização. Buscamos revitalizá-lo com mata ciliar, descanalização parcial e criação de parques lineares, transformando-o em um corredor ecológico e espaço de convívio.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Rio com margens naturalizadas e vegetação",
    imageHint: "river restoration",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/paratibe-river",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Replantio de mata ciliar (ONGs, PSA), revitalização de várzeas para lazer (secretarias, parcerias) e captação de água de chuva com biofiltros (governo, universidades). Promove retorno ambiental e social."
  },
  {
    icon: Zap,
    title: "Democratização da Energia Solar",
    description: "Muitas famílias enfrentam pobreza energética e acesso limitado a tecnologias limpas. Implementaremos miniusinas solares comunitárias e programas de educação em eficiência para garantir acesso justo e reduzir custos.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Painéis solares instalados em telhados comunitários",
    imageHint: "solar panels community",
    ctaText: "Saiba Mais",
    ctaHref: "/pillars/clean-energy",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Miniusinas solares (editais, fundos), educação em eficiência energética (ANEEL, universidades) e cooperativas locais. Estimula empregos verdes, autonomia e justiça energética."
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
            Os três eixos do EstruturaVerde, cocriados com a comunidade, atuam em sinergia. Juntos, combatem ilhas de calor, revitalizam o Rio Paratibe e promovem energia justa, impulsionando uma transformação socioambiental abrangente. Explore cada pilar para descobrir como essa transformação integrada acontece.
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

