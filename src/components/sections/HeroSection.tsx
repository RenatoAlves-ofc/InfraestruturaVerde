import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center text-center text-white overflow-hidden">
      <Image
        src="https://i.ibb.co/hJ3Ydgwb/cidade-sustentavel-infraestutura-verde.jpg"
        alt="Cidade sustentável com infraestrutura verde, representando o projeto Estrutura Verde"
        layout="fill"
        objectFit="cover"
        quality={80}
        className="z-0"
        priority // Added priority to hint Next.js to load this LCP image faster
        data-ai-hint="sustainable city green infrastructure"
      />
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      <div className="relative z-20 container mx-auto px-4 py-16 animate-fade-in">
        <h1 className="font-headline text-5xl md:text-7xl font-bold mb-6">
          Estrutura Verde
        </h1>
        <p className="font-body text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
          Cuidar do presente é regenerar o futuro.
        </p>
        <div className="space-x-4">
          <Button size="lg" variant="default" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
            <Link href="#pillars">Conheça os Eixos</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground" asChild>
            <Link href="#exploration">Ver em 3D</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
