import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatarUrl: string;
  avatarHint: string;
}

export default function TestimonialCard({ quote, author, role, avatarUrl, avatarHint }: TestimonialCardProps) {
  return (
    <Card className="bg-background shadow-lg h-full flex flex-col">
      <CardContent className="p-6 flex-grow flex flex-col items-center text-center">
        <Quote className="h-8 w-8 text-accent mb-4 transform scale-x-[-1]" />
        <p className="font-body text-foreground/80 italic mb-6 flex-grow">"{quote}"</p>
        <div className="flex flex-col items-center">
           <Image
            src={avatarUrl}
            alt={`Avatar de ${author}`}
            width={70}
            height={70}
            className="rounded-full mb-3 border-2 border-primary p-0.5"
            data-ai-hint={avatarHint}
          />
          <h4 className="font-headline text-lg font-semibold text-primary">{author}</h4>
          <p className="font-body text-sm text-accent">{role}</p>
        </div>
      </CardContent>
    </Card>
  );
}
