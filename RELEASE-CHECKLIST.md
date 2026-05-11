# Checklist de Release — v1.0-mvp

Use este checklist antes de aplicar a tag oficial do MVP nos três repositórios.

## 1. Validação de cada HTML

Abrir no Chrome ou Edge e confirmar:

- [ ] `index.html` carrega corretamente e os cards levam aos documentos certos.
- [ ] `01-codigo-fonte/01-codigo-fonte.html` exibe URLs dos repositórios e
      passos de clone/build/run.
- [ ] `02-testes/02-plano-de-testes.html` mostra a estratégia + ~25 casos
      manuais sem erros de tabela.
- [ ] `02-testes/02-relatorio-de-testes.html` exibe os 15 + 10 testes
      automatizados e a tabela manual.
- [ ] `03-manual-usuario/03-manual-do-usuario.html` abre em layout claro,
      legível em telas largas e estreitas.
- [ ] `04-apresentacao/04-apresentacao.html`: teclas ← / → navegam entre os 12
      slides; o indicador no rodapé atualiza.
- [ ] `04-apresentacao/04-roteiro-demo.html` mostra o passo a passo da demo.
- [ ] Os 4 documentos em `05-documentacao-tecnica/` carregam, e os diagramas
      Mermaid de arquitetura e modelo de dados renderizam (precisam de internet
      para o CDN; pode demorar alguns segundos).
- [ ] Em cada página, o botão **"Salvar como PDF"** aparece no canto superior
      direito e abre o diálogo de impressão ao ser clicado.

## 2. Validação do PDF (Chrome ou Edge)

Para cada documento, validar que ao clicar em **"Salvar como PDF"**:

- [ ] Layout A4 com margens proporcionais.
- [ ] Botão "Salvar como PDF" some na visualização de impressão.
- [ ] Não há cortes feios em tabelas ou diagramas (regra
      `page-break-inside: avoid` já está aplicada).
- [ ] Links externos aparecem como texto azul (e o URL é impresso entre
      parênteses, por `a[href^="http"]::after`).
- [ ] Para a apresentação: cada slide vai para uma página A4 separada.

## 3. Testes automatizados — última execução

Antes de aplicar a tag, rodar:

```powershell
# Backend
cd SafraCerta-Backend
.\mvnw.cmd test       # esperado: Tests run: 15, Failures: 0, Errors: 0

# Frontend
cd ..\SafraCerta-frontend
npm test -- --watch=false --browsers=ChromeHeadless  # esperado: TOTAL: 10 SUCCESS
```

- [ ] Backend: `BUILD SUCCESS` + 15 testes verdes.
- [ ] Frontend: `TOTAL: 10 SUCCESS`.

## 4. Aplicar a tag `v1.0-mvp`

> **Atenção**: faça isso apenas após todos os itens acima estarem verdes.

```powershell
# Backend
cd SafraCerta-Backend
git checkout main
git pull
git tag -a v1.0-mvp -m "Release MVP v1.0"
git push origin v1.0-mvp

# Frontend
cd ..\SafraCerta-frontend
git checkout main
git pull
git tag -a v1.0-mvp -m "Release MVP v1.0"
git push origin v1.0-mvp

# Docs
cd ..\SafraCerta-docs
git checkout main
git pull
git tag -a v1.0-mvp -m "Release MVP v1.0 - pacote de entrega"
git push origin v1.0-mvp
```

## 5. Criar a release no GitHub (opcional)

Para cada um dos 3 repositórios, em **GitHub → Releases → Draft a new release**:

- [ ] Selecionar a tag `v1.0-mvp`.
- [ ] Título: `Safra Certa v1.0 — MVP`.
- [ ] Descrição: copiar o resumo executivo do
      [relatório de testes](02-testes/02-relatorio-de-testes.html).
- [ ] Anexar PDFs gerados (manual, apresentação, plano e relatório de testes,
      documentação técnica), se desejar distribuir junto.

## 6. Empacotamento final (opcional)

Para entregar o pacote como ZIP a quem não tem Git:

```powershell
cd ..
Compress-Archive -Path SafraCerta-docs\* -DestinationPath SafraCerta-docs-v1.0-mvp.zip
```

Esse ZIP contém todo o pacote autocontido — basta extrair e abrir `index.html`.
