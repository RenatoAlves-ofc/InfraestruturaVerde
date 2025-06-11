import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Início', href: '#hero' },
  { label: 'Sobre', href: '#about' },
  { label: 'Eixos', href: '#pillars' },
  { label: 'Explorar 3D', href: '#exploration' },
  { label: 'Depoimentos', href: '#testimonials' },
  { label: 'Financiamento', href: '#grant-proposal' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Leaf className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">VerdeConectar</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-foreground/80 transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button variant="default" size="sm" className="hidden md:inline-flex bg-accent hover:bg-accent/90 text-accent-foreground">
           {/* Link de Apoie Agora removido, pode ser redirecionado para outra seção se necessário ou removido completamente */}
           <Link href="#grant-proposal">Apoie Agora</Link>
        </Button>
        {/* TODO: Mobile Menu */}
      </div>
    </header>
  );
}
