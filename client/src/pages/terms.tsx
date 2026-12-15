import { Music, Home, Sun, Moon, Globe, Scale, Shield, FileText, Clock, Users, AlertTriangle, CheckCircle, XCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";

const translations = {
  en: {
    title: "Terms of Service",
    subtitle: "Last updated: December 15, 2026",
    description: "Please read before adding Nyxro to your server.",
    backHome: "Back to Home",
    lastUpdated: "Last updated",
    sections: {
      acceptance: {
        title: "1. Accepting these terms",
        content: [
          "By adding Nyxro to your server or using it, you agree to these terms. If you do not agree, please do not add the bot.",
          "These terms apply to all users, administrators, and anyone interacting with the bot."
        ]
      },
      description: {
        title: "2. What Nyxro is",
        content: [
          "Nyxro is a Discord bot for music (YouTube, Spotify, SoundCloud, etc.) and moderation tools.",
          "The service is provided \"as is\"; we aim for solid uptime and quality, but we do not guarantee perfect or uninterrupted service."
        ]
      },
      userResponsibilities: {
        title: "3. Your responsibilities",
        content: [
          "You are responsible for activity on your account and server when using Nyxro.",
          "Do not use the bot for illegal activities, including copyright violations, harassment, spam, or harmful content.",
          "No reverse engineering, decompiling, or attempting to exploit the bot or its infrastructure.",
          "Administrators: manage bot permissions and ensure appropriate usage in your community."
        ]
      },
      musicUsage: {
        title: "4. Music & content",
        content: [
          "Nyxro streams from third-party platforms (YouTube, Spotify, SoundCloud...). We do not host, store, or distribute copyrighted content.",
          "Playback is for personal, non-commercial use only. You must follow each platform's terms of service.",
          "We are not responsible for the availability, quality, or legality of third-party content.",
          "Platform limits, rate limits, or API changes may affect functionality."
        ]
      },
      moderation: {
        title: "5. Moderation tools",
        content: [
          "Ban, kick, mute, purge; these are tools to help you manage your server. How you use them is your responsibility.",
          "We are not liable for actions taken with these tools.",
          "Ensure you have the proper permissions and follow Discord's Community Guidelines.",
          "Abusing moderation tools to harass or unfairly target users may result in restricted bot access."
        ]
      },
      dataPrivacy: {
        title: "6. Data & privacy",
        content: [
          "We collect only what is necessary: server IDs, user IDs (for moderation logs), command statistics.",
          "No selling, renting, or sharing data for marketing purposes.",
          "Data is stored securely and retained only as long as needed for the bot to function.",
          "Full details in our Privacy Policy."
        ]
      },
      beta: {
        title: "7. Beta program",
        content: [
          "The beta bot provides early access to experimental features.",
          "It may be unstable, contain bugs, or have features removed without notice.",
          "By using it, you accept these risks.",
          "Beta access may be revoked at any time."
        ]
      },
      modifications: {
        title: "8. Changes to the service",
        content: [
          "We may modify, suspend, or discontinue any part of the bot at any time without prior notice.",
          "Features may be added, changed, or removed based on development priorities, platform changes, or legal requirements.",
          "Continued use of the bot after changes constitutes acceptance of the updated terms."
        ]
      },
      termination: {
        title: "9. Termination",
        content: [
          "We may restrict or terminate your access if you violate these terms, abuse the service, or engage in harmful behavior.",
          "Administrators may remove the bot from their server at any time.",
          "Upon termination, your right to use the bot ends immediately."
        ]
      },
      liability: {
        title: "10. Liability limits",
        content: [
          "To the maximum extent permitted by law, Nyxro and its developers are not liable for indirect, incidental, special, consequential, or punitive damages.",
          "We are not responsible for data loss, service interruptions, or damages arising from bot usage.",
          "Total liability shall not exceed the amount you have paid for the service (which is $0 for free usage)."
        ]
      },
      governingLaw: {
        title: "11. Governing law",
        content: [
          "These terms are governed by the laws of Brazil.",
          "Disputes shall be resolved in Brazilian courts."
        ]
      },
      contact: {
        title: "12. Contact",
        content: [
          "Questions? Reach us at:",
          "• Discord Support Server: https://discord.gg/MT7RPUQA3d",
          "• Developer: @rablonkk (Pablo Rafael)"
        ]
      }
    },
    effectiveDate: "Effective date: December 15, 2026",
    acceptNotice: "By continuing to use Nyxro, you acknowledge that you have read, understood, and agree to these Terms of Service."
  },
  pt: {
    title: "Termos de Serviço",
    subtitle: "Última atualização: 15 de dezembro de 2026",
    description: "Leia antes de adicionar o Nyxro ao seu servidor.",
    backHome: "Voltar ao Início",
    lastUpdated: "Última atualização",
    sections: {
      acceptance: {
        title: "1. Aceitando estes termos",
        content: [
          "Ao adicionar o Nyxro ao seu servidor ou usá-lo, você concorda com estes termos. Se não concorda, não adicione o bot.",
          "Estes termos se aplicam a todos os usuários, administradores e qualquer pessoa interagindo com o bot."
        ]
      },
      description: {
        title: "2. O que é o Nyxro",
        content: [
          "O Nyxro é um bot de Discord para música (YouTube, Spotify, SoundCloud...) e ferramentas de moderação.",
          "O serviço é fornecido \"como está\"; buscamos boa disponibilidade e qualidade, mas não garantimos serviço perfeito ou ininterrupto."
        ]
      },
      userResponsibilities: {
        title: "3. Suas responsabilidades",
        content: [
          "Você é responsável pelo que ocorre na sua conta e servidor ao usar o Nyxro.",
          "Não use o bot para atividades ilegais, incluindo violação de direitos autorais, assédio, spam ou conteúdo prejudicial.",
          "Nada de engenharia reversa, descompilação ou tentativas de explorar o bot ou sua infraestrutura.",
          "Administradores: gerenciem as permissões do bot e mantenham o uso adequado na comunidade."
        ]
      },
      musicUsage: {
        title: "4. Música e conteúdo",
        content: [
          "O Nyxro reproduz áudio de plataformas terceiras (YouTube, Spotify, SoundCloud...). Não hospedamos, armazenamos ou distribuímos conteúdo protegido por direitos autorais.",
          "A reprodução é apenas para uso pessoal e não comercial. Você deve seguir os termos de cada plataforma.",
          "Não nos responsabilizamos pela disponibilidade, qualidade ou legalidade de conteúdo de terceiros.",
          "Limites de plataforma, rate limits ou mudanças de API podem afetar o funcionamento."
        ]
      },
      moderation: {
        title: "5. Ferramentas de moderação",
        content: [
          "Ban, kick, mute, purge; são ferramentas para ajudar você a gerenciar o servidor. Como você as usa é sua responsabilidade.",
          "Não somos responsáveis por ações tomadas com essas ferramentas.",
          "Certifique-se de ter as permissões corretas e seguir as Diretrizes da Comunidade do Discord.",
          "Abusar das ferramentas de moderação para assediar ou alvejar usuários injustamente pode restringir seu acesso ao bot."
        ]
      },
      dataPrivacy: {
        title: "6. Dados e privacidade",
        content: [
          "Coletamos apenas o necessário: IDs de servidor, IDs de usuário (para logs de moderação), estatísticas de comandos.",
          "Nada de vender, alugar ou compartilhar dados para marketing.",
          "Dados ficam armazenados com segurança e apenas pelo tempo que o bot precisar.",
          "Detalhes completos na nossa Política de Privacidade."
        ]
      },
      beta: {
        title: "7. Programa beta",
        content: [
          "O bot beta oferece acesso antecipado a recursos experimentais.",
          "Pode ser instável, conter bugs ou perder recursos sem aviso prévio.",
          "Ao usá-lo, você aceita esses riscos.",
          "O acesso beta pode ser revogado a qualquer momento."
        ]
      },
      modifications: {
        title: "8. Mudanças no serviço",
        content: [
          "Podemos modificar, suspender ou descontinuar qualquer parte do bot a qualquer momento, sem aviso prévio.",
          "Recursos podem ser adicionados, alterados ou removidos baseados em prioridades de desenvolvimento, mudanças de plataforma ou necessidades legais.",
          "Continuar usando o bot após as mudanças significa que você aceita os termos atualizados."
        ]
      },
      termination: {
        title: "9. Rescisão",
        content: [
          "Podemos restringir ou encerrar seu acesso se você violar estes termos, abusar do serviço ou agir de forma prejudicial.",
          "Administradores podem remover o bot do servidor quando quiserem.",
          "Após a rescisão, seu direito de usar o bot termina imediatamente."
        ]
      },
      liability: {
        title: "10. Limites de responsabilidade",
        content: [
          "No máximo permitido por lei, o Nyxro e seus desenvolvedores não são responsáveis por danos indiretos, incidentais, especiais, consequenciais ou punitivos.",
          "Não nos responsabilizamos por perda de dados, interrupções de serviço ou danos decorrentes do uso do bot.",
          "A responsabilidade total não excede o valor que você pagou pelo serviço (que é $0 no uso gratuito)."
        ]
      },
      governingLaw: {
        title: "11. Lei aplicável",
        content: [
          "Estes termos são regidos pela lei brasileira.",
          "Disputas serão resolvidas nos tribunais do Brasil."
        ]
      },
      contact: {
        title: "12. Contato",
        content: [
          "Dúvidas? Entre em contato:",
          "• Servidor de Suporte no Discord: https://discord.gg/MT7RPUQA3d",
          "• Desenvolvedor: @rablonkk (Pablo Rafael)"
        ]
      }
    },
    effectiveDate: "Data de vigência: 15 de dezembro de 2026",
    acceptNotice: "Ao continuar usando o Nyxro, você confirma que leu, entendeu e concorda com estes Termos de Serviço."
  }
};

export default function Terms() {
  const [language, setLanguage] = useState<"en" | "pt">("pt");
  const [darkMode, setDarkMode] = useState(true);
  const [, setLocation] = useLocation();
  const t = translations[language];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const sections = Object.entries(t.sections);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/favicon.ico" alt="Nyxro Bot Logo" className="relative w-8 h-8 rounded-2xl object-cover dark:invert-0 invert" />
            <span className="font-bold text-lg">Nyxro</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setDarkMode(!darkMode)}
              className="gap-2"
              data-testid="button-dark-mode-toggle"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLanguage(language === "en" ? "pt" : "en")}
              className="gap-2"
              data-testid="button-language-toggle"
            >
              <Globe className="w-4 h-4" />
              {language === "en" ? "PT" : "EN"}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 py-12 md:py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Hero Section */}
          <div className="text-center mb-12 md:mb-16">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full w-24 h-24" />
                <img src="/favicon.ico" alt="Nyxro Bot Logo" className="relative w-20 h-20 rounded-2xl object-cover dark:invert-0 invert" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
                {t.title}
              </span>
            </h1>
            <p className="text-muted-foreground text-lg mb-2">{t.subtitle}</p>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t.description}</p>
          </div>

          {/* Terms Content */}
          <div className="space-y-6">
            {sections.map(([key, section]) => (
              <Card key={key} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl font-semibold flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                      {key === 'acceptance' ? '1' : key === 'description' ? '2' : key === 'userResponsibilities' ? '3' : key === 'musicUsage' ? '4' : key === 'moderation' ? '5' : key === 'dataPrivacy' ? '6' : key === 'beta' ? '7' : key === 'modifications' ? '8' : key === 'termination' ? '9' : key === 'liability' ? '10' : key === 'governingLaw' ? '11' : '12'}
                    </span>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 pt-0">
                  {section.content.map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}

            {/* Effective Date Notice */}
            <div className="bg-muted/50 border border-border/50 rounded-xl p-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">{t.effectiveDate}</p>
              <p className="text-base font-medium text-foreground">{t.acceptNotice}</p>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-12 pt-8 border-t border-border/50">
            <Button
              variant="outline"
              size="lg"
              className="gap-2 w-full sm:w-auto"
              onClick={() => setLocation("/")}
              data-testid="button-back-home-terms"
            >
              <Home className="w-5 h-5" />
              {t.backHome}
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <img src="/favicon.ico" alt="Nyxro Bot Logo" className="relative w-6 h-6 rounded-xl object-cover dark:invert-0 invert" />
              <span className="font-semibold">Nyxro</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="https://discord.gg/MT7RPUQA3d" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Suporte</a>
              <a href="https://discord.com/oauth2/authorize?client_id=1311537818887258112&permissions=2048&scope=bot" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Adicionar ao Discord</a>
              <a href="https://top.gg/bot/1311537818887258112/vote" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Votar</a>
            </div>
            <div>© 2025 - 2026 Nyxro Project. Todos os direitos reservados.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}