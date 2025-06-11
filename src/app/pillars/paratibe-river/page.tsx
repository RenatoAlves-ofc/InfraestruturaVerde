
'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const viabilityData = [
    { action: "Matas ciliares", costText: "R$300–R$600", source: "Viveiros, ONGs", impact: "Redução danos ambientais" },
    { action: "Espaços de lazer ecológicos", costText: "R$800–R$1500", source: "Secretarias, empresas", impact: "Valorização urbana, turismo" },
    { action: "Captação de chuva", costText: "R$600–R$1400", source: "Gov. Federal, univ.", impact: "Economia água, educação" },
    { action: "Educação e monitoramento", costText: "R$200–R$500", source: "ONGs, univ.", impact: "Mudança comportamento" },
];

const parseCost = (costText: string): number => {
    const cleanedText = costText.replace(/R\$|\s/g, '');
    let value = 0;
    if (cleanedText.includes('mil')) {
        const numPart = cleanedText.replace('mil', '').replace(',','.');
        const range = numPart.split(/-|–|a/);
        value = parseFloat(range[range.length - 1]) * 1000;
    } else {
        const range = cleanedText.split(/-|–|a/);
        value = parseFloat(range[range.length - 1]);
    }
    return isNaN(value) ? 0 : value;
};

const chartData = viabilityData.map(item => ({
  name: item.action,
  custo: parseCost(item.costText),
}));

const chartConfig = {
  custo: {
    label: "Custo Estimado (R$)",
    color: "rgb(240, 135, 0)", // Yellow-Orange from PRD
  },
} satisfies ChartConfig;

