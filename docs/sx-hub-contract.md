# SX Hub — Contrato Canônico v1

Especificação única de entidades, eventos e nomes que SX Desk, SX Flow e qualquer cliente futuro devem respeitar para conversar entre si.

Este documento é a versão narrativa. A fonte de verdade é o JSON Schema em [`schemas/`](../schemas/). Implementações de referência: [`python/`](../python/) (Pydantic v2) e [`typescript/`](../typescript/) (Zod).

---

## 1. Princípios

1. **Um nome, um significado.** Cada entidade e cada campo tem nome único e estável. `cliente_id` é sempre o mesmo conceito em qualquer parte do ecossistema.
2. **CNPJ normalizado é a chave-mestre do cliente.** Não ClickUp task ID, não Zoho contact ID, não interno do Flow. IDs de sistemas externos vivem em mapeamentos secundários.
3. **Cada entidade tem um único "dono" da verdade até cutover.** Outros sistemas podem ter espelho/cache, mas escrita autoritativa fica em um só lugar.
4. **Eventos são versionados, entidades evoluem aditivamente.** Adicionar campo opcional não quebra; remover ou renomear exige nova versão.
5. **Nada de termo de fornecedor na superfície canônica.** Nem "Zoho ticket", nem "ClickUp task". Só `Conversa`, `Pedido`, `Documento`.

---

## 2. Convenções de nomenclatura

| Regra | Exemplo |
|---|---|
| `snake_case` em todos os campos | `cliente_id`, `dono_carteira_id` |
| Identificadores terminam em `_id` | `conversa_id`, `pedido_id` |
| Timestamps terminam em `_em` (ISO 8601 UTC) | `criada_em`, `atualizada_em`, `vencimento_em` |
| Valores monetários terminam em `_brl` (Decimal, 2 casas) | `valor_brl`, `taxa_agenciamento_brl` |
| Booleanos sem prefixo `is_`/`has_` — usar adjetivo direto | `ativo`, `automatizado`, `vip` |
| Enums em MAIÚSCULAS, valores estáveis | `ABERTA`, `CRITICA`, `AEREO_NACIONAL` |
| Listas no plural | `anexos`, `emails_faturamento` |
| Eventos seguem `<entidade>.<acao>.v<N>` | `conversa.criada.v1` |

Português é a língua canônica do schema. Nomes de campos em pt-BR ("razao_social", "regra_ciclo"). Comentários e descrições idem.

---

## 3. Entidades canônicas

### 3.1 `Cliente`

Identidade principal do cliente corporativo. CNPJ normalizado é a chave.

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `cliente_id` | string (CNPJ digits-only) | sim | 14 dígitos, sem máscara |
| `razao_social` | string | sim | |
| `nome_fantasia` | string \| null | não | |
| `codigo_cliente` | string | não | Código interno SX (ex: "FIN-662"). Espelha o `Cód. Cliente` da Carteira. |
| `sistema` | enum | sim | `CORPORATE`, `WTS`, `ARGO`, `TRAVEL_AGENT` |
| `dono_carteira_id` | string (membro_id) | não | Resolvido via Carteira |
| `regra_ciclo` | enum | não | `DIARIO`, `SEMANAL`, `DECENDIAL`, `QUINZENAL`, `MENSAL`, `VERIFICAR_PASTA` |
| `taxa_agenciamento_brl` | decimal | não | |
| `prazo_vencimento_dias` | int | não | |
| `status_contrato` | enum | sim | `ATIVO`, `ENCERRADO`, `SUSPENSO` |
| `vip` | boolean | sim | Default `false`. VIP eleva prioridade automaticamente. |
| `criado_em` | timestamp | sim | |
| `atualizado_em` | timestamp | sim | |
| `referencias_externas` | object | não | `{ clickup_task_id, zoho_account_id, flow_internal_id }` |

**Fonte de verdade:** ClickUp lista `901325193934` (Carteira & Regras). Desk e Flow espelham.

### 3.2 `Membro`

Pessoa do time SX. 7 com licença ClickUp + 10 consultores externos + Saulo.

| Campo | Tipo | Obrigatório |
|---|---|---|
| `membro_id` | string (uuid) | sim |
| `nome` | string | sim |
| `email` | string | sim |
| `papel` | enum | sim |
| `ativo` | boolean | sim |
| `referencias_externas` | object | não |

