
import PillarCard from '@/components/PillarCard';
import { Trees, Waves, Zap } from 'lucide-react';

const pillarsData = [
  {
    icon: Trees,
    title: "Combate às Ilhas de Calor",
    description: "Implementação de arborização urbana estratégica e fomento à agricultura regenerativa em Maranguape I para reduzir temperaturas locais, melhorar a qualidade do ar e aumentar a biodiversidade. Diagnóstico: Maranguape I apresenta urbanização desordenada, ausência de áreas verdes e predomínio de superfícies impermeáveis (asfalto, concreto), gerando ilhas de calor. Sintomas incluem aumento da temperatura, sensação térmica elevada e mais consumo de energia. Problemática: Agrava saúde pública, causa desigualdade climática, pressiona infraestrutura e há perda de biodiversidade.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Árvores em área urbana",
    imageHint: "urban greening",
    ctaText: "Saiba Mais",
    ctaHref: "#", 
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Viabilidade alcançada com soluções de baixo custo e alto impacto como arborização participativa (mudas de viveiros públicos/ONGs), pintura refletiva comunitária (doações, mutirões) e jardins de chuva. O retorno inclui economia de energia, valorização imobiliária e melhoria da saúde pública."
  },
  {
    icon: Waves,
    title: "Naturalização do Rio Paratibe",
    description: "Revitalização do Rio Paratibe utilizando soluções baseadas na natureza, como a restauração de matas ciliares e a criação de zonas úmidas, para melhorar a qualidade da água e a resiliência a inundações. Diagnóstico: O rio corta áreas urbanas com ocupação desordenada e despejo de resíduos. Apresenta águas poluídas e margens canalizadas ou assoreadas. Problemática: Canalização excessiva causa erosão, falta de mata ciliar gera poluição e ocupações irregulares aumentam riscos.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Rio sendo naturalizado",
    imageHint: "river restoration",
    ctaText: "Saiba Mais",
    ctaHref: "/reports/rio-paratibe-tecnico.pdf",
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Sustentabilidade via replantio de mata ciliar (viveiros, ONGs), revitalização de várzeas para lazer e educação (secretarias, parcerias locais) e captação de água da chuva com biofiltros (programas governamentais, universidades). Promove retorno ambiental e social engajando a comunidade."
  },
  {
    icon: Zap,
    title: "Democratização da Energia Solar",
    description: "Promoção do acesso à energia solar fotovoltaica nos bairros de Maranguape I e Janga, visando combater a pobreza energética, reduzir custos para as famílias e incentivar o uso de energia limpa. Diagnóstico: Pobreza energética afeta famílias, potencial solar é subutilizado e há baixo acesso à tecnologia. Problemática: Injustiça energética, onde o acesso à energia limpa não é democrático, afetando desproporcionalmente comunidades de baixa renda.",
    imageUrl: "https://placehold.co/400x300.png",
    imageAlt: "Painéis solares em telhados",
    imageHint: "solar panels infographic",
    ctaText: "Saiba Mais",
    ctaHref: "#", 
    viabilityTitle: "Viabilidade Sustentável",
    viabilityDetails: "Foco no retorno direto à comunidade com miniusinas solares (editais, fundos socioambientais), educação para eficiência energética (programas ANEEL, universidades) e cooperativas locais. Estimula empregos verdes e justiça energética."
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
