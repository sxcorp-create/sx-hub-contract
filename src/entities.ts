// Entidades canonicas SX Hub - schemas Zod + tipos inferidos.

import { z } from "zod";
import {
  Canal,
  CategoriaPedido,
  Direcao,
  NivelComplexidade,
  PapelMembro,
  PrioridadeConversa,
  RegraCiclo,
  Servico,
  SistemaCliente,
  StatusContrato,
  StatusConversa,
  StatusPedido,
  TipoDocumento,
  TipoDocumentoCarteira,
  TipoPedido,
} from "./enums.js";

// CNPJ digits-only normalizer (aceita entrada com mascara, normaliza pra 14 digitos)
export const cnpjString = z
  .string()
  .transform((v) => v.replace(/\D/g, ""))
  .pipe(z.string().regex(/^\d{14}$/, "CNPJ deve ter 14 digitos"));

// Decimal serializado como string com 2 casas (ex: "45.50", "-12.00")
const decimalBrl = z.string().regex(/^-?\d+\.\d{2}$/, "Valor BRL deve ter 2 casas decimais");

const isoDateTime = z.string().datetime({ offset: true });
const uuidStr = z.string().uuid();

export const ReferenciasExternasCliente = z
  .object({
    clickup_task_id: z.string().nullable().optional(),
    zoho_account_id: z.string().nullable().optional(),
    flow_internal_id: z.string().nullable().optional(),
  })
  .strict();
export type ReferenciasExternasCliente = z.infer<typeof ReferenciasExternasCliente>;

export const ReferenciasExternasMembro = z
  .object({
    clickup_user_id: z.string().nullable().optional(),
    zoho_agent_id: z.string().nullable().optional(),
    google_workspace_email: z.string().email().nullable().optional(),
  })
  .strict();
export type ReferenciasExternasMembro = z.infer<typeof ReferenciasExternasMembro>;

export const ReferenciasExternasConversa = z
  .object({
    zoho_ticket_id: z.string().nullable().optional(),
    zoho_ticket_number: z.string().nullable().optional(),
  })
  .strict();
export type ReferenciasExternasConversa = z.infer<typeof ReferenciasExternasConversa>;

export const Cliente = z
  .object({
    cliente_id: cnpjString,
    razao_social: z.string().min(1),
    nome_fantasia: z.string().nullable().optional(),
    codigo_cliente: z.string().nullable().optional(),
    sistema: SistemaCliente,
    dono_carteira_id: uuidStr.nullable().optional(),
    regra_ciclo: RegraCiclo.nullable().optional(),
    taxa_agenciamento_brl: decimalBrl.nullable().optional(),
    prazo_vencimento_dias: z.number().int().nonnegative().nullable().optional(),
    status_contrato: StatusContrato,
    vip: z.boolean(),
    criado_em: isoDateTime,
    atualizado_em: isoDateTime,
    referencias_externas: ReferenciasExternasCliente.optional(),
  })
  .strict();
export type Cliente = z.infer<typeof Cliente>;

export const Membro = z
  .object({
    membro_id: uuidStr,
    nome: z.string().min(1),
    email: z.string().email(),
    papel: PapelMembro,
    ativo: z.boolean(),
    referencias_externas: ReferenciasExternasMembro.optional(),
  })
  .strict();
export type Membro = z.infer<typeof Membro>;

export const Conversa = z
  .object({
    conversa_id: uuidStr,
    cliente_id: cnpjString.nullable().optional(),
    canal: Canal,
    assunto: z.string().nullable().optional(),
    status: StatusConversa,
    prioridade: PrioridadeConversa,
    atribuido_a: uuidStr.nullable().optional(),
    tags: z.array(z.string()).default([]),
    criada_em: isoDateTime,
    atualizada_em: isoDateTime,
    fechada_em: isoDateTime.nullable().optional(),
    referencias_externas: ReferenciasExternasConversa.optional(),
  })
  .strict();
export type Conversa = z.infer<typeof Conversa>;

export const Anexo = z
  .object({
    nome: z.string(),
    mime: z.string(),
    url: z.string().url(),
    tamanho_bytes: z.number().int().nonnegative().nullable().optional(),
  })
  .strict();
export type Anexo = z.infer<typeof Anexo>;

export const Mensagem = z
  .object({
    mensagem_id: uuidStr,
    conversa_id: uuidStr,
    direcao: Direcao,
    remetente: z.string(),
    destinatarios: z.array(z.string()).min(1),
    corpo_texto: z.string(),
    corpo_html: z.string().nullable().optional(),
    anexos: z.array(Anexo).default([]),
    automatizada: z.boolean(),
    aprovada_por: uuidStr.nullable().optional(),
    criada_em: isoDateTime,
  })
  .strict()
  .superRefine((m, ctx) => {
    if (m.automatizada && m.direcao === "OUTBOUND" && !m.aprovada_por) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["aprovada_por"],
        message: "aprovada_por e obrigatorio quando automatizada=true e direcao=OUTBOUND (HITL)",
      });
    }
  });
export type Mensagem = z.infer<typeof Mensagem>;

export const Pedido = z
  .object({
    pedido_id: uuidStr,
    cliente_id: cnpjString,
    conversa_id: uuidStr.nullable().optional(),
    tipo: TipoPedido,
    categoria: CategoriaPedido,
    nivel_complexidade: NivelComplexidade,
    status: StatusPedido,
    atribuido_a: uuidStr.nullable().optional(),
    prazo_em: isoDateTime.nullable().optional(),
    dados_especificos: z.record(z.unknown()).default({}),
    criado_em: isoDateTime,
    atualizado_em: isoDateTime,
    concluido_em: isoDateTime.nullable().optional(),
  })
  .strict();
export type Pedido = z.infer<typeof Pedido>;

export const Documento = z
  .object({
    documento_id: uuidStr,
    cliente_id: cnpjString,
    pedido_id: uuidStr.nullable().optional(),
    tipo: TipoDocumento,
    numero: z.string().nullable().optional(),
    arquivo_url: z.string().url(),
    valor_brl: decimalBrl.nullable().optional(),
    emitido_em: isoDateTime,
    vencimento_em: isoDateTime.nullable().optional(),
    cancelado_em: isoDateTime.nullable().optional(),
  })
  .strict();
export type Documento = z.infer<typeof Documento>;

export const Carteira = z
  .object({
    carteira_id: uuidStr,
    cliente_id: cnpjString,
    dono_carteira_id: uuidStr,
    regra_ciclo: RegraCiclo,
    tipos_documento: z.array(TipoDocumentoCarteira).min(1),
    servicos: z.array(Servico).default([]),
    taxa_agenciamento_brl: decimalBrl.nullable().optional(),
    prazo_vencimento_dias: z.number().int().nonnegative().nullable().optional(),
    emails_faturamento: z.array(z.string().email()).default([]),
    emails_autorizadores: z.array(z.string().email()).default([]),
    instrucoes_especiais: z.string().nullable().optional(),
    scdp_info: z.string().nullable().optional(),
    atualizado_em: isoDateTime,
  })
  .strict();
export type Carteira = z.infer<typeof Carteira>;
