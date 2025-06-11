
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function GrantProposalSection() {
  return (
    <section id="grant-proposal" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Leaf className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            EstruturaVerde: Nosso Compromisso em Ação
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto">
            O EstruturaVerde é um chamado à ação. Acreditamos na sinergia entre natureza e comunidade para forjar um futuro mais verde, justo e resiliente para Paulista/PE. Juntos, vamos combater as ilhas de calor, revitalizar o Rio Paratibe e democratizar o acesso à energia limpa.
          </p>
        </div>
        <div className="max-w-4xl mx-auto bg-card p-6 sm:p-8 rounded-xl shadow-xl text-left">
          <h3 className="font-headline text-3xl text-primary mb-6 text-center">Nosso Plano Integral para um Futuro Sustentável</h3>

          <p className="font-body text-foreground/80 mb-8">
            O EstruturaVerde é uma iniciativa multifacetada, desenhada para revitalizar áreas urbanas cruciais de Paulista-PE. Enfrentamos desafios ambientais e sociais com soluções inovadoras, baseadas na natureza e cocriadas com a comunidade. Nossa abordagem é holística, integrando três eixos de atuação principais:
          </p>

          <div className="space-y-10">
            <div>
              <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">1. Combate Estratégico às Ilhas de Calor Urbanas</h4>
              <p className="font-body text-foreground/80 mt-3">
                Em Maranguape I, nossa ação foca em reverter o superaquecimento através de corredores verdes, telhados ecológicos em edifícios públicos, pavimentação permeável para melhor gestão hídrica e conforto térmico, além de um robusto programa de arborização com espécies nativas. Estas intervenções visam reduzir a temperatura, purificar o ar, aumentar a biodiversidade e criar espaços públicos mais saudáveis e convidativos.
              </p>
            </div>

            <div>
              <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">2. Revitalização e Naturalização do Rio Paratibe</h4>
              <p className="font-body text-foreground/80 mt-3">
                Nosso objetivo é devolver a vida ao Rio Paratibe, restaurando sua ecologia e reintegrando-o ao tecido urbano. As ações incluem o replantio de mata ciliar nativa, a descanalização cuidadosa de trechos para restaurar meandros naturais, e a implementação de wetlands construídas para tratamento biológico da água. Transformaremos o rio de uma área degradada em um corredor ecológico vibrante, promovendo lazer, convívio e resiliência a eventos climáticos.
              </p>
            </div>

            <div>
              <h4 className="font-headline text-2xl text-primary mb-3 border-b border-primary/30 pb-2">3. Democratização da Energia Limpa e Justiça Energética</h4>
              <p className="font-body text-foreground/80 mt-3">
                Promovemos a justiça energética com a instalação de miniusinas solares comunitárias, beneficiando diretamente famílias vulneráveis, e através de programas de educação para o consumo consciente de energia. Incentivamos a formação de cooperativas locais para gestão e manutenção dos sistemas, visando reduzir a pobreza energética, garantir acesso universal à energia limpa e fortalecer a autonomia econômica das comunidades.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-border">
            <h4 className="font-headline text-2xl text-primary mb-6 text-center">Nossos Pilares Transversais</h4>
            <ul className="font-body text-foreground/80 space-y-5 text-sm">
              <li>
                <strong>Engajamento Comunitário Ativo:</strong> Todas as iniciativas são cocriadas e implementadas com a participação ativa da comunidade. Oficinas, consultas e mutirões garantem que as soluções atendam às necessidades reais e fomentem o pertencimento.
              </li>
              <li>
                <strong>Educação Ambiental Transformadora:</strong> A educação permeia todos os eixos. Desenvolvemos programas para escolas e o público em geral, capacitando cidadãos como agentes da mudança sustentável.
              </li>
              <li>
                <strong>Visualização e Interatividade Inovadoras:</strong> Nossa <Link href="/#exploration" className="text-accent hover:underline font-semibold">maquete 3D interativa</Link> é uma ferramenta chave para que todos possam explorar e compreender o impacto das intervenções, facilitando o diálogo e o alinhamento de visões.
              </li>
              <li>
                <strong>Viabilidade e Sustentabilidade de Longo Prazo:</strong> Cada eixo é planejado com foco na sustentabilidade financeira, técnica e social. Buscamos parcerias, soluções de baixo custo e alto impacto, e modelos de gestão que assegurem a perenidade do projeto.
              </li>
            </ul>
          </div>

          <p className="font-body text-foreground/80 mt-12 text-center italic">
            O EstruturaVerde é mais que um projeto; é um movimento pela regeneração urbana e social. Convidamos você a explorar cada eixo em detalhe e a se juntar a nós na construção de um futuro mais verde, justo e próspero para Paulista.
          </p>
        </div>
      </div>
    </section>
  );
}

