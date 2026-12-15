import { Music, Shield, Zap, ListMusic, AlertTriangle, FileText, Users, ExternalLink, Search, TrendingUp, MessageSquare, Github, Globe, Moon, Sun, Circle, ChevronDown } from "lucide-react";
import { SiDiscord, SiSpotify } from "react-icons/si";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

const translations = {
  en: {
    tagline: "Level up your Discord server",
    description: "Great music and moderation tools for your community.",
    addToDiscord: "Add to Discord",
    powerful: "What Nyxro does",
    featuresDesc: "Everything you need to run and entertain your server, all in one bot.",
    musicExcellence: "Music that just works",
    musicExcellenceDesc: "Play from YouTube, Spotify, SoundCloud and more. Full playback control, unlimited queues, and solid performance thanks to Lavalink.",
    highQuality: "High-quality streaming",
    highQualityDesc: "256kbps Opus audio, adaptive bitrate, low latency; no stuttering, no fuss.",
    queueManagement: "Queue management",
    queueManagementDesc: "Organize, shuffle, skip, loop. Build playlists on the fly and control your music without the headache.",
    playlistSupport: "Multi-platform playlists",
    playlistSupportDesc: "Drop a YouTube, Spotify or SoundCloud playlist link and it just plays. One command, zero hassle.",
    lavalink: "Powered by Lavalink",
    lavalinkDesc: "Built on discord.js, Kazagumo, and Shoukaku; stable, fast searches, great audio.",
    advancedMod: "Moderation made simple",
    advancedModDesc: "Ban, kick, mute, warn; all with clean commands. Clean up spam fast and keep your server running smooth.",
    userManagement: "User management",
    userManagementDesc: "Ban and mute without the complexity. Straightforward tools that do the job.",
    messageManagement: "Message cleanup",
    messageManagementDesc: "Bulk delete in seconds. Keep channels tidy without the manual work.",
    removeUnwanted: "Remove problem users",
    removeUnwantedDesc: "Kick disruptive members instantly. Protect your community when rules get broken.",
    unban: "Unban users",
    unbanDesc: "Second chances made easy. Remove bans when someone's ready to come back.",
    loveNyxro: "Enjoying Nyxro?",
    supportVote: "A review on Top.gg goes a long way; thanks!",
    voteNyxro: "Vote for Nyxro",
    leaveReview: "Leave a review",
    betaProgram: "Beta program",
    joinBeta: "Join the beta",
    betaDesc: "Try new features early and help steer where Nyxro goes next.",
    earlyAccess: "Early access",
    earlyAccessDesc: "Test features before they go public.",
    directInput: "Direct input",
    directInputDesc: "Your feedback shapes what we build next.",
    bugReports: "Help us improve",
    bugReportsDesc: "Found a bug? Let us know and we'll sort it.",
    readyBeta: "Want to help shape Nyxro?",
    addBetaBotDiscord: "Add the beta bot",
    betaNote: "The beta is a separate bot with experimental features. It might be unstable or have bugs; that's the point.",
    commandRef: "Commands",
    commandRefDesc: "Quick reference for the most used commands",
    searchCommands: "Search commands...",
    musicCommands: "Music",
    moderationCommands: "Moderation",
    utilityCommands: "Utility",
    inDev: "In development",
    faq: "FAQ",
    faqDesc: "Common questions, straight answers",
    q1Title: "Is Nyxro actually free?",
    q1Ans: "Yes, completely. Premium features might show up later, but the core will always be free.",
    q2Title: "How do I add Nyxro to my server?",
    q2Ans: "Click “Add to Discord”, approve the permissions, and you're done; the bot joins instantly.",
    q3Title: "What audio sources does Nyxro support?",
    q3Ans: "YouTube, Spotify, SoundCloud, Bandcamp, Twitch, and direct audio links.",
    q4Title: "Can I try new features early?",
    q4Ans: "Sure! Add the beta bot from the Beta Program section and you're set.",
    q5Title: "How do I report bugs or suggest features?",
    q5Ans: "Join our support server and use the feedback channels, or DM us on Discord.",
    q6Title: "How does support work?",
    q6Ans: "We have a support team available to help with questions or issues.",
    q7Title: "Does Nyxro support languages other than Portuguese?",
    q7Ans: "Yes! Nyxro supports English, Portuguese, and Spanish. Switch anytime with /language.",
    meetDeveloper: "About the dev",
    developerIntro: "Nyxro was built to be the bot I wanted to use. Simple, solid audio, and moderation that doesn't get in the way.",
    fullStackCreator: "Full-stack dev · Anhanguera University",
    developerBio: "The idea was straightforward. A bot that sounds great, handles moderation cleanly, and doesn't overcomplicate things. That's Nyxro.",
    seeMyProfiles: "My profiles",
    documentation: "Documentation",
    supportServer: "Support server",
    terms: "Terms",
    privacy: "Privacy",
    copyright: "© 2025–2026 Nyxro Project. All rights reserved.",
    noCommands: "No commands found for",
  },

  pt: {
    tagline: "Deixe seu servidor do Discord num outro nível",
    description: "Música de qualidade e moderação que funciona para o seu servidor.",
    addToDiscord: "Adicionar ao Discord",
    powerful: "O que o Nyxro faz",
    featuresDesc: "Tudo o que você precisa para tocar música e cuidar do servidor, em um só bot.",
    musicExcellence: "Música que simplesmente funciona",
    musicExcellenceDesc: "Toca YouTube, Spotify, SoundCloud e mais. Controle total da reprodução, filas infinitas e desempenho sólido com Lavalink.",
    highQuality: "Streaming de alta qualidade",
    highQualityDesc: "Áudio Opus a 256kbps, bitrate adaptativo, baixa latência; sem travar, sem dor de cabeça.",
    queueManagement: "Gerenciamento de fila",
    queueManagementDesc: "Organize, embaralhe, pule, repita. Monte playlists na hora e controle sua música sem complicação.",
    playlistSupport: "Playlists multi-plataforma",
    playlistSupportDesc: "Jogue o link de uma playlist do YouTube, Spotify ou SoundCloud e ela toca. Um comando, zero trabalho.",
    lavalink: "Baseado em Lavalink",
    lavalinkDesc: "Feito com discord.js, Kazagumo e Shoukaku: estável, buscas rápidas, áudio bom.",
    advancedMod: "Moderação sem complicação",
    advancedModDesc: "Ban, kick, mute, warn; tudo com comandos limpos. Limpa spam rápido e mantém o servidor nos trilhos.",
    userManagement: "Gerenciamento de usuários",
    userManagementDesc: "Banir e silenciar sem complexidade. Ferramentas diretas que resolvem.",
    messageManagement: "Limpeza de mensagens",
    messageManagementDesc: "Apaga em massa em segundos. Canais organizados sem esforço manual.",
    removeUnwanted: "Remova quem atrapalha",
    removeUnwantedDesc: "Expulse membros problemáticos na hora. Proteja a comunidade quando as regras são quebradas.",
    unban: "Desbanir usuários",
    unbanDesc: "Segunda chance facilitada. Remova o ban quando a pessoa estiver pronta para voltar.",
    loveNyxro: "Curtiu o Nyxro?",
    supportVote: "Uma avaliação no Top.gg ajuda muito; valeu!",
    voteNyxro: "Votar no Nyxro",
    leaveReview: "Deixar avaliação",
    betaProgram: "Programa beta",
    joinBeta: "Participar do beta",
    betaDesc: "Teste novidades antes de todo mundo e ajude a definir o rumo do Nyxro.",
    earlyAccess: "Acesso antecipado",
    earlyAccessDesc: "Use recursos antes de irem para o ar.",
    directInput: "Voz ativa",
    directInputDesc: "Seu feedback define o que a gente constrói em seguida.",
    bugReports: "Ajude a melhorar",
    bugReportsDesc: "Achou um bug? Avise a gente que a gente resolve.",
    readyBeta: "Quer ajudar a moldar o Nyxro?",
    addBetaBotDiscord: "Adicionar bot beta",
    betaNote: "O beta é um bot separado com recursos experimentais. Pode ser instável ou ter bugs; faz parte.",
    commandRef: "Comandos",
    commandRefDesc: "Referência rápida dos comandos mais usados",
    searchCommands: "Buscar comandos...",
    musicCommands: "Música",
    moderationCommands: "Moderação",
    utilityCommands: "Utilitários",
    inDev: "Em desenvolvimento",
    faq: "Perguntas frequentes",
    faqDesc: "Dúvidas comuns, respostas diretas",
    q1Title: "O Nyxro é mesmo grátis?",
    q1Ans: "Sim, totalmente. Pode vir recurso premium no futuro, mas o essencial sempre vai ser de graça.",
    q2Title: "Como adiciono o Nyxro no meu servidor?",
    q2Ans: "Clique em “Adicionar ao Discord”, autorize as permissões e pronto; o bot entra na hora.",
    q3Title: "Quais fontes de áudio o Nyxro suporta?",
    q3Ans: "YouTube, Spotify, SoundCloud, Bandcamp, Twitch e links diretos de áudio.",
    q4Title: "Dá para testar novidades antes?",
    q4Ans: "Sim! É só adicionar o bot beta pelo link na seção do Programa Beta.",
    q5Title: "Como reporto bugs ou sugiro melhorias?",
    q5Ans: "Entre no nosso servidor de suporte e use os canais de feedback, ou mande DM no Discord.",
    q6Title: "Como funciona o suporte?",
    q6Ans: "Temos uma equipe de suporte disponível para ajudar com dúvidas ou problemas.",
    q7Title: "O Nyxro tem outros idiomas além do português?",
    q7Ans: "Sim! O Nyxro tem suporte ao inglês, português e espanhol. Troque a qualquer hora com /language.",
    meetDeveloper: "Sobre o dev",
    developerIntro: "O Nyxro nasceu de uma ideia de bot que eu queria usar. Áudio bom, moderação limpa e sem frescuras.",
    fullStackCreator: "Dev full-stack · Universidade Anhanguera",
    developerBio: "A ideia era simples, criar um bot que toca bem, modera sem complicações e sem enrolação. Nasceu assim, o Nyxro.",
    seeMyProfiles: "Meus perfis",
    documentation: "Documentação",
    supportServer: "Servidor de suporte",
    terms: "Termos",
    privacy: "Privacidade",
    copyright: "© 2025–2027 Nyxro Project. Todos os direitos reservados.",
    noCommands: "Nenhum comando encontrado para",
  }
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState<"en" | "pt">("pt");
  const [darkMode, setDarkMode] = useState(true);
  const [discordStatus, setDiscordStatus] = useState<"online" | "idle" | "dnd" | "offline">("offline");
  const [discordAvatar, setDiscordAvatar] = useState<string>("");
  const t = translations[language];

  useEffect(() => {
    const fetchDiscordData = async () => {
      try {
        const response = await fetch("https://api.lanyard.rest/v1/users/523783344979443712");
        if (response.ok) {
          const data = await response.json();
          if (data.data) {
            if (data.data.discord_status) {
              setDiscordStatus(data.data.discord_status);
            }
            if (data.data.discord_user && data.data.discord_user.avatar) {
              const avatarUrl = `https://cdn.discordapp.com/avatars/523783344979443712/${data.data.discord_user.avatar}.png`;
              setDiscordAvatar(avatarUrl);
            }
          }
        }
      } catch (error) {
        console.error("Failed to fetch Discord data:", error);
      }
    };

    fetchDiscordData();
    const interval = setInterval(fetchDiscordData, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);


  const commandTranslations: { [key: string]: { pt: string } } = {
    '/play': { pt: 'Toque uma música ou adicione à fila' },
    '/back': { pt: 'Toque a música anterior' },
    '/skip': { pt: 'Pule a música atual' },
    '/leave': { pt: 'Saia do canal de voz' },
    '/join': { pt: 'Entre em seu canal de voz' },
    '/loop': { pt: 'Ativar/desativar modo de repetição' },
    '/queue': { pt: 'Veja a fila atual' },
    '/clear': { pt: 'Limpar toda a fila' },
    '/jumpto': { pt: 'Pule para uma música na fila' },
    '/pause': { pt: 'Pausar reprodução' },
    '/resume': { pt: 'Resumir a música pausada' },
    '/remove': { pt: 'Remover uma música da fila' },
    '/shuffle': { pt: 'Embaralhar a fila' },
    '/ban': { pt: 'Banir um membro do servidor' },
    '/kick': { pt: 'Expulsar um membro do servidor' },
    '/tempmute': { pt: 'Silenciar temporariamente um membro' },
    '/mute': { pt: 'Silenciar permanentemente um membro' },
    '/unban': { pt: 'Remover ban de um membro do servidor' },
    '/purge': { pt: 'Deletar mensagens de um canal' },
    '/warning': { pt: 'Emitir aviso para um membro' },
    '/autorule': { pt: 'Aplicar cargos de forma automática para novos membros do servidor' },
    '/lock-channel': { pt: 'Bloquear um canal de mensagens' },
    '/avatar': { pt: 'Mostrar avatar do usuário' },
    '/whois': { pt: 'Obter informações do usuário' },
    '/stats': { pt: 'Ver estatísticas do bot' },
    '/botinfo': { pt: 'Exibir informações do bot' },
    '/help': { pt: 'Mostrar ajuda e comandos' },
    '/now-playing': { pt: 'Mostra a música que está em reprodução atualmente' },
    '/search': { pt: 'Procura uma música através do YouTube' },
    '/lyrics': { pt: 'Mostra a letra da música atual' },
    '/language': { pt: 'Muda o idioma do bot' },
    '/donate': { pt: 'Apoie o projeto Nyxro, veja o raking de doadores e opções de doação' },
  };

  const allCommands = [
    { cmd: '/play', desc: 'Play a song or add to queue', usage: '/play <song name or URL>', category: 'music', dev: false },
    { cmd: '/back', desc: 'Play previous song', usage: '/back', category: 'music', dev: false },
    { cmd: '/skip', desc: 'Skip the current song', usage: '/skip', category: 'music', dev: false },
    { cmd: '/leave', desc: 'Leave the voice channel', usage: '/leave', category: 'music', dev: false },
    { cmd: '/join', desc: 'Join your voice channel', usage: '/join', category: 'music', dev: false },
    { cmd: '/loop', desc: 'Toggle loop mode', usage: '/loop', category: 'music', dev: false },
    { cmd: '/queue', desc: 'View the current queue', usage: '/queue', category: 'music', dev: false },
    { cmd: '/clear', desc: 'Clear the entire queue', usage: '/clear', category: 'music', dev: false },
    { cmd: '/jumpto', desc: 'Jump to a song in queue', usage: '/jumpto <position>', category: 'music', dev: false },
    { cmd: '/pause', desc: 'Pause playback', usage: '/pause', category: 'music', dev: false },
    { cmd: '/resume', desc: 'Resume the paused music', usage: '/resume', category: 'music', dev: false },
    { cmd: '/now-playing', desc: 'Show the song currently playing', usage: '/now-playing', category: 'music', dev: false },
    { cmd: '/search', desc: 'Search for a song on YouTube', usage: '/search <artist name or song name>', category: 'music', dev: false },
    { cmd: '/lyrics', desc: 'Shows the lyrics of the current song', usage: '/lyrics', category: 'music', dev: false },
    { cmd: '/remove', desc: 'Remove a song from queue', usage: '/remove <position>', category: 'music', dev: false },
    { cmd: '/shuffle', desc: 'Shuffle the queue', usage: '/shuffle', category: 'music', dev: false },
    { cmd: '/ban', desc: 'Ban a member from server', usage: '/ban <@user> <reason>', category: 'moderation', dev: false },
    { cmd: '/kick', desc: 'Kick a member from server', usage: '/kick <@user> <reason>', category: 'moderation', dev: false },
    { cmd: '/tempmute', desc: 'Temporarily mute a member', usage: '/tempmute <@user> <duration>', category: 'moderation', dev: false },
    { cmd: '/mute', desc: 'Permanently mute a member', usage: '/mute <@user> <reason>', category: 'moderation', dev: false },
    { cmd: '/unban', desc: 'Unban a member from server', usage: '/unban <@user>', category: 'moderation', dev: false },
    { cmd: '/purge', desc: 'Delete messages from a channel', usage: '/purge <amount>', category: 'moderation', dev: false },
    { cmd: '/warning', desc: 'Issue a warning to a member', usage: '/warning <@user> <reason>', category: 'moderation', dev: false },
    { cmd: '/autorule', desc: 'Automatically assign roles to new server members.', usage: '/autorule <@rule> <type>', category: 'moderation', dev: false },
    { cmd: '/lock-channel', desc: 'Lock a channel from messages', usage: '/lock-channel <#channel>', category: 'moderation', dev: false },
    { cmd: '/avatar', desc: 'Show user avatar', usage: '/avatar <@user>', category: 'utility', dev: false },
    { cmd: '/whois', desc: 'Get user information', usage: '/whois <@user>', category: 'utility', dev: false },
    { cmd: '/stats', desc: 'View bot statistics', usage: '/stats', category: 'utility', dev: false },
    { cmd: '/botinfo', desc: 'Display bot information', usage: '/botinfo', category: 'utility', dev: false },
    { cmd: '/help', desc: 'Show help and commands', usage: '/help', category: 'utility', dev: false },
    { cmd: '/language', desc: 'Change the bot language', usage: '/language <language>', category: 'utility', dev: true },
    { cmd: '/donate', desc: 'Support the Nyxro project; view the donor ranking and donation options.', usage: '/donate', category: 'utility', dev: false },
  ];

  const getCommandDesc = (cmd: string) => {
    return language === 'pt' && commandTranslations[cmd] ? commandTranslations[cmd].pt : allCommands.find(c => c.cmd === cmd)?.desc || '';
  };

  const filteredCommands = allCommands.filter(cmd => {
    const searchLower = searchQuery.toLowerCase();
    const cmdDesc = getCommandDesc(cmd.cmd).toLowerCase();
    return searchQuery === "" ||
      cmd.cmd.toLowerCase().includes(searchLower) ||
      cmdDesc.includes(searchLower);
  });

  const musicCommands = filteredCommands.filter(c => c.category === 'music');
  const moderationCommands = filteredCommands.filter(c => c.category === 'moderation');
  const utilityCommands = filteredCommands.filter(c => c.category === 'utility');

  return (
    <div className="min-h-screen bg-background">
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(var(--secondary)/0.1),transparent_50%)]" />

        <div className="relative z-10 container mx-auto px-6 py-20 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <img src="/favicon.ico" alt="Nyxro Bot Logo" className="relative w-32 h-32 rounded-2xl object-cover dark:invert-0 invert" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
                  Nyxro
                </span>
              </h1>
              <p className="text-2xl md:text-4xl font-semibold text-foreground">
                {t.tagline}
              </p>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                {t.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Button
                size="lg"
                className="text-lg px-8 py-6 min-h-14 gap-2"
                data-testid="button-add-stable"
                asChild
              >
                <a href="https://discord.com/oauth2/authorize?client_id=1311537818887258112&permissions=271673350&integration_type=0&scope=bot+applications.commands" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-5 h-5" />
                  {t.addToDiscord}
                </a>
              </Button>

              <Button
                size="lg"
                className="text-lg px-8 py-6 min-h-14 gap-2 bg-destructive/10 text-destructive hover:bg-destructive/20 border border-destructive/30"
                data-testid="button-add-beta"
                asChild
              >
                <a href="https://discord.com/oauth2/authorize?client_id=1439084261712855130&permissions=271673350&integration_type=0&scope=bot+applications.commands" target="_blank" rel="noopener noreferrer">
                  <Zap className="w-5 h-5" />
                  {t.addBetaBotDiscord}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t.powerful}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.featuresDesc}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="relative overflow-hidden hover-elevate" data-testid="card-music-features">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
              <CardHeader className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Music className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl mb-2">{t.musicExcellence}</CardTitle>
                  <CardDescription className="text-base">
                    {t.musicExcellenceDesc}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <div>
                      <p className="font-medium text-foreground">{t.highQuality}</p>
                      <p className="text-sm text-muted-foreground">{t.highQualityDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <div>
                      <p className="font-medium text-foreground">{t.queueManagement}</p>
                      <p className="text-sm text-muted-foreground">{t.queueManagementDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <div>
                      <p className="font-medium text-foreground">{t.playlistSupport}</p>
                      <p className="text-sm text-muted-foreground">{t.playlistSupportDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <div>
                      <p className="font-medium text-foreground">{t.lavalink}</p>
                      <p className="text-sm text-muted-foreground">{t.lavalinkDesc}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden hover-elevate" data-testid="card-moderation-features">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
              <CardHeader className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center">
                  <Shield className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <CardTitle className="text-2xl mb-2">{t.advancedMod}</CardTitle>
                  <CardDescription className="text-base">
                    {t.advancedModDesc}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2" />
                    <div>
                      <p className="font-medium text-foreground">{t.userManagement}</p>
                      <p className="text-sm text-muted-foreground">{t.userManagementDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2" />
                    <div>
                      <p className="font-medium text-foreground">{t.messageManagement}</p>
                      <p className="text-sm text-muted-foreground">{t.messageManagementDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2" />
                    <div>
                      <p className="font-medium text-foreground">{t.removeUnwanted}</p>
                      <p className="text-sm text-muted-foreground">{t.removeUnwantedDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2" />
                    <div>
                      <p className="font-medium text-foreground">{t.unban}</p>
                      <p className="text-sm text-muted-foreground">{t.unbanDesc}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Top.gg Rating Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t.loveNyxro}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.supportVote}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-2xl mx-auto">
            <Button
              size="lg"
              className="gap-2 px-8 min-w-fit"
              data-testid="button-rate-bot"
              asChild
            >
              <a href="https://top.gg/pt/bot/1311537818887258112/vote" target="_blank" rel="noopener noreferrer">
                <TrendingUp className="w-5 h-5" />
                {t.voteNyxro}
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="gap-2 px-8 min-w-fit"
              data-testid="button-review-bot"
              asChild
            >
              <a href="https://top.gg/bot/1311537818887258112#reviews" target="_blank" rel="noopener noreferrer">
                <MessageSquare className="w-5 h-5" />
                {t.leaveReview}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Beta Program Section */}
      <section id="beta" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Card className="relative overflow-hidden border-destructive/30 hover-elevate" data-testid="card-beta-program">
              <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent" />
              <CardHeader className="text-center space-y-6 relative">
                <div className="flex justify-center">
                  <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30 px-4 py-1.5 text-sm font-semibold" data-testid="badge-beta">
                    <Zap className="w-4 h-4 mr-1.5" />
                    {t.betaProgram}
                  </Badge>
                </div>
                <div>
                  <CardTitle className="text-3xl md:text-4xl mb-4">
                    {t.joinBeta}
                  </CardTitle>
                  <CardDescription className="text-base md:text-lg">
                    {t.betaDesc}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-8 relative">
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto">
                      <Zap className="w-6 h-6 text-destructive" />
                    </div>
                    <h3 className="font-semibold text-foreground">{t.earlyAccess}</h3>
                    <p className="text-sm text-muted-foreground">{t.earlyAccessDesc}</p>
                  </div>

                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto">
                      <Users className="w-6 h-6 text-destructive" />
                    </div>
                    <h3 className="font-semibold text-foreground">{t.directInput}</h3>
                    <p className="text-sm text-muted-foreground">{t.directInputDesc}</p>
                  </div>

                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto">
                      <AlertTriangle className="w-6 h-6 text-destructive" />
                    </div>
                    <h3 className="font-semibold text-foreground">{t.bugReports}</h3>
                    <p className="text-sm text-muted-foreground">{t.bugReportsDesc}</p>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="text-center space-y-8">
                  <p className="text-muted-foreground">
                    {t.readyBeta}
                  </p>

                  <Button
                    size="lg"
                    className="gap-2 bg-destructive hover:bg-destructive/90 text-destructive-foreground px-8"
                    data-testid="button-add-beta-bot"
                    asChild
                  >
                    <a href="https://discord.com/oauth2/authorize?client_id=1439084261712855130&permissions=271673350&integration_type=0&scope=bot+applications.commands" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-5 h-5" />
                      {t.addBetaBotDiscord}
                    </a>
                  </Button>

                  <p className="text-xs text-muted-foreground">
                    {t.betaNote}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Command Reference Section */}
      <section id="commands" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t.commandRef}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.commandRefDesc}
            </p>

            <div className="max-w-md mx-auto mt-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t.searchCommands}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-command-search"
                />
              </div>
            </div>
          </div>

          {(musicCommands.length > 0 || moderationCommands.length > 0 || utilityCommands.length > 0) ? (
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {musicCommands.length > 0 && (
                <div className="space-y-6" data-testid="section-music-commands">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <ListMusic className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold">{t.musicCommands} ({musicCommands.length})</h3>
                  </div>

                  <div className="space-y-3">
                    {musicCommands.map((command) => (
                      <Card key={command.cmd} className="hover-elevate" data-testid={`command-${command.cmd.slice(1)}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <code className="text-sm font-mono font-semibold text-primary break-all">
                                  {command.usage}
                                </code>
                                {command.dev && <Badge variant="outline" className="text-xs">{t.inDev}</Badge>}
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">
                                {getCommandDesc(command.cmd)}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {moderationCommands.length > 0 && (
                <div className="space-y-6" data-testid="section-moderation-commands">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-bold">{t.moderationCommands} ({moderationCommands.length})</h3>
                  </div>

                  <div className="space-y-3">
                    {moderationCommands.map((command) => (
                      <Card key={command.cmd} className="hover-elevate" data-testid={`command-${command.cmd.slice(1)}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <code className="text-sm font-mono font-semibold text-secondary break-all">
                                  {command.usage}
                                </code>
                                {command.dev && <Badge variant="outline" className="text-xs">{t.inDev}</Badge>}
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">
                                {getCommandDesc(command.cmd)}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {utilityCommands.length > 0 && (
                <div className="space-y-6" data-testid="section-utility-commands">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold">{t.utilityCommands} ({utilityCommands.length})</h3>
                  </div>

                  <div className="space-y-3">
                    {utilityCommands.map((command) => (
                      <Card key={command.cmd} className="hover-elevate" data-testid={`command-${command.cmd.slice(1)}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <code className="text-sm font-mono font-semibold text-accent break-all">
                                  {command.usage}
                                </code>
                                {command.dev && <Badge variant="outline" className="text-xs">{t.inDev}</Badge>}
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">
                                {getCommandDesc(command.cmd)}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">{t.noCommands} "{searchQuery}"</p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t.faq}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.faqDesc}
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4" data-testid="faq-accordion">
              <AccordionItem value="item-1" className="border rounded-lg px-6" data-testid="faq-item-1">
                <AccordionTrigger className="text-lg font-semibold">{t.q1Title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {t.q1Ans}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6" data-testid="faq-item-2">
                <AccordionTrigger className="text-lg font-semibold">{t.q2Title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {t.q2Ans}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6" data-testid="faq-item-3">
                <AccordionTrigger className="text-lg font-semibold">{t.q3Title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {t.q3Ans}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6" data-testid="faq-item-4">
                <AccordionTrigger className="text-lg font-semibold">{t.q4Title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {t.q4Ans}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6" data-testid="faq-item-5">
                <AccordionTrigger className="text-lg font-semibold">{t.q5Title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {t.q5Ans}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border rounded-lg px-6" data-testid="faq-item-6">
                <AccordionTrigger className="text-lg font-semibold">{t.q6Title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {t.q6Ans}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="border rounded-lg px-6" data-testid="faq-item-7">
                <AccordionTrigger className="text-lg font-semibold">{t.q7Title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {t.q7Ans}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Developer Showcase Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t.meetDeveloper}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.developerIntro}
            </p>
          </div>

          <div className="flex justify-center max-w-md mx-auto">
            <Card className="hover-elevate flex flex-col items-center text-center w-full" data-testid="developer-card">
              <CardContent className="pt-8 w-full flex flex-col items-center">
                <div className="relative mb-8">
                  <Avatar className="w-32 h-32 ring-4 ring-primary/30" data-testid="avatar-developer">
                    <AvatarImage src={discordAvatar || "https://avatars.githubusercontent.com/u/157351009?v=4"} alt="rablonkk" />
                    <AvatarFallback>RB</AvatarFallback>
                  </Avatar>
                  <div
                    className="absolute bottom-0 right-0 w-8 h-8 rounded-full border-4 border-background flex items-center justify-center"
                    style={{
                      backgroundColor:
                        discordStatus === "online" ? "#31a24c" :
                          discordStatus === "idle" ? "#f0b232" :
                            discordStatus === "dnd" ? "#f04747" :
                              "#747f8d"
                    }}
                    data-testid={`discord-status-${discordStatus}`}
                    title={`Discord Status: ${discordStatus}`}
                  >
                    <Circle className="w-3 h-3 fill-current text-current" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-2">@rablonkk (Pablo Rafael)</h3>
                <p className="text-base text-muted-foreground mb-6">{t.fullStackCreator}</p>
                <p className="text-muted-foreground text-sm mb-8 max-w-sm">
                  {t.developerBio}
                </p>

                <p className="text-muted-foreground text-xs mb-4">{t.seeMyProfiles}</p>

                <div className="flex gap-4">
                  <Button
                    size="icon"
                    variant="outline"
                    className="hover:bg-primary/10"
                    data-testid="link-github-developer"
                    asChild
                  >
                    <a href="https://github.com/rablonkk" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="hover:bg-[#1DB954]/10"
                    data-testid="link-spotify-developer"
                    asChild
                  >
                    <a href="https://open.spotify.com/user/gni3oq6u8qlmytibcbt9mhw2x" target="_blank" rel="noopener noreferrer" aria-label="Spotify">
                      <SiSpotify className="w-5 h-5 text-[#1DB954]" />
                    </a>
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="hover:bg-[#5865F2]/10"
                    data-testid="link-discord-developer"
                    asChild
                  >
                    <a href="https://discord.com/users/rablonkk" target="_blank" rel="noopener noreferrer" aria-label="Discord">
                      <SiDiscord className="w-5 h-5 text-[#5865F2]" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src="/favicon.ico" alt="Nyxro Bot Logo" className="relative w-8 h-8 rounded-2xl object-cover dark:invert-0 invert" />
              <span className="text-xl font-bold">Nyxro</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <a
                href="https://discord.com/invite/MT7RPUQA3d"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
                data-testid="link-support"
              >
                {t.supportServer}
              </a>
              <a
                href="https://discord.com/oauth2/authorize?client_id=1311537818887258112&permissions=2048&scope=bot"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
                data-testid="link-add-bot"
              >
                {t.addToDiscord}
              </a>
              <a
                href="https://top.gg/bot/1311537818887258112/vote"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
                data-testid="link-vote"
              >
                {t.voteNyxro}
              </a>
              <a
                href="/terms"
                className="hover:text-foreground transition-colors"
                data-testid="link-terms"
              >
                {t.terms}
              </a>
              <a
                href="/privacy"
                className="hover:text-foreground transition-colors"
                data-testid="link-privacy"
              >
                {t.privacy}
              </a>
            </div>

            <div className="text-sm text-muted-foreground">
              {t.copyright}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
