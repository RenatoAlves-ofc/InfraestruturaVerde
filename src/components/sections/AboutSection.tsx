import Image from 'next/image';
import { MapPin } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Sobre o Projeto Estrutura Verde
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto">
            O Estrutura Verde é uma iniciativa transformadora focada na sustentabilidade urbana e bem-estar comunitário. Em Paulista/PE, enfrentamos desafios como o aumento das ilhas de calor, a degradação do Rio Paratibe e a desigualdade no acesso à energia. Nossa atuação se concentra em Maranguape I, Janga e nas margens do Rio Paratibe, buscando construir um futuro mais resiliente e equitativo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h3 className="font-headline text-2xl font-semibold text-primary mb-3">Entendendo o Cenário</h3>
            <p className="font-body mb-4 text-foreground/80">
              Paulista/PE apresenta um aumento preocupante das ilhas de calor, a contínua degradação do Rio Paratibe e uma notável desigualdade no acesso à energia limpa e acessível. As causas desses problemas são complexas e interligadas, incluindo a urbanização densa com poucas áreas verdes, a progressiva ausência de vegetação que agrava o calor, a canalização de trechos do rio que prejudica seu ecossistema, e o alto custo da energia que afeta desproporcionalmente as comunidades. O Estrutura Verde surge para endereçar essas questões de forma integrada.
            </p>
            <h3 className="font-headline text-2xl font-semibold text-primary mb-3">Nossa Missão</h3>
            <p className="font-body mb-4 text-foreground/80">
              Promover a resiliência ambiental e social através da arborização, naturalização de corpos hídricos e democratização da energia limpa, combatendo as ilhas de calor e a pobreza energética.
            </p>
            <h3 className="font-headline text-2xl font-semibold text-primary mb-3">Nossa Visão</h3>
            <p className="font-body text-foreground/80">
              Ser um modelo de desenvolvimento urbano sustentável, onde a harmonia entre natureza e comunidade prospera, inspirando outras regiões a adotarem práticas regenerativas.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Image
              src="https://placehold.co/800x500.png"
              alt="Mapa interativo da área de atuação do projeto"
              width={800}
              height={500}
              className="w-full h-auto object-cover"
              data-ai-hint="map region"
            />
            <div className="p-4 bg-secondary text-secondary-foreground flex items-center justify-center text-sm">
              <MapPin size={18} className="mr-2 text-primary" />
              <div className="text-left">
                <p className="font-semibold">Áreas de atuação:</p>
                <p>Maranguape I, Janga e Rio Paratibe</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
            <h3 className="font-headline text-3xl font-semibold text-primary mb-6">Galeria de Fotos de Campo</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1,2,3,4].map(i => (
                    <div key={i} className="rounded-lg overflow-hidden shadow-md aspect-square animate-fade-in" style={{ animationDelay: `${i * 0.1 + 0.3}s` }}>
                        <Image 
                            src={`https://placehold.co/400x400.png`}
                            alt={`Foto de campo ${i}`}
                            width={400}
                            height={400}
                            className="w-full h-full object-cover"
                            data-ai-hint="field work"
                        />
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
