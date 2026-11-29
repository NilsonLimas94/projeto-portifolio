# NL — Portfólio Front-End | Nilson Limas Junior

![HTML5](https://img.shields.io/badge/HTML5-Sem%C3%A2ntico-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Design%20Tokens-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B%20Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-GLSL%20Shader-42D6C4?style=flat-square)
![Dependências](https://img.shields.io/badge/Depend%C3%AAncias-Zero-34D399?style=flat-square)
![Testes](https://img.shields.io/badge/Testes-9%2F9%20Passando-4C9DFF?style=flat-square)

Portfólio pessoal de **Nilson Limas Junior**, estudante de Análise e Desenvolvimento de Sistemas (Universidade Uníntese) e desenvolvedor Front-End focado em interfaces web de alta precisão com código limpo.

Desenvolvido **exclusivamente com HTML, CSS e JavaScript puro** (zero frameworks e zero dependências em produção), aplicando princípios reais de engenharia de software: **Domain-Driven Design (DDD)**, **Modelagem Rica**, **Linguagem Ubíqua**, **Arquitetura Limpa**, **Inversão de Dependência (DIP)** e análise explícita de **Trade-offs**.

---

## Sumário

- [Visão Geral e Destaques](#visão-geral-e-destaques)
- [Vitrine dos 9 Projetos Publicados](#vitrine-dos-9-projetos-publicados)
- [Arquitetura de Software (DDD + Clean Architecture)](#arquitetura-de-software-ddd--clean-architecture)
- [Decisões Arquiteturais e Trade-offs](#decisões-arquiteturais-e-trade-offs)
- [Performance, Motion e Acessibilidade](#performance-motion-e-acessibilidade)
- [Estrutura de Diretórios](#estrutura-de-diretórios)
- [Como Executar Localmente](#como-executar-localmente)
- [Testes Automatizados](#testes-automatizados)
- [Deploy na Vercel](#deploy-na-vercel)
- [Autor e Contato](#autor-e-contato)

---

## Visão Geral e Destaques

* **Identidade Visual de Alta Precisão:** tema escuro profundo (`#070709`), malha arquitetural fina, superfícies translúcidas com bordas `1px`, acento ciano→azul (`#42d6c4` → `#4c9dff`) e layout 100% responsivo (desktop, tablet e mobile).
* **Fundo Animado *Foil Drift* em WebGL Puro:** shader GLSL próprio de folha metálica líquida reagindo suavemente ao cursor, otimizado na GPU (sem Three.js) com fallback automático para aurora CSS.
* **Coreografia de Transições por Seção:** cada seção possui sua própria entrada suave (Hero assimétrico esquerda→direita, Vitrine em giro 3D, Stack em painéis erguendo-se, Sobre em card editorial dividido com retrato à esquerda + frases em cascata e *Text States Swap* contínuo à direita, e Contato em cascata), 100% *compositor-only* (`transform` e `opacity`).
* **Interações Refinadas:** menu cápsula com pílula deslizante contínua + Scroll-Spy via `IntersectionObserver`, spotlight de cursor nos cards, botões magnéticos, zoom suave no hover dos retratos, menu mobile *origin-aware* e cópia rápida de e-mail com *Success Check* SVG animado.
* **Resiliência e Segurança:** proteção contra XSS via `escapeHtml`, validação de URLs seguras (`https:` / `mailto:`) na camada de domínio e *graceful degradation* para imagens e WebGL.

---

## Vitrine dos 9 Projetos Publicados

Todos os projetos foram desenvolvidos em **HTML, CSS e JavaScript puro** e estão publicados em produção na **Vercel**:

| Ordem | Projeto | Descrição | Stack | Demo ao Vivo |
| :---: | :--- | :--- | :---: | :---: |
| **01** *(Destaque)* | **Aplicativo de Clima** | Previsão meteorológica em tempo real com layout Bento Grid e dados de API. | `HTML • CSS • JS` | [Abrir Demo ↗](https://aplicativo-de-clima-kappa.vercel.app) |
| **02** | **Controle de Despesas** | Sistema de gestão financeira pessoal (FinPulse) para controle de movimentações. | `HTML • CSS • JS` | [Abrir Demo ↗](https://controle-de-despesas-eight.vercel.app) |
| **03** | **Relógio Digital** | Relógio digital minimalista em tempo real (Meridian) com controle de iluminação. | `HTML • CSS • JS` | [Abrir Demo ↗](https://relogio-digital-meridian.vercel.app) |
| **04** | **To-Do-List** | Gerenciador de tarefas com categorias, filtros de status e acompanhamento diário. | `HTML • CSS • JS` | [Abrir Demo ↗](https://to-do-list-vert-two-57.vercel.app) |
| **05** | **Quiz de Perguntas** | Quiz interativo de conhecimentos gerais com pontuação e feedback imediato. | `HTML • CSS • JS` | [Abrir Demo ↗](https://quiz-blush-gamma-96.vercel.app) |
| **06** | **Jogo de Adivinhação** | Jogo de adivinhação de números com vidas, combos, histórico e dicas. | `HTML • CSS • JS` | [Abrir Demo ↗](https://jogo-adivinhar-numero-chi.vercel.app) |
| **07** | **Conversor de Temperatura** | Conversão instantânea e sincronizada entre Celsius, Fahrenheit e Kelvin. | `HTML • CSS • JS` | [Abrir Demo ↗](https://conversor-de-temperatura-sand.vercel.app) |
| **08** | **Cartão de Visita** | Cartão de visita digital interativo com informações de contato e redes. | `HTML • CSS • JS` | [Abrir Demo ↗](https://meu-cartao-de-visita.vercel.app) |
| **09** | **Calculadora** | Calculadora funcional com operações matemáticas básicas e controles rápidos. | `HTML • CSS • JS` | [Abrir Demo ↗](https://calculadora-gamma-snowy.vercel.app) |

---

## Arquitetura de Software (DDD + Clean Architecture)

O projeto segue rigorosamente a **Regra de Dependência da Arquitetura Limpa**: a camada de Domínio não conhece DOM, navegador nem origem dos dados; a camada de Aplicação depende apenas de abstrações (Portas); e apenas o **Composition Root** (`src/presentation/main.js`) conecta as implementações concretas.

```mermaid
flowchart TB
    CR["Composition Root<br/>src/presentation/main.js"]

    subgraph Presentation["Camada de Apresentação (src/presentation)"]
        UI["Componentes de UI<br/>Header, Hero, Vitrine, Stack, Sobre, Contato, Footer"]
        INT["Controladores de Interação<br/>NavigationController, MotionEffectsController, FoilDriftRenderer"]
        CSS["Design System Modular<br/>tokens, base, background, header, hero, showcase, sections, motion, effects"]
    end

    subgraph Application["Camada de Aplicação (src/application)"]
        UC["Caso de Uso<br/>CarregarPortfolioUseCase"]
        PORT["Porta de Saída (DIP)<br/>PortfolioRepositoryPort"]
    end

    subgraph Domain["Camada de Domínio (src/domain) — 100% Pura"]
        ENT["Entidades & Aggregate Root<br/>PerfilAutor, ProjetoVitrine, HabilidadeTecnica, CanalContato"]
        VO["Value Objects Imutáveis<br/>UrlExterna, OrdemExibicao, Tecnologia"]
    end

    subgraph Infrastructure["Camada de Infraestrutura (src/infrastructure)"]
        REPO["StaticPortfolioRepository"]
        SVC["RelogioBrasiliaService"]
    end

    CR --> UI
    CR --> INT
    CR --> UC
    CR --> REPO
    CR --> SVC

    UI --> ENT
    UC --> PORT
    UC --> ENT
    REPO -. implementa .-> PORT
    REPO --> ENT
    REPO --> VO
    ENT --> VO
```

### Linguagem Ubíqua e Modelagem Rica

Em vez de objetos literais anêmicos (`{ title, url }`), o domínio expressa os conceitos reais do portfólio por meio de **Value Objects** e **Entidades imutáveis** (`Object.freeze`) que garantem suas próprias invariantes já no construtor:

| Conceito no Domínio | Tipo DDD | Responsabilidade e Invariantes |
| :--- | :---: | :--- |
| `UrlExterna` | Value Object | Aceita apenas protocolos seguros (`https:` ou `mailto:`) e fornece atributos anti-tabnabbing (`target="_blank"`, `rel="noopener noreferrer"`). |
| `OrdemExibicao` | Value Object | Valida inteiros entre `1` e `99` e formata no padrão da vitrine (`01`, `02`, ..., `09`). |
| `Tecnologia` | Value Object | Encapsula sigla, nome completo e variante visual no catálogo imutável `TECNOLOGIAS_CORE`. |
| `ProjetoVitrine` | Entidade Rica | Agrupa dados e regras do projeto, expondo `obterTituloNumerado()` (`"01 — Aplicativo de Clima"`), `obterSeloStackFormatado()` (`"[ HTML • CSS • JS ]"`) e `compararOrdem()`. |
| `PerfilAutor` | Aggregate Root | Centraliza identidade (`NL`), localização + fuso (`obterLocalizacaoCompleta()`), bio, badges e busca validada de canais (`obterCanalPorId()`). |
| `HabilidadeTecnica` | Entidade | Modela cada competência da seção `#stack` com categoria e detalhamento técnico. |
| `CanalContato` | Entidade | Modela os canais oficiais (E-mail, LinkedIn, GitHub) vinculados a uma `UrlExterna`. |

---

## Decisões Arquiteturais e Trade-offs

| Decisão | Alternativa Considerada | Ganho (Prós) | Custo Assumido (Contras) |
| :--- | :--- | :--- | :--- |
| **DDD + Clean Architecture em Portfólio Estático** | Script único manipulando HTML diretamente | Desacoplamento total, testabilidade do domínio fora do navegador (`node --test`) e prática concreta de arquitetura. | Maior quantidade de arquivos para um site estático; trade-off **intencional** com foco técnico e evolutivo. |
| **ES Modules Nativos sem Bundler** | Vite / Webpack / Parcel | HTML, CSS e JS 100% puros, zero `node_modules`, deploy instantâneo sem etapa de build. | Exige servidor HTTP local em desenvolvimento (CORS em `file://`) e não gera bundle minificado automático. |
| **Repositório Estático Hidratado via Porta (DIP)** | `fetch('dados.json')` em runtime | Zero latência extra, validação imediata nas entidades e facilidade futura de trocar por API/CMS apenas criando novo adaptador. | Novos projetos exigem edição no arquivo `StaticPortfolioRepository.js`. |
| **Shader WebGL *Foil Drift* Próprio e Otimizado** | Three.js ou vídeo em loop | Zero biblioteca externa, arquivo minúsculo (~5 KB), interativo ao cursor e leve na GPU (escala interna `0.45×`, ~36fps). | Exige conhecimento de GLSL; mitigado com fallback automático para aurora CSS caso WebGL não esteja disponível. |
| **Transições *Compositor-Only* (`transform`/`opacity`)** | Bibliotecas de animação ou `backdrop-filter` em todos os cards | Scroll fluido sem engasgos; `IntersectionObserver` desconecta cada elemento após revelar (`unobserve`). | Requer cuidado explícito com cascata CSS e limpeza de estado (`settled`) para não conflitar com `:hover`. |
| **Links Diretos + Botão "Copiar E-mail"** | Formulário conectado a Formspree/EmailJS | 100% funcional sem back-end nem serviços terceiros pagos, com feedback visual e acessível (`aria-live`). | Visitante envia o e-mail pelo seu próprio cliente ou colando o endereço copiado. |

---

## Performance, Motion e Acessibilidade

* **Otimização de GPU no WebGL (`FoilDriftRenderer.js`):**
  * Resolução interna escalada (`0.45×`, teto de `720px`) com suavização bilinear nativa da GPU;
  * Campo trigonométrico em camadas sem loops pesados de FBM;
  * Taxa calibrada em ~36fps para movimento líquido orgânico e pausa automática quando `document.hidden === true`.
* **Higiene de Compositor CSS:**
  * Remoção de `backdrop-filter` pesado em cards repetidos sobre o WebGL (mantido de forma cirúrgica apenas no menu cápsula superior);
  * Sombra do header ao rolar animada via `::before` + `opacity` (evitando estalo de `linear-gradient`);
  * `overflow-x: clip` em `main` e `.site-footer` para garantir zero rolagem horizontal no mobile.
* **Acessibilidade (a11y):**
  * Skip-link (`Pular para o conteúdo principal`) e `:focus-visible` nítido;
  * Landmarks HTML5 reais (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`);
  * Menu mobile com `aria-expanded`, `aria-controls`, atributo `inert` quando fechado e fechamento por `Esc`;
  * Feedback para leitores de tela via `aria-live="polite"` ao copiar o e-mail;
  * Suporte completo a `@media (prefers-reduced-motion: reduce)` em todas as camadas (inclusive renderizando 1 frame estático no WebGL).

---

## Estrutura de Diretórios

```text
projeto-portifolio/
├── index.html
├── package.json
├── README.md
├── assets/
│   └── images/
│       ├── nilson-avatar.jpg
│       └── projetos/
│           ├── image_8fe5fa.jpg          # 01 — Aplicativo de Clima
│           ├── image_8fe319.png          # 02 — Controle de Despesas
│           ├── image_8fe259.jpg          # 03 — Relógio Digital
│           ├── image_8fe637.png          # 04 — To-Do-List
│           ├── image_8fe2f8.png          # 05 — Quiz de Perguntas
│           ├── image_8fe2d5.png          # 06 — Jogo de Adivinhação
│           ├── image_8fe29b.png          # 07 — Conversor de Temperatura
│           ├── image_8fe279.png          # 08 — Cartão de Visita
│           └── image_8fe222.png          # 09 — Calculadora
├── src/
│   ├── domain/                           # Regras puras (zero dependência de DOM)
│   │   ├── index.js
│   │   ├── value-objects/
│   │   │   ├── OrdemExibicao.js
│   │   │   ├── Tecnologia.js
│   │   │   └── UrlExterna.js
│   │   └── entities/
│   │       ├── CanalContato.js
│   │       ├── HabilidadeTecnica.js
│   │       ├── PerfilAutor.js
│   │       └── ProjetoVitrine.js
│   ├── application/                      # Casos de Uso e Contratos (DIP)
│   │   ├── ports/
│   │   │   └── PortfolioRepositoryPort.js
│   │   └── use-cases/
│   │       └── CarregarPortfolioUseCase.js
│   ├── infrastructure/                   # Adaptadores concretos
│   │   ├── repositories/
│   │   │   └── StaticPortfolioRepository.js
│   │   └── services/
│   │       └── RelogioBrasiliaService.js
│   └── presentation/                     # Interface, Estilos e Interações
│       ├── main.js                       # Composition Root
│       ├── components/
│       │   ├── HeaderComponent.js
│       │   ├── HeroComponent.js
│       │   ├── VitrineProjetosComponent.js
│       │   ├── StackSectionComponent.js
│       │   ├── SobreSectionComponent.js
│       │   ├── ContatoSectionComponent.js
│       │   └── FooterComponent.js
│       ├── interactions/
│       │   ├── NavigationController.js
│       │   ├── MotionEffectsController.js
│       │   └── FoilDriftRenderer.js
│       ├── utils/
│       │   ├── dom.js
│       │   └── icons.js
│       └── styles/
│           ├── main.css
│           ├── tokens.css
│           ├── base.css
│           ├── background.css
│           ├── header.css
│           ├── hero.css
│           ├── showcase.css
│           ├── sections.css
│           ├── motion.css
│           └── effects.css
└── tests/                                # Testes unitários nativos (node --test)
    ├── domain.test.mjs
    ├── application.test.mjs
    └── presentation.test.mjs
```

---

## Como Executar Localmente

Como o projeto utiliza **ES Modules nativos (`<script type="module">`)**, é necessário servi-lo por meio de um servidor HTTP local (abrir diretamente via `file://` é bloqueado por CORS nos navegadores).

### Opção 1 — VS Code Live Server
1. Abra a pasta do projeto no VS Code.
2. Clique com o botão direito em `index.html` e selecione **"Open with Live Server"**.

### Opção 2 — Terminal (Node.js)
```bash
# Clonar o repositório
git clone https://github.com/NilsonLimas94/projeto-portifolio.git
cd projeto-portifolio

# Servir localmente na porta 3000
npx serve .
```

---

## Testes Automatizados

O projeto utiliza o test runner nativo do **Node.js** (`node:test` + `node:assert/strict`), sem nenhuma biblioteca de testes instalada (`package.json` serve apenas para habilitar `"type": "module"` e o script `test`).

```bash
npm test
# ou diretamente:
node --test
```

### Cobertura atual (`9/9` passando)
* **`tests/domain.test.mjs`:** invariantes de `UrlExterna` (HTTPS/mailto e bloqueio de protocolos inseguros), formatação de `OrdemExibicao`, Linguagem Ubíqua em `ProjetoVitrine` e regras de `PerfilAutor`.
* **`tests/application.test.mjs`:** ordenação `01 → 09` no `CarregarPortfolioUseCase`, garantia de exatamente 1 projeto em destaque, validação de contrato DIP (`PortfolioRepositoryPort`) com repositório fake e formatação do `RelogioBrasiliaService`.
* **`tests/presentation.test.mjs`:** neutralização de caracteres HTML em `escapeHtml` (prevenção de XSS).

---

## Deploy na Vercel

O projeto é estático e não exige etapa de build:

1. Enviei o repositório para o GitHub.
2. Acessei [vercel.com](https://vercel.com) → **Add New Project** e importei o repositório.
3. Em **Framework Preset**, mantive **Other** (Build Command vazio e Output Directory na raiz `.`).
4. Cliquei em **Deploy**.

---

## Autor e Contato

**Nilson Limas Junior**  
Estudante de Análise e Desenvolvimento de Sistemas (Universidade Uníntese) • Desenvolvedor Front-End em evolução contínua rumo ao Full Stack.  
Cariacica, Espírito Santo, Brasil (`BRT`)

* **E-mail:** [nilsonlimasjunior@gmail.com](mailto:nilsonlimasjunior@gmail.com)
* **LinkedIn:** [linkedin.com/in/nilsonlimasjunior](https://www.linkedin.com/in/nilsonlimasjunior/)
* **GitHub:** [github.com/NilsonLimas94](https://github.com/NilsonLimas94)
