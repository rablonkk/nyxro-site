import { Home, Sun, Moon, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";

const translations = {
  en: {
    title: "Privacy Policy",
    subtitle: "Last updated: December 15, 2026",
    description: "What data we collect, why we collect it, and your rights.",
    backHome: "Back to Home",
    lastUpdated: "Last updated",
    sections: {
      overview: {
        title: "1. Overview",
        content: [
          "We take your privacy seriously. This page explains what data we collect, why we need it, and what rights you have.",
          "By using Nyxro, you agree to this data collection. We only gather the minimum necessary for the bot to function properly."
        ]
      },
      dataCollected: {
        title: "2. What we collect",
        content: [
          "Only what is necessary to operate the bot:",
          "• Server information: IDs, names, icons, member counts, and your server settings (prefix, language, DJ roles, log channels...)",
          "• Music data: Queue history, current track, playback position, volume, loop mode, track metadata (title, artist, duration, source, thumbnail). We also store who requested each track to display credit and manage queue permissions.",
          "• User data: IDs, usernames, avatars; for moderation logs, command statistics, and music attribution.",
          "• Channel IDs: For logging moderation actions, music commands, and now-playing notifications (when configured).",
          "• Command statistics: Anonymous, aggregated data on command usage; helps us improve the bot.",
          "• Bot configuration: Your server-specific settings.",
          "All data is stored in a secure database so your queues, settings, and preferences persist across bot restarts.",
          "We do NOT collect: message content (except commands), DMs, voice data, IP addresses, emails, or any personal information beyond Discord user/server IDs."
        ]
      },
      dataUsage: {
        title: "3. How we use your data",
        content: [
          "Exclusively to operate the bot:",
          "• Running music, moderation, and utility commands",
          "• Preserving your music queue across restarts: position, loop mode, and playback state",
          "• Displaying who added each track and managing queue permissions (skip, remove, reorder) based on the requester or DJ roles",
          "• Remembering your server settings (prefix, language, DJ roles, log channels, volume limits...)",
          "• Logging moderation actions for administrators with full audit trails",
          "• Anonymous usage statistics to identify issues and improve performance",
          "• Rate limiting and abuse prevention",
          "No advertising, marketing, or profiling; ever."
        ]
      },
      dataStorage: {
        title: "4. Storage & security",
        content: [
          "• All data stored in a secure PostgreSQL database with strict access controls",
          "• Only the bot's own processes can access the data; no external access",
          "• Encrypted in transit (TLS) and at rest where applicable",
          "• Industry-standard practices: parameterized queries, connection pooling, monitoring",
          "• Raw database access limited to the bot developer (@rablonkk)",
          "• Automated backups for disaster recovery"
        ]
      },
      dataRetention: {
        title: "5. Data retention",
        content: [
          "• Server configuration: Retained while the bot is in your server",
          "• Music queue data (queue, history, playback state): Until bot removal or manual queue clear",
          "• Track attribution (who added each track): Retained while the track remains in queue/history",
          "• Moderation logs: 90 days by default (admins can customize this)",
          "• Command statistics: Aggregated and anonymized after 30 days",
          "• Bot removed from server: All data (config, queues, logs) scheduled for deletion within 30 days",
          "• Request earlier deletion: Contact us and we will process it promptly."
        ]
      },
      dataSharing: {
        title: "6. Sharing & third parties",
        content: [
          "We do not sell, rent, or trade your data.",
          "Data is shared only in these specific cases:",
          "• Discord API: User/server IDs sent for bot operations (required for functionality)",
          "• Lavalink nodes: Minimal metadata for music streaming (no user identifiers)",
          "• Legal requirements: Court order, government request, or applicable law",
          "• Safety: Preventing imminent harm or investigating abuse",
          "Third-party services we use (Discord, Lavalink, hosting providers) have their own privacy policies."
        ]
      },
      userRights: {
        title: "7. Your rights (LGPD/GDPR)",
        content: [
          "Under Brazilian LGPD (and GDPR where applicable), you have the right to:",
          "• Access: Obtain a copy of your personal data",
          "• Rectification: Correct inaccurate or incomplete data",
          "• Erasure: Delete your data (\"right to be forgotten\")",
          "• Restriction: Limit how we process your data",
          "• Portability: Receive your data in a structured, machine-readable format",
          "• Object: Object to processing of your data",
          "• Withdraw consent: Where processing is based on consent",
          "To exercise these rights, contact us via our support server or DM the developer."
        ]
      },
      serverAdmin: {
        title: "8. Server administrator controls",
        content: [
          "Administrators have additional controls:",
          "• Choose which channels receive moderation logs",
          "• Set custom retention periods for moderation logs",
          "• Disable specific logging features",
          "• Export server configuration data",
          "• Request full server data deletion when removing the bot",
          "• Manage bot permissions via Discord's role system"
        ]
      },
      cookies: {
        title: "9. Cookies & tracking",
        content: [
          "Nyxro is a Discord bot; it does not use cookies, beacons, or tracking technologies on your device.",
          "This website uses only essential local cookies (dark mode preference, language selection). These remain in your browser and are never sent to our servers."
        ]
      },
      children: {
        title: "10. Children's privacy",
        content: [
          "Nyxro is not directed at children under 13 (or the minimum age in your jurisdiction).",
          "Discord requires users to be 13 or older.",
          "We do not knowingly collect data from children. If you believe we have, please contact us immediately."
        ]
      },
      changes: {
        title: "11. Policy changes",
        content: [
          "We may update this policy from time to time.",
          "Changes take effect when posted on this page with an updated \"Last updated\" date.",
          "Material changes will be announced in our support server.",
          "Continued use of the bot after changes constitutes acceptance of the updated policy."
        ]
      },
      contact: {
        title: "12. Contact",
        content: [
          "Questions about privacy or data practices?",
          "• Discord Support Server: https://discord.gg/MT7RPUQA3d",
          "• Developer: @rablonkk (Pablo Rafael)",
          "We will respond within 30 days as required by law."
        ]
      }
    },
    effectiveDate: "Effective date: December 15, 2026",
    acceptNotice: "By continuing to use Nyxro, you acknowledge that you have read, understood, and agree to this Privacy Policy."
  },
  pt: {
    title: "Política de Privacidade",
    subtitle: "Última atualização: 15 de dezembro de 2026",
    description: "Quais dados coletamos, por que os coletamos e quais são seus direitos.",
    backHome: "Voltar ao Início",
    lastUpdated: "Última atualização",
    sections: {
      overview: {
        title: "1. Visão geral",
        content: [
          "Levamos sua privacidade a sério. Esta página explica quais dados coletamos, por que precisamos deles e quais são seus direitos.",
          "Ao usar o Nyxro, você concorda com esta coleta de dados. Coletamos apenas o mínimo necessário para o funcionamento do bot."
        ]
      },
      dataCollected: {
        title: "2. O que coletamos",
        content: [
          "Apenas o necessário para operar o bot:",
          "• Informações do servidor: IDs, nomes, ícones, contagem de membros e suas configurações (prefixo, idioma, cargos de DJ, canais de log...)",
          "• Dados de música: Histórico da fila, faixa atual, posição de reprodução, volume, modo de repetição, metadados (título, artista, duração, fonte, miniatura). Também armazenamos quem solicitou cada faixa para exibir crédito e gerenciar permissões da fila.",
          "• Dados de usuários: IDs, nomes de usuário, avatars; para logs de moderação, estatísticas de comandos e atribuição de música.",
          "• IDs de canais: Para registrar ações de moderação, comandos de música e notificações de \"tocando agora\" (quando configurado).",
          "• Estatísticas de comandos: Dados anônimos e agregados sobre uso de comandos; ajuda a melhorar o bot.",
          "• Configuração do bot: Suas configurações específicas do servidor.",
          "Todos os dados ficam em um banco de dados seguro para que suas filas, configurações e preferências persistam entre reinicializações do bot.",
          "NÃO coletamos: conteúdo de mensagens (exceto comandos), DMs, dados de voz, endereços IP, e-mails ou qualquer informação pessoal além de IDs de usuário/servidor do Discord."
        ]
      },
      dataUsage: {
        title: "3. Como usamos seus dados",
        content: [
          "Exclusivamente para operar o bot:",
          "• Executar comandos de música, moderação e utilidade",
          "• Preservar sua fila de música entre reinicializações: posição, modo de repetição e estado de reprodução",
          "• Exibir quem adicionou cada faixa e gerenciar permissões da fila (pular, remover, reordenar) com base no solicitante ou cargos de DJ",
          "• Lembrar suas configurações do servidor (prefixo, idioma, cargos de DJ, canais de log, limites de volume...)",
          "• Registrar ações de moderação para administradores com trilha de auditoria completa",
          "• Estatísticas anônimas de uso para identificar problemas e melhorar performance",
          "• Rate limiting e prevenção de abuso",
          "Nenhum anúncio, marketing ou perfilamento; nunca."
        ]
      },
      dataStorage: {
        title: "4. Armazenamento e segurança",
        content: [
          "• Todos os dados armazenados em banco PostgreSQL seguro com controle de acesso rigoroso",
          "• Apenas os processos do próprio bot acessam os dados; nenhum acesso externo",
          "• Criptografados em trânsito (TLS) e em repouso quando aplicável",
          "• Práticas padrão da indústria: queries parametrizadas, connection pooling, monitoramento",
          "• Acesso bruto ao banco limitado ao desenvolvedor do bot (@rablonkk)",
          "• Backups automatizados para recuperação de desastre"
        ]
      },
      dataRetention: {
        title: "5. Retenção de dados",
        content: [
          "• Configuração do servidor: Mantida enquanto o bot estiver no seu servidor",
          "• Dados da fila de música (fila, histórico, estado de reprodução): Até remoção do bot ou limpeza manual da fila",
          "• Atribuição de faixas (quem adicionou cada faixa): Mantida enquanto a faixa permanecer na fila/histórico",
          "• Logs de moderação: 90 dias por padrão (administradores podem personalizar)",
          "• Estatísticas de comandos: Agregadas e anonimizadas após 30 dias",
          "• Bot removido do servidor: Todos os dados (configuração, filas, logs) agendados para exclusão em 30 dias",
          "• Solicitar exclusão antecipada: Entre em contato e processaremos prontamente."
        ]
      },
      dataSharing: {
        title: "6. Compartilhamento e terceiros",
        content: [
          "Não vendemos, alugamos ou comercializamos seus dados.",
          "Compartilhamos apenas nestes casos específicos:",
          "• API do Discord: IDs de usuário/servidor enviados para operações do bot (necessário para funcionar)",
          "• Nós Lavalink: Metadados mínimos para streaming de música (sem identificadores de usuário)",
          "• Exigência legal: Ordem judicial, solicitação governamental ou lei aplicável",
          "• Segurança: Prevenir dano iminente ou investigar abuso",
          "Terceiros que utilizamos (Discord, Lavalink, provedores de hospedagem) possuem suas próprias políticas de privacidade."
        ]
      },
      userRights: {
        title: "7. Seus direitos (LGPD)",
        content: [
          "Sob a LGPD brasileira (e GDPR onde aplicável), você tem o direito de:",
          "• Acesso: Obter uma cópia dos seus dados pessoais",
          "• Retificação: Corrigir dados imprecisos ou incompletos",
          "• Exclusão: Apagar seus dados (\"direito ao esquecimento\")",
          "• Restrição: Limitar como processamos seus dados",
          "• Portabilidade: Receber seus dados em formato estruturado e legível por máquina",
          "• Oposição: Opor-se ao processamento dos seus dados",
          "• Retirar consentimento: Onde o processamento se baseia em consentimento",
          "Para exercer estes direitos, entre em contato via nosso servidor de suporte ou DM ao desenvolvedor."
        ]
      },
      serverAdmin: {
        title: "8. Controles do administrador do servidor",
        content: [
          "Administradores possuem controles adicionais:",
          "• Escolher quais canais recebem logs de moderação",
          "• Definir retenção personalizada para logs de moderação",
          "• Desativar recursos específicos de log",
          "• Exportar dados de configuração do servidor",
          "• Solicitar exclusão completa dos dados ao remover o bot",
          "• Gerenciar permissões do bot pelo sistema de cargos do Discord"
        ]
      },
      cookies: {
        title: "9. Cookies e rastreamento",
        content: [
          "O Nyxro é um bot do Discord; não utiliza cookies, beacons ou tecnologias de rastreamento no seu dispositivo.",
          "Este site utiliza apenas cookies essenciais locais (preferência de modo escuro, seleção de idioma). Eles permanecem no seu navegador e nunca são enviados aos nossos servidores."
        ]
      },
      children: {
        title: "10. Privacidade de menores",
        content: [
          "O Nyxro não é direcionado a menores de 13 anos (ou idade mínima da sua jurisdição).",
          "O Discord já exige 13 anos ou mais.",
          "Não coletamos intencionalmente dados de crianças. Se acredita que coletamos, entre em contato conosco imediatamente."
        ]
      },
      changes: {
        title: "11. Alterações na política",
        content: [
          "Podemos atualizar esta política periodicamente.",
          "Alterações entram em vigor quando publicadas nesta página com nova data de \"Última atualização\".",
          "Alterações materiais serão anunciadas em nosso servidor de suporte.",
          "O uso contínuo do bot após as alterações constitui aceitação da política atualizada."
        ]
      },
      contact: {
        title: "12. Contato",
        content: [
          "Dúvidas sobre privacidade ou práticas de dados?",
          "• Servidor de Suporte no Discord: https://discord.gg/MT7RPUQA3d",
          "• Desenvolvedor: @rablonkk (Pablo Rafael)",
          "Responderemos em até 30 dias conforme a lei exige."
        ]
      }
    },
    effectiveDate: "Data de vigência: 15 de dezembro de 2026",
    acceptNotice: "Ao continuar usando o Nyxro, você confirma que leu, entendeu e concorda com esta Política de Privacidade."
  }
};

export default function Privacy() {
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

          {/* Privacy Content */}
          <div className="space-y-6">
            {sections.map(([key, section]) => (
              <Card key={key} className="border-border/50 hover:border-primary/30 transition-colors">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl font-semibold flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                      {key === 'overview' ? '1' : key === 'dataCollected' ? '2' : key === 'dataUsage' ? '3' : key === 'dataStorage' ? '4' : key === 'dataRetention' ? '5' : key === 'dataSharing' ? '6' : key === 'userRights' ? '7' : key === 'serverAdmin' ? '8' : key === 'cookies' ? '9' : key === 'children' ? '10' : key === 'changes' ? '11' : '12'}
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
              data-testid="button-back-home-privacy"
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
              <a href="/terms" className="hover:text-foreground transition-colors">Termos</a>
              <a href="/privacy" className="hover:text-foreground transition-colors font-medium">Privacidade</a>
            </div>
            <div>© 2025 - 2026 Nyxro Project. Todos os direitos reservados.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}