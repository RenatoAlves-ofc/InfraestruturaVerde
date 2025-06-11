
import TestimonialCard from '@/components/TestimonialCard';
import { Users } from 'lucide-react';

const testimonials = [
  {
    quote: "A estratégia de arborização e criação de corredores verdes é fundamental. Isso pode realmente diminuir a temperatura local e melhorar nosso bem-estar diário.",
    author: "Maria Silva",
    role: "Moradora de Maranguape I",
  },
  {
    quote: "Ver o Rio Paratibe ser naturalizado, com a volta da mata ciliar, não é só beleza. É uma solução eficaz para a saúde do rio e para a nossa proteção contra enchentes.",
    author: "João Pereira",
    role: "Estudante Universitário Engajado",
  },
  {
    quote: "A energia solar comunitária representa uma mudança real: contas mais baixas e um futuro energético mais justo e sustentável para todos nós aqui.",
    author: "Ana Costa",
    role: "Professora e Líder Comunitária",
  },
  {
    quote: "As soluções propostas para as ilhas de calor, como telhados verdes e pavimentação permeável, são tecnicamente sólidas e têm potencial para transformar positivamente o microclima urbano.",
    author: "Dr. Carlos Almeida",
    role: "Urbanista e Pesquisador Climático",
  },
  {
    quote: "Restaurar o ecossistema do Paratibe é mais do que um projeto ambiental; é uma ação concreta para melhorar a qualidade da água e a resiliência da nossa comunidade frente às mudanças climáticas.",
    author: "Sofia Lima",
    role: "Representante da Associação de Moradores do Janga",
  },
  {
    quote: "A capacitação técnica em energia solar e a formação de cooperativas são ideias muito efetivas. Além de energia limpa, isso pode gerar renda e novas oportunidades de trabalho para os jovens.",
    author: "Roberto Santos",
    role: "Pequeno Empreendedor Local",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Users className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Vozes da Comunidade e Especialistas
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-2xl mx-auto">
            Veja como moradores, estudantes, professores e especialistas percebem o potencial transformador do EstruturaVerde.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
             <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
                <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
