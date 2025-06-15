import Link from 'next/link';
import Image from 'next/image';
import { Leaf } from 'lucide-react';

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
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Link href="/" className="flex items-center space-x-2 mb-4">
            <Leaf className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-primary">InfraestruturaVerde</span>
          </Link>
          <p className="text-sm font-body">Cuidar do presente é regenerar o futuro.</p>
          <div className="mt-3 space-y-1">
            <div>
              <p className="text-sm font-semibold text-primary font-body">Orientação:</p>
              <p className="text-sm font-body">Professora Beatriz Salgueiro</p>
            </div>
            <div className="mt-2">
              <p className="text-sm font-semibold text-primary font-body">Grupo:</p>
              {groupMembers.map((member) => (
                <p key={member} className="text-sm font-body">{member}</p>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold mb-3 text-primary">Links Úteis</h3>
          <ul className="space-y-2 text-sm font-body">
            <li><Link href="/#about" className="hover:text-primary transition-colors">Sobre o Projeto</Link></li>
            <li><Link href="/#pillars" className="hover:text-primary transition-colors">Nossos Eixos</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Política de Privacidade</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-8 border-t border-border pt-8 text-center text-sm font-body">
        <p>&copy; {new Date().getFullYear()} InfraestruturaVerde. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
