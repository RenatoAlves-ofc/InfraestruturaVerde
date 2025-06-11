import Link from 'next/link';
import { Leaf, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Sobre', href: '#about' },
  {
    label: 'Eixo',
    isDropdown: true,
    subItems: [
      { label: 'Combate às Ilhas de Calor', href: '#pillars' },
      { label: 'Naturalização dos Rios', href: '#pillars' },
      { label: 'Energia Limpa e Justa', href: '#pillars' },
    ],
  },
  { label: 'Explorar 3D', href: '#exploration' },
  { label: 'Depoimentos da Comunidade', href: '#testimonials' },
  { label: 'Projeto', href: '#grant-proposal' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-3"> {/* Aumentado space-x-2 para space-x-3 */}
          <Leaf className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">EstruturaVerde</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium"> {/* Aumentado space-x-6 para space-x-8 */}
          {navItems.map((item) =>
            item.isDropdown && item.subItems ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger className="flex items-center text-foreground/80 transition-colors hover:text-foreground focus:outline-none py-2 px-1"> {/* Adicionado py-2 px-1 */}
                  {item.label}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {item.subItems.map((subItem) => (
                    <DropdownMenuItem key={subItem.label} asChild>
                      <Link href={subItem.href}>{subItem.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.label}
                href={item.href || '#'}
                className="text-foreground/80 transition-colors hover:text-foreground py-2 px-1" /* Adicionado py-2 px-1 */
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
        {/* O botão "Apoie Agora" foi removido pois o item "Projeto" no menu leva para a mesma seção de financiamento */}
        {/* TODO: Mobile Menu */}
      </div>
    </header>
  );
}
