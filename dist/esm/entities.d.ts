import { z } from "zod";
export declare const cnpjString: z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>;
export declare const ReferenciasExternasCliente: z.ZodObject<{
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
}>;
export type ReferenciasExternasCliente = z.infer<typeof ReferenciasExternasCliente>;
export declare const ReferenciasExternasMembro: z.ZodObject<{
    clickup_user_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    zoho_agent_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    google_workspace_email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    clickup_user_id?: string | null | undefined;
    zoho_agent_id?: string | null | undefined;
    google_workspace_email?: string | null | undefined;
}, {
    clickup_user_id?: string | null | undefined;
    zoho_agent_id?: string | null | undefined;
    google_workspace_email?: string | null | undefined;
}>;
export type ReferenciasExternasMembro = z.infer<typeof ReferenciasExternasMembro>;
export declare const ReferenciasExternasConversa: z.ZodObject<{
    zoho_ticket_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    zoho_ticket_number: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    zoho_ticket_id?: string | null | undefined;
    zoho_ticket_number?: string | null | undefined;
}, {
    zoho_ticket_id?: string | null | undefined;
    zoho_ticket_number?: string | null | undefined;
}>;
export type ReferenciasExternasConversa = z.infer<typeof ReferenciasExternasConversa>;
export declare const Cliente: z.ZodObject<{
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
export type Cliente = z.infer<typeof Cliente>;
export declare const Membro: z.ZodObject<{
    membro_id: z.ZodString;
    nome: z.ZodString;
    email: z.ZodString;
    papel: z.ZodEnum<["CEO", "GERENCIA_OPERACIONAL", "GERENCIA_FINANCEIRA", "ANALISTA_FINANCEIRO", "ASSISTENTE_FINANCEIRO", "ASSISTENTE_ADMINISTRATIVO", "JURIDICO", "CONSULTOR", "COMERCIAL", "ADMIN_SISTEMA"]>;
    ativo: z.ZodBoolean;
    referencias_externas: z.ZodOptional<z.ZodObject<{
        clickup_user_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        zoho_agent_id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        google_workspace_email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        clickup_user_id?: string | null | undefined;
        zoho_agent_id?: string | null | undefined;
        google_workspace_email?: string | null | undefined;
    }, {
        clickup_user_id?: string | null | undefined;
        zoho_agent_id?: string | null | undefined;
        google_workspace_email?: string | null | undefined;
    }>>;
}, "strict", z.ZodTypeAny, {
    membro_id: string;
    nome: string;
    email: string;
    papel: "CEO" | "GERENCIA_OPERACIONAL" | "GERENCIA_FINANCEIRA" | "ANALISTA_FINANCEIRO" | "ASSISTENTE_FINANCEIRO" | "ASSISTENTE_ADMINISTRATIVO" | "JURIDICO" | "CONSULTOR" | "COMERCIAL" | "ADMIN_SISTEMA";
    ativo: boolean;
    referencias_externas?: {
        clickup_user_id?: string | null | undefined;
        zoho_agent_id?: string | null | undefined;
        google_workspace_email?: string | null | undefined;
    } | undefined;
}, {
    membro_id: string;
    nome: string;
    email: string;
    papel: "CEO" | "GERENCIA_OPERACIONAL" | "GERENCIA_FINANCEIRA" | "ANALISTA_FINANCEIRO" | "ASSISTENTE_FINANCEIRO" | "ASSISTENTE_ADMINISTRATIVO" | "JURIDICO" | "CONSULTOR" | "COMERCIAL" | "ADMIN_SISTEMA";
    ativo: boolean;
    referencias_externas?: {
        clickup_user_id?: string | null | undefined;
        zoho_agent_id?: string | null | undefined;
        google_workspace_email?: string | null | undefined;
    } | undefined;
}>;
export type Membro = z.infer<typeof Membro>;
export declare const Conversa: z.ZodObject<{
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
export type Conversa = z.infer<typeof Conversa>;
export declare const Anexo: z.ZodObject<{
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
}>;
export type Anexo = z.infer<typeof Anexo>;
export declare const Mensagem: z.ZodEffects<z.ZodObject<{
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
export type Mensagem = z.infer<typeof Mensagem>;
export declare const Pedido: z.ZodObject<{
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
export type Pedido = z.infer<typeof Pedido>;
export declare const Documento: z.ZodObject<{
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
export type Documento = z.infer<typeof Documento>;
export declare const Carteira: z.ZodObject<{
    carteira_id: z.ZodString;
    cliente_id: z.ZodPipeline<z.ZodEffects<z.ZodString, string, string>, z.ZodString>;
    dono_carteira_id: z.ZodString;
    regra_ciclo: z.ZodEnum<["DIARIO", "SEMANAL", "DECENDIAL", "QUINZENAL", "MENSAL", "VERIFICAR_PASTA"]>;
    tipos_documento: z.ZodArray<z.ZodEnum<["FT", "NFE", "CERT", "DEC", "MED", "COMP", "BOL", "EMP", "CRC"]>, "many">;
    servicos: z.ZodDefault<z.ZodArray<z.ZodEnum<["TKT", "HTL", "CAR", "OUT", "TRF", "SEG", "ROD"]>, "many">>;
    taxa_agenciamento_brl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    prazo_vencimento_dias: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    emails_faturamento: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    emails_autorizadores: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    instrucoes_especiais: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    scdp_info: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    atualizado_em: z.ZodString;
}, "strict", z.ZodTypeAny, {
    cliente_id: string;
    dono_carteira_id: string;
    regra_ciclo: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA";
    atualizado_em: string;
    carteira_id: string;
    tipos_documento: ("FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC")[];
    servicos: ("TKT" | "HTL" | "CAR" | "OUT" | "TRF" | "SEG" | "ROD")[];
    emails_faturamento: string[];
    emails_autorizadores: string[];
    taxa_agenciamento_brl?: string | null | undefined;
    prazo_vencimento_dias?: number | null | undefined;
    instrucoes_especiais?: string | null | undefined;
    scdp_info?: string | null | undefined;
}, {
    cliente_id: string;
    dono_carteira_id: string;
    regra_ciclo: "DIARIO" | "SEMANAL" | "DECENDIAL" | "QUINZENAL" | "MENSAL" | "VERIFICAR_PASTA";
    atualizado_em: string;
    carteira_id: string;
    tipos_documento: ("FT" | "NFE" | "CERT" | "DEC" | "MED" | "COMP" | "BOL" | "EMP" | "CRC")[];
    taxa_agenciamento_brl?: string | null | undefined;
    prazo_vencimento_dias?: number | null | undefined;
    servicos?: ("TKT" | "HTL" | "CAR" | "OUT" | "TRF" | "SEG" | "ROD")[] | undefined;
    emails_faturamento?: string[] | undefined;
    emails_autorizadores?: string[] | undefined;
    instrucoes_especiais?: string | null | undefined;
    scdp_info?: string | null | undefined;
}>;
export type Carteira = z.infer<typeof Carteira>;
//# sourceMappingURL=entities.d.ts.map