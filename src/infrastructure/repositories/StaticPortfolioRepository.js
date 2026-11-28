import { PortfolioRepositoryPort } from '../../application/ports/PortfolioRepositoryPort.js';
import {
  UrlExterna,
  OrdemExibicao,
  TECNOLOGIAS_CORE,
  ProjetoVitrine,
  CanalContato,
  HabilidadeTecnica,
  PerfilAutor,
} from '../../domain/index.js';

const STACK_PADRAO = Object.freeze([
  TECNOLOGIAS_CORE.HTML,
  TECNOLOGIAS_CORE.CSS,
  TECNOLOGIAS_CORE.JS,
]);

/**
 * Adaptador de Infraestrutura: StaticPortfolioRepository
 *
 * Implementa PortfolioRepositoryPort fornecendo o catálogo real do portfólio
 * de Nilson Limas Junior já hidratado em Entidades e Value Objects do Domínio.
 */
export class StaticPortfolioRepository extends PortfolioRepositoryPort {
  obterPerfilAutor() {
    const canaisContato = [
      new CanalContato({
        id: 'email',
        rotulo: 'E-mail',
        valorExibido: 'nilsonlimasjunior@gmail.com',
        url: new UrlExterna('mailto:nilsonlimasjunior@gmail.com'),
        icone: 'mail',
      }),
      new CanalContato({
        id: 'linkedin',
        rotulo: 'LinkedIn',
        valorExibido: 'linkedin.com/in/nilsonlimasjunior',
        url: new UrlExterna('https://www.linkedin.com/in/nilsonlimasjunior/'),
        icone: 'linkedin',
      }),
      new CanalContato({
        id: 'github',
        rotulo: 'GitHub',
        valorExibido: 'github.com/NilsonLimas94',
        url: new UrlExterna('https://github.com/NilsonLimas94'),
        icone: 'github',
      }),
    ];

    return new PerfilAutor({
      monograma: 'NL',
      nomeCompleto: 'Nilson Limas Junior',
      cargoFormacao: 'Estudante de ADS • Desenvolvedor Front-End',
      cidadeEstadoPais: 'Cariacica, Espírito Santo, Brasil',
      fusoHorario: 'BRT',
      statusDisponibilidade: 'Disponível para oportunidades • ADS',
      fotoPerfil: 'assets/images/nilson-avatar.jpg',
      tituloHeroPrefixo: 'Criando interfaces web de',
      tituloHeroDestaque: 'alta precisão',
      tituloHeroSufixo: 'com código limpo.',
      subtituloHero: 'Estudante de ADS, desenvolvendo projetos com HTML, CSS e JavaScript.',
      biografiaSobre:
        'Olá! Me chamo Nilson Limas Junior e sou estudante de Análise e Desenvolvimento de Sistemas pela Universidade Uníntese. Desenvolvi 9 projetos práticos focados em interface, interatividade e lógica utilizando exclusivamente HTML, CSS e JavaScript. Este portfólio concentra minha base atual em Front-End, mas sigo evoluindo de forma contínua com o objetivo de me tornar desenvolvedor Full Stack.',
      badgesCore: STACK_PADRAO,
      canaisContato,
    });
  }

