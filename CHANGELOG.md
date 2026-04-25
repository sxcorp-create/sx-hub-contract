# Changelog

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versionamento: SemVer.

## [1.0.0] — 2026-04-25

### Adicionado
- Contrato narrativo (`docs/sx-hub-contract.md`).
- 7 entidades canônicas (JSON Schema 2020-12): Cliente, Membro, Conversa, Mensagem, Pedido, Documento, Carteira.
- 13 eventos v1 + envelope comum.
- Implementação de referência Python (Pydantic v2) com validação de CNPJ e HITL.
- Implementação de referência TypeScript (Zod) com discriminated union de eventos.
