import Link from 'next/link';
import Image from 'next/image';
import { Leaf, Mail, MapPinIcon, Phone } from 'lucide-react';

const partnerLogos = [
  { src: 'https://placehold.co/120x60.png', alt: 'Parceiro 1', dataAiHint: 'logo' },
  { src: 'https://placehold.co/120x60.png', alt: 'Parceiro 2', dataAiHint: 'logo' },
  { src: 'https://placehold.co/120x60.png', alt: 'Parceiro 3', dataAiHint: 'logo' },
];

export default function Footer() {
  const groupMembers = [
    'João Henrique',
    'João Vitor Souza',
    'Letícia Maria',
    'Letícia Santana',
    'Luckas Alexandre',
    'Matheus Henrique',
    'Renato Alves',
    'Suzanny Moura',
  ].sort();

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <Link href="/" className="flex items-center space-x-2 mb-4">
            <Leaf className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-primary">EstruturaVerde</span>
          </Link>
          <p className="text-sm">Cuidar do presente é regenerar o futuro.</p>
          <div className="mt-3 space-y-1">
            <div>
              <p className="text-sm font-semibold text-primary">Orientação:</p>
              <p className="text-sm">Professora Beatriz Salgueiro</p>
            </div>
            <div className="mt-2">
              <p className="text-sm font-semibold text-primary">Grupo:</p>
              {groupMembers.map((member) => (
                <p key={member} className="text-sm">{member}</p>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold mb-3 text-primary">Links Úteis</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#about" className="hover:text-primary transition-colors">Sobre o Projeto</Link></li>
            <li><Link href="#pillars" className="hover:text-primary transition-colors">Nossos Eixos</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Política de Privacidade</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold mb-3 text-primary">Contato</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail size={16} /> contato@estruturaverde.org</li>
            <li className="flex items-center gap-2"><Phone size={16} /> (XX) XXXXX-XXXX</li>
            <li className="flex items-center gap-2"><MapPinIcon size={16} /> Maranguape I, Paulista - PE</li>
          </ul>
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold mb-3 text-primary">Apoiadores</h3>
          <div className="flex flex-wrap gap-4">
            {partnerLogos.map((logo, index) => (
              <Image 
                key={index} 
                src={logo.src} 
                alt={logo.alt} 
                width={100} 
                height={50} 
                className="object-contain rounded bg-background p-1"
                data-ai-hint={logo.dataAiHint}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-border pt-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} EstruturaVerde. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
