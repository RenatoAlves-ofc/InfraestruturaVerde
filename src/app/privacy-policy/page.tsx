
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-12 md:py-16 min-h-screen animate-fade-in">
        <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-primary mb-8 md:mb-10 text-center">Política de Privacidade</h1>
        <div className="space-y-8 font-body text-foreground/80 max-w-3xl mx-auto">

          <section>
            <p>Bem-vindo à Política de Privacidade do EstruturaVerde.</p>
            <p className="mt-2">Esta página informa sobre nossas políticas relativas à coleta, uso e divulgação de dados pessoais quando você usa nosso Serviço e as escolhas que você associou a esses dados.</p>
          </section>
          
          <section>
            <h2 className="font-headline text-2xl lg:text-3xl text-primary mb-4">Coleta e Uso de Informações</h2>
            <p>Coletamos vários tipos diferentes de informações para diversos fins, para fornecer e melhorar nosso Serviço para você.</p>
            
            <div className="mt-6 space-y-5">
              <h3 className="font-headline text-xl lg:text-2xl text-primary mb-3">Tipos de Dados Coletados</h3>
              
              <div className="pl-2 md:pl-4">
                <h4 className="font-headline text-lg lg:text-xl text-primary/90 mb-2">Dados Pessoais</h4>
                <p>Ao usar nosso Serviço, podemos solicitar que você nos forneça certas informações de identificação pessoal que podem ser usadas para contatá-lo ou identificá-lo ("Dados Pessoais"). Informações de identificação pessoal podem incluir, mas não se limitam a:</p>
                <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
                  <li>Endereço de e-mail</li>
                  <li>Nome e sobrenome</li>
                  <li>Número de telefone</li>
                  <li>Cookies e Dados de Uso</li>
                </ul>
              </div>

              <div className="pl-2 md:pl-4">
                <h4 className="font-headline text-lg lg:text-xl text-primary/90 mb-2">Dados de Uso</h4>
                <p>Também podemos coletar informações sobre como o Serviço é acessado e usado ("Dados de Uso"). Esses Dados de Uso podem incluir informações como o endereço de Protocolo de Internet do seu computador (por exemplo, endereço IP), tipo de navegador, versão do navegador, as páginas do nosso Serviço que você visita, a hora e data da sua visita, o tempo gasto nessas páginas, identificadores únicos de dispositivos e outros dados de diagnóstico.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-2xl lg:text-3xl text-primary mb-4">Uso de Dados</h2>
            <p>O EstruturaVerde usa os dados coletados para diversos fins:</p>
            <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
              <li>Para fornecer e manter nosso Serviço</li>
              <li>Para notificá-lo sobre alterações em nosso Serviço</li>
              <li>Para permitir que você participe de recursos interativos do nosso Serviço quando você optar por fazê-lo</li>
              <li>Para fornecer suporte ao cliente</li>
              <li>Para coletar análises ou informações valiosas para que possamos melhorar nosso Serviço</li>
              <li>Para monitorar o uso do nosso Serviço</li>
              <li>Para detectar, prevenir e resolver problemas técnicos</li>
            </ul>
          </section>

          <section>
            <h2 className="font-headline text-2xl lg:text-3xl text-primary mb-4">Segurança dos Dados</h2>
            <p>A segurança dos seus dados é importante para nós, mas lembre-se que nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro. Embora nos esforcemos para usar meios comercialmente aceitáveis para proteger seus Dados Pessoais, não podemos garantir sua segurança absoluta.</p>
          </section>

          <section>
            <h2 className="font-headline text-2xl lg:text-3xl text-primary mb-4">Alterações nesta Política de Privacidade</h2>
            <p>Podemos atualizar nossa Política de Privacidade de tempos em tempos. Notificaremos você sobre quaisquer alterações publicando a nova Política de Privacidade nesta página.</p>
            <p className="mt-2">Aconselhamos que você revise esta Política de Privacidade periodicamente para quaisquer alterações. As alterações a esta Política de Privacidade entram em vigor quando são publicadas nesta página.</p>
          </section>

          <section>
            <h2 className="font-headline text-2xl lg:text-3xl text-primary mb-4">Contate-Nos</h2>
            <p>Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco:</p>
            <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
              <li>Por e-mail: contato@estruturaverde.org</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
