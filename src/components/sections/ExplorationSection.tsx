import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import Link from 'next/link';

export default function ExplorationSection() {
  return (
    <section id="exploration" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <Globe className="h-16 w-16 text-primary mx-auto mb-6" />
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
          Veja a transformação em 3D
        </h2>
        <p className="font-body text-lg text-foreground/80 max-w-2xl mx-auto mb-8">
          Explore nossa maquete interativa com as soluções planejadas para Maranguape I, Janga e o Rio Paratibe. Navegue pela transformação e visualize o futuro do bairro.
        </p>
        <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
          <Link href="https://sketchfab.com/models/exemplo-modelo3D" target="_blank" rel="noopener noreferrer">
            Abrir Visualização 3D
          </Link>
        </Button>
        <div className="mt-12 rounded-lg overflow-hidden shadow-xl aspect-video max-w-4xl mx-auto">
            {/* Placeholder for iframe or embedded 3D model viewer */}
            <iframe 
                title="Modelo 3D Interativo"
                src="https://sketchfab.com/models/c71ad29000f849c78130a789f179768a/embed?autostart=1&ui_theme=dark" 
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
