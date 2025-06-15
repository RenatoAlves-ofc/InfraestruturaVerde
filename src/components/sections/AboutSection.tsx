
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
            Sobre o Projeto InfraestruturaVerde
          </h2>
          <p className="font-body text-base md:text-lg text-foreground/80 max-w-3xl mx-auto mb-3">
            O InfraestruturaVerde é uma iniciativa transformadora focada na sustentabilidade urbana e bem-estar comunitário em Paulista/PE.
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
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary flex items-center"><Map size={24} className="mr-3 text-primary/80" />Entendendo o Cenário Local</CardTitle>
              </CardHeader>
              <CardContent className="font-body text-foreground/80 space-y-3 text-sm md:text-base">
                <p>Paulista/PE enfrenta um quadro complexo de desafios interconectados:</p>
                <ul className="list-none space-y-4 pl-1">
                  <li className="flex items-start">
                    <Sun className="inline-block mr-3 h-5 w-5 text-primary/70 flex-shrink-0 mt-1" />
                    <div>
                      <strong>Ilhas de Calor:</strong>
                      <span className="block text-foreground/70 text-xs md:text-sm mt-0.5">
                        Resultantes da urbanização densa e da escassez de áreas verdes.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Droplet className="inline-block mr-3 h-5 w-5 text-primary/70 flex-shrink-0 mt-1" />
                    <div>
                      <strong>Degradação Hídrica:</strong>
                      <span className="block text-foreground/70 text-xs md:text-sm mt-0.5">
                        O Rio Paratibe sofre com poluição e canalização excessiva.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <ZapOff className="inline-block mr-3 h-5 w-5 text-primary/70 flex-shrink-0 mt-1" />
                    <div>
                      <strong>Injustiça Energética:</strong>
                      <span className="block text-foreground/70 text-xs md:text-sm mt-0.5">
                        Acesso desigual à energia limpa, com alto custo para comunidades vulneráveis.
                      </span>
                    </div>
                  </li>
                </ul>
                <p className="mt-4">
                  As causas incluem a falta de planejamento urbano integrado, ausência de vegetação que agrava o calor, manejo inadequado dos recursos hídricos e políticas energéticas que não priorizam a equidade. O InfraestruturaVerde surge como uma resposta integrada e comunitária a essas questões.
                </p>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="font-headline text-xl text-primary flex items-center"><Target size={22} className="mr-2 text-primary/80" />Nossa Missão</CardTitle>
                </CardHeader>
                <CardContent className="font-body text-foreground/80 text-sm md:text-base">
                  <p>Promover a resiliência ambiental e social através da arborização, naturalização de corpos hídricos e democratização da energia limpa, combatendo as ilhas de calor e a pobreza energética.</p>
                </CardContent>
              </Card>
              <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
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
            <div className="rounded-lg overflow-hidden shadow-xl mb-6 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <Image
                src="https://i.ibb.co/zhpXdc7L/Engajamento-comunit-rio-em-Maranguape-I-1.jpg"
                alt="Membros da comunidade e equipe do projeto InfraestruturaVerde discutindo planos em Maranguape I"
                width={800}
                height={500}
                className="w-full h-auto object-cover"
                data-ai-hint="community planning"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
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
            <h3 className="font-headline text-3xl font-semibold text-primary mb-8">Galeria de Imagens de Campo</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { src: "https://i.ibb.co/q3pJK3Vk/Engajamento-comunit-rio-em-Maranguape-I.jpg", alt: "Discussão comunitária sobre o projeto InfraestruturaVerde em Maranguape I.", hint: "community meeting", caption: "Engajamento comunitário em Maranguape I" },
                  { src: "https://i.ibb.co/F4xLm72g/Planejamento-de-arboriza-o-local.jpg", alt: "Mapeamento de área para arborização em Maranguape I, com foco em criar corredores verdes.", hint: "urban planning", caption: "Planejamento de arborização local" },
                  { src: "https://i.ibb.co/CKy8mSsV/Rio-Paratibe-diagn-stico-inicial.jpg", alt: "Margens do Rio Paratibe antes da intervenção do projeto, evidenciando a necessidade de naturalização.", hint: "river bank", caption: "Rio Paratibe: diagnóstico inicial" },
                  { src: "https://i.ibb.co/21Ph8cQ6/Potencial-para-energia-solar-e-hortas.jpg", alt: "Telhado de escola local com potencial para instalação de painéis solares e horta comunitária.", hint: "school rooftop", caption: "Potencial para energia solar e hortas" }
                ].map((img, i) => (
                    <div key={i} className="rounded-lg overflow-hidden shadow-md aspect-square animate-fade-in group relative transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-[1.03]" style={{ animationDelay: `${i * 0.1 + 0.3}s` }}>
                        <Image 
                            src={img.src}
                            alt={img.alt}
                            width={400}
                            height={400}
                            className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110"
                            data-ai-hint={img.hint}
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {img.caption}
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
