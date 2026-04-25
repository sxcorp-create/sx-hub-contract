// Enums canonicos SX Hub. Valores estaveis - mudar exige bump de versao.

import { z } from "zod";

export const SistemaCliente = z.enum(["CORPORATE", "WTS", "ARGO", "TRAVEL_AGENT"]);
export type SistemaCliente = z.infer<typeof SistemaCliente>;

export const RegraCiclo = z.enum([
  "DIARIO",
  "SEMANAL",
  "DECENDIAL",
  "QUINZENAL",
  "MENSAL",
  "VERIFICAR_PASTA",
]);
export type RegraCiclo = z.infer<typeof RegraCiclo>;

export const StatusContrato = z.enum(["ATIVO", "ENCERRADO", "SUSPENSO"]);
export type StatusContrato = z.infer<typeof StatusContrato>;

export const PapelMembro = z.enum([
  "CEO",
  "GERENCIA_OPERACIONAL",
  "GERENCIA_FINANCEIRA",
  "ANALISTA_FINANCEIRO",
  "ASSISTENTE_FINANCEIRO",
  "ASSISTENTE_ADMINISTRATIVO",
  "JURIDICO",
  "CONSULTOR",
  "COMERCIAL",
  "ADMIN_SISTEMA",
]);
export type PapelMembro = z.infer<typeof PapelMembro>;

export const Canal = z.enum([
  "EMAIL",
  "WHATSAPP",
  "VOZ",
  "WEB_CHAT",
  "INSTAGRAM_DM",
  "FACEBOOK_DM",
  "FORMULARIO_INTERNO",
]);
export type Canal = z.infer<typeof Canal>;

export const StatusConversa = z.enum([
  "ABERTA",
  "AGUARDANDO_CLIENTE",
  "AGUARDANDO_INTERNO",
  "RESOLVIDA",
  "FECHADA",
]);
export type StatusConversa = z.infer<typeof StatusConversa>;

export const PrioridadeConversa = z.enum(["BAIXA", "NORMAL", "ALTA", "CRITICA"]);
export type PrioridadeConversa = z.infer<typeof PrioridadeConversa>;

export const Direcao = z.enum(["INBOUND", "OUTBOUND"]);
export type Direcao = z.infer<typeof Direcao>;

export const TipoPedido = z.enum([
  "COTACAO",
  "RESERVA",
  "EMISSAO_VOUCHER",
  "EMISSAO_ETICKET",
  "ALTERACAO",
  "CANCELAMENTO",
  "REEMBOLSO",
  "FATURAMENTO",
  "AJUSTE_FATURA",
  "DUVIDA_GERAL",
  "SUPORTE_POS_VENDA",
  "FEEDBACK",
  "SOLICITACAO_PAGAMENTO",
]);
export type TipoPedido = z.infer<typeof TipoPedido>;

export const CategoriaPedido = z.enum([
  "AEREO_NACIONAL",
  "AEREO_INTERNACIONAL",
  "HOTEL_NACIONAL",
  "HOTEL_INTERNACIONAL",
  "RODOVIARIO",
  "TRANSFER",
  "LOCACAO_VEICULOS",
  "SEGURO_VIAGEM",
  "GRUPOS",
  "GUIAMENTO",
  "AVISO_FORNECEDORES",
  "OUTROS_SERVICOS",
  "OUTROS_ASSUNTOS",
]);
export type CategoriaPedido = z.infer<typeof CategoriaPedido>;

export const NivelComplexidade = z.enum(["N1", "N2", "N3"]);
export type NivelComplexidade = z.infer<typeof NivelComplexidade>;

export const StatusPedido = z.enum([
  "RECEBIDO",
  "EM_ANALISE",
  "EM_EXECUCAO",
  "AGUARDANDO_CLIENTE",
  "AGUARDANDO_FORNECEDOR",
  "CONCLUIDO",
  "CANCELADO",
]);
export type StatusPedido = z.infer<typeof StatusPedido>;

export const TipoDocumento = z.enum([
  "FT",
  "NFE",
  "CERT",
  "DEC",
  "MED",
  "COMP",
  "BOL",
  "EMP",
  "CRC",
  "VOUCHER",
  "ETICKET",
  "CONTRATO",
]);
export type TipoDocumento = z.infer<typeof TipoDocumento>;

export const TipoDocumentoCarteira = z.enum([
  "FT",
  "NFE",
  "CERT",
  "DEC",
  "MED",
  "COMP",
  "BOL",
  "EMP",
  "CRC",
]);
export type TipoDocumentoCarteira = z.infer<typeof TipoDocumentoCarteira>;

export const Servico = z.enum(["TKT", "HTL", "CAR", "OUT", "TRF", "SEG", "ROD"]);
export type Servico = z.infer<typeof Servico>;

export const EventoOrigem = z.enum([
  "sx-desk",
  "sx-flow",
  "sx-hub",
  "clickup-adapter",
  "zoho-adapter",
]);
export type EventoOrigem = z.infer<typeof EventoOrigem>;
