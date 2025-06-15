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
            InfraestruturaVerde: Nosso Compromisso em Ação
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto">
            O Projeto InfraestruturaVerde é um convite à transformação. Acreditamos no poder da natureza e da comunidade para construir um futuro mais verde, justo e resiliente para Paulista/PE. Juntos, podemos combater as ilhas de calor, revitalizar o Rio Paratibe e democratizar o acesso à energia limpa.
          </p>
        </div>
        
        <Card className="max-w-4xl mx-auto bg-card p-6 sm:p-8 rounded-xl shadow-xl text-left">
          <CardHeader className="p-0 pb-6 mb-6 border-b border-border">
            <CardTitle className="font-headline text-3xl text-primary text-center">Nosso Plano Integral para um Futuro Sustentável</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <p className="font-body text-foreground/80 mb-8">
              O InfraestruturaVerde é um projeto multifacetado que visa revitalizar áreas urbanas chave em Paulista-PE, enfrentando desafios ambientais e sociais com soluções inovadoras e baseadas na natureza. Nossa abordagem é holística, integrando três eixos principais de atuação:
            </p>

            <div className="space-y-10">
              <div>
                <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">1. Combate às Ilhas de Calor Urbanas</h4>
                <p className="font-body text-foreground/80 mt-3">
                  Em Maranguape I, combatemos o superaquecimento com a implementação estratégica de corredores verdes, telhados ecológicos em edificações chave, uso de pavimentação permeável para melhor gestão da água e conforto térmico, e um programa robusto de arborização com espécies nativas. Essas ações integradas visam não apenas reduzir a temperatura local, mas também melhorar significativamente a qualidade do ar, aumentar a biodiversidade urbana e criar espaços públicos mais agradáveis e saudáveis para toda a comunidade.
                </p>
              </div>

              <div>
                <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">2. Naturalização do Rio Paratibe</h4>
                <p className="font-body text-foreground/80 mt-3">
                  Nosso foco é revitalizar o Rio Paratibe, restaurando sua saúde ecológica e reintegrando-o à vida urbana. Isso inclui a revegetação de suas margens com mata ciliar nativa, a descanalização parcial de trechos críticos para restaurar seus meandros naturais, e a implementação de sistemas de tratamento natural da água, como wetlands construídas. O objetivo é transformar o rio de uma área degradada em um corredor ecológico vibrante, um espaço de convívio e lazer para a comunidade, além de aumentar a resiliência contra enchentes.
                </p>
              </div>

              <div>
                <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">3. Democratização da Energia Limpa e Acesso Justo</h4>
                <p className="font-body text-foreground/80 mt-3">
                  Promovemos a justiça energética através da instalação de miniusinas solares comunitárias, beneficiando diretamente famílias de baixa renda, e de extensos programas de educação para eficiência energética. Incentivamos também a formação de cooperativas locais para a gestão e manutenção desses sistemas. Buscamos reduzir a pobreza energética, garantir que todos tenham acesso a energia limpa e acessível, e fortalecer a autonomia econômica e a sustentabilidade das comunidades envolvidas.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-border">
              <h4 className="font-headline text-2xl text-primary mb-6 text-center">Pilares Transversais do Projeto</h4>
              <ul className="font-body text-foreground/80 space-y-5 text-sm list-disc list-inside">
                <li>
                  <strong>Engajamento Comunitário Ativo:</strong> Todas as nossas iniciativas são cocriadas com a participação ativa da comunidade local. Realizamos oficinas, consultas públicas e mutirões, assegurando que as soluções propostas atendam às necessidades reais e fomentem um forte sentimento de pertencimento e apropriação do projeto.
                </li>
                <li>
                  <strong>Educação Ambiental Transformadora:</strong> A educação é um componente central, permeando todos os eixos. Desenvolvemos programas para escolas, líderes comunitários e o público em geral, capacitando-os como multiplicadores de conhecimento e agentes da mudança sustentável em seus territórios.
                </li>
                <li>
                  <strong>Visualização e Interatividade Inovadoras:</strong> Utilizamos nossa <Link href="/#exploration" className="text-accent hover:underline font-semibold">maquete 3D interativa</Link> como uma ferramenta poderosa para que a comunidade e parceiros possam explorar, visualizar e compreender o impacto prático e estético das intervenções propostas, facilitando o diálogo e o alinhamento de expectativas.
                </li>
                <li>
                  <strong>Viabilidade e Sustentabilidade de Longo Prazo:</strong> Cada eixo é meticulosamente planejado com foco na sustentabilidade financeira, técnica e social. Buscamos parcerias estratégicas, utilizamos soluções de baixo custo e alto impacto, e promovemos modelos de gestão que garantam a manutenção e a evolução contínua do projeto ao longo do tempo.
                </li>
              </ul>
            </div>

            <p className="font-body text-foreground/80 mt-12 text-center italic">
              O InfraestruturaVerde é mais que um projeto; é um movimento pela regeneração urbana e social. Convidamos você a explorar cada um de nossos eixos em detalhe e a se inspirar para construir, junto conosco, um futuro mais verde e justo para Paulista.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
