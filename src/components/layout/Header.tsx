'use client';

import Link from 'next/link';
import { Leaf, ChevronDown, Menu, X } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from "@/components/ui/sheet";
import type { HTMLAttributeAnchorTarget } from 'react';
import { useState } from 'react';

interface NavItem {
  label: string;
  href?: string;
  target?: HTMLAttributeAnchorTarget;
  isDropdown?: boolean;
  subItems?: Array<{ label: string; href: string, target?: HTMLAttributeAnchorTarget }>;
}

const navItems: NavItem[] = [
  { label: 'Sobre', href: '/#about' },
  {
    label: 'Eixos',
    isDropdown: true,
    subItems: [
      { label: 'Combate às Ilhas de Calor', href: '/pillars/heat-islands' },
      { label: 'Naturalização do Rio Paratibe', href: '/pillars/paratibe-river' },
      { label: 'Energia Limpa e Acesso Justo', href: '/pillars/clean-energy' },
    ],
  },
  { label: 'Explorar 3D', href: '/#exploration' },
  { label: 'Depoimentos', href: '/#testimonials' },
  { label: 'Projeto', href: '/#grant-proposal' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderNavLinks = (isMobile: boolean) =>
    navItems.map((item) =>
      item.isDropdown && item.subItems ? (
        <DropdownMenu key={item.label}>
          <DropdownMenuTrigger className="flex items-center font-body text-foreground/80 transition-colors hover:text-foreground focus:outline-none py-2 px-1 w-full md:w-auto justify-start">
            {item.label}
            <ChevronDown className="ml-1 h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {item.subItems.map((subItem) => (
              <DropdownMenuItem key={subItem.label} asChild className="font-body">
                <Link href={subItem.href || '#'} target={subItem.target} onClick={() => isMobile && setIsMobileMenuOpen(false)}>{subItem.label}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Button variant="ghost" asChild key={item.label} className="font-body justify-start w-full md:w-auto px-1 text-foreground/80 hover:text-foreground">
          <Link href={item.href || '#'} target={item.target} onClick={() => isMobile && setIsMobileMenuOpen(false)}>
            {item.label}
          </Link>
        </Button>
      )
    );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container px-6 sm:px-8 flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-3" onClick={() => setIsMobileMenuOpen(false)}>
          <Leaf className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">InfraestruturaVerde</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-4 text-sm">
          {renderNavLinks(false)}
        </nav>

        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] sm:w-[320px] bg-sidebar text-sidebar-foreground p-6">
              <SheetTitle className="sr-only">Menu Principal</SheetTitle>
              <div className="flex justify-between items-center mb-6">
                <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <Leaf className="h-7 w-7 text-primary" />
                  <span className="font-headline text-xl font-bold text-primary">InfraestruturaVerde</span>
                </Link>
                <SheetClose asChild>
                   <Button variant="ghost" size="icon">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Fechar menu</span>
                  </Button>
                </SheetClose>
              </div>
              <nav className="flex flex-col space-y-3">
                {renderNavLinks(true)}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
