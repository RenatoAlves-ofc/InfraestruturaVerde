import GrantProposalForm from '@/components/GrantProposalForm';
import { FileText } from 'lucide-react';

export default function GrantProposalSection() {
  return (
    <section id="grant-proposal" className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <FileText className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Gerador de Proposta de Financiamento
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-3xl mx-auto">
            Utilize nossa ferramenta inteligente para criar rascunhos de propostas de financiamento personalizadas. Preencha os detalhes do seu projeto e deixe a IA ajudar você a articular suas ideias de forma impactante.
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-card p-6 sm:p-8 rounded-xl shadow-xl">
            <GrantProposalForm />
        </div>
      </div>
    </section>
  );
}
