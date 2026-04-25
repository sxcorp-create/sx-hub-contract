# SX Hub Contract

Contrato canônico que SX Desk, SX Flow e adapters externos (ClickUp, Zoho) compartilham para conversar entre si.

**Status:** v1.0.0 — pronto para adoção.

## O que tem aqui

```
docs/sx-hub-contract.md      Contrato narrativo (decisões, fonte de verdade, regras)
schemas/                     Fonte canônica (JSON Schema 2020-12)
  entities/                  7 entidades: Cliente, Membro, Conversa, Mensagem,
                             Pedido, Documento, Carteira
  events/                    13 eventos v1 + envelope comum
src/                         TypeScript source (Zod) — pacote npm @sx/hub-contract
dist/                        Build dual ESM + CJS (committed)
python/                      Implementação de referência Pydantic v2
```

## Como adotar

### Em SX Desk (Python / FastAPI)

```bash
pip install "sx-hub-contract @ git+https://github.com/sxcorp-create/sx-hub-contract.git@main#subdirectory=python"
```

```python
from sx_hub_contract import Cliente, Conversa, Mensagem, ClienteCriadoV1
from sx_hub_contract.enums import SistemaCliente, StatusContrato, Canal

# Validação automática em fronteira (HTTP, fila, webhook)
cliente = Cliente.model_validate(payload)
```

### Em SX Flow ou outro consumidor TypeScript / Node

```bash
npm install git+https://github.com/sxcorp-create/sx-hub-contract.git
```

```ts
import { Cliente, EventoV1 } from "@sx/hub-contract";   // ESM
// ou:
const { Cliente } = require("@sx/hub-contract");        // CJS

const cliente = Cliente.parse(payload);
```

## Princípios

1. **Um nome, um significado.** `cliente_id` é sempre o mesmo conceito.
2. **CNPJ normalizado é a chave-mestre do cliente** — não ID de ClickUp/Zoho/Flow.
3. **Cada entidade tem um único dono autoritativo** até cutover (ver doc completa).
4. **Eventos versionados, entidades aditivas.** Mudança quebrante exige bump (`v1` → `v2`) com 30 dias mínimo de coexistência.
5. **Nada de termo de fornecedor na superfície canônica.** Sem "Zoho ticket" ou "ClickUp task".

## Regras invioláveis (codificadas)

- **Mensagem automatizada saindo (OUTBOUND) sem `aprovada_por`** = rejeitada (HITL obrigatório). Validado nos dois lados.
- **CNPJ com máscara** = aceito na entrada, normalizado pra 14 dígitos digits-only na persistência.
- **Cliente VIP ou viagem <24h** = `prioridade=CRITICA` automática (regra aplicada pelos consumidores; validador apenas exige enum válido).

## Versionamento

- Mudança aditiva (campo opcional novo, valor de enum novo, evento novo) → sem bump
- Mudança quebrante (remover/renomear/mudar tipo, opcional→obrigatório) → bump v1→v2, coexistência ≥30 dias

## Próximos passos (separados, OK por branch)

1. Branch `feat/adopt-hub-contract` em `~/sx-desk/`
2. Branch `feat/adopt-hub-contract` em `~/Desktop/voucher-processor/`
3. Adapter ClickUp → eventos canônicos (lê lista 901325193934)
4. SX Hub propriamente dito (event bus + persistência) — sprint dedicado, depois de Desk e Flow adotarem

Ver [`docs/sx-hub-contract.md`](docs/sx-hub-contract.md) para o contrato completo.