export default function ParatibeRiverPage() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-12 md:py-16 min-h-screen animate-fade-in">
        <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-primary mb-8 md:mb-10 text-center">
          Eixo 2: Naturalização do Rio Paratibe
        </h1>
        <div className="space-y-12 font-body text-foreground/80 max-w-4xl mx-auto">

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl md:text-2xl text-primary">Missão</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Requalificar o Rio Paratibe como um elo de integração urbana, ecológica e comunitária, transformando áreas degradadas em zonas vivas de convívio e regeneração hídrica.</p>
            </CardContent>
          </Card>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">1. Diagnóstico do Rio Paratibe – Realidade Atual</h2>
            <div className="space-y-6">
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">Situação:</h3>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>O Rio Paratibe corta áreas urbanas de Paulista, como Maranguape I, com forte impacto da ocupação desordenada e despejo de resíduos sólidos e esgoto in natura.</li>
                  <li>Águas poluídas, margens canalizadas ou assoreadas.</li>
                  <li>Áreas ribeirinhas esquecidas ou usadas como “lixões informais”.</li>
                  <li>Isolamento social: o rio deixou de ser um espaço de vida e virou um “risco ambiental”.</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">Problemas estruturais principais:</h3>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Canalização excessiva que acelera a água → provoca erosão e assoreamento.</li>
                  <li>Falta de mata ciliar → margens instáveis e poluição visível.</li>
                  <li>Ocupações irregulares nas margens → risco de alagamentos e remoções.</li>
                  <li>Fragmentação do ecossistema → perda de biodiversidade aquática e terrestre.</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">2. A Proposta de Naturalização – O que significa?</h2>
            <div className="p-4 rounded-lg border bg-background shadow-md">
              <p>Naturalizar não é só “despoluir” ou “embelezar”. É reintegrar o rio à cidade como elemento vivo, restaurando:</p>
              <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
                <li>Sua morfologia natural (curvas, vegetação, margem).</li>
                <li>Sua função ecológica (filtro biológico, recarga do lençol freático, corredor de biodiversidade).</li>
                <li>Sua função social (convivência, cultura, memória).</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">3. Estratégias de Requalificação – Etapas e Soluções</h2>
            <div className="space-y-8">
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">a) Revegetação das Margens com Mata Ciliar</h3>
                <p className="mb-1"><strong>Objetivo:</strong> Estabilizar o solo, filtrar poluentes, sombreamento e retorno da fauna.</p>
                <p className="mb-1"><strong>Plantas indicadas (nativas da zona da mata atlântica):</strong> Ingá, Embaúba, Ipê-amarelo, Murici, Açaí nativo.</p>
                <p><strong>Método:</strong> Plantio em faixas de 10 metros a partir do leito do rio, com proteção contra pisoteio e descarte de lixo. Mutirões comunitários + parcerias com ONGs ou empresas para doação de mudas.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">b) Descanalização Parcial (quando viável)</h3>
                <p className="mb-1"><strong>O que é?</strong> Remover trechos de canal de concreto para permitir que o rio volte a “meandrar” (formar curvas naturais), diminuindo a velocidade e aumentando a infiltração.</p>
                <p className="mb-1"><strong>Quando aplicar:</strong> Em áreas onde há espaço lateral para alargar o leito; em zonas não densamente ocupadas.</p>
                <p><strong>Benefícios:</strong> Menos erosão, menos enchente, mais biodiversidade. Criação de microzonas úmidas que funcionam como filtros naturais.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">c) Tratamento Natural da Água (Wetlands Construídas)</h3>
                <p className="mb-1"><strong>O que são:</strong> Jardins filtrantes que purificam água com plantas aquáticas, como papiro e aguapé.</p>
                <p className="mb-1"><strong>Instalação:</strong> Pequenas áreas ao lado do rio onde a água passa por tanques com substratos e vegetação. Custo baixo e manutenção comunitária.</p>
                <p><strong>Aplicação piloto:</strong> Área da confluência com o canal do Janga (espaço visível, educativo e replicável).</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">d) Criação de Parques Lineares Integrados</h3>
                <p className="mb-1"><strong>Conceito:</strong> Faixas verdes ao longo do rio, com trilhas, bancos, ciclovias e áreas de lazer.</p>
                <p className="mb-1"><strong>Vantagens:</strong> Integração social; educação ambiental na prática; incentivo ao turismo local; redução de riscos (área de contenção em enchentes).</p>
                <p><strong>Exemplo prático:</strong> “Parque do Paratibe” com zonas de convivência, pontos de observação da fauna, painéis históricos e hortas urbanas coletivas.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">e) Gestão de Resíduos nas Comunidades Riberinhas</h3>
                <p className="mb-1"><strong>Meta:</strong> Reduzir o lixo no leito e entorno do rio, com campanhas integradas.</p>
                <p><strong>Ações-chave:</strong> Pontos de coleta seletiva próximos às margens; ecopontos itinerantes; oficinas de reciclagem; educação ambiental “Amigos do Rio”.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">f) Mapeamento Participativo e “Geografia Afetiva”</h3>
                <p className="mb-1"><strong>Envolver a comunidade no reconhecimento do valor histórico e emocional do rio.</strong></p>
                <p><strong>Métodos:</strong> Oficinas de mapeamento de memórias; criação de murais, vídeos e exposições; incentivo ao grafite ecológico.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">4. Viabilidade Sustentável</h2>
            <div className="space-y-8">
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">1. Bosques de Matas Ciliares e Barreiras Verdes</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Replantio de vegetação nativa nas margens do rio.</p>
                    <p className="text-sm mb-1"><strong>Custos estimados:</strong> Mudas (gratuitas), mão de obra voluntária, insumos (R$300–R$600/20m).</p>
                    <p className="text-sm mb-1"><strong>Fontes de recurso:</strong> ONGs, PSA, empresas ESG.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Melhora da qualidade da água/solo, redução de enchentes, educação.</p>
                </div>
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">2. Revitalização de Áreas de Várzea como Espaços Educativos e Lazer</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Transformar áreas degradadas em trilhas, praças, hortas.</p>
                    <p className="text-sm mb-1"><strong>Custos estimados:</strong> Limpeza (R$500–R$1000), plantio/mobiliário (R$800–R$1500), sinalização (R$300–R$600).</p>
                    <p className="text-sm mb-1"><strong>Fontes de apoio:</strong> Secretarias, emendas parlamentares, comércio local.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Valorização urbana, turismo, microempregos.</p>
                </div>
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">3. Captação de Água da Chuva com Biofiltros Comunitários</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Sistemas para captar, filtrar e reutilizar água da chuva.</p>
                    <p className="text-sm mb-1"><strong>Custos médios:</strong> Cisterna com filtro (R$600–R$900), calhas/encanamento (R$300–R$500).</p>
                    <p className="text-sm mb-1"><strong>Fontes de recursos:</strong> Projeto Cisternas (Gov. Federal), universidades, empresas de saneamento.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Redução da pressão no lençol freático, economia de água, sensibilização.</p>
                </div>
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">4. Campanhas de Educação e Monitoramento Comunitário da Qualidade da Água</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Oficinas, mutirões, testes de pH e turbidez.</p>
                    <p className="text-sm mb-1"><strong>Custos:</strong> Kits de medição (R$100–R$300), material gráfico (R$100–R$200), formação (gratuita c/ univ.).</p>
                    <p className="text-sm mb-1"><strong>Fontes:</strong> Extensão universitária, ONGs, feiras ambientais.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Mudança de comportamento, engajamento escolar, diagnóstico local.</p>
                </div>
                 <Card className="mt-6 bg-secondary">
                  <CardHeader>
                    <CardTitle className="font-headline text-lg md:text-xl text-primary">Resumo da Viabilidade Financeira e Fontes</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <p className="text-sm mb-3">A sustentabilidade do eixo de naturalização do Rio Paratibe é viabilizada pelo replantio de matas ciliares (R$300-R$600 via viveiros/ONGs), criação de espaços de lazer ecológicos (R$800-R$1500 com apoio de secretarias/empresas), e sistemas de captação de chuva (R$600-R$1400 financiados pelo Gov. Federal/universidades). Campanhas de educação (R$200-R$500 com ONGs/universidades) complementam, focando na redução de danos ambientais e valorização socioeconômica.</p>
                    <ul className="list-disc list-inside space-y-1 text-sm mb-4">
                        {viabilityData.map((item, index) => (
                            <li key={index}><strong>{item.action}:</strong> Custo ({item.costText}), Fonte ({item.source}), Impacto ({item.impact}).</li>
                        ))}
                    </ul>
                    <ChartContainer config={chartConfig} className="mx-auto aspect-video max-h-[250px] w-full">
                        <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 70 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} interval={0} angle={-30} textAnchor="end" height={60} />
                            <YAxis tickFormatter={(value) => `R$${value}`} />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="custo" fill="var(--color-custo)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                  </CardContent>
                </Card>
            </div>
          </section>
          
          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-5 md:mb-6">Conclusão do Eixo 2</h2>
            <div className="p-4 rounded-lg border bg-background shadow-md">
              <p>Transformar o Rio Paratibe de barreira para elo. Ao devolver ao rio seu papel natural, estamos também regenerando o espaço urbano, a cultura local, e o clima e os ciclos hídricos. A naturalização, mesmo em trechos piloto, é possível com baixo investimento inicial e parcerias estratégicas, promovendo retorno ambiental e social de longo prazo.</p>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}

