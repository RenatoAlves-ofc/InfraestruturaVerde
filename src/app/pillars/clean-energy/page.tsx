
'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const viabilityData = [
    { action: "Miniusinas solares", costText: "R$20-25 mil", source: "BNDES, Neoenergia", impact: "Redução conta de luz" },
    { action: "Educação eficiência", costText: "R$300–R$700", source: "ANEEL, univ.", impact: "Consumo consciente" },
    { action: "Luminárias solares", costText: "R$1.2-2 mil/un", source: "Emendas, fundos", impact: "Segurança, economia" },
    { action: "Cooperativas solares", costText: "R$1-2 mil/turma", source: "Pronatec, ONGs", impact: "Geração de renda" },
];

const parseCost = (costText: string): number => {
    const cleanedText = costText.replace(/R\$|\s|\/un|\/turma/g, ''); 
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
    color: "rgb(153, 204, 153)", // Softer Green (similar to --chart-5)
  },
} satisfies ChartConfig;


export default function CleanEnergyPage() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-12 md:py-16 min-h-screen animate-fade-in">
        <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-primary mb-8 md:mb-10 text-center">
          Eixo 3: Energia Limpa e Acesso Justo
        </h1>
        <div className="space-y-12 font-body text-foreground/80 max-w-4xl mx-auto">

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl md:text-2xl text-primary">Missão</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Democratizar o acesso à energia limpa, eficiente e acessível nos bairros Maranguape I e Janga, combatendo a pobreza energética e ampliando a justiça socioambiental.</p>
            </CardContent>
          </Card>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">1. Diagnóstico Local: Por que falar de energia nesses bairros?</h2>
            <div className="space-y-6">
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">a) Pobreza Energética</h3>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Muitas famílias gastam mais de 10% da renda mensal com energia elétrica, o que caracteriza vulnerabilidade energética.</li>
                  <li>Ligações irregulares (“gatos”) aumentam risco de incêndio e falta de estabilidade.</li>
                  <li>Falta de políticas locais de incentivo à eficiência energética ou uso de fontes renováveis.</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">b) Potencial Solar Subutilizado</h3>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Região com alta irradiação solar (&gt;5,5 kWh/m²/dia), ideal para geração fotovoltaica.</li>
                  <li>Telhados de escolas, igrejas, mercados e casas com bom posicionamento solar.</li>
                  <li>Falta de informação, financiamento acessível e projetos locais.</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">c) Baixo acesso à tecnologia</h3>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Desconhecimento de soluções como kits solares, lâmpadas LED, carregadores solares.</li>
                  <li>Dependência do sistema centralizado da CELPE/Neoenergia.</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">2. O que é Justiça Energética?</h2>
            <div className="p-4 rounded-lg border bg-background shadow-md">
              <p>Justiça energética = acesso justo, sustentável e democrático à energia. Inclui:</p>
              <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
                <li>Direito à energia limpa como bem básico.</li>
                <li>Tarifa acessível e justa.</li>
                <li>Participação comunitária em decisões sobre geração e distribuição.</li>
                <li>Inclusão de mulheres, jovens e comunidades tradicionais no debate e gestão.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">3. Soluções Técnicas e Estratégicas – Energia Limpa de Baixo Custo</h2>
            <div className="space-y-8">
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">a) Miniusinas Solares Comunitárias</h3>
                <p className="mb-1"><strong>O que são?</strong> Instalações de painéis solares em locais públicos (escolas, galpões) que geram energia e distribuem créditos na conta de luz de famílias do entorno.</p>
                <p className="mb-1"><strong>Modelo sugerido:</strong> Instalar em escola de Maranguape I ou Janga → distribuição dos créditos via consórcio. Gestão por cooperativa local ou parceria com instituto técnico.</p>
                <p><strong>Exemplo:</strong> Projeto “Sol para Todos” – Minas Gerais. Comunidades da Bahia e Ceará com energia gratuita a partir de consórcios solares.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">b) Educação e Alfabetização Energética</h3>
                <p className="mb-1"><strong>Objetivo:</strong> Empoderar a população com conhecimento prático para reduzir desperdícios e fazer escolhas conscientes.</p>
                <p className="mb-1"><strong>Temas-chaves:</strong> Como ler sua conta de energia; diferença entre aparelhos econômicos e ineficientes; troca para lâmpadas LED, uso de timers, posicionamento de geladeiras.</p>
                <p><strong>Oficinas com simulações, jogos e visitas a sistemas reais.</strong></p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">c) Kit Casa Solar Popular</h3>
                <p className="mb-1"><strong>Composição básica:</strong> Painel solar de 300W; controlador de carga; bateria de 100Ah; inversor de tensão.</p>
                <p className="mb-1"><strong>Uso:</strong> Energia para iluminação, TV, ventilador e celular. Ideal para casas com ligações instáveis ou sem rede elétrica segura.</p>
                <p><strong>Viabilidade:</strong> Projetos pilotos podem ser financiados por fundos como FINEP, ODS ONU, emendas parlamentares, ou empresas com políticas ESG.</p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">d) Eficiência Energética + Arquitetura Sustentável</h3>
                <p className="mb-1"><strong>Aplicações práticas:</strong> Pintura externa clara; cobertura verde; uso de materiais reciclados e janelas cruzadas para ventilação natural; painéis refletores e película térmica nas janelas.</p>
                <p><strong>Escolas ou postos de saúde podem virar “unidades modelo”.</strong></p>
              </div>
              <div className="p-4 rounded-lg border bg-background shadow-md">
                <h3 className="font-semibold text-xl md:text-2xl text-primary/90 mb-3">e) Cooperativas Energéticas Locais</h3>
                <p className="mb-1"><strong>Modelo social:</strong> Comunidade se organiza como cooperativa para gerar e distribuir energia, compartilhando os ganhos.</p>
                <p className="mb-1"><strong>Vantagens:</strong> Redução de tarifas; inclusão produtiva; fortalecimento do protagonismo local.</p>
                <p><strong>Exemplo real:</strong> Cooperativa COOPSOLAR no Piauí.</p>
              </div>
            </div>
          </section>
          
          <section>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-6">4. Viabilidade Sustentável</h2>
             <div className="space-y-8">
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">1. Instalação de Miniusinas Solares Comunitárias</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Sistemas solares em locais públicos com redistribuição de créditos de energia.</p>
                    <p className="text-sm mb-1"><strong>Custos médios:</strong> Sistema de 5 kWp (R$20.000–R$25.000), beneficia até 10 famílias.</p>
                    <p className="text-sm mb-1"><strong>Fontes de financiamento:</strong> Editais Neoenergia, Fundo Clima, BNDES, parcerias.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Redução de até 80% na conta de luz, geração de empregos, cooperativas.</p>
                </div>
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">2. Educação para Eficiência Energética</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Oficinas e campanhas de consumo consciente.</p>
                    <p className="text-sm mb-1"><strong>Custos estimados:</strong> Cartilhas/kits (R$300–R$700/escola), formação (gratuita c/ univ.).</p>
                    <p className="text-sm mb-1"><strong>Fontes de recurso:</strong> Programa ANEEL, extensão universitária, Sebrae.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Redução de consumo (10–30%), cultura de uso inteligente, projetos escolares.</p>
                </div>
                <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">3. Luminárias Públicas Solares em Áreas de Risco</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Postes com painéis solares e LEDs para iluminação pública.</p>
                    <p className="text-sm mb-1"><strong>Custo médio por unidade:</strong> R$1.200–R$2.000.</p>
                    <p className="text-sm mb-1"><strong>Fontes de apoio:</strong> Emendas parlamentares, Fundo Municipal de Segurança, crowdfunding.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Aumento da mobilidade noturna, redução da criminalidade, inclusão digital.</p>
                </div>
                 <div className="p-4 rounded-lg border bg-background shadow-md">
                    <h4 className="font-semibold text-lg md:text-xl text-primary/90 mb-2">4. Cooperativas Populares de Instalação e Manutenção Solar</h4>
                    <p className="text-sm mb-1"><strong>O que é:</strong> Formação técnica de jovens/adultos para trabalhar com energia solar.</p>
                    <p className="text-sm mb-1"><strong>Custo de capacitação:</strong> R$1.000–R$2.000/turma (15–20 pessoas).</p>
                    <p className="text-sm mb-1"><strong>Fontes possíveis:</strong> Pronatec, Senai, ONGs, empresas do setor.</p>
                    <p className="text-sm"><strong>Retorno:</strong> Empregabilidade, autonomia técnica local, redução de custos de manutenção.</p>
                </div>
                 <Card className="mt-6 bg-secondary">
                  <CardHeader>
                    <CardTitle className="font-headline text-lg md:text-xl text-primary">Resumo da Viabilidade Financeira e Fontes</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <p className="text-sm mb-3">O eixo de Energia Limpa busca sustentabilidade através de miniusinas solares (R$20-25 mil via BNDES/Neoenergia), educação em eficiência energética (R$300-700 com apoio ANEEL/universidades), luminárias solares (R$1.2-2 mil/un por emendas/fundos) e cooperativas de instalação solar (R$1-2 mil/turma via Pronatec/ONGs). O impacto foca na redução de custos de energia, consumo consciente e geração de renda local.</p>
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
            <h2 className="font-headline text-2xl md:text-3xl text-primary mb-5 md:mb-6">Conclusão do Eixo 3</h2>
            <div className="p-4 rounded-lg border bg-background shadow-md">
              <p>Ao promover energia solar comunitária, alfabetização energética e arquitetura eficiente, transformamos energia de mercadoria em direito básico. Este eixo é um elo direto entre sustentabilidade ambiental, autonomia econômica e justiça social nos bairros. Com ações combinadas de educação, infraestrutura leve e inovação social, é possível transformar a energia limpa em vetor de inclusão, dignidade e futuro regenerativo.</p>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}

