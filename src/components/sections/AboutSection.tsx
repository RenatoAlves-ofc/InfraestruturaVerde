
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Target, Eye, AlertTriangle, Map, Users, Leaf, Sun, Droplet, ZapOff } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Sobre o Projeto EstruturaVerde
          </h2>
          <p className="font-body text-base md:text-lg text-foreground/80 max-w-3xl mx-auto mb-3">
            O EstruturaVerde é uma iniciativa transformadora focada na sustentabilidade urbana e bem-estar comunitário em Paulista/PE.
          </p>
          <div className="max-w-2xl mx-auto text-left bg-secondary/30 p-4 rounded-lg shadow-sm border border-primary/20">
            <h3 className="font-headline text-lg text-primary mb-2 flex items-center"><AlertTriangle size={20} className="mr-2 text-accent" />Desafios Urgentes que Enfrentamos:</h3>
            <ul className="font-body text-sm md:text-base text-foreground/70 list-disc list-inside space-y-1">
              <li>Aumento significativo das ilhas de calor.</li>
              <li>Progressiva degradação do Rio Paratibe.</li>
              <li>Desigualdade no acesso à energia limpa e acessível.</li>
            </ul>
          </div>
          <p className="font-body text-base md:text-lg text-foreground/80 max-w-3xl mx-auto mt-3">
            Nossa atuação se concentra estrategicamente em <strong className="text-primary">Maranguape I, Janga e nas margens do Rio Paratibe</strong>, buscando construir um futuro mais resiliente e equitativo para todos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-8 animate-fade-in">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary flex items-center"><Map size={24} className="mr-3 text-primary/80" />Entendendo o Cenário Local</CardTitle>
              </CardHeader>
              <CardContent className="font-body text-foreground/80 space-y-3 text-sm md:text-base">
                <p>Paulista/PE enfrenta um quadro complexo de desafios interconectados:</p>
                <ul className="list-none space-y-2 pl-1">
                  <li className="flex items-start">
                    <Sun className="inline-block mr-3 h-5 w-5 text-primary/70 flex-shrink-0 mt-1" />
                    <span><strong>Ilhas de Calor:</strong> Resultantes da urbanização densa e da escassez de áreas verdes.</span>
                  </li>
                  <li className="flex items-start">
                    <Droplet className="inline-block mr-3 h-5 w-5 text-primary/70 flex-shrink-0 mt-1" />
                    <span><strong>Degradação Hídrica:</strong> O Rio Paratibe sofre com poluição e canalização excessiva.</span>
                  </li>
                  <li className="flex items-start">
                    <ZapOff className="inline-block mr-3 h-5 w-5 text-primary/70 flex-shrink-0 mt-1" />
                    <span><strong>Injustiça Energética:</strong> Acesso desigual à energia limpa, com alto custo para comunidades vulneráveis.</span>
                  </li>
                </ul>
                <p className="mt-4">
                  As causas incluem a falta de planejamento urbano integrado, ausência de vegetação que agrava o calor, manejo inadequado dos recursos hídricos e políticas energéticas que não priorizam a equidade. O EstruturaVerde surge como uma resposta integrada e comunitária a essas questões.
                </p>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="font-headline text-xl text-primary flex items-center"><Target size={22} className="mr-2 text-primary/80" />Nossa Missão</CardTitle>
                </CardHeader>
                <CardContent className="font-body text-foreground/80 text-sm md:text-base">
                  <p>Promover a resiliência ambiental e social através da arborização, naturalização de corpos hídricos e democratização da energia limpa, combatendo as ilhas de calor e a pobreza energética.</p>
                </CardContent>
              </Card>
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="font-headline text-xl text-primary flex items-center"><Eye size={22} className="mr-2 text-primary/80" />Nossa Visão</CardTitle>
                </CardHeader>
                <CardContent className="font-body text-foreground/80 text-sm md:text-base">
                  <p>Ser um modelo de desenvolvimento urbano sustentável, onde a harmonia entre natureza e comunidade prospera, inspirando outras regiões a adotarem práticas regenerativas.</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="sticky top-24 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://placehold.co/800x550.png" 
                alt="Mapa da área de atuação do projeto em Paulista/PE, destacando Maranguape I, Janga e Rio Paratibe"
                width={800}
                height={550}
                className="w-full h-auto object-cover"
                data-ai-hint="map region Paulista"
              />
            </div>
            <div className="mt-4 p-4 bg-secondary text-secondary-foreground rounded-lg shadow-md">
              <h4 className="font-headline text-lg font-semibold text-primary mb-2 flex items-center"><MapPin size={20} className="mr-2" />Foco da Atuação:</h4>
              <ul className="font-body text-sm space-y-1">
                <li>Comunidade de Maranguape I</li>
                <li>Região do Janga</li>
                <li>Bacia do Rio Paratibe</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-16 lg:mt-24 text-center">
            <h3 className="font-headline text-3xl font-semibold text-primary mb-6 flex items-center justify-center"><Users size={28} className="mr-3 text-primary/80" />A Voz da Comunidade: Nossos Eixos</h3>
            <p className="font-body text-foreground/80 max-w-3xl mx-auto mb-8">
              O EstruturaVerde é construído sobre três eixos principais, cada um abordando um desafio crítico identificado em colaboração com a comunidade local. Clique para explorar cada eixo em detalhe:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link href="/pillars/heat-islands" className="block p-6 bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-transparent hover:border-primary/50">
                    <Leaf size={36} className="mx-auto mb-3 text-primary"/>
                    <h4 className="font-headline text-xl text-primary mb-2">Combate às Ilhas de Calor</h4>
                    <p className="font-body text-sm text-foreground/70">Soluções verdes para reduzir a temperatura e melhorar a qualidade de vida em Maranguape I.</p>
                </Link>
                 <Link href="/pillars/paratibe-river" className="block p-6 bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-transparent hover:border-primary/50">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 text-primary lucide lucide-waves"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
                    <h4 className="font-headline text-xl text-primary mb-2">Naturalização do Rio Paratibe</h4>
                    <p className="font-body text-sm text-foreground/70">Revitalizar o rio, restaurando seu ecossistema e reintegrando-o à vida urbana.</p>
                </Link>
                 <Link href="/pillars/clean-energy" className="block p-6 bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-transparent hover:border-primary/50">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 text-primary lucide lucide-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                    <h4 className="font-headline text-xl text-primary mb-2">Energia Limpa e Acesso Justo</h4>
                    <p className="font-body text-sm text-foreground/70">Democratizar o acesso à energia solar, combatendo a pobreza energética.</p>
                </Link>
            </div>
        </div>

        <div className="mt-16 lg:mt-24 text-center">
            <h3 className="font-headline text-3xl font-semibold text-primary mb-8">Galeria de Imagens de Campo</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { src: "https://placehold.co/400x400.png", alt: "Discussão comunitária sobre o projeto EstruturaVerde", hint: "community meeting" },
                  { src: "https://placehold.co/400x400.png", alt: "Mapeamento de área para arborização em Maranguape I", hint: "urban planning" },
                  { src: "https://placehold.co/400x400.png", alt: "Margens do Rio Paratibe antes da intervenção do projeto", hint: "river bank" },
                  { src: "https://placehold.co/400x400.png", alt: "Telhado de escola local com potencial para instalação de painéis solares", hint: "school rooftop" }
                ].map((img, i) => (
                    <div key={i} className="rounded-lg overflow-hidden shadow-md aspect-square animate-fade-in group" style={{ animationDelay: `${i * 0.1 + 0.3}s` }}>
                        <Image 
                            src={img.src}
                            alt={img.alt}
                            width={400}
                            height={400}
                            className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={img.hint}
                        />
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}

    