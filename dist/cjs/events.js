"use strict";
// Eventos canonicos SX Hub - schemas Zod + tipos inferidos.
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventoV1 = exports.CarteiraRegraAlteradaV1 = exports.DocumentoCanceladoV1 = exports.DocumentoEmitidoV1 = exports.PedidoConcluidoV1 = exports.PedidoAtualizadoV1 = exports.PedidoCriadoV1 = exports.MensagemEnviadaV1 = exports.MensagemRecebidaV1 = exports.ConversaFechadaV1 = exports.ConversaAtribuidaV1 = exports.ConversaCriadaV1 = exports.ClienteAtualizadoV1 = exports.ClienteCriadoV1 = void 0;
const zod_1 = require("zod");
const entities_js_1 = require("./entities.js");
const uuidStr = zod_1.z.string().uuid();
const isoDateTime = zod_1.z.string().datetime({ offset: true });
const cnpjStr = zod_1.z.string().regex(/^\d{14}$/);
const baseEvento = {
    evento_id: uuidStr,
    ocorrido_em: isoDateTime,
    trace_id: uuidStr.nullable().optional(),
};
exports.ClienteCriadoV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("cliente.criado.v1"),
    origem: zod_1.z.literal("clickup-adapter"),
    dados: entities_js_1.Cliente,
})
    .strict();
exports.ClienteAtualizadoV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("cliente.atualizado.v1"),
    origem: zod_1.z.literal("clickup-adapter"),
    dados: zod_1.z
        .object({
        cliente_id: cnpjStr,
        campos_alterados: zod_1.z.record(zod_1.z.unknown()).refine((r) => Object.keys(r).length > 0, { message: "campos_alterados nao pode ser vazio" }),
    })
        .strict(),
})
    .strict();
exports.ConversaCriadaV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("conversa.criada.v1"),
    origem: zod_1.z.literal("sx-desk"),
    dados: entities_js_1.Conversa,
})
    .strict();
exports.ConversaAtribuidaV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("conversa.atribuida.v1"),
    origem: zod_1.z.literal("sx-desk"),
    dados: zod_1.z
        .object({
        conversa_id: uuidStr,
        atribuido_a: uuidStr,
        atribuido_por: uuidStr,
    })
        .strict(),
})
    .strict();
exports.ConversaFechadaV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("conversa.fechada.v1"),
    origem: zod_1.z.literal("sx-desk"),
    dados: zod_1.z
        .object({
        conversa_id: uuidStr,
        fechada_por: uuidStr,
        motivo: zod_1.z.string().nullable().optional(),
    })
        .strict(),
})
    .strict();
exports.MensagemRecebidaV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("mensagem.recebida.v1"),
    origem: zod_1.z.literal("sx-desk"),
    dados: entities_js_1.Mensagem,
})
    .strict();
exports.MensagemEnviadaV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("mensagem.enviada.v1"),
    origem: zod_1.z.literal("sx-desk"),
    dados: entities_js_1.Mensagem,
})
    .strict();
exports.PedidoCriadoV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("pedido.criado.v1"),
    origem: zod_1.z.enum(["sx-desk", "sx-flow"]),
    dados: entities_js_1.Pedido,
})
    .strict();
exports.PedidoAtualizadoV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("pedido.atualizado.v1"),
    origem: zod_1.z.enum(["sx-desk", "sx-flow"]),
    dados: zod_1.z
        .object({
        pedido_id: uuidStr,
        campos_alterados: zod_1.z.record(zod_1.z.unknown()).refine((r) => Object.keys(r).length > 0, { message: "campos_alterados nao pode ser vazio" }),
    })
        .strict(),
})
    .strict();
exports.PedidoConcluidoV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("pedido.concluido.v1"),
    origem: zod_1.z.enum(["sx-desk", "sx-flow"]),
    dados: zod_1.z
        .object({
        pedido_id: uuidStr,
        concluido_em: isoDateTime,
        concluido_por: uuidStr,
    })
        .strict(),
})
    .strict();
exports.DocumentoEmitidoV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("documento.emitido.v1"),
    origem: zod_1.z.literal("sx-flow"),
    dados: entities_js_1.Documento,
})
    .strict();
exports.DocumentoCanceladoV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("documento.cancelado.v1"),
    origem: zod_1.z.literal("sx-flow"),
    dados: zod_1.z
        .object({
        documento_id: uuidStr,
        cancelado_em: isoDateTime,
        motivo: zod_1.z.string().nullable().optional(),
    })
        .strict(),
})
    .strict();
exports.CarteiraRegraAlteradaV1 = zod_1.z
    .object({
    ...baseEvento,
    tipo: zod_1.z.literal("carteira.regra_alterada.v1"),
    origem: zod_1.z.literal("clickup-adapter"),
    dados: zod_1.z
        .object({
        cliente_id: cnpjStr,
        campos_alterados: zod_1.z.record(zod_1.z.unknown()).refine((r) => Object.keys(r).length > 0, { message: "campos_alterados nao pode ser vazio" }),
    })
        .strict(),
})
    .strict();
// Discriminated union de todos os eventos canonicos v1.
exports.EventoV1 = zod_1.z.discriminatedUnion("tipo", [
    exports.ClienteCriadoV1,
    exports.ClienteAtualizadoV1,
    exports.ConversaCriadaV1,
    exports.ConversaAtribuidaV1,
    exports.ConversaFechadaV1,
    exports.MensagemRecebidaV1,
    exports.MensagemEnviadaV1,
    exports.PedidoCriadoV1,
    exports.PedidoAtualizadoV1,
    exports.PedidoConcluidoV1,
    exports.DocumentoEmitidoV1,
    exports.DocumentoCanceladoV1,
    exports.CarteiraRegraAlteradaV1,
]);
//# sourceMappingURL=events.js.map