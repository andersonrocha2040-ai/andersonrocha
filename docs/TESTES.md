# Testes e validação do portefólio

## Testes automáticos

O projeto inclui testes de verificação estática com o módulo nativo `node:test` (não exigem dependências externas).

Executar localmente, na raiz do repositório:

```bash
node --test
```

Os testes verificam:
- existência dos ficheiros locais referenciados no HTML;
- correspondência entre âncoras de navegação e secções;
- presença dos seletores do menu no HTML e no JavaScript;
- identificação dos cartões de projeto;
- utilização de HTTPS nos links externos de LinkedIn e Credly.

## Integração contínua

O workflow `.github/workflows/quality.yml` executa os testes em cada push para `main`, em pull requests dirigidos a `main` e quando iniciado manualmente.

## Limites

Estes são testes estáticos. Não substituem testes em navegador, validação responsiva, testes de acessibilidade com ferramentas próprias, nem confirmação manual dos links e do conteúdo publicado.

As capturas de ecrã devem ser obtidas a partir do website efetivamente publicado ou de uma execução local real. Não devem ser substituídas por imagens ilustrativas.
