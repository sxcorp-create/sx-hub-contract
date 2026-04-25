"use strict";
// Entidades canonicas SX Hub - schemas Zod + tipos inferidos.
Object.defineProperty(exports, "__esModule", { value: true });
exports.Carteira = exports.Documento = exports.Pedido = exports.Mensagem = exports.Anexo = exports.Conversa = exports.Membro = exports.Cliente = exports.ReferenciasExternasConversa = exports.ReferenciasExternasMembro = exports.ReferenciasExternasCliente = exports.cnpjString = void 0;
const zod_1 = require("zod");
const enums_js_1 = require("./enums.js");
// CNPJ digits-only normalizer (aceita entrada com mascara, normaliza pra 14 digitos)
exports.cnpjString = zod_1.z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .pipe(zod_1.z.string().regex(/^\d{14}$/, "CNPJ deve ter 14 digitos"));
// Decimal serializado como string com 2 casas (ex: "45.50", "-12.00")
const decimalBrl = zod_1.z.string().regex(/^-?\d+\.\d{2}$/, "Valor BRL deve ter 2 casas decimais");
const isoDateTime = zod_1.z.string().datetime({ offset: true });
const uuidStr = zod_1.z.string().uuid();
exports.ReferenciasExternasCliente = zod_1.z
    .object({
    clickup_task_id: zod_1.z.string().nullable().optional(),
    zoho_account_id: zod_1.z.string().nullable().optional(),
    flow_internal_id: zod_1.z.string().nullable().optional(),
})
    .strict();
exports.ReferenciasExternasMembro = zod_1.z
    .object({
    clickup_user_id: zod_1.z.string().nullable().optional(),
    zoho_agent_id: zod_1.z.string().nullable().optional(),
    google_workspace_email: zod_1.z.string().email().nullable().optional(),
})
    .strict();
exports.ReferenciasExternasConversa = zod_1.z
    .object({
    zoho_ticket_id: zod_1.z.string().nullable().optional(),
    zoho_ticket_number: zod_1.z.string().nullable().optional(),
})
    .strict();
exports.Cliente = zod_1.z
    .object({
    cliente_id: exports.cnpjString,
    razao_social: zod_1.z.string().min(1),
    nome_fantasia: zod_1.z.string().nullable().optional(),
    codigo_cliente: zod_1.z.string().nullable().optional(),
    sistema: enums_js_1.SistemaCliente,
    dono_carteira_id: uuidStr.nullable().optional(),
    regra_ciclo: enums_js_1.RegraCiclo.nullable().optional(),
    taxa_agenciamento_brl: decimalBrl.nullable().optional(),
    prazo_vencimento_dias: zod_1.z.number().int().nonnegative().nullable().optional(),
    status_contrato: enums_js_1.StatusContrato,
    vip: zod_1.z.boolean(),
    criado_em: isoDateTime,
    atualizado_em: isoDateTime,
    referencias_externas: exports.ReferenciasExternasCliente.optional(),
})
    .strict();
exports.Membro = zod_1.z
    .object({
    membro_id: uuidStr,
    nome: zod_1.z.string().min(1),
    email: zod_1.z.string().email(),
    papel: enums_js_1.PapelMembro,
    ativo: zod_1.z.boolean(),
    referencias_externas: exports.ReferenciasExternasMembro.optional(),
})
    .strict();
exports.Conversa = zod_1.z
    .object({
    conversa_id: uuidStr,
    cliente_id: exports.cnpjString.nullable().optional(),
    canal: enums_js_1.Canal,
    assunto: zod_1.z.string().nullable().optional(),
    status: enums_js_1.StatusConversa,
    prioridade: enums_js_1.PrioridadeConversa,
    atribuido_a: uuidStr.nullable().optional(),
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    criada_em: isoDateTime,
    atualizada_em: isoDateTime,
    fechada_em: isoDateTime.nullable().optional(),
    referencias_externas: exports.ReferenciasExternasConversa.optional(),
})
    .strict();
exports.Anexo = zod_1.z
    .object({
    nome: zod_1.z.string(),
    mime: zod_1.z.string(),
    url: zod_1.z.string().url(),
    tamanho_bytes: zod_1.z.number().int().nonnegative().nullable().optional(),
})
    .strict();
exports.Mensagem = zod_1.z
    .object({
    mensagem_id: uuidStr,
    conversa_id: uuidStr,
    direcao: enums_js_1.Direcao,
    remetente: zod_1.z.string(),
    destinatarios: zod_1.z.array(zod_1.z.string()).min(1),
    corpo_texto: zod_1.z.string(),
    corpo_html: zod_1.z.string().nullable().optional(),
    anexos: zod_1.z.array(exports.Anexo).default([]),
    automatizada: zod_1.z.boolean(),
    aprovada_por: uuidStr.nullable().optional(),
    criada_em: isoDateTime,
})
    .strict()
    .superRefine((m, ctx) => {
    if (m.automatizada && m.direcao === "OUTBOUND" && !m.aprovada_por) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            path: ["aprovada_por"],
            message: "aprovada_por e obrigatorio quando automatizada=true e direcao=OUTBOUND (HITL)",
        });
    }
});
exports.Pedido = zod_1.z
    .object({
    pedido_id: uuidStr,
    cliente_id: exports.cnpjString,
    conversa_id: uuidStr.nullable().optional(),
    tipo: enums_js_1.TipoPedido,
    categoria: enums_js_1.CategoriaPedido,
    nivel_complexidade: enums_js_1.NivelComplexidade,
    status: enums_js_1.StatusPedido,
    atribuido_a: uuidStr.nullable().optional(),
    prazo_em: isoDateTime.nullable().optional(),
    dados_especificos: zod_1.z.record(zod_1.z.unknown()).default({}),
    criado_em: isoDateTime,
    atualizado_em: isoDateTime,
    concluido_em: isoDateTime.nullable().optional(),
})
    .strict();
exports.Documento = zod_1.z
    .object({
    documento_id: uuidStr,
    cliente_id: exports.cnpjString,
    pedido_id: uuidStr.nullable().optional(),
    tipo: enums_js_1.TipoDocumento,
    numero: zod_1.z.string().nullable().optional(),
    arquivo_url: zod_1.z.string().url(),
    valor_brl: decimalBrl.nullable().optional(),
    emitido_em: isoDateTime,
    vencimento_em: isoDateTime.nullable().optional(),
    cancelado_em: isoDateTime.nullable().optional(),
})
    .strict();
exports.Carteira = zod_1.z
    .object({
    carteira_id: uuidStr,
    cliente_id: exports.cnpjString,
    dono_carteira_id: uuidStr,
    regra_ciclo: enums_js_1.RegraCiclo,
    tipos_documento: zod_1.z.array(enums_js_1.TipoDocumentoCarteira).min(1),
    servicos: zod_1.z.array(enums_js_1.Servico).default([]),
    taxa_agenciamento_brl: decimalBrl.nullable().optional(),
    prazo_vencimento_dias: zod_1.z.number().int().nonnegative().nullable().optional(),
    emails_faturamento: zod_1.z.array(zod_1.z.string().email()).default([]),
    emails_autorizadores: zod_1.z.array(zod_1.z.string().email()).default([]),
    instrucoes_especiais: zod_1.z.string().nullable().optional(),
    scdp_info: zod_1.z.string().nullable().optional(),
    atualizado_em: isoDateTime,
})
    .strict();
//# sourceMappingURL=entities.js.map