import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Trees, Waves, Zap } from 'lucide-react';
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
        <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto mb-10">
          Navegue por uma <strong>simulação conceitual em 3D</strong> e veja como as soluções do InfraestruturaVerde podem transformar Maranguape I, Janga e as margens do Rio Paratibe. Esta maquete virtual oferece uma representação artística do nosso plano.
        </p>

        <Card className="max-w-2xl mx-auto mb-10 text-left shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary">Ao Explorar o Modelo, Você Verá:</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="font-body text-foreground/80 space-y-3 list-disc list-inside">
              <li className="flex items-start">
                <Trees className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
                <span>Propostas de corredores verdes e arborização para o combate às ilhas de calor.</span>
              </li>
              <li className="flex items-start">
                <Waves className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
                <span>Conceitos para a naturalização das margens do Rio Paratibe, incluindo sugestões de mata ciliar.</span>
              </li>
              <li className="flex items-start">
                <Zap className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
                <span>Ideias de localização para iniciativas de energia limpa comunitária, como miniusinas solares.</span>
              </li>
              <li className="flex items-start">
                <Globe className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
                <span>Uma representação visual integrada do futuro sustentável que o InfraestruturaVerde almeja para as comunidades.</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
          <Link href={tinkercadModelUrl} target="_blank" rel="noopener noreferrer">
            Abrir Maquete 3D no Tinkercad
          </Link>
        </Button>
      </div>
    </section>
  );
}
