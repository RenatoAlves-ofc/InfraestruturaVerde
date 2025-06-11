import Image from 'next/image';
import { Button } from '@/components/ui/button';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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
  viabilityTitle?: string;
  viabilityDetails?: string;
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
  viabilityTitle,
  viabilityDetails,
}: PillarCardProps) {
  return (
    <Card className="group flex flex-col h-full shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out overflow-hidden hover:scale-[1.03]">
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
            className="transform transition-transform duration-300 ease-in-out group-hover:scale-110"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="font-body text-foreground/80 text-sm leading-relaxed mb-3">
          {description}
        </p>
        {viabilityTitle && viabilityDetails && (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="viability" className="border-b-0">
              <AccordionTrigger className="text-sm font-semibold py-2 text-primary hover:no-underline hover:text-primary/90 [&[data-state=open]>svg]:text-primary">
                {viabilityTitle}
              </AccordionTrigger>
              <AccordionContent className="text-xs text-foreground/70 pt-1 pb-2">
                {viabilityDetails}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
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
