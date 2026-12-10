import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../assets/js/main.js', import.meta.url), 'utf8');

test('os recursos locais referenciados no HTML existem', () => {
  const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((path) => !/^(https?:|mailto:|#)/i.test(path))
    .map((path) => path.split(/[?#]/)[0]);
  for (const reference of references) {
    assert.equal(existsSync(new URL('../' + reference, import.meta.url)), true, `Recurso em falta: ${reference}`);
  }
});

test('a navegação aponta para secções existentes', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const anchors = [...html.matchAll(/<a\b[^>]*href="#([^"]+)"/g)].map((match) => match[1]);
  for (const anchor of anchors) {
    assert.equal(ids.has(anchor), true, `Destino de navegação inexistente: #${anchor}`);
  }
});

test('os controlos de navegação e os seus seletores existem no HTML e no JavaScript', () => {
  assert.match(html, /class="menu-btn"/);
  assert.match(html, /id="nav"/);
  assert.match(js, /\.menu-btn/);
  assert.match(js, /#nav/);
  assert.match(js, /aria-expanded/);
});

test('os projetos apresentados têm um identificador para configuração dos respetivos links', () => {
  const cards = [...html.matchAll(/<article class="project" data-repo="([^"]+)"/g)];
  assert.ok(cards.length > 0, 'Não foram encontrados cartões de projeto');
  for (const card of cards) {
    assert.match(card[1], /^[a-z0-9-]+$/i);
  }
});

test('os links externos configurados usam HTTPS', () => {
  assert.match(js, /linkedinUrl:\s*'https:\/\//);
  assert.match(js, /credlyUrl:\s*'https:\/\//);
});
