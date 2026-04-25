"use strict";
// Enums canonicos SX Hub. Valores estaveis - mudar exige bump de versao.
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventoOrigem = exports.Servico = exports.TipoDocumentoCarteira = exports.TipoDocumento = exports.StatusPedido = exports.NivelComplexidade = exports.CategoriaPedido = exports.TipoPedido = exports.Direcao = exports.PrioridadeConversa = exports.StatusConversa = exports.Canal = exports.PapelMembro = exports.StatusContrato = exports.RegraCiclo = exports.SistemaCliente = void 0;
const zod_1 = require("zod");
exports.SistemaCliente = zod_1.z.enum(["CORPORATE", "WTS", "ARGO", "TRAVEL_AGENT"]);
exports.RegraCiclo = zod_1.z.enum([
    "DIARIO",
    "SEMANAL",
    "DECENDIAL",
    "QUINZENAL",
    "MENSAL",
    "VERIFICAR_PASTA",
]);
exports.StatusContrato = zod_1.z.enum(["ATIVO", "ENCERRADO", "SUSPENSO"]);
exports.PapelMembro = zod_1.z.enum([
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
exports.Canal = zod_1.z.enum([
    "EMAIL",
    "WHATSAPP",
    "VOZ",
    "WEB_CHAT",
    "INSTAGRAM_DM",
    "FACEBOOK_DM",
    "FORMULARIO_INTERNO",
]);
exports.StatusConversa = zod_1.z.enum([
    "ABERTA",
    "AGUARDANDO_CLIENTE",
    "AGUARDANDO_INTERNO",
    "RESOLVIDA",
    "FECHADA",
]);
exports.PrioridadeConversa = zod_1.z.enum(["BAIXA", "NORMAL", "ALTA", "CRITICA"]);
exports.Direcao = zod_1.z.enum(["INBOUND", "OUTBOUND"]);
exports.TipoPedido = zod_1.z.enum([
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
exports.CategoriaPedido = zod_1.z.enum([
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
exports.NivelComplexidade = zod_1.z.enum(["N1", "N2", "N3"]);
exports.StatusPedido = zod_1.z.enum([
    "RECEBIDO",
    "EM_ANALISE",
    "EM_EXECUCAO",
    "AGUARDANDO_CLIENTE",
    "AGUARDANDO_FORNECEDOR",
    "CONCLUIDO",
    "CANCELADO",
]);
exports.TipoDocumento = zod_1.z.enum([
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
exports.TipoDocumentoCarteira = zod_1.z.enum([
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
exports.Servico = zod_1.z.enum(["TKT", "HTL", "CAR", "OUT", "TRF", "SEG", "ROD"]);
exports.EventoOrigem = zod_1.z.enum([
    "sx-desk",
    "sx-flow",
    "sx-hub",
    "clickup-adapter",
    "zoho-adapter",
]);
//# sourceMappingURL=enums.js.map