**Papéis:** `CEO`, `GERENCIA_OPERACIONAL`, `GERENCIA_FINANCEIRA`, `ANALISTA_FINANCEIRO`, `ASSISTENTE_FINANCEIRO`, `ASSISTENTE_ADMINISTRATIVO`, `JURIDICO`, `CONSULTOR`, `COMERCIAL`, `ADMIN_SISTEMA`.

**`referencias_externas`:** `{ clickup_user_id, zoho_agent_id, google_workspace_email }`.

**Fonte de verdade:** SX Hub (espelhado de ClickUp + Zoho + Google Workspace).

### 3.3 `Conversa`

Thread de comunicação com o cliente em qualquer canal.

| Campo | Tipo | Obrigatório |
|---|---|---|
| `conversa_id` | string (uuid) | sim |
| `cliente_id` | string | não | nulo até identificação |
| `canal` | enum | sim |
| `assunto` | string \| null | não |
| `status` | enum | sim |
| `prioridade` | enum | sim |
| `atribuido_a` | string (membro_id) \| null | não |
| `tags` | string[] | não |
| `criada_em` | timestamp | sim |
| `atualizada_em` | timestamp | sim |
| `fechada_em` | timestamp \| null | não |
| `referencias_externas` | object | não |

**Canais:** `EMAIL`, `WHATSAPP`, `VOZ`, `WEB_CHAT`, `INSTAGRAM_DM`, `FACEBOOK_DM`, `FORMULARIO_INTERNO`.
**Status:** `ABERTA`, `AGUARDANDO_CLIENTE`, `AGUARDANDO_INTERNO`, `RESOLVIDA`, `FECHADA`.
**Prioridade:** `BAIXA`, `NORMAL`, `ALTA`, `CRITICA`. Crítica é automática se `cliente.vip = true` ou viagem em <24h.

**Fonte de verdade:** SX Desk. Zoho é espelho histórico até cutover.

### 3.4 `Mensagem`

Item individual dentro de uma conversa.

| Campo | Tipo | Obrigatório |
|---|---|---|
| `mensagem_id` | string (uuid) | sim |
| `conversa_id` | string | sim |
| `direcao` | enum | sim | `INBOUND`, `OUTBOUND` |
| `remetente` | string | sim |
| `destinatarios` | string[] | sim |
| `corpo_texto` | string | sim |
| `corpo_html` | string \| null | não |
| `anexos` | object[] | não | `{ nome, mime, url, tamanho_bytes }` |
| `automatizada` | boolean | sim | `true` se gerada por agente IA |
| `aprovada_por` | string (membro_id) \| null | não | Preenchido se passou por HITL |
| `criada_em` | timestamp | sim |

**Fonte de verdade:** SX Desk.

### 3.5 `Pedido`

Operação concreta solicitada pelo cliente. Mapeia ao que o consultor "executa".

| Campo | Tipo | Obrigatório |
|---|---|---|
| `pedido_id` | string (uuid) | sim |
| `cliente_id` | string | sim |
| `conversa_id` | string \| null | não |
| `tipo` | enum | sim |
| `categoria` | enum | sim |
| `nivel_complexidade` | enum | sim | `N1`, `N2`, `N3` |
| `status` | enum | sim |
| `atribuido_a` | string (membro_id) \| null | não |
| `prazo_em` | timestamp \| null | não | |
| `dados_especificos` | object | não | Payload livre por tipo (ex: PNR, hotel code, valor) |
| `criado_em` | timestamp | sim |
| `atualizado_em` | timestamp | sim |
| `concluido_em` | timestamp \| null | não |

**Tipos:** `COTACAO`, `RESERVA`, `EMISSAO_VOUCHER`, `EMISSAO_ETICKET`, `ALTERACAO`, `CANCELAMENTO`, `REEMBOLSO`, `FATURAMENTO`, `AJUSTE_FATURA`, `DUVIDA_GERAL`, `SUPORTE_POS_VENDA`, `FEEDBACK`, `SOLICITACAO_PAGAMENTO`.

**Categorias:** `AEREO_NACIONAL`, `AEREO_INTERNACIONAL`, `HOTEL_NACIONAL`, `HOTEL_INTERNACIONAL`, `RODOVIARIO`, `TRANSFER`, `LOCACAO_VEICULOS`, `SEGURO_VIAGEM`, `GRUPOS`, `GUIAMENTO`, `AVISO_FORNECEDORES`, `OUTROS_SERVICOS`, `OUTROS_ASSUNTOS`.

**Status:** `RECEBIDO`, `EM_ANALISE`, `EM_EXECUCAO`, `AGUARDANDO_CLIENTE`, `AGUARDANDO_FORNECEDOR`, `CONCLUIDO`, `CANCELADO`.

**Fonte de verdade (até cutover):**
- `COTACAO`, `RESERVA`, `ALTERACAO`, `CANCELAMENTO`, `DUVIDA_GERAL`, `SUPORTE_POS_VENDA` → SX Desk
- `EMISSAO_VOUCHER`, `EMISSAO_ETICKET`, `FATURAMENTO`, `AJUSTE_FATURA`, `REEMBOLSO` → SX Flow
- `SOLICITACAO_PAGAMENTO` → SX Flow + ClickUp (Carteira & Regras determina dono)

### 3.6 `Documento`

Artefato emitido (voucher, fatura, NFE, contrato).

| Campo | Tipo | Obrigatório |
|---|---|---|
| `documento_id` | string (uuid) | sim |
| `cliente_id` | string | sim |
| `pedido_id` | string \| null | não |
| `tipo` | enum | sim | `FT`, `NFE`, `CERT`, `DEC`, `MED`, `COMP`, `BOL`, `EMP`, `CRC`, `VOUCHER`, `ETICKET`, `CONTRATO` |
| `numero` | string \| null | não |
| `arquivo_url` | string | sim |
| `valor_brl` | decimal \| null | não |
| `emitido_em` | timestamp | sim |
| `vencimento_em` | timestamp \| null | não |
| `cancelado_em` | timestamp \| null | não |

**Fonte de verdade:** SX Flow.

### 3.7 `Carteira`

Espelho 1:1 da Lista ClickUp `901325193934`. Define como faturamos cada cliente.

| Campo | Tipo | Obrigatório |
|---|---|---|
| `carteira_id` | string (uuid) | sim |
| `cliente_id` | string | sim |
| `dono_carteira_id` | string (membro_id) | sim |
| `regra_ciclo` | enum | sim |
| `tipos_documento` | enum[] | sim | `FT`, `NFE`, `CERT`, `DEC`, `MED`, `COMP`, `BOL`, `EMP`, `CRC` |
| `servicos` | enum[] | não | `TKT`, `HTL`, `CAR`, `OUT`, `TRF`, `SEG`, `ROD` |
| `taxa_agenciamento_brl` | decimal | não |
| `prazo_vencimento_dias` | int | não |
| `emails_faturamento` | string[] | não |
| `emails_autorizadores` | string[] | não |
| `instrucoes_especiais` | string \| null | não |
| `scdp_info` | string \| null | não |
| `atualizado_em` | timestamp | sim |

**Fonte de verdade:** ClickUp lista `901325193934` (read-through). Mudanças no ClickUp emitem `carteira.regra_alterada.v1`.

---

## 4. Eventos canônicos

Todos os eventos têm envelope comum:

```json
{
  "evento_id": "uuid",
  "tipo": "conversa.criada.v1",
  "ocorrido_em": "2026-04-25T13:30:00Z",
  "origem": "sx-desk",
  "trace_id": "uuid",
  "dados": { "...payload específico do evento..." }
}
```

**Eventos v1 publicados:**

| Evento | Publicado por | Payload |
|---|---|---|
| `cliente.criado.v1` | ClickUp adapter | `Cliente` completo |
| `cliente.atualizado.v1` | ClickUp adapter | `cliente_id`, campos alterados |
| `conversa.criada.v1` | SX Desk | `Conversa` completo |
| `conversa.atribuida.v1` | SX Desk | `conversa_id`, `atribuido_a`, `atribuido_por` |
| `conversa.fechada.v1` | SX Desk | `conversa_id`, `fechada_por` |
| `mensagem.recebida.v1` | SX Desk | `Mensagem` completo |
| `mensagem.enviada.v1` | SX Desk | `Mensagem` completo |
| `pedido.criado.v1` | SX Desk \| SX Flow | `Pedido` completo |
| `pedido.atualizado.v1` | SX Desk \| SX Flow | `pedido_id`, campos alterados |
| `pedido.concluido.v1` | SX Desk \| SX Flow | `pedido_id`, `concluido_em`, `concluido_por` |
| `documento.emitido.v1` | SX Flow | `Documento` completo |
| `documento.cancelado.v1` | SX Flow | `documento_id`, `cancelado_em`, `motivo` |
| `carteira.regra_alterada.v1` | ClickUp adapter | `cliente_id`, `campos_alterados` |

---

## 5. Versionamento

**Mudança aditiva (sem bump):**
- Adicionar campo opcional a uma entidade
- Adicionar valor a um enum (consumidores devem aceitar `unknown`)
- Adicionar evento novo

**Mudança quebrante (bump v1 → v2):**
- Remover campo
- Renomear campo
- Mudar tipo de campo
- Tornar campo opcional em obrigatório
- Remover valor de enum

Versões v1 e v2 coexistem por **mínimo 1 ciclo de release** (≥30 dias). Consumidores migram um a um. Adapter de tradução v1↔v2 vive no Hub durante a transição.

---

## 6. Fonte de verdade — tabela final

| Entidade | Dono autoritativo | Espelhos |
|---|---|---|
| `Cliente` | ClickUp Carteira `901325193934` | Desk, Flow |
| `Membro` | SX Hub | ClickUp users, Zoho agents |
| `Conversa` | SX Desk | Zoho (legado, leitura) |
| `Mensagem` | SX Desk | Zoho (legado, leitura) |
| `Pedido` | dividido (ver 3.5) | — |
| `Documento` | SX Flow | — |
| `Carteira` | ClickUp `901325193934` | Hub cache |

---

## 7. Regras operacionais cruzadas

1. **VIP → prioridade CRITICA automática** em `Conversa` e `Pedido` novos, sempre.
2. **Viagem <24h → prioridade CRITICA**, indiferente de VIP.
3. **HITL obrigatório** quando `mensagem.automatizada = true` envolvendo: cliente VIP, pedido financeiro (`SOLICITACAO_PAGAMENTO`, `REEMBOLSO`, `AJUSTE_FATURA`), categoria `GRUPOS` ou `GUIAMENTO`.
4. **`mensagem.aprovada_por` é obrigatório** sempre que `mensagem.automatizada = true` E direção `OUTBOUND`. Sem aprovação, não sai.
5. **Cliente sem `dono_carteira_id` definido** → roteamento default vai para `GERENCIA_OPERACIONAL`. Hub emite alerta para preenchimento da Carteira.
6. **Documento financeiro emitido** (`FT`, `NFE`, `BOL`, `EMP`) sempre referencia `pedido_id` de tipo `FATURAMENTO`. Sem isso, rejeita.

---

## 8. O que não está no contrato (decisões adiadas)

Itens conscientemente fora desta v1, para revisitar conforme uso real:

- **Voucher de viagem detalhado** (PNR, segmentos, passageiros) — fica como `dados_especificos` opaco no `Pedido` por enquanto. Estruturar quando Flow expor mais.
- **Comissionamento e split** — está no Flow, mas não vaza para o Hub canônico até decisão estratégica.
- **Cliente PF (B2C SAX Tech Tour)** — schema atual é B2B. Adicionar `tipo_pessoa` como aditivo quando SAX entrar em produção.
- **Multi-tenancy** — assumido tenant único (SX Corp). SAX Tour vai compartilhar o Hub ou ter um próprio? Decidir antes de SAX produção.
- **Auditoria/compliance fields** — `criado_por`, `atualizado_por` opcional; tornar obrigatório quando policy do Desk for portada.

---

## 9. Como adotar

**Para Desk e Flow:**
1. Importar `sx_hub_contract` (Python) ou `@sx/hub-contract` (TypeScript).
2. Substituir modelos locais por aliases dos canônicos onde houver overlap.
3. Para campos extras locais não mapeados aqui, usar prefixo de namespace (`desk_*`, `flow_*`) ou guardar em `referencias_externas`.
4. Toda escrita em fronteira (HTTP, eventos, fila) valida contra o schema. Erro de validação é erro 5xx no produtor.

**Branches de adoção:**
- `feat/adopt-hub-contract` em `~/sx-desk/`
- `feat/adopt-hub-contract` em `~/Desktop/voucher-processor/`

Cada branch é mergeada após review explícito. Não há autorização blanket — cada uma volta pra aprovação individual.

---

## 10. Histórico

| Versão | Data | Mudança |
|---|---|---|
| 1.0 | 2026-04-25 | Versão inicial. Entidades, eventos e regras de fusão Desk + Flow + ClickUp. |
