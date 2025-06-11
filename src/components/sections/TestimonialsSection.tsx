import TestimonialCard from '@/components/TestimonialCard';
import { Users } from 'lucide-react';

const testimonials = [
  {
    quote: "O projeto Estrutura Verde trouxe mais vida e esperança para nossa comunidade. As árvores já fazem a diferença no calor!",
    author: "Maria Silva",
    role: "Moradora de Maranguape I",
    avatarUrl: "https://placehold.co/100x100.png",
    avatarHint: "person portrait",
  },
  {
    quote: "Como estudante, participar das ações de naturalização do Rio Paratibe foi uma experiência incrível de aprendizado e cidadania.",
    author: "João Pereira",
    role: "Estudante Universitário",
    avatarUrl: "https://placehold.co/100x100.png",
    avatarHint: "person portrait",
  },
  {
    quote: "A iniciativa de energia solar é um marco para combater a pobreza energética e promover a sustentabilidade em nossa região.",
    author: "Ana Costa",
    role: "Professora Local",
    avatarUrl: "https://placehold.co/100x100.png",
    avatarHint: "person portrait",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Users className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Depoimentos da Comunidade
          </h2>
          <p className="font-body text-lg text-foreground/80 max-w-2xl mx-auto">
            Ouça o que moradores, estudantes e professores têm a dizer sobre o impacto do Estrutura Verde.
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
