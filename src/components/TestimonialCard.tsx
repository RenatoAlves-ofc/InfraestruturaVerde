import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
}

export default function TestimonialCard({ quote, author, role }: TestimonialCardProps) {
  return (
    <Card className="bg-background shadow-lg h-full flex flex-col hover:shadow-xl transition-all duration-300 ease-in-out hover:scale-[1.02]">
      <CardContent className="p-6 flex-grow flex flex-col items-center text-center">
        <Quote className="h-8 w-8 text-accent mb-4 transform scale-x-[-1]" />
        <p className="font-body text-foreground/80 italic mb-6 flex-grow">"{quote}"</p>
        <div className="flex flex-col items-center">
          <h4 className="font-headline text-lg font-semibold text-primary">{author}</h4>
          <p className="font-body text-sm text-accent">{role}</p>
        </div>
      </CardContent>
    </Card>
  );
}
