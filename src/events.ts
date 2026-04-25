// Eventos canonicos SX Hub - schemas Zod + tipos inferidos.

import { z } from "zod";
import { Cliente, Conversa, Documento, Mensagem, Pedido } from "./entities.js";

const uuidStr = z.string().uuid();
const isoDateTime = z.string().datetime({ offset: true });
const cnpjStr = z.string().regex(/^\d{14}$/);

const baseEvento = {
  evento_id: uuidStr,
  ocorrido_em: isoDateTime,
  trace_id: uuidStr.nullable().optional(),
};

export const ClienteCriadoV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("cliente.criado.v1"),
    origem: z.literal("clickup-adapter"),
    dados: Cliente,
  })
  .strict();
export type ClienteCriadoV1 = z.infer<typeof ClienteCriadoV1>;

export const ClienteAtualizadoV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("cliente.atualizado.v1"),
    origem: z.literal("clickup-adapter"),
    dados: z
      .object({
        cliente_id: cnpjStr,
        campos_alterados: z.record(z.unknown()).refine(
          (r) => Object.keys(r).length > 0,
          { message: "campos_alterados nao pode ser vazio" },
        ),
      })
      .strict(),
  })
  .strict();
export type ClienteAtualizadoV1 = z.infer<typeof ClienteAtualizadoV1>;

export const ConversaCriadaV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("conversa.criada.v1"),
    origem: z.literal("sx-desk"),
    dados: Conversa,
  })
  .strict();
export type ConversaCriadaV1 = z.infer<typeof ConversaCriadaV1>;

export const ConversaAtribuidaV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("conversa.atribuida.v1"),
    origem: z.literal("sx-desk"),
    dados: z
      .object({
        conversa_id: uuidStr,
        atribuido_a: uuidStr,
        atribuido_por: uuidStr,
      })
      .strict(),
  })
  .strict();
export type ConversaAtribuidaV1 = z.infer<typeof ConversaAtribuidaV1>;

export const ConversaFechadaV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("conversa.fechada.v1"),
    origem: z.literal("sx-desk"),
    dados: z
      .object({
        conversa_id: uuidStr,
        fechada_por: uuidStr,
        motivo: z.string().nullable().optional(),
      })
      .strict(),
  })
  .strict();
export type ConversaFechadaV1 = z.infer<typeof ConversaFechadaV1>;

export const MensagemRecebidaV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("mensagem.recebida.v1"),
    origem: z.literal("sx-desk"),
    dados: Mensagem,
  })
  .strict();
export type MensagemRecebidaV1 = z.infer<typeof MensagemRecebidaV1>;

export const MensagemEnviadaV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("mensagem.enviada.v1"),
    origem: z.literal("sx-desk"),
    dados: Mensagem,
  })
  .strict();
export type MensagemEnviadaV1 = z.infer<typeof MensagemEnviadaV1>;

export const PedidoCriadoV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("pedido.criado.v1"),
    origem: z.enum(["sx-desk", "sx-flow"]),
    dados: Pedido,
  })
  .strict();
export type PedidoCriadoV1 = z.infer<typeof PedidoCriadoV1>;

export const PedidoAtualizadoV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("pedido.atualizado.v1"),
    origem: z.enum(["sx-desk", "sx-flow"]),
    dados: z
      .object({
        pedido_id: uuidStr,
        campos_alterados: z.record(z.unknown()).refine(
          (r) => Object.keys(r).length > 0,
          { message: "campos_alterados nao pode ser vazio" },
        ),
      })
      .strict(),
  })
  .strict();
export type PedidoAtualizadoV1 = z.infer<typeof PedidoAtualizadoV1>;

export const PedidoConcluidoV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("pedido.concluido.v1"),
    origem: z.enum(["sx-desk", "sx-flow"]),
    dados: z
      .object({
        pedido_id: uuidStr,
        concluido_em: isoDateTime,
        concluido_por: uuidStr,
      })
      .strict(),
  })
  .strict();
export type PedidoConcluidoV1 = z.infer<typeof PedidoConcluidoV1>;

export const DocumentoEmitidoV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("documento.emitido.v1"),
    origem: z.literal("sx-flow"),
    dados: Documento,
  })
  .strict();
export type DocumentoEmitidoV1 = z.infer<typeof DocumentoEmitidoV1>;

export const DocumentoCanceladoV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("documento.cancelado.v1"),
    origem: z.literal("sx-flow"),
    dados: z
      .object({
        documento_id: uuidStr,
        cancelado_em: isoDateTime,
        motivo: z.string().nullable().optional(),
      })
      .strict(),
  })
  .strict();
export type DocumentoCanceladoV1 = z.infer<typeof DocumentoCanceladoV1>;

export const CarteiraRegraAlteradaV1 = z
  .object({
    ...baseEvento,
    tipo: z.literal("carteira.regra_alterada.v1"),
    origem: z.literal("clickup-adapter"),
    dados: z
      .object({
        cliente_id: cnpjStr,
        campos_alterados: z.record(z.unknown()).refine(
          (r) => Object.keys(r).length > 0,
          { message: "campos_alterados nao pode ser vazio" },
        ),
      })
      .strict(),
  })
  .strict();
export type CarteiraRegraAlteradaV1 = z.infer<typeof CarteiraRegraAlteradaV1>;

// Discriminated union de todos os eventos canonicos v1.
export const EventoV1 = z.discriminatedUnion("tipo", [
  ClienteCriadoV1,
  ClienteAtualizadoV1,
  ConversaCriadaV1,
  ConversaAtribuidaV1,
  ConversaFechadaV1,
  MensagemRecebidaV1,
  MensagemEnviadaV1,
  PedidoCriadoV1,
  PedidoAtualizadoV1,
  PedidoConcluidoV1,
  DocumentoEmitidoV1,
  DocumentoCanceladoV1,
  CarteiraRegraAlteradaV1,
]);
export type EventoV1 = z.infer<typeof EventoV1>;
