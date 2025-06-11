import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-16 min-h-screen">
        <h1 className="font-headline text-4xl text-primary mb-8">Política de Privacidade</h1>
        <div className="space-y-4 font-body text-foreground/80">
          <p>Bem-vindo à Política de Privacidade do EstruturaVerde.</p>
          <p>Esta página informa sobre nossas políticas relativas à coleta, uso e divulgação de dados pessoais quando você usa nosso Serviço e as escolhas que você associou a esses dados.</p>
          
          <h2 className="font-headline text-2xl text-primary pt-4">Coleta e Uso de Informações</h2>
          <p>Coletamos vários tipos diferentes de informações para diversos fins, para fornecer e melhorar nosso Serviço para você.</p>
          
          <h3 className="font-headline text-xl text-primary pt-2">Tipos de Dados Coletados</h3>
          <h4>Dados Pessoais</h4>
          <p>Ao usar nosso Serviço, podemos solicitar que você nos forneça certas informações de identificação pessoal que podem ser usadas para contatá-lo ou identificá-lo ("Dados Pessoais"). Informações de identificação pessoal podem incluir, mas não se limitam a:</p>
          <ul className="list-disc list-inside ml-4">
            <li>Endereço de e-mail</li>
            <li>Nome e sobrenome</li>
            <li>Número de telefone</li>
            <li>Cookies e Dados de Uso</li>
          </ul>

          <h4>Dados de Uso</h4>
          <p>Também podemos coletar informações sobre como o Serviço é acessado e usado ("Dados de Uso"). Esses Dados de Uso podem incluir informações como o endereço de Protocolo de Internet do seu computador (por exemplo, endereço IP), tipo de navegador, versão do navegador, as páginas do nosso Serviço que você visita, a hora e data da sua visita, o tempo gasto nessas páginas, identificadores únicos de dispositivos e outros dados de diagnóstico.</p>

          <h2 className="font-headline text-2xl text-primary pt-4">Uso de Dados</h2>
          <p>O EstruturaVerde usa os dados coletados para diversos fins:</p>
          <ul className="list-disc list-inside ml-4">
            <li>Para fornecer e manter nosso Serviço</li>
            <li>Para notificá-lo sobre alterações em nosso Serviço</li>
            <li>Para permitir que você participe de recursos interativos do nosso Serviço quando você optar por fazê-lo</li>
            <li>Para fornecer suporte ao cliente</li>
            <li>Para coletar análises ou informações valiosas para que possamos melhorar nosso Serviço</li>
            <li>Para monitorar o uso do nosso Serviço</li>
            <li>Para detectar, prevenir e resolver problemas técnicos</li>
          </ul>

          <h2 className="font-headline text-2xl text-primary pt-4">Segurança dos Dados</h2>
          <p>A segurança dos seus dados é importante para nós, mas lembre-se que nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro. Embora nos esforcemos para usar meios comercialmente aceitáveis para proteger seus Dados Pessoais, não podemos garantir sua segurança absoluta.</p>

          <h2 className="font-headline text-2xl text-primary pt-4">Alterações nesta Política de Privacidade</h2>
          <p>Podemos atualizar nossa Política de Privacidade de tempos em tempos. Notificaremos você sobre quaisquer alterações publicando a nova Política de Privacidade nesta página.</p>
          <p>Aconselhamos que você revise esta Política de Privacidade periodicamente para quaisquer alterações. As alterações a esta Política de Privacidade entram em vigor quando são publicadas nesta página.</p>

          <h2 className="font-headline text-2xl text-primary pt-4">Contate-Nos</h2>
          <p>Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco:</p>
          <ul className="list-disc list-inside ml-4">
            <li>Por e-mail: contato@estruturaverde.org</li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
