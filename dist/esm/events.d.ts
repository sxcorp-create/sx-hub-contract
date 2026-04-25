import { z } from "zod";
export declare const ClienteCriadoV1: z.ZodObject<{
    tipo: z.ZodLiteral<"cliente.criado.v1">;
    origem: z.ZodLiteral<"clickup-adapter">;
    dados: z.ZodObject<{
        cliente_id: z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>;
        razao_social: z.ZodString;
        nome_fantasia: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        codigo_cliente: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        sistema: z.ZodEnum<["CORPORATE", "WTS", "ARGO", "TRAVEL_AGENT"]>;
        dono_carteira_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        regra_ciclo: z.ZodOptional<z.ZodNullable<z.ZodEnum<["DIARIO", "SEMANAL", "DECENDIAL", "QUINZENAL", "MENSAL", "VERIFICAR_PASTA"]>>>;
        taxa_agenciamento_brl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        prazo_vencimento_dias: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        status_contrato: z.ZodEnum<["ATIVO", "ENCERRADO", "SUSPENSO"]>;
        vip: z.ZodBoolean;
        criado_em: z.ZodString;
        atualizado_em: z.ZodString;
        referencias_externas: z.ZodOptional<z.ZodObject<{
            clickup_task_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            zoho_account_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            flow_internal_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strict", z.ZodTypeAny, {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        }, {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        cliente_id: string;
        razao_social: string;
        sistema: "CORPORATE" | "WTS" | "ARGO" | "TRAVEL_AGENT";
        status_contrato: "ATIVO" | "ENCERRADO" | "SUSPENSO";
        vip: boolean;
        criado_em: string;
        atualizado_em: string;
        nome_fantasia?: string | null | undefined;
        codigo_cliente?: string | null | undefined;
        dono_carteira_id?: string | null | undefined;
        regra_ciclo?: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA" | null | undefined;
        taxa_agenciamento_brl?: string | null | undefined;
        prazo_vencimento_dias?: number | null | undefined;
        referencias_externas?: {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        } | undefined;
    }, {
        cliente_id: string;
        razao_social: string;
        sistema: "CORPORATE" | "WTS" | "ARGO" | "TRAVEL_AGENT";
        status_contrato: "ATIVO" | "ENCERRADO" | "SUSPENSO";
        vip: boolean;
        criado_em: string;
        atualizado_em: string;
        nome_fantasia?: string | null | undefined;
        codigo_cliente?: string | null | undefined;
        dono_carteira_id?: string | null | undefined;
        regra_ciclo?: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA" | null | undefined;
        taxa_agenciamento_brl?: string | null | undefined;
        prazo_vencimento_dias?: number | null | undefined;
        referencias_externas?: {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        } | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "cliente.criado.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        razao_social: string;
        sistema: "CORPORATE" | "WTS" | "ARGO" | "TRAVEL_AGENT";
        status_contrato: "ATIVO" | "ENCERRADO" | "SUSPENSO";
        vip: boolean;
        criado_em: string;
        atualizado_em: string;
        nome_fantasia?: string | null | undefined;
        codigo_cliente?: string | null | undefined;
        dono_carteira_id?: string | null | undefined;
        regra_ciclo?: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA" | null | undefined;
        taxa_agenciamento_brl?: string | null | undefined;
        prazo_vencimento_dias?: number | null | undefined;
        referencias_externas?: {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        } | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "cliente.criado.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        razao_social: string;
        sistema: "CORPORATE" | "WTS" | "ARGO" | "TRAVEL_AGENT";
        status_contrato: "ATIVO" | "ENCERRADO" | "SUSPENSO";
        vip: boolean;
        criado_em: string;
        atualizado_em: string;
        nome_fantasia?: string | null | undefined;
        codigo_cliente?: string | null | undefined;
        dono_carteira_id?: string | null | undefined;
        regra_ciclo?: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA" | null | undefined;
        taxa_agenciamento_brl?: string | null | undefined;
        prazo_vencimento_dias?: number | null | undefined;
        referencias_externas?: {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        } | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type ClienteCriadoV1 = z.infer<typeof ClienteCriadoV1>;
export declare const ClienteAtualizadoV1: z.ZodObject<{
    tipo: z.ZodLiteral<"cliente.atualizado.v1">;
    origem: z.ZodLiteral<"clickup-adapter">;
    dados: z.ZodObject<{
        cliente_id: z.ZodString;
        campos_alterados: z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>;
    }, "strict", z.ZodTypeAny, {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    }, {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "cliente.atualizado.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "cliente.atualizado.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type ClienteAtualizadoV1 = z.infer<typeof ClienteAtualizadoV1>;
export declare const ConversaCriadaV1: z.ZodObject<{
    tipo: z.ZodLiteral<"conversa.criada.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodObject<{
        conversa_id: z.ZodString;
        cliente_id: z.ZodOptional<z.ZodNullable<z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>>>;
        canal: z.ZodEnum<["EMAIL", "WHATSAPP", "VOZ", "WEB_CHAT", "INSTAGRAM_DM", "FACEBOOK_DM", "FORMULARIO_INTERNO"]>;
        assunto: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<["ABERTA", "AGUARDANDO_CLIENTE", "AGUARDANDO_INTERNO", "RESOLVIDA", "FECHADA"]>;
        prioridade: z.ZodEnum<["BAIXA", "NORMAL", "ALTA", "CRITICA"]>;
        atribuido_a: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        criada_em: z.ZodString;
        atualizada_em: z.ZodString;
        fechada_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        referencias_externas: z.ZodOptional<z.ZodObject<{
            zoho_ticket_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            zoho_ticket_number: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strict", z.ZodTypeAny, {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        }, {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        status: "ABERTA" | "AGUARDANDO_CLIENTE" | "AGUARDANDO_INTERNO" | "RESOLVIDA" | "FECHADA";
        conversa_id: string;
        canal: "EMAIL" | "WHATSAPP" | "VOZ" | "WEB_CHAT" | "INSTAGRAM_DM" | "FACEBOOK_DM" | "FORMULARIO_INTERNO";
        prioridade: "BAIXA" | "NORMAL" | "ALTA" | "CRITICA";
        tags: string[];
        criada_em: string;
        atualizada_em: string;
        cliente_id?: string | null | undefined;
        referencias_externas?: {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        } | undefined;
        assunto?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        fechada_em?: string | null | undefined;
    }, {
        status: "ABERTA" | "AGUARDANDO_CLIENTE" | "AGUARDANDO_INTERNO" | "RESOLVIDA" | "FECHADA";
        conversa_id: string;
        canal: "EMAIL" | "WHATSAPP" | "VOZ" | "WEB_CHAT" | "INSTAGRAM_DM" | "FACEBOOK_DM" | "FORMULARIO_INTERNO";
        prioridade: "BAIXA" | "NORMAL" | "ALTA" | "CRITICA";
        criada_em: string;
        atualizada_em: string;
        cliente_id?: string | null | undefined;
        referencias_externas?: {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        } | undefined;
        assunto?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        tags?: string[] | undefined;
        fechada_em?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "conversa.criada.v1";
    origem: "sx-desk";
    dados: {
        status: "ABERTA" | "AGUARDANDO_CLIENTE" | "AGUARDANDO_INTERNO" | "RESOLVIDA" | "FECHADA";
        conversa_id: string;
        canal: "EMAIL" | "WHATSAPP" | "VOZ" | "WEB_CHAT" | "INSTAGRAM_DM" | "FACEBOOK_DM" | "FORMULARIO_INTERNO";
        prioridade: "BAIXA" | "NORMAL" | "ALTA" | "CRITICA";
        tags: string[];
        criada_em: string;
        atualizada_em: string;
        cliente_id?: string | null | undefined;
        referencias_externas?: {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        } | undefined;
        assunto?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        fechada_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "conversa.criada.v1";
    origem: "sx-desk";
    dados: {
        status: "ABERTA" | "AGUARDANDO_CLIENTE" | "AGUARDANDO_INTERNO" | "RESOLVIDA" | "FECHADA";
        conversa_id: string;
        canal: "EMAIL" | "WHATSAPP" | "VOZ" | "WEB_CHAT" | "INSTAGRAM_DM" | "FACEBOOK_DM" | "FORMULARIO_INTERNO";
        prioridade: "BAIXA" | "NORMAL" | "ALTA" | "CRITICA";
        criada_em: string;
        atualizada_em: string;
        cliente_id?: string | null | undefined;
        referencias_externas?: {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        } | undefined;
        assunto?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        tags?: string[] | undefined;
        fechada_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type ConversaCriadaV1 = z.infer<typeof ConversaCriadaV1>;
export declare const ConversaAtribuidaV1: z.ZodObject<{
    tipo: z.ZodLiteral<"conversa.atribuida.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodObject<{
        conversa_id: z.ZodString;
        atribuido_a: z.ZodString;
        atribuido_por: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        conversa_id: string;
        atribuido_a: string;
        atribuido_por: string;
    }, {
        conversa_id: string;
        atribuido_a: string;
        atribuido_por: string;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "conversa.atribuida.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        atribuido_a: string;
        atribuido_por: string;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "conversa.atribuida.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        atribuido_a: string;
        atribuido_por: string;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type ConversaAtribuidaV1 = z.infer<typeof ConversaAtribuidaV1>;
export declare const ConversaFechadaV1: z.ZodObject<{
    tipo: z.ZodLiteral<"conversa.fechada.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodObject<{
        conversa_id: z.ZodString;
        fechada_por: z.ZodString;
        motivo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        conversa_id: string;
        fechada_por: string;
        motivo?: string | null | undefined;
    }, {
        conversa_id: string;
        fechada_por: string;
        motivo?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "conversa.fechada.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        fechada_por: string;
        motivo?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "conversa.fechada.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        fechada_por: string;
        motivo?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type ConversaFechadaV1 = z.infer<typeof ConversaFechadaV1>;
export declare const MensagemRecebidaV1: z.ZodObject<{
    tipo: z.ZodLiteral<"mensagem.recebida.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodEffects<z.ZodObject<{
        mensagem_id: z.ZodString;
        conversa_id: z.ZodString;
        direcao: z.ZodEnum<["INBOUND", "OUTBOUND"]>;
        remetente: z.ZodString;
        destinatarios: z.ZodArray<z.ZodString, "many">;
        corpo_texto: z.ZodString;
        corpo_html: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        anexos: z.ZodDefault<z.ZodArray<z.ZodObject<{
            nome: z.ZodString;
            mime: z.ZodString;
            url: z.ZodString;
            tamanho_bytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, "strict", z.ZodTypeAny, {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }, {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }>, "many">>;
        automatizada: z.ZodBoolean;
        aprovada_por: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        criada_em: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    }, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    }>, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    }, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "mensagem.recebida.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "mensagem.recebida.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type MensagemRecebidaV1 = z.infer<typeof MensagemRecebidaV1>;
export declare const MensagemEnviadaV1: z.ZodObject<{
    tipo: z.ZodLiteral<"mensagem.enviada.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodEffects<z.ZodObject<{
        mensagem_id: z.ZodString;
        conversa_id: z.ZodString;
        direcao: z.ZodEnum<["INBOUND", "OUTBOUND"]>;
        remetente: z.ZodString;
        destinatarios: z.ZodArray<z.ZodString, "many">;
        corpo_texto: z.ZodString;
        corpo_html: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        anexos: z.ZodDefault<z.ZodArray<z.ZodObject<{
            nome: z.ZodString;
            mime: z.ZodString;
            url: z.ZodString;
            tamanho_bytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, "strict", z.ZodTypeAny, {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }, {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }>, "many">>;
        automatizada: z.ZodBoolean;
        aprovada_por: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        criada_em: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    }, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    }>, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    }, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "mensagem.enviada.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "mensagem.enviada.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type MensagemEnviadaV1 = z.infer<typeof MensagemEnviadaV1>;
export declare const PedidoCriadoV1: z.ZodObject<{
    tipo: z.ZodLiteral<"pedido.criado.v1">;
    origem: z.ZodEnum<["sx-desk", "sx-flow"]>;
    dados: z.ZodObject<{
        pedido_id: z.ZodString;
        cliente_id: z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>;
        conversa_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        tipo: z.ZodEnum<["COTACAO", "RESERVA", "EMISSAO_VOUCHER", "EMISSAO_ETICKET", "ALTERACAO", "CANCELAMENTO", "REEMBOLSO", "FATURAMENTO", "AJUSTE_FATURA", "DUVIDA_GERAL", "SUPORTE_POS_VENDA", "FEEDBACK", "SOLICITACAO_PAGAMENTO"]>;
        categoria: z.ZodEnum<["AEREO_NACIONAL", "AEREO_INTERNACIONAL", "HOTEL_NACIONAL", "HOTEL_INTERNACIONAL", "RODOVIARIO", "TRANSFER", "LOCACAO_VEICULOS", "SEGURO_VIAGEM", "GRUPOS", "GUIAMENTO", "AVISO_FORNECEDORES", "OUTROS_SERVICOS", "OUTROS_ASSUNTOS"]>;
        nivel_complexidade: z.ZodEnum<["N1", "N2", "N3"]>;
        status: z.ZodEnum<["RECEBIDO", "EM_ANALISE", "EM_EXECUCAO", "AGUARDANDO_CLIENTE", "AGUARDANDO_FORNECEDOR", "CONCLUIDO", "CANCELADO"]>;
        atribuido_a: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        prazo_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        dados_especificos: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        criado_em: z.ZodString;
        atualizado_em: z.ZodString;
        concluido_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        status: "AGUARDANDO_CLIENTE" | "RECEBIDO" | "EM_ANALISE" | "EM_EXECUCAO" | "AGUARDANDO_FORNECEDOR" | "CONCLUIDO" | "CANCELADO";
        cliente_id: string;
        criado_em: string;
        atualizado_em: string;
        pedido_id: string;
        tipo: "COTACAO" | "RESERVA" | "EMISSAO_VOUCHER" | "EMISSAO_ETICKET" | "ALTERACAO" | "CANCELAMENTO" | "REEMBOLSO" | "FATURAMENTO" | "AJUSTE_FATURA" | "DUVIDA_GERAL" | "SUPORTE_POS_VENDA" | "FEEDBACK" | "SOLICITACAO_PAGAMENTO";
        categoria: "AEREO_NACIONAL" | "AEREO_INTERNACIONAL" | "HOTEL_NACIONAL" | "HOTEL_INTERNACIONAL" | "RODOVIARIO" | "TRANSFER" | "LOCACAO_VEICULOS" | "SEGURO_VIAGEM" | "GRUPOS" | "GUIAMENTO" | "AVISO_FORNECEDORES" | "OUTROS_SERVICOS" | "OUTROS_ASSUNTOS";
        nivel_complexidade: "N1" | "N2" | "N3";
        dados_especificos: Record<string, unknown>;
        conversa_id?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        prazo_em?: string | null | undefined;
        concluido_em?: string | null | undefined;
    }, {
        status: "AGUARDANDO_CLIENTE" | "RECEBIDO" | "EM_ANALISE" | "EM_EXECUCAO" | "AGUARDANDO_FORNECEDOR" | "CONCLUIDO" | "CANCELADO";
        cliente_id: string;
        criado_em: string;
        atualizado_em: string;
        pedido_id: string;
        tipo: "COTACAO" | "RESERVA" | "EMISSAO_VOUCHER" | "EMISSAO_ETICKET" | "ALTERACAO" | "CANCELAMENTO" | "REEMBOLSO" | "FATURAMENTO" | "AJUSTE_FATURA" | "DUVIDA_GERAL" | "SUPORTE_POS_VENDA" | "FEEDBACK" | "SOLICITACAO_PAGAMENTO";
        categoria: "AEREO_NACIONAL" | "AEREO_INTERNACIONAL" | "HOTEL_NACIONAL" | "HOTEL_INTERNACIONAL" | "RODOVIARIO" | "TRANSFER" | "LOCACAO_VEICULOS" | "SEGURO_VIAGEM" | "GRUPOS" | "GUIAMENTO" | "AVISO_FORNECEDORES" | "OUTROS_SERVICOS" | "OUTROS_ASSUNTOS";
        nivel_complexidade: "N1" | "N2" | "N3";
        conversa_id?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        prazo_em?: string | null | undefined;
        dados_especificos?: Record<string, unknown> | undefined;
        concluido_em?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "pedido.criado.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        status: "AGUARDANDO_CLIENTE" | "RECEBIDO" | "EM_ANALISE" | "EM_EXECUCAO" | "AGUARDANDO_FORNECEDOR" | "CONCLUIDO" | "CANCELADO";
        cliente_id: string;
        criado_em: string;
        atualizado_em: string;
        pedido_id: string;
        tipo: "COTACAO" | "RESERVA" | "EMISSAO_VOUCHER" | "EMISSAO_ETICKET" | "ALTERACAO" | "CANCELAMENTO" | "REEMBOLSO" | "FATURAMENTO" | "AJUSTE_FATURA" | "DUVIDA_GERAL" | "SUPORTE_POS_VENDA" | "FEEDBACK" | "SOLICITACAO_PAGAMENTO";
        categoria: "AEREO_NACIONAL" | "AEREO_INTERNACIONAL" | "HOTEL_NACIONAL" | "HOTEL_INTERNACIONAL" | "RODOVIARIO" | "TRANSFER" | "LOCACAO_VEICULOS" | "SEGURO_VIAGEM" | "GRUPOS" | "GUIAMENTO" | "AVISO_FORNECEDORES" | "OUTROS_SERVICOS" | "OUTROS_ASSUNTOS";
        nivel_complexidade: "N1" | "N2" | "N3";
        dados_especificos: Record<string, unknown>;
        conversa_id?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        prazo_em?: string | null | undefined;
        concluido_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "pedido.criado.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        status: "AGUARDANDO_CLIENTE" | "RECEBIDO" | "EM_ANALISE" | "EM_EXECUCAO" | "AGUARDANDO_FORNECEDOR" | "CONCLUIDO" | "CANCELADO";
        cliente_id: string;
        criado_em: string;
        atualizado_em: string;
        pedido_id: string;
        tipo: "COTACAO" | "RESERVA" | "EMISSAO_VOUCHER" | "EMISSAO_ETICKET" | "ALTERACAO" | "CANCELAMENTO" | "REEMBOLSO" | "FATURAMENTO" | "AJUSTE_FATURA" | "DUVIDA_GERAL" | "SUPORTE_POS_VENDA" | "FEEDBACK" | "SOLICITACAO_PAGAMENTO";
        categoria: "AEREO_NACIONAL" | "AEREO_INTERNACIONAL" | "HOTEL_NACIONAL" | "HOTEL_INTERNACIONAL" | "RODOVIARIO" | "TRANSFER" | "LOCACAO_VEICULOS" | "SEGURO_VIAGEM" | "GRUPOS" | "GUIAMENTO" | "AVISO_FORNECEDORES" | "OUTROS_SERVICOS" | "OUTROS_ASSUNTOS";
        nivel_complexidade: "N1" | "N2" | "N3";
        conversa_id?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        prazo_em?: string | null | undefined;
        dados_especificos?: Record<string, unknown> | undefined;
        concluido_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type PedidoCriadoV1 = z.infer<typeof PedidoCriadoV1>;
export declare const PedidoAtualizadoV1: z.ZodObject<{
    tipo: z.ZodLiteral<"pedido.atualizado.v1">;
    origem: z.ZodEnum<["sx-desk", "sx-flow"]>;
    dados: z.ZodObject<{
        pedido_id: z.ZodString;
        campos_alterados: z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>;
    }, "strict", z.ZodTypeAny, {
        pedido_id: string;
        campos_alterados: Record<string, unknown>;
    }, {
        pedido_id: string;
        campos_alterados: Record<string, unknown>;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "pedido.atualizado.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        pedido_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "pedido.atualizado.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        pedido_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type PedidoAtualizadoV1 = z.infer<typeof PedidoAtualizadoV1>;
export declare const PedidoConcluidoV1: z.ZodObject<{
    tipo: z.ZodLiteral<"pedido.concluido.v1">;
    origem: z.ZodEnum<["sx-desk", "sx-flow"]>;
    dados: z.ZodObject<{
        pedido_id: z.ZodString;
        concluido_em: z.ZodString;
        concluido_por: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        pedido_id: string;
        concluido_em: string;
        concluido_por: string;
    }, {
        pedido_id: string;
        concluido_em: string;
        concluido_por: string;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "pedido.concluido.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        pedido_id: string;
        concluido_em: string;
        concluido_por: string;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "pedido.concluido.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        pedido_id: string;
        concluido_em: string;
        concluido_por: string;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type PedidoConcluidoV1 = z.infer<typeof PedidoConcluidoV1>;
export declare const DocumentoEmitidoV1: z.ZodObject<{
    tipo: z.ZodLiteral<"documento.emitido.v1">;
    origem: z.ZodLiteral<"sx-flow">;
    dados: z.ZodObject<{
        documento_id: z.ZodString;
        cliente_id: z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>;
        pedido_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        tipo: z.ZodEnum<["FT", "NFE", "CERT", "DEC", "MED", "COMP", "BOL", "EMP", "CRC", "VOUCHER", "ETICKET", "CONTRATO"]>;
        numero: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        arquivo_url: z.ZodString;
        valor_brl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        emitido_em: z.ZodString;
        vencimento_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        cancelado_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        cliente_id: string;
        tipo: "FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC" | "VOUCHER" | "ETICKET" | "CONTRATO";
        documento_id: string;
        arquivo_url: string;
        emitido_em: string;
        pedido_id?: string | null | undefined;
        numero?: string | null | undefined;
        valor_brl?: string | null | undefined;
        vencimento_em?: string | null | undefined;
        cancelado_em?: string | null | undefined;
    }, {
        cliente_id: string;
        tipo: "FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC" | "VOUCHER" | "ETICKET" | "CONTRATO";
        documento_id: string;
        arquivo_url: string;
        emitido_em: string;
        pedido_id?: string | null | undefined;
        numero?: string | null | undefined;
        valor_brl?: string | null | undefined;
        vencimento_em?: string | null | undefined;
        cancelado_em?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "documento.emitido.v1";
    origem: "sx-flow";
    dados: {
        cliente_id: string;
        tipo: "FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC" | "VOUCHER" | "ETICKET" | "CONTRATO";
        documento_id: string;
        arquivo_url: string;
        emitido_em: string;
        pedido_id?: string | null | undefined;
        numero?: string | null | undefined;
        valor_brl?: string | null | undefined;
        vencimento_em?: string | null | undefined;
        cancelado_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "documento.emitido.v1";
    origem: "sx-flow";
    dados: {
        cliente_id: string;
        tipo: "FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC" | "VOUCHER" | "ETICKET" | "CONTRATO";
        documento_id: string;
        arquivo_url: string;
        emitido_em: string;
        pedido_id?: string | null | undefined;
        numero?: string | null | undefined;
        valor_brl?: string | null | undefined;
        vencimento_em?: string | null | undefined;
        cancelado_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type DocumentoEmitidoV1 = z.infer<typeof DocumentoEmitidoV1>;
export declare const DocumentoCanceladoV1: z.ZodObject<{
    tipo: z.ZodLiteral<"documento.cancelado.v1">;
    origem: z.ZodLiteral<"sx-flow">;
    dados: z.ZodObject<{
        documento_id: z.ZodString;
        cancelado_em: z.ZodString;
        motivo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        documento_id: string;
        cancelado_em: string;
        motivo?: string | null | undefined;
    }, {
        documento_id: string;
        cancelado_em: string;
        motivo?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "documento.cancelado.v1";
    origem: "sx-flow";
    dados: {
        documento_id: string;
        cancelado_em: string;
        motivo?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "documento.cancelado.v1";
    origem: "sx-flow";
    dados: {
        documento_id: string;
        cancelado_em: string;
        motivo?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type DocumentoCanceladoV1 = z.infer<typeof DocumentoCanceladoV1>;
export declare const CarteiraRegraAlteradaV1: z.ZodObject<{
    tipo: z.ZodLiteral<"carteira.regra_alterada.v1">;
    origem: z.ZodLiteral<"clickup-adapter">;
    dados: z.ZodObject<{
        cliente_id: z.ZodString;
        campos_alterados: z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>;
    }, "strict", z.ZodTypeAny, {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    }, {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "carteira.regra_alterada.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "carteira.regra_alterada.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>;
export type CarteiraRegraAlteradaV1 = z.infer<typeof CarteiraRegraAlteradaV1>;
export declare const EventoV1: z.ZodDiscriminatedUnion<"tipo", [z.ZodObject<{
    tipo: z.ZodLiteral<"cliente.criado.v1">;
    origem: z.ZodLiteral<"clickup-adapter">;
    dados: z.ZodObject<{
        cliente_id: z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>;
        razao_social: z.ZodString;
        nome_fantasia: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        codigo_cliente: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        sistema: z.ZodEnum<["CORPORATE", "WTS", "ARGO", "TRAVEL_AGENT"]>;
        dono_carteira_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        regra_ciclo: z.ZodOptional<z.ZodNullable<z.ZodEnum<["DIARIO", "SEMANAL", "DECENDIAL", "QUINZENAL", "MENSAL", "VERIFICAR_PASTA"]>>>;
        taxa_agenciamento_brl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        prazo_vencimento_dias: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        status_contrato: z.ZodEnum<["ATIVO", "ENCERRADO", "SUSPENSO"]>;
        vip: z.ZodBoolean;
        criado_em: z.ZodString;
        atualizado_em: z.ZodString;
        referencias_externas: z.ZodOptional<z.ZodObject<{
            clickup_task_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            zoho_account_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            flow_internal_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strict", z.ZodTypeAny, {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        }, {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        cliente_id: string;
        razao_social: string;
        sistema: "CORPORATE" | "WTS" | "ARGO" | "TRAVEL_AGENT";
        status_contrato: "ATIVO" | "ENCERRADO" | "SUSPENSO";
        vip: boolean;
        criado_em: string;
        atualizado_em: string;
        nome_fantasia?: string | null | undefined;
        codigo_cliente?: string | null | undefined;
        dono_carteira_id?: string | null | undefined;
        regra_ciclo?: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA" | null | undefined;
        taxa_agenciamento_brl?: string | null | undefined;
        prazo_vencimento_dias?: number | null | undefined;
        referencias_externas?: {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        } | undefined;
    }, {
        cliente_id: string;
        razao_social: string;
        sistema: "CORPORATE" | "WTS" | "ARGO" | "TRAVEL_AGENT";
        status_contrato: "ATIVO" | "ENCERRADO" | "SUSPENSO";
        vip: boolean;
        criado_em: string;
        atualizado_em: string;
        nome_fantasia?: string | null | undefined;
        codigo_cliente?: string | null | undefined;
        dono_carteira_id?: string | null | undefined;
        regra_ciclo?: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA" | null | undefined;
        taxa_agenciamento_brl?: string | null | undefined;
        prazo_vencimento_dias?: number | null | undefined;
        referencias_externas?: {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        } | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "cliente.criado.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        razao_social: string;
        sistema: "CORPORATE" | "WTS" | "ARGO" | "TRAVEL_AGENT";
        status_contrato: "ATIVO" | "ENCERRADO" | "SUSPENSO";
        vip: boolean;
        criado_em: string;
        atualizado_em: string;
        nome_fantasia?: string | null | undefined;
        codigo_cliente?: string | null | undefined;
        dono_carteira_id?: string | null | undefined;
        regra_ciclo?: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA" | null | undefined;
        taxa_agenciamento_brl?: string | null | undefined;
        prazo_vencimento_dias?: number | null | undefined;
        referencias_externas?: {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        } | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "cliente.criado.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        razao_social: string;
        sistema: "CORPORATE" | "WTS" | "ARGO" | "TRAVEL_AGENT";
        status_contrato: "ATIVO" | "ENCERRADO" | "SUSPENSO";
        vip: boolean;
        criado_em: string;
        atualizado_em: string;
        nome_fantasia?: string | null | undefined;
        codigo_cliente?: string | null | undefined;
        dono_carteira_id?: string | null | undefined;
        regra_ciclo?: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA" | null | undefined;
        taxa_agenciamento_brl?: string | null | undefined;
        prazo_vencimento_dias?: number | null | undefined;
        referencias_externas?: {
            clickup_task_id?: string | null | undefined;
            zoho_account_id?: string | null | undefined;
            flow_internal_id?: string | null | undefined;
        } | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"cliente.atualizado.v1">;
    origem: z.ZodLiteral<"clickup-adapter">;
    dados: z.ZodObject<{
        cliente_id: z.ZodString;
        campos_alterados: z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>;
    }, "strict", z.ZodTypeAny, {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    }, {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "cliente.atualizado.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "cliente.atualizado.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"conversa.criada.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodObject<{
        conversa_id: z.ZodString;
        cliente_id: z.ZodOptional<z.ZodNullable<z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>>>;
        canal: z.ZodEnum<["EMAIL", "WHATSAPP", "VOZ", "WEB_CHAT", "INSTAGRAM_DM", "FACEBOOK_DM", "FORMULARIO_INTERNO"]>;
        assunto: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        status: z.ZodEnum<["ABERTA", "AGUARDANDO_CLIENTE", "AGUARDANDO_INTERNO", "RESOLVIDA", "FECHADA"]>;
        prioridade: z.ZodEnum<["BAIXA", "NORMAL", "ALTA", "CRITICA"]>;
        atribuido_a: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        criada_em: z.ZodString;
        atualizada_em: z.ZodString;
        fechada_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        referencias_externas: z.ZodOptional<z.ZodObject<{
            zoho_ticket_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            zoho_ticket_number: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strict", z.ZodTypeAny, {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        }, {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        status: "ABERTA" | "AGUARDANDO_CLIENTE" | "AGUARDANDO_INTERNO" | "RESOLVIDA" | "FECHADA";
        conversa_id: string;
        canal: "EMAIL" | "WHATSAPP" | "VOZ" | "WEB_CHAT" | "INSTAGRAM_DM" | "FACEBOOK_DM" | "FORMULARIO_INTERNO";
        prioridade: "BAIXA" | "NORMAL" | "ALTA" | "CRITICA";
        tags: string[];
        criada_em: string;
        atualizada_em: string;
        cliente_id?: string | null | undefined;
        referencias_externas?: {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        } | undefined;
        assunto?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        fechada_em?: string | null | undefined;
    }, {
        status: "ABERTA" | "AGUARDANDO_CLIENTE" | "AGUARDANDO_INTERNO" | "RESOLVIDA" | "FECHADA";
        conversa_id: string;
        canal: "EMAIL" | "WHATSAPP" | "VOZ" | "WEB_CHAT" | "INSTAGRAM_DM" | "FACEBOOK_DM" | "FORMULARIO_INTERNO";
        prioridade: "BAIXA" | "NORMAL" | "ALTA" | "CRITICA";
        criada_em: string;
        atualizada_em: string;
        cliente_id?: string | null | undefined;
        referencias_externas?: {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        } | undefined;
        assunto?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        tags?: string[] | undefined;
        fechada_em?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "conversa.criada.v1";
    origem: "sx-desk";
    dados: {
        status: "ABERTA" | "AGUARDANDO_CLIENTE" | "AGUARDANDO_INTERNO" | "RESOLVIDA" | "FECHADA";
        conversa_id: string;
        canal: "EMAIL" | "WHATSAPP" | "VOZ" | "WEB_CHAT" | "INSTAGRAM_DM" | "FACEBOOK_DM" | "FORMULARIO_INTERNO";
        prioridade: "BAIXA" | "NORMAL" | "ALTA" | "CRITICA";
        tags: string[];
        criada_em: string;
        atualizada_em: string;
        cliente_id?: string | null | undefined;
        referencias_externas?: {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        } | undefined;
        assunto?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        fechada_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "conversa.criada.v1";
    origem: "sx-desk";
    dados: {
        status: "ABERTA" | "AGUARDANDO_CLIENTE" | "AGUARDANDO_INTERNO" | "RESOLVIDA" | "FECHADA";
        conversa_id: string;
        canal: "EMAIL" | "WHATSAPP" | "VOZ" | "WEB_CHAT" | "INSTAGRAM_DM" | "FACEBOOK_DM" | "FORMULARIO_INTERNO";
        prioridade: "BAIXA" | "NORMAL" | "ALTA" | "CRITICA";
        criada_em: string;
        atualizada_em: string;
        cliente_id?: string | null | undefined;
        referencias_externas?: {
            zoho_ticket_id?: string | null | undefined;
            zoho_ticket_number?: string | null | undefined;
        } | undefined;
        assunto?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        tags?: string[] | undefined;
        fechada_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"conversa.atribuida.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodObject<{
        conversa_id: z.ZodString;
        atribuido_a: z.ZodString;
        atribuido_por: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        conversa_id: string;
        atribuido_a: string;
        atribuido_por: string;
    }, {
        conversa_id: string;
        atribuido_a: string;
        atribuido_por: string;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "conversa.atribuida.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        atribuido_a: string;
        atribuido_por: string;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "conversa.atribuida.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        atribuido_a: string;
        atribuido_por: string;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"conversa.fechada.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodObject<{
        conversa_id: z.ZodString;
        fechada_por: z.ZodString;
        motivo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        conversa_id: string;
        fechada_por: string;
        motivo?: string | null | undefined;
    }, {
        conversa_id: string;
        fechada_por: string;
        motivo?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "conversa.fechada.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        fechada_por: string;
        motivo?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "conversa.fechada.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        fechada_por: string;
        motivo?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"mensagem.recebida.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodEffects<z.ZodObject<{
        mensagem_id: z.ZodString;
        conversa_id: z.ZodString;
        direcao: z.ZodEnum<["INBOUND", "OUTBOUND"]>;
        remetente: z.ZodString;
        destinatarios: z.ZodArray<z.ZodString, "many">;
        corpo_texto: z.ZodString;
        corpo_html: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        anexos: z.ZodDefault<z.ZodArray<z.ZodObject<{
            nome: z.ZodString;
            mime: z.ZodString;
            url: z.ZodString;
            tamanho_bytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, "strict", z.ZodTypeAny, {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }, {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }>, "many">>;
        automatizada: z.ZodBoolean;
        aprovada_por: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        criada_em: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    }, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    }>, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    }, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "mensagem.recebida.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "mensagem.recebida.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"mensagem.enviada.v1">;
    origem: z.ZodLiteral<"sx-desk">;
    dados: z.ZodEffects<z.ZodObject<{
        mensagem_id: z.ZodString;
        conversa_id: z.ZodString;
        direcao: z.ZodEnum<["INBOUND", "OUTBOUND"]>;
        remetente: z.ZodString;
        destinatarios: z.ZodArray<z.ZodString, "many">;
        corpo_texto: z.ZodString;
        corpo_html: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        anexos: z.ZodDefault<z.ZodArray<z.ZodObject<{
            nome: z.ZodString;
            mime: z.ZodString;
            url: z.ZodString;
            tamanho_bytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, "strict", z.ZodTypeAny, {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }, {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }>, "many">>;
        automatizada: z.ZodBoolean;
        aprovada_por: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        criada_em: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    }, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    }>, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    }, {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "mensagem.enviada.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        anexos: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[];
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        aprovada_por?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "mensagem.enviada.v1";
    origem: "sx-desk";
    dados: {
        conversa_id: string;
        criada_em: string;
        mensagem_id: string;
        direcao: "INBOUND" | "OUTBOUND";
        remetente: string;
        destinatarios: string[];
        corpo_texto: string;
        automatizada: boolean;
        corpo_html?: string | null | undefined;
        anexos?: {
            nome: string;
            mime: string;
            url: string;
            tamanho_bytes?: number | null | undefined;
        }[] | undefined;
        aprovada_por?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"pedido.criado.v1">;
    origem: z.ZodEnum<["sx-desk", "sx-flow"]>;
    dados: z.ZodObject<{
        pedido_id: z.ZodString;
        cliente_id: z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>;
        conversa_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        tipo: z.ZodEnum<["COTACAO", "RESERVA", "EMISSAO_VOUCHER", "EMISSAO_ETICKET", "ALTERACAO", "CANCELAMENTO", "REEMBOLSO", "FATURAMENTO", "AJUSTE_FATURA", "DUVIDA_GERAL", "SUPORTE_POS_VENDA", "FEEDBACK", "SOLICITACAO_PAGAMENTO"]>;
        categoria: z.ZodEnum<["AEREO_NACIONAL", "AEREO_INTERNACIONAL", "HOTEL_NACIONAL", "HOTEL_INTERNACIONAL", "RODOVIARIO", "TRANSFER", "LOCACAO_VEICULOS", "SEGURO_VIAGEM", "GRUPOS", "GUIAMENTO", "AVISO_FORNECEDORES", "OUTROS_SERVICOS", "OUTROS_ASSUNTOS"]>;
        nivel_complexidade: z.ZodEnum<["N1", "N2", "N3"]>;
        status: z.ZodEnum<["RECEBIDO", "EM_ANALISE", "EM_EXECUCAO", "AGUARDANDO_CLIENTE", "AGUARDANDO_FORNECEDOR", "CONCLUIDO", "CANCELADO"]>;
        atribuido_a: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        prazo_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        dados_especificos: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        criado_em: z.ZodString;
        atualizado_em: z.ZodString;
        concluido_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        status: "AGUARDANDO_CLIENTE" | "RECEBIDO" | "EM_ANALISE" | "EM_EXECUCAO" | "AGUARDANDO_FORNECEDOR" | "CONCLUIDO" | "CANCELADO";
        cliente_id: string;
        criado_em: string;
        atualizado_em: string;
        pedido_id: string;
        tipo: "COTACAO" | "RESERVA" | "EMISSAO_VOUCHER" | "EMISSAO_ETICKET" | "ALTERACAO" | "CANCELAMENTO" | "REEMBOLSO" | "FATURAMENTO" | "AJUSTE_FATURA" | "DUVIDA_GERAL" | "SUPORTE_POS_VENDA" | "FEEDBACK" | "SOLICITACAO_PAGAMENTO";
        categoria: "AEREO_NACIONAL" | "AEREO_INTERNACIONAL" | "HOTEL_NACIONAL" | "HOTEL_INTERNACIONAL" | "RODOVIARIO" | "TRANSFER" | "LOCACAO_VEICULOS" | "SEGURO_VIAGEM" | "GRUPOS" | "GUIAMENTO" | "AVISO_FORNECEDORES" | "OUTROS_SERVICOS" | "OUTROS_ASSUNTOS";
        nivel_complexidade: "N1" | "N2" | "N3";
        dados_especificos: Record<string, unknown>;
        conversa_id?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        prazo_em?: string | null | undefined;
        concluido_em?: string | null | undefined;
    }, {
        status: "AGUARDANDO_CLIENTE" | "RECEBIDO" | "EM_ANALISE" | "EM_EXECUCAO" | "AGUARDANDO_FORNECEDOR" | "CONCLUIDO" | "CANCELADO";
        cliente_id: string;
        criado_em: string;
        atualizado_em: string;
        pedido_id: string;
        tipo: "COTACAO" | "RESERVA" | "EMISSAO_VOUCHER" | "EMISSAO_ETICKET" | "ALTERACAO" | "CANCELAMENTO" | "REEMBOLSO" | "FATURAMENTO" | "AJUSTE_FATURA" | "DUVIDA_GERAL" | "SUPORTE_POS_VENDA" | "FEEDBACK" | "SOLICITACAO_PAGAMENTO";
        categoria: "AEREO_NACIONAL" | "AEREO_INTERNACIONAL" | "HOTEL_NACIONAL" | "HOTEL_INTERNACIONAL" | "RODOVIARIO" | "TRANSFER" | "LOCACAO_VEICULOS" | "SEGURO_VIAGEM" | "GRUPOS" | "GUIAMENTO" | "AVISO_FORNECEDORES" | "OUTROS_SERVICOS" | "OUTROS_ASSUNTOS";
        nivel_complexidade: "N1" | "N2" | "N3";
        conversa_id?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        prazo_em?: string | null | undefined;
        dados_especificos?: Record<string, unknown> | undefined;
        concluido_em?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "pedido.criado.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        status: "AGUARDANDO_CLIENTE" | "RECEBIDO" | "EM_ANALISE" | "EM_EXECUCAO" | "AGUARDANDO_FORNECEDOR" | "CONCLUIDO" | "CANCELADO";
        cliente_id: string;
        criado_em: string;
        atualizado_em: string;
        pedido_id: string;
        tipo: "COTACAO" | "RESERVA" | "EMISSAO_VOUCHER" | "EMISSAO_ETICKET" | "ALTERACAO" | "CANCELAMENTO" | "REEMBOLSO" | "FATURAMENTO" | "AJUSTE_FATURA" | "DUVIDA_GERAL" | "SUPORTE_POS_VENDA" | "FEEDBACK" | "SOLICITACAO_PAGAMENTO";
        categoria: "AEREO_NACIONAL" | "AEREO_INTERNACIONAL" | "HOTEL_NACIONAL" | "HOTEL_INTERNACIONAL" | "RODOVIARIO" | "TRANSFER" | "LOCACAO_VEICULOS" | "SEGURO_VIAGEM" | "GRUPOS" | "GUIAMENTO" | "AVISO_FORNECEDORES" | "OUTROS_SERVICOS" | "OUTROS_ASSUNTOS";
        nivel_complexidade: "N1" | "N2" | "N3";
        dados_especificos: Record<string, unknown>;
        conversa_id?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        prazo_em?: string | null | undefined;
        concluido_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "pedido.criado.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        status: "AGUARDANDO_CLIENTE" | "RECEBIDO" | "EM_ANALISE" | "EM_EXECUCAO" | "AGUARDANDO_FORNECEDOR" | "CONCLUIDO" | "CANCELADO";
        cliente_id: string;
        criado_em: string;
        atualizado_em: string;
        pedido_id: string;
        tipo: "COTACAO" | "RESERVA" | "EMISSAO_VOUCHER" | "EMISSAO_ETICKET" | "ALTERACAO" | "CANCELAMENTO" | "REEMBOLSO" | "FATURAMENTO" | "AJUSTE_FATURA" | "DUVIDA_GERAL" | "SUPORTE_POS_VENDA" | "FEEDBACK" | "SOLICITACAO_PAGAMENTO";
        categoria: "AEREO_NACIONAL" | "AEREO_INTERNACIONAL" | "HOTEL_NACIONAL" | "HOTEL_INTERNACIONAL" | "RODOVIARIO" | "TRANSFER" | "LOCACAO_VEICULOS" | "SEGURO_VIAGEM" | "GRUPOS" | "GUIAMENTO" | "AVISO_FORNECEDORES" | "OUTROS_SERVICOS" | "OUTROS_ASSUNTOS";
        nivel_complexidade: "N1" | "N2" | "N3";
        conversa_id?: string | null | undefined;
        atribuido_a?: string | null | undefined;
        prazo_em?: string | null | undefined;
        dados_especificos?: Record<string, unknown> | undefined;
        concluido_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"pedido.atualizado.v1">;
    origem: z.ZodEnum<["sx-desk", "sx-flow"]>;
    dados: z.ZodObject<{
        pedido_id: z.ZodString;
        campos_alterados: z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>;
    }, "strict", z.ZodTypeAny, {
        pedido_id: string;
        campos_alterados: Record<string, unknown>;
    }, {
        pedido_id: string;
        campos_alterados: Record<string, unknown>;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "pedido.atualizado.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        pedido_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "pedido.atualizado.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        pedido_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"pedido.concluido.v1">;
    origem: z.ZodEnum<["sx-desk", "sx-flow"]>;
    dados: z.ZodObject<{
        pedido_id: z.ZodString;
        concluido_em: z.ZodString;
        concluido_por: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        pedido_id: string;
        concluido_em: string;
        concluido_por: string;
    }, {
        pedido_id: string;
        concluido_em: string;
        concluido_por: string;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "pedido.concluido.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        pedido_id: string;
        concluido_em: string;
        concluido_por: string;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "pedido.concluido.v1";
    origem: "sx-desk" | "sx-flow";
    dados: {
        pedido_id: string;
        concluido_em: string;
        concluido_por: string;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"documento.emitido.v1">;
    origem: z.ZodLiteral<"sx-flow">;
    dados: z.ZodObject<{
        documento_id: z.ZodString;
        cliente_id: z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>;
        pedido_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        tipo: z.ZodEnum<["FT", "NFE", "CERT", "DEC", "MED", "COMP", "BOL", "EMP", "CRC", "VOUCHER", "ETICKET", "CONTRATO"]>;
        numero: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        arquivo_url: z.ZodString;
        valor_brl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        emitido_em: z.ZodString;
        vencimento_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        cancelado_em: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        cliente_id: string;
        tipo: "FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC" | "VOUCHER" | "ETICKET" | "CONTRATO";
        documento_id: string;
        arquivo_url: string;
        emitido_em: string;
        pedido_id?: string | null | undefined;
        numero?: string | null | undefined;
        valor_brl?: string | null | undefined;
        vencimento_em?: string | null | undefined;
        cancelado_em?: string | null | undefined;
    }, {
        cliente_id: string;
        tipo: "FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC" | "VOUCHER" | "ETICKET" | "CONTRATO";
        documento_id: string;
        arquivo_url: string;
        emitido_em: string;
        pedido_id?: string | null | undefined;
        numero?: string | null | undefined;
        valor_brl?: string | null | undefined;
        vencimento_em?: string | null | undefined;
        cancelado_em?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "documento.emitido.v1";
    origem: "sx-flow";
    dados: {
        cliente_id: string;
        tipo: "FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC" | "VOUCHER" | "ETICKET" | "CONTRATO";
        documento_id: string;
        arquivo_url: string;
        emitido_em: string;
        pedido_id?: string | null | undefined;
        numero?: string | null | undefined;
        valor_brl?: string | null | undefined;
        vencimento_em?: string | null | undefined;
        cancelado_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "documento.emitido.v1";
    origem: "sx-flow";
    dados: {
        cliente_id: string;
        tipo: "FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC" | "VOUCHER" | "ETICKET" | "CONTRATO";
        documento_id: string;
        arquivo_url: string;
        emitido_em: string;
        pedido_id?: string | null | undefined;
        numero?: string | null | undefined;
        valor_brl?: string | null | undefined;
        vencimento_em?: string | null | undefined;
        cancelado_em?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"documento.cancelado.v1">;
    origem: z.ZodLiteral<"sx-flow">;
    dados: z.ZodObject<{
        documento_id: z.ZodString;
        cancelado_em: z.ZodString;
        motivo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        documento_id: string;
        cancelado_em: string;
        motivo?: string | null | undefined;
    }, {
        documento_id: string;
        cancelado_em: string;
        motivo?: string | null | undefined;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "documento.cancelado.v1";
    origem: "sx-flow";
    dados: {
        documento_id: string;
        cancelado_em: string;
        motivo?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "documento.cancelado.v1";
    origem: "sx-flow";
    dados: {
        documento_id: string;
        cancelado_em: string;
        motivo?: string | null | undefined;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>, z.ZodObject<{
    tipo: z.ZodLiteral<"carteira.regra_alterada.v1">;
    origem: z.ZodLiteral<"clickup-adapter">;
    dados: z.ZodObject<{
        cliente_id: z.ZodString;
        campos_alterados: z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>;
    }, "strict", z.ZodTypeAny, {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    }, {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    }>;
    evento_id: z.ZodString;
    ocorrido_em: z.ZodString;
    trace_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    tipo: "carteira.regra_alterada.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}, {
    tipo: "carteira.regra_alterada.v1";
    origem: "clickup-adapter";
    dados: {
        cliente_id: string;
        campos_alterados: Record<string, unknown>;
    };
    evento_id: string;
    ocorrido_em: string;
    trace_id?: string | null | undefined;
}>]>;
export type EventoV1 = z.infer<typeof EventoV1>;
//# sourceMappingURL=events.d.ts.map