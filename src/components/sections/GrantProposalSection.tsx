import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react'; // Ícone alterado de FileText para Leaf

export default function GrantProposalSection() {
  return (
    <section id="grant-proposal" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Leaf className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            EstruturaVerde: Nosso Compromisso em Ação
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto">
            O Projeto EstruturaVerde é um convite à transformação. Acreditamos no poder da natureza e da comunidade para construir um futuro mais verde, justo e resiliente para Paulista/PE. Juntos, podemos combater as ilhas de calor, revitalizar o Rio Paratibe e democratizar o acesso à energia limpa.
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-card p-6 sm:p-8 rounded-xl shadow-xl text-center">
            <h3 className="font-headline text-2xl text-primary mb-4">Faça Parte da Mudança</h3>
            <p className="font-body text-foreground/80 mb-6">
              Seu apoio é fundamental para que nossas iniciativas continuem crescendo e beneficiando mais pessoas. Cada contribuição, seja ela qual for, nos ajuda a plantar mais árvores, recuperar nosso rio e levar energia limpa para quem precisa.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Apoie Agora
            </Button>
            <p className="text-xs text-muted-foreground mt-4">
              (Funcionalidade de doação em breve)
            </p>
        </div>
      </div>
    </section>
  );
}
