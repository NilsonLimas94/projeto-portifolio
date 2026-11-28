import test from 'node:test';
import assert from 'node:assert/strict';
import {
  UrlExterna,
  OrdemExibicao,
  TECNOLOGIAS_CORE,
  ProjetoVitrine,
  CanalContato,
  PerfilAutor,
} from '../src/domain/index.js';

test('UrlExterna aceita HTTPS e mailto e bloqueia protocolos inseguros', () => {
  const linkVercel = new UrlExterna('https://aplicativo-de-clima-kappa.vercel.app');
  assert.deepEqual(linkVercel.obterAtributosDeNavegacao(), {
    href: 'https://aplicativo-de-clima-kappa.vercel.app',
    target: '_blank',
    rel: 'noopener noreferrer',
  });

  const email = new UrlExterna('mailto:nilsonlimasjunior@gmail.com');
  assert.equal(email.ehEmail, true);

  assert.throws(() => new UrlExterna('http://inseguro.com'), /apenas HTTPS/);
  assert.throws(() => new UrlExterna('javascript:alert(1)'), /apenas HTTPS/);
});

test('OrdemExibicao formata com zero à esquerda e valida limites', () => {
  assert.equal(new OrdemExibicao(1).formatar(), '01');
  assert.equal(new OrdemExibicao(9).formatar(), '09');
  assert.throws(() => new OrdemExibicao(0), /OrdemExibicao inválida/);
});

test('ProjetoVitrine aplica Linguagem Ubíqua e invariantes de domínio', () => {
  const clima = new ProjetoVitrine({
    id: 'aplicativo-de-clima',
    ordem: new OrdemExibicao(1),
    titulo: 'Aplicativo de Clima',
    descricaoCurta: 'Previsão meteorológica em tempo real com layout Bento Grid e dados de API.',
    caminhoImagem: 'assets/images/projetos/image_8fe5fa.jpg',
    urlAoVivo: new UrlExterna('https://aplicativo-de-clima-kappa.vercel.app'),
    tecnologias: [TECNOLOGIAS_CORE.HTML, TECNOLOGIAS_CORE.CSS, TECNOLOGIAS_CORE.JS],
    destaque: true,
  });

  assert.equal(clima.obterTituloNumerado(), '01 — Aplicativo de Clima');
  assert.equal(clima.obterSeloStackFormatado(), '[ HTML • CSS • JS ]');
  assert.equal(clima.ehDestaque, true);
});

test('PerfilAutor formata localização com fuso e encontra canais por ID', () => {
  const github = new CanalContato({
    id: 'github',
    rotulo: 'GitHub',
    valorExibido: 'github.com/NilsonLimas94',
    url: new UrlExterna('https://github.com/NilsonLimas94'),
    icone: 'github',
  });

  const autor = new PerfilAutor({
    monograma: 'nl',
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
    biografiaSobre: 'Sou Nilson Limas Junior, estudante de ADS...',
    badgesCore: [TECNOLOGIAS_CORE.HTML, TECNOLOGIAS_CORE.CSS, TECNOLOGIAS_CORE.JS],
    canaisContato: [github],
  });

  assert.equal(autor.monograma, 'NL');
  assert.equal(autor.obterLocalizacaoCompleta(), 'Cariacica, Espírito Santo, Brasil • BRT');
  assert.equal(autor.obterCanalPorId('github').url.valor, 'https://github.com/NilsonLimas94');
});
