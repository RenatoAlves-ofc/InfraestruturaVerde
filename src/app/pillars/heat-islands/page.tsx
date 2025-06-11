
'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const viabilityData = [
    { action: "Arborização", costText: "R$0-R$500", source: "ONGs, viveiros", impact: "Menos gastos energia/saúde" },
    { action: "Pintura refletiva", costText: "R$150–R$300", source: "Doações, mutirões", impact: "Economia energética" },
    { action: "Jardim de chuva/telhado", costText: "R$200–R$1000", source: "Projetos escolares, MEC", impact: "Prevenção danos" },
    { action: "Mobiliário reciclado", costText: "R$100–R$300", source: "Resíduos doados", impact: "Inclusão social" },
];

const parseCost = (costText: string): number => {
    const cleanedText = costText.replace(/R\$|\s/g, '');
    let value = 0;
    if (cleanedText.includes('mil')) {
        const numPart = cleanedText.replace('mil', '');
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
    color: "rgb(52, 124, 63)", // Forest Green from PRD
  },
} satisfies ChartConfig;

export default function HeatIslandsPage() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-12 md:py-16 min-h-screen animate-fade-in">
        <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-primary mb-8 md:mb-10 text-center">
          Eixo 1: Combate às Ilhas de Calor Urbanas – Bairro Maranguape I
        </h1>
        <div className="space-y-12 font-body text-foreground/80 max-w-4xl mx-auto">
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl md:text-2xl text-primary">Missão</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Combater o superaquecimento urbano em Maranguape I com soluções baseadas na natureza (SbN) e justiça climática.</p>
            </CardContent>
          </Card>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">1. Diagnóstico de Área – Análise Profunda</h2>
            <div className="space-y-6">
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">Problema identificado:</h3>
                <p>Maranguape I apresenta urbanização desordenada, ausência de áreas verdes e predomínio de superfícies impermeáveis (asfalto, concreto), o que gera ilhas de calor urbanas — áreas com temperatura significativamente mais alta do que regiões verdes ao redor.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">Dados e sintomas:</h3>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Aumento da temperatura média local.</li>
                  <li>Sensação térmica elevada (efeito estufa local).</li>
                  <li>Aumento do uso de ventiladores/ar-condicionado → mais consumo de energia.</li>
                  <li>Casos de doenças respiratórias e cardíacas em alta.</li>
                  <li>Impacto maior em bairros periféricos com pouca infraestrutura.</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">Por que isso acontece?</h3>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Falta de vegetação impede sombreamento e evapotranspiração.</li>
                  <li>Asfalto retém calor durante o dia e o libera à noite.</li>
                  <li>A água da chuva não penetra no solo → aumenta enchentes e não recarrega o lençol freático.</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">2. Problemática – Efeitos Socioambientais Diretos</h2>
            <div className="p-4 rounded-lg border bg-background shadow-md">
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li><strong>Saúde pública:</strong> Agravamento de doenças como asma, alergias e hipertensão.</li>
                <li><strong>Desigualdade climática:</strong> Populações mais vulneráveis sofrem mais (pouco acesso a refrigeração, menos áreas sombreadas).</li>
                <li><strong>Infraestrutura pressionada:</strong> Aumento de custos com energia e saúde.</li>
                <li><strong>Perda de biodiversidade urbana.</strong></li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">3. Soluções Propostas – Detalhamento e Viabilidade</h2>
            <div className="space-y-8">
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">a) Corredores Verdes</h3>
                <p className="mb-1"><strong>O que são:</strong> Conexões ecológicas que integram áreas verdes (praças, parques, bosques urbanos), formando um “cinturão natural”.</p>
                <p className="mb-1"><strong>Funções:</strong> Diminuem a temperatura do ar e do solo; promovem circulação de ar; facilitam deslocamento da fauna urbana; criam espaços de lazer, educação e bem-estar.</p>
                <p><strong>Aplicação prática:</strong> Mapear áreas ociosas e interligar com faixas verdes, ciclovias arborizadas ou mini-parques lineares. Conectar com a Mata do Janga, integrando à malha ecológica da cidade.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">b) Telhados Verdes em Escolas e Postos de Saúde</h3>
                <p className="mb-1"><strong>O que são:</strong> Camadas de vegetação instaladas sobre coberturas de edificações.</p>
                <p className="mb-1"><strong>Vantagens:</strong> Redução de até 5°C na temperatura interna; captação e filtragem de água da chuva; isolamento térmico e acústico; educação ambiental ativa.</p>
                <p><strong>Exemplo prático:</strong> Instalação-piloto em escolas como EREM Maranguape ou UBS local, com horta escolar e aulas ao ar livre. Uso de plantas como grama-amendoim ou suculentas de baixo custo.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">c) Pavimentação Permeável nas Calçadas</h3>
                <p className="mb-1"><strong>Por que trocar o concreto?</strong> O solo precisa respirar. Pavimentos permeáveis absorvem a água, reduzem enchentes e melhoram a temperatura.</p>
                <p className="mb-1"><strong>Tipos viáveis:</strong> Piso intertravado com espaços para grama; pedriscos estabilizados com resina natural; asfalto drenante.</p>
                <p><strong>Ação local:</strong> Parceria com a Prefeitura e mutirão comunitário para trocar trechos de calçadas em frente a escolas, igrejas e comércios locais.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">d) Arborização com Espécies Nativas</h3>
                <p className="mb-1"><strong>Plantas sugeridas:</strong> Ipê-roxo, Pau-Brasil, Sibipiruna, Aroeira.</p>
                <p className="mb-1"><strong>Por quê nativas?</strong> Exigem menos manutenção; atraem fauna local; resistem melhor ao clima da região.</p>
                <p><strong>Distribuição ideal:</strong> Árvores a cada 5 metros, priorizando calçadas largas, praças e frentes de comércios. Proteger base das árvores com cercas e placas educativas.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">e) Educação Ambiental e Mutirões de Plantio</h3>
                <p className="mb-1"><strong>Objetivo:</strong> Envolver a comunidade na criação da mudança, promovendo pertencimento e cuidado.</p>
                <p><strong>Como fazer:</strong> Oficinas em escolas e igrejas sobre "Cidades Verdes"; criação de brigadas ambientais jovens; mapeamento participativo de áreas que precisam de verde; parceria com ONGs e empresas locais (doação de mudas).</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">4. Viabilidade Sustentável</h2>
             <div className="space-y-8">
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">1. Microflorestas e Arborização Participativa</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Plantio de espécies nativas e frutíferas em espaços públicos, calçadas e quintais comunitários.</p>
                    <p className="text-sm mb-1"><strong>Custos:</strong> Mudas nativas (R$ 3–8 ou gratuitas), mão de obra comunitária.</p>
                    <p className="text-sm mb-1"><strong>Fontes de recursos:</strong> Viveiros públicos, ONGs, ICMS Ecológico.</p>
                    <p className="text-sm"><strong>Retorno financeiro:</strong> Redução de gastos com energia/saúde, valorização imobiliária.</p>
                </div>
                 <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">2. Pintura Refletiva Comunitária (Tinta Fria)</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Pintura de muros, telhados e calçadas com tinta branca/reflexiva.</p>
                    <p className="text-sm mb-1"><strong>Custos:</strong> Tinta (R$ 150/balde), pincéis/rolos (R$ 10–20).</p>
                    <p className="text-sm mb-1"><strong>Fontes de financiamento:</strong> Crowdfunding, doações, programas estaduais.</p>
                    <p className="text-sm"><strong>Retorno financeiro:</strong> Diminuição de temperatura (até 3ºC), redução de consumo energético.</p>
                </div>
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">3. Jardins de Chuva e Telhados Verdes</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Pequenas áreas com plantas para captar água da chuva; telhados com vegetação.</p>
                    <p className="text-sm mb-1"><strong>Custos médios:</strong> Jardim de chuva (R$ 200–600), telhado verde (R$ 50–120/m²).</p>
                    <p className="text-sm mb-1"><strong>Fontes:</strong> Projetos escolares (MEC/FNDE), apoio universitário, empresas ESG.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Mitigação de alagamentos, ambiente mais fresco, biodiversidade.</p>
                </div>
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">4. Mobiliário Urbano Sustentável com Materiais Reciclados</h4>
                    <p className="text-sm mb-1"><strong>Ex:</strong> Bancos de pneus, floreiras de pallets, sombreadores.</p>
                    <p className="text-sm mb-1"><strong>Custos:</strong> Materiais reciclados (gratuitos), acabamento (R$ 100–300).</p>
                    <p className="text-sm mb-1"><strong>Parcerias:</strong> Associações de catadores, empresas, escolas técnicas.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Geração de renda, requalificação urbana, baixo custo.</p>
                </div>
                <Card className="mt-6 bg-secondary">
                  <CardHeader>
                    <CardTitle className="font-headline text-lg md:text-xl text-primary">Resumo da Viabilidade Financeira e Fontes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-3">As soluções propostas para combater ilhas de calor são sustentáveis através de parcerias com viveiros públicos e ONGs para arborização (custo R$0-500), doações e mutirões para pintura refletiva (R$150-300), e fundos escolares/MEC para jardins de chuva (R$200-1000). O mobiliário reciclado utiliza resíduos doados (R$100-300), promovendo impacto econômico positivo ao reduzir gastos com energia/saúde e prevenir danos urbanos.</p>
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
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-5 md:mb-6">Conclusão do Eixo 1</h2>
            <div className="p-4 rounded-lg border bg-background shadow-md">
              <p>Transformar um bairro superaquecido e impermeável em um ecossistema urbano resiliente é possível com ações simples e conectadas, participação da comunidade e uso da natureza como tecnologia. A viabilidade se dá pela multiplicação local de soluções baratas e eficazes. Com criatividade, parcerias comunitárias e uso inteligente de recursos públicos, é possível fazer muito com pouco.</p>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}

