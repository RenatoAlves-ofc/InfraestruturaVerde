import { Leaf } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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
          <CardHeader className="p-0 pb-6 text-center">
            <CardTitle className="font-headline text-3xl text-primary">Nosso Plano Integral para um Futuro Sustentável</CardTitle>
            <CardDescription className="font-body text-foreground/80 pt-2 max-w-2xl mx-auto">
              Nossa abordagem é holística. Explore os eixos de atuação e os pilares que sustentam nosso projeto.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs defaultValue="heat-islands" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto mb-6">
                <TabsTrigger value="heat-islands" className="text-xs md:text-sm">Ilhas de Calor</TabsTrigger>
                <TabsTrigger value="paratibe-river" className="text-xs md:text-sm">Rio Paratibe</TabsTrigger>
                <TabsTrigger value="clean-energy" className="text-xs md:text-sm">Energia Limpa</TabsTrigger>
                <TabsTrigger value="transversal-pillars" className="text-xs md:text-sm">Pilares Transversais</TabsTrigger>
              </TabsList>

              <TabsContent value="heat-islands">
                <div className="p-4 rounded-lg border bg-background/50">
                  <h4 className="font-headline text-xl text-primary mb-3">Combate às Ilhas de Calor Urbanas</h4>
                  <p className="font-body text-foreground/80">
                    Em Maranguape I, combatemos o superaquecimento com a implementação estratégica de corredores verdes, telhados ecológicos em edificações chave, uso de pavimentação permeável para melhor gestão da água e conforto térmico, e um programa robusto de arborização com espécies nativas. Essas ações visam não apenas reduzir a temperatura local, mas também melhorar a qualidade do ar, aumentar a biodiversidade e criar espaços públicos mais saudáveis.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="paratibe-river">
                <div className="p-4 rounded-lg border bg-background/50">
                  <h4 className="font-headline text-xl text-primary mb-3">Naturalização do Rio Paratibe</h4>
                  <p className="font-body text-foreground/80">
                    Nosso foco é revitalizar o Rio Paratibe, restaurando sua saúde ecológica e reintegrando-o à vida urbana. Isso inclui a revegetação de suas margens com mata ciliar nativa, a descanalização parcial de trechos críticos e a implementação de sistemas de tratamento natural da água. O objetivo é transformar o rio em um corredor ecológico vibrante, um espaço de convívio e aumentar a resiliência contra enchentes.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="clean-energy">
                <div className="p-4 rounded-lg border bg-background/50">
                  <h4 className="font-headline text-xl text-primary mb-3">Democratização da Energia Limpa e Acesso Justo</h4>
                  <p className="font-body text-foreground/80">
                    Promovemos a justiça energética através da instalação de miniusinas solares comunitárias e de extensos programas de educação para eficiência energética. Incentivamos também a formação de cooperativas locais para a gestão desses sistemas, buscando reduzir a pobreza energética, garantir acesso a energia limpa e fortalecer a autonomia econômica das comunidades.
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="transversal-pillars">
                 <div className="p-4 rounded-lg border bg-background/50">
                  <h4 className="font-headline text-xl text-primary mb-3">Pilares Transversais do Projeto</h4>
                  <ul className="font-body text-foreground/80 space-y-4 text-sm list-disc list-outside pl-5">
                    <li>
                      <strong>Engajamento Comunitário:</strong> Nossas iniciativas são cocriadas com a comunidade local através de oficinas e consultas, garantindo que as soluções atendam às necessidades reais e fomentem o sentimento de pertencimento.
                    </li>
                    <li>
                      <strong>Educação Ambiental:</strong> Desenvolvemos programas para escolas e público geral, capacitando a comunidade como agente da mudança sustentável em seus territórios.
                    </li>
                    <li>
                      <strong>Visualização e Interatividade:</strong> Utilizamos nossa <Link href="/#exploration" className="text-accent hover:underline font-semibold">maquete 3D interativa</Link> como uma ferramenta poderosa para visualizar o impacto das intervenções propostas.
                    </li>
                    <li>
                      <strong>Sustentabilidade a Longo Prazo:</strong> Planejamos cada eixo com foco na viabilidade financeira, técnica e social, buscando parcerias estratégicas e soluções de baixo custo e alto impacto.
                    </li>
                  </ul>
                 </div>
              </TabsContent>
            </Tabs>
            
            <p className="font-body text-foreground/80 mt-8 text-center italic">
              O InfraestruturaVerde é mais que um projeto; é um movimento pela regeneração urbana e social. Convidamos você a explorar cada um de nossos eixos em detalhe e a se inspirar para construir, junto conosco, um futuro mais verde e justo para Paulista.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}