import Image from 'next/image';
import { Button } from '@/components/ui/button';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface PillarCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  imageHint: string;
  ctaText: string;
  ctaHref?: string;
  ctaAction?: () => void;
}

export default function PillarCard({
  icon: Icon,
  title,
  description,
  imageUrl,
  imageAlt,
  imageHint,
  ctaText,
  ctaHref,
  ctaAction,
}: PillarCardProps) {
  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center mb-3">
          <Icon className="h-10 w-10 text-primary mr-3" />
          <CardTitle className="font-headline text-2xl text-primary">{title}</CardTitle>
        </div>
        <div className="relative w-full h-48 rounded-md overflow-hidden">
          <Image
            src={imageUrl}
            alt={imageAlt}
            layout="fill"
            objectFit="cover"
            data-ai-hint={imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="font-body text-foreground/80 text-sm leading-relaxed">
          {description}
        </p>
      </CardContent>
      <CardFooter>
        {ctaHref ? (
          <Button variant="default" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
            <Link href={ctaHref} target={ctaHref.startsWith('http') ? '_blank' : '_self'}>{ctaText}</Link>
          </Button>
        ) : (
          <Button variant="default" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" onClick={ctaAction}>
            {ctaText}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
