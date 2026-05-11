# Safra Certa — Documentação de Entrega

Este repositório contém **todo o pacote de entrega do MVP** do Safra Certa em
formato HTML standalone. Cada documento abre direto no navegador (duplo clique),
é navegável e tem um botão **"Salvar como PDF"** que aciona o diálogo de
impressão do navegador para gerar o PDF final em A4.

## Como usar

1. Clone (ou descompacte) este repositório.
2. Abra `index.html` no Chrome ou Edge.
3. Use os cards para navegar entre os entregáveis.
4. Em qualquer documento, clique no botão **"Salvar como PDF"** no canto superior
   direito → o navegador abre o diálogo de impressão. Selecione "Salvar como PDF"
   como destino e clique em **Salvar**.

> Dica: use Chrome ou Edge para resultados consistentes. O Firefox renderiza
> `@page` levemente diferente.

## Estrutura

```
SafraCerta-docs/
├── index.html                                # Capa e índice dos 5 entregáveis
├── 01-codigo-fonte/
│   └── 01-codigo-fonte.html                  # Links dos repos + build/run
├── 02-testes/
│   ├── 02-plano-de-testes.html               # Estratégia e ~25 casos manuais
│   ├── 02-relatorio-de-testes.html           # Resultados e análise
│   └── evidencias/                           # Logs de mvn test, ng test, prints
├── 03-manual-usuario/
│   └── 03-manual-do-usuario.html             # Manual em linguagem leiga
├── 04-apresentacao/
│   ├── 04-apresentacao.html                  # 12 slides (← → para navegar)
│   └── 04-roteiro-demo.html                  # Script da demo ao vivo
├── 05-documentacao-tecnica/
│   ├── 05-arquitetura.html                   # Camadas + diagramas Mermaid
│   ├── 05-modelo-dados.html                  # ER + lista de 25 migrações
│   ├── 05-tecnologias.html                   # Stack e versões
│   └── 05-decisoes-tecnicas.html             # Justificativas das escolhas
└── assets/
    ├── styles.css                            # Tipografia, cards, @media print A4
    ├── print.js                              # Botão "Salvar como PDF"
    └── diagramas/                            # PNG/SVG complementares
```

## Repositórios relacionados

- [SafraCerta-Backend](https://github.com/guibbsss/SafraCerta-Backend) — API REST (Spring Boot 3.5 / Java 17).
- [SafraCerta-frontend](https://github.com/guibbsss/SafraCerta-frontend) — SPA (Angular 20 / TypeScript).

## Tag de release

A entrega oficial do MVP é a tag **`v1.0-mvp`** aplicada nos três repositórios
(backend, frontend, docs). Consulte o documento
[01-codigo-fonte.html](01-codigo-fonte/01-codigo-fonte.html) para o processo
detalhado de obtenção do código.

## Atualizando a documentação

Como todos os artefatos são HTML/CSS/JS sem build step, qualquer pessoa pode
editar:

1. Abra o arquivo HTML no editor.
2. Faça as alterações.
3. Recarregue no navegador para validar.
4. Commit + push.

## Licença

Documentação acadêmica, distribuída livremente para fins de estudo.
