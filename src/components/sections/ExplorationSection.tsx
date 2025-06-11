import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import Link from 'next/link';

export default function ExplorationSection() {
  const tinkercadModelUrl = "https://www.tinkercad.com/things/3eEli12OYzW-maquete-do-projeto-de-infraestrutura-verde?sharecode=bBBC1FjqoG4q8eDG25kE7Edca1_S6HXq8I8SEOxjGVc";
  const tinkercadEmbedUrl = "https://www.tinkercad.com/embed/3eEli12OYzW";

  return (
    <section id="exploration" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <Globe className="h-16 w-16 text-primary mx-auto mb-6" />
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
          Veja a transformação em 3D
        </h2>
        <p className="font-body text-lg text-foreground/80 max-w-2xl mx-auto mb-8">
          Explore nossa maquete interativa com as soluções planejadas para Maranguape I, Janga e o Rio Paratibe. Navegue pela transformação e visualize o futuro do bairro diretamente aqui ou abra no Tinkercad para mais opções.
        </p>
        <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground mb-10" asChild>
          <Link href={tinkercadModelUrl} target="_blank" rel="noopener noreferrer">
            Abrir no Tinkercad
          </Link>
        </Button>
        <div className="mt-12 rounded-lg overflow-hidden shadow-xl aspect-video max-w-4xl mx-auto">
            <iframe 
                title="Maquete do Projeto de Infraestrutura Verde - Tinkercad"
                src={tinkercadEmbedUrl}
                allow="autoplay; fullscreen; vr" 
                allowFullScreen
                className="w-full h-full border-0"
                loading="lazy"
            ></iframe>
        </div>
      </div>
    </section>
  );
}
