import { Leaf } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';


export default function GrantProposalSection() {
  return (
    <section id="grant-proposal" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Leaf className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            VerdeConectar: Nosso Compromisso em Ação
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto">
            O Projeto VerdeConectar é um convite à transformação. Acreditamos no poder da natureza e da comunidade para construir um futuro mais verde, justo e resiliente para Paulista/PE. Juntos, podemos combater as ilhas de calor, revitalizar o Rio Paratibe e democratizar o acesso à energia limpa.
          </p>
        </div>
        
        <Card className="max-w-4xl mx-auto bg-card p-6 sm:p-8 rounded-xl shadow-xl text-left">
          <CardHeader className="p-0 pb-6 mb-6 border-b border-border">
            <CardTitle className="font-headline text-3xl text-primary text-center">Nosso Plano Integral para um Futuro Sustentável</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <p className="font-body text-foreground/80 mb-8">
              O VerdeConectar é um projeto multifacetado que visa revitalizar áreas urbanas chave em Paulista-PE, enfrentando desafios ambientais e sociais com soluções inovadoras e baseadas na natureza. Nossa abordagem é holística, integrando três eixos principais de atuação:
            </p>

            <div className="space-y-10">
              <div>
                <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">1. Combate às Ilhas de Calor Urbanas</h4>
                <p className="font-body text-foreground/80 mt-3">
                  Em Maranguape I, combatemos o superaquecimento com corredores verdes, telhados ecológicos, pavimentação permeável e arborização com espécies nativas. Estas ações reduzem a temperatura, melhoram a qualidade do ar, aumentam a biodiversidade e criam espaços públicos mais saudáveis.
                </p>
              </div>

              <div>
                <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">2. Naturalização do Rio Paratibe</h4>
                <p className="font-body text-foreground/80 mt-3">
                  Revitalizamos o Rio Paratibe restaurando sua ecologia e reintegrando-o à vida urbana. Incluímos revegetação com mata ciliar, descanalização de trechos e tratamento natural da água. Transformamos o rio em um corredor ecológico vibrante, espaço de convívio e aumentamos a resiliência a enchentes.
                </p>
              </div>

              <div>
                <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">3. Democratização da Energia Limpa e Acesso Justo</h4>
                <p className="font-body text-foreground/80 mt-3">
                  Promovemos justiça energética com miniusinas solares comunitárias e programas de educação para eficiência energética. Incentivamos cooperativas locais para gestão dos sistemas, buscando reduzir a pobreza energética, garantir acesso universal à energia limpa e fortalecer a autonomia econômica.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-border">
              <h4 className="font-headline text-2xl text-primary mb-6 text-center">Pilares Transversais do Projeto</h4>
              <ul className="font-body text-foreground/80 space-y-5 text-sm list-disc list-inside">
                <li>
                  <strong>Engajamento Comunitário Ativo:</strong> Iniciativas cocriadas com a comunidade através de oficinas, consultas e mutirões, garantindo soluções que atendam às necessidades reais e fomentem o pertencimento.
                </li>
                <li>
                  <strong>Educação Ambiental Transformadora:</strong> Programas para escolas e público em geral, capacitando cidadãos como agentes da mudança sustentável.
                </li>
                <li>
                  <strong>Visualização e Interatividade Inovadoras:</strong> Nossa <Link href="/#exploration" className="text-accent hover:underline font-semibold">maquete 3D interativa</Link> permite explorar e compreender o impacto das intervenções, facilitando o diálogo.
                </li>
                <li>
                  <strong>Viabilidade e Sustentabilidade de Longo Prazo:</strong> Planejamento focado na sustentabilidade financeira, técnica e social, com parcerias, soluções de baixo custo e alto impacto, e modelos de gestão duradouros.
                </li>
              </ul>
            </div>

            <p className="font-body text-foreground/80 mt-12 text-center italic">
              O VerdeConectar é mais que um projeto; é um movimento pela regeneração urbana e social. Convidamos você a explorar cada eixo e a se juntar a nós na construção de um futuro mais verde e justo para Paulista.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
