import test from 'node:test';
import assert from 'node:assert/strict';
import { PortfolioRepositoryPort } from '../src/application/ports/PortfolioRepositoryPort.js';
import { CarregarPortfolioUseCase } from '../src/application/use-cases/CarregarPortfolioUseCase.js';
import { StaticPortfolioRepository } from '../src/infrastructure/repositories/StaticPortfolioRepository.js';
import { RelogioBrasiliaService } from '../src/infrastructure/services/RelogioBrasiliaService.js';

test('CarregarPortfolioUseCase entrega os 9 projetos ordenados com exatamente 1 destaque', () => {
  const repository = new StaticPortfolioRepository();
  const useCase = new CarregarPortfolioUseCase(repository);

  const portfolio = useCase.executar();

  assert.equal(portfolio.autor.monograma, 'NL');
  assert.equal(portfolio.autor.nomeCompleto, 'Nilson Limas Junior');
  assert.equal(portfolio.autor.obterLocalizacaoCompleta(), 'Cariacica, Espírito Santo, Brasil • BRT');
  assert.equal(portfolio.autor.canaisContato.length, 3);

  assert.equal(portfolio.vitrine.total, 9);
  assert.equal(portfolio.vitrine.destaque.obterTituloNumerado(), '01 — Aplicativo de Clima');
  assert.equal(portfolio.vitrine.secundarios.length, 8);
  assert.equal(portfolio.vitrine.secundarios[0].obterTituloNumerado(), '02 — Controle de Despesas');
  assert.equal(portfolio.vitrine.secundarios[7].obterTituloNumerado(), '09 — Calculadora');

  assert.equal(portfolio.stack.length, 5);
});

test('CarregarPortfolioUseCase rejeita repositório que não respeita a porta (DIP)', () => {
  assert.throws(
    () => new CarregarPortfolioUseCase({}),
    /PortfolioRepositoryPort/
  );
});

test('CarregarPortfolioUseCase falha se a regra de 1 projeto destaque for violada', () => {
  class RepositorioInvalidoFake extends PortfolioRepositoryPort {
    obterPerfilAutor() {
      return new StaticPortfolioRepository().obterPerfilAutor();
    }
    listarProjetosVitrine() {
      return new StaticPortfolioRepository()
        .listarProjetosVitrine()
        .filter((p) => !p.ehDestaque);
    }
    listarHabilidadesTecnicas() {
      return [];
    }
  }

  const useCase = new CarregarPortfolioUseCase(new RepositorioInvalidoFake());
  assert.throws(() => useCase.executar(), /esperado exatamente 1 projeto em destaque/);
});

test('RelogioBrasiliaService formata hora no padrão HH:MM em BRT', () => {
  const relogio = new RelogioBrasiliaService();
  // 22:30 UTC corresponde a 19:30 BRT (UTC-3)
  const dataFixa = new Date('2026-11-28T22:30:00Z');
  assert.equal(relogio.obterHoraAtualBRT(dataFixa), '19:30');
});
