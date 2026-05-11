# Evidências dos Testes Automatizados

Esta pasta concentra os logs de execução dos testes automatizados do MVP do
Safra Certa.

| Arquivo                  | Descrição                                                   |
| ------------------------ | ----------------------------------------------------------- |
| `mvn-test-output.txt`    | Saída completa de `.\mvnw.cmd test` no backend (JUnit + Mockito). 15 testes, 0 falhas. |
| `ng-test-output.txt`     | Saída de `npm test -- --watch=false --browsers=ChromeHeadless` no frontend (Jasmine + Karma + ChromeHeadless). 10 testes, 0 falhas. |

## Como reproduzir

### Backend

```powershell
cd SafraCerta-Backend
.\mvnw.cmd test
```

Logs detalhados (XML) ficam em `target/surefire-reports/`.

### Frontend

```powershell
cd SafraCerta-frontend
npm test -- --watch=false --browsers=ChromeHeadless
```

## Prints dos testes manuais

Os prints da execução dos casos manuais (login, criar safra, financeiro, etc.)
devem ser salvos nesta mesma pasta com nomes auto-descritivos:

- `auth-01-login-ok.png`
- `saf-04-soft-delete.png`
- `fin-03-cards-filtro.png`
- ...

Cada caso de teste manual no
[plano de testes](../02-plano-de-testes.html) e no
[relatório de testes](../02-relatorio-de-testes.html) referencia o arquivo
correspondente nesta pasta.
