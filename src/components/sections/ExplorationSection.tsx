import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import Link from 'next/link';

export default function ExplorationSection() {
  const tinkercadModelUrl = "https://www.tinkercad.com/things/3eEli12OYzW-maquete-do-projeto-de-infraestrutura-verde?sharecode=bBBC1FjqoG4q8eDG25kE7Edca1_S6HXq8I8SEOxjGVc";

  return (
    <section id="exploration" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <Globe className="h-16 w-16 text-primary mx-auto mb-6" />
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
          Explore Nossa Visão em 3D
        </h2>
        <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto mb-8">
          Navegue por uma <strong>simulação conceitual em 3D</strong> de como as soluções do EstruturaVerde podem transformar Maranguape I, Janga e as margens do Rio Paratibe. Esta maquete virtual oferece uma representação artística do nosso plano. Clique no botão abaixo para explorar o modelo no Tinkercad e ter uma ideia do futuro que estamos construindo juntos.
        </p>
        <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground mb-10" asChild>
          <Link href={tinkercadModelUrl} target="_blank" rel="noopener noreferrer">
            Abrir Maquete 3D no Tinkercad
          </Link>
        </Button>
      </div>
    </section>
  );
}