  listarProjetosVitrine() {
    return [
      new ProjetoVitrine({
        id: 'aplicativo-de-clima',
        ordem: new OrdemExibicao(1),
        titulo: 'Aplicativo de Clima',
        descricaoCurta:
          'Previsão meteorológica em tempo real com layout Bento Grid e dados de API.',
        caminhoImagem: 'assets/images/projetos/image_8fe5fa.jpg',
        textoAlternativo: 'Interface do Aplicativo de Clima com previsão meteorológica em Bento Grid',
        urlAoVivo: new UrlExterna('https://aplicativo-de-clima-kappa.vercel.app'),
        tecnologias: STACK_PADRAO,
        destaque: true,
      }),
      new ProjetoVitrine({
        id: 'controle-de-despesas',
        ordem: new OrdemExibicao(2),
        titulo: 'Controle de Despesas',
        descricaoCurta:
          'Sistema de gestão financeira pessoal (FinPulse) para controle de movimentações.',
        caminhoImagem: 'assets/images/projetos/image_8fe319.png',
        textoAlternativo: 'Interface do sistema FinPulse de Controle de Despesas',
        urlAoVivo: new UrlExterna('https://controle-de-despesas-eight.vercel.app'),
        tecnologias: STACK_PADRAO,
      }),
      new ProjetoVitrine({
        id: 'relogio-digital',
        ordem: new OrdemExibicao(3),
        titulo: 'Relógio Digital',
        descricaoCurta:
          'Relógio digital minimalista em tempo real (Meridian) com controle de iluminação.',
        caminhoImagem: 'assets/images/projetos/image_8fe259.jpg',
        textoAlternativo: 'Interface do Relógio Digital Meridian em tempo real',
        urlAoVivo: new UrlExterna('https://relogio-digital-meridian.vercel.app'),
        tecnologias: STACK_PADRAO,
      }),
      new ProjetoVitrine({
        id: 'to-do-list',
        ordem: new OrdemExibicao(4),
        titulo: 'To-Do-List',
        descricaoCurta:
          'Gerenciador de tarefas com categorias, filtros de status e acompanhamento diário.',
        caminhoImagem: 'assets/images/projetos/image_8fe637.png',
        textoAlternativo: 'Interface do gerenciador de tarefas To-Do-List com filtros',
        urlAoVivo: new UrlExterna('https://to-do-list-vert-two-57.vercel.app'),
        tecnologias: STACK_PADRAO,
      }),
      new ProjetoVitrine({
        id: 'quiz-de-perguntas',
        ordem: new OrdemExibicao(5),
        titulo: 'Quiz de Perguntas',
        descricaoCurta:
          'Quiz interativo de conhecimentos gerais com pontuação e feedback imediato.',
        caminhoImagem: 'assets/images/projetos/image_8fe2f8.png',
        textoAlternativo: 'Interface do Quiz de Perguntas interativo com feedback imediato',
        urlAoVivo: new UrlExterna('https://quiz-blush-gamma-96.vercel.app'),
        tecnologias: STACK_PADRAO,
      }),
      new ProjetoVitrine({
        id: 'jogo-de-adivinhacao',
        ordem: new OrdemExibicao(6),
        titulo: 'Jogo de Adivinhação',
        descricaoCurta:
          'Jogo de adivinhação de números com vidas, combos, histórico e dicas.',
        caminhoImagem: 'assets/images/projetos/image_8fe2d5.png',
        textoAlternativo: 'Interface do Jogo de Adivinhação de números com vidas e dicas',
        urlAoVivo: new UrlExterna('https://jogo-adivinhar-numero-chi.vercel.app'),
        tecnologias: STACK_PADRAO,
      }),
      new ProjetoVitrine({
        id: 'conversor-de-temperatura',
        ordem: new OrdemExibicao(7),
        titulo: 'Conversor de Temperatura',
        descricaoCurta:
          'Conversão instantânea e sincronizada entre Celsius, Fahrenheit e Kelvin.',
        caminhoImagem: 'assets/images/projetos/image_8fe29b.png',
        textoAlternativo: 'Interface do Conversor de Temperatura entre Celsius, Fahrenheit e Kelvin',
        urlAoVivo: new UrlExterna('https://conversor-de-temperatura-sand.vercel.app'),
        tecnologias: STACK_PADRAO,
      }),
      new ProjetoVitrine({
        id: 'cartao-de-visita',
        ordem: new OrdemExibicao(8),
        titulo: 'Cartão de Visita',
        descricaoCurta:
          'Cartão de visita digital interativo com informações de contato e redes.',
        caminhoImagem: 'assets/images/projetos/image_8fe279.png',
        textoAlternativo: 'Interface do Cartão de Visita digital interativo',
        urlAoVivo: new UrlExterna('https://meu-cartao-de-visita.vercel.app'),
        tecnologias: STACK_PADRAO,
      }),
      new ProjetoVitrine({
        id: 'calculadora',
        ordem: new OrdemExibicao(9),
        titulo: 'Calculadora',
        descricaoCurta:
          'Calculadora funcional com operações matemáticas básicas e controles rápidos.',
        caminhoImagem: 'assets/images/projetos/image_8fe222.png',
        textoAlternativo: 'Interface da Calculadora funcional com controles rápidos',
        urlAoVivo: new UrlExterna('https://calculadora-gamma-snowy.vercel.app'),
        tecnologias: STACK_PADRAO,
      }),
    ];
  }

  listarHabilidadesTecnicas() {
    return [
      new HabilidadeTecnica({
        id: 'html5',
        nome: 'HTML5 Semântico',
        categoria: 'Estrutura & Acessibilidade',
        detalhes: 'Marcação semântica, hierarquia acessível, landmarks e SEO técnico limpo.',
        destaqueVisual: 'html',
      }),
      new HabilidadeTecnica({
        id: 'css3',
        nome: 'CSS3 (Grid, Flexbox, Variáveis, Glassmorphism)',
        categoria: 'Arquitetura Visual',
        detalhes: 'Design tokens, layouts responsivos precisos, superfícies translúcidas e micro-transições.',
        destaqueVisual: 'css',
      }),
      new HabilidadeTecnica({
        id: 'javascript',
        nome: 'JavaScript (ES6+, DOM, Fetch API)',
        categoria: 'Lógica & Interatividade',
        detalhes: 'ES Modules, manipulação eficiente do DOM, consumo de APIs e separação em camadas.',
        destaqueVisual: 'js',
      }),
      new HabilidadeTecnica({
        id: 'git-github',
        nome: 'Git & GitHub',
        categoria: 'Versionamento',
        detalhes: 'Fluxo organizado de commits, branches, histórico legível e documentação de repositórios.',
        destaqueVisual: 'git',
      }),
      new HabilidadeTecnica({
        id: 'vercel',
        nome: 'Deploy na Vercel',
        categoria: 'Publicação Contínua',
        detalhes: 'Entrega em produção com previews rápidos, HTTPS nativo e 9 aplicações publicadas.',
        destaqueVisual: 'vercel',
      }),
    ];
  }
}
