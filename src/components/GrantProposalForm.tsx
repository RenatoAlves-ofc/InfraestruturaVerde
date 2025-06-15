'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { generateGrantProposal, type GrantProposalInput } from '@/ai/flows/generate-grant-proposal';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const formSchema = z.object({
  projectName: z.string().min(2, { message: 'Nome do projeto deve ter pelo menos 2 caracteres.' }),
  projectSummary: z.string().min(10, { message: 'Resumo deve ter pelo menos 10 caracteres.' }),
  projectGoals: z.string().min(10, { message: 'Metas devem ter pelo menos 10 caracteres.' }),
  targetAudience: z.string().min(5, { message: 'Público-alvo deve ter pelo menos 5 caracteres.' }),
  fundingAmount: z.coerce.number().positive({ message: 'Valor do financiamento deve ser positivo.' }),
  visualElementsDescription: z.string().min(10, {message: "Descrição de elementos visuais deve ter pelo menos 10 caracteres."}),
  format: z.enum(['narrative', 'bullet points', 'executive summary'], { required_error: "Formato é obrigatório."}),
});

export default function GrantProposalForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [generatedProposal, setGeneratedProposal] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectName: 'InfraestruturaVerde',
      projectSummary: 'Iniciativa de sustentabilidade urbana focada em Maranguape I, Janga e Rio Paratibe, com eixos em ilhas de calor, naturalização de rios e energia solar.',
      projectGoals: 'Reduzir ilhas de calor, revitalizar o Rio Paratibe, democratizar acesso à energia solar, promover engajamento comunitário e educação ambiental.',
      targetAudience: 'Moradores de Maranguape I e Janga, estudantes, poder público local, ONGs ambientais, empresas com foco em ESG.',
      fundingAmount: 50000,
      visualElementsDescription: 'Mapas da área de atuação, infográficos dos impactos esperados, fotos das comunidades e do rio, simulações 3D das intervenções.',
      format: 'narrative',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedProposal(null);
    try {
      const input: GrantProposalInput = values;
      const result = await generateGrantProposal(input);
      setGeneratedProposal(result.proposal);
      toast({
        title: 'Proposta Gerada!',
        description: 'Sua proposta de financiamento foi gerada com sucesso.',
      });
    } catch (error) {
      console.error("Error generating proposal:", error);
      toast({
        title: 'Erro ao Gerar Proposta',
        description: 'Houve um problema ao gerar sua proposta. Tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-1">
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="projectName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Nome do Projeto</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Revitalização Verde Urbana" {...field} className="font-body" />
                  </FormControl>
                  <FormMessage className="font-body"/>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fundingAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Valor do Financiamento (R$)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Ex: 25000" {...field} className="font-body"/>
                  </FormControl>
                  <FormMessage className="font-body"/>
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="projectSummary"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">Resumo do Projeto</FormLabel>
                <FormControl>
                  <Textarea placeholder="Descreva brevemente o projeto..." {...field} rows={3} className="font-body"/>
                </FormControl>
                <FormMessage className="font-body"/>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="projectGoals"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">Metas do Projeto</FormLabel>
                <FormControl>
                  <Textarea placeholder="Liste as principais metas e objetivos..." {...field} rows={3} className="font-body"/>
                </FormControl>
                <FormMessage className="font-body"/>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="targetAudience"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">Público-Alvo</FormLabel>
                <FormControl>
                  <Input placeholder="Quem será beneficiado ou envolvido?" {...field} className="font-body"/>
                </FormControl>
                <FormMessage className="font-body"/>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="visualElementsDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">Descrição dos Elementos Visuais</FormLabel>
                <FormControl>
                  <Textarea placeholder="Descreva os elementos visuais para incluir na proposta..." {...field} rows={3} className="font-body"/>
                </FormControl>
                <FormMessage className="font-body"/>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="format"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">Formato da Proposta</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="font-body">
                      <SelectValue placeholder="Selecione o formato desejado" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="font-body">
                    <SelectItem value="narrative">Narrativa</SelectItem>
                    <SelectItem value="bullet points">Tópicos (Bullet Points)</SelectItem>
                    <SelectItem value="executive summary">Resumo Executivo</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage className="font-body"/>
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-body">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Gerando...
              </>
            ) : (
              'Gerar Proposta de Financiamento'
            )}
          </Button>
        </form>
      </Form>

      {generatedProposal && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary">Proposta Gerada</CardTitle>
            <CardDescription className="font-body">Revise e utilize a proposta abaixo como base para suas solicitações de financiamento.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea readOnly value={generatedProposal} rows={15} className="font-body text-sm bg-muted/50" />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
