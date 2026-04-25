import { Cliente, Mensagem, ClienteCriadoV1, EventoV1 } from "../src/index.js";

const c = Cliente.parse({
  cliente_id: "12.345.678/0001-90",
  razao_social: "ACME Travel LTDA",
  sistema: "CORPORATE",
  status_contrato: "ATIVO",
  vip: true,
  criado_em: new Date().toISOString(),
  atualizado_em: new Date().toISOString(),
  taxa_agenciamento_brl: "45.50",
});
console.log(`OK Cliente: cliente_id=${c.cliente_id} (normalizado=${c.cliente_id === "12345678000190"})`);

const ev = ClienteCriadoV1.parse({
  evento_id: "00000000-0000-4000-8000-000000000001",
  tipo: "cliente.criado.v1",
  origem: "clickup-adapter",
  ocorrido_em: new Date().toISOString(),
  dados: c,
});
console.log(`OK Evento: tipo=${ev.tipo} origem=${ev.origem}`);

const parsed = EventoV1.parse({ ...ev });
console.log(`OK Discriminated union: ${parsed.tipo}`);

const badMsg = Mensagem.safeParse({
  mensagem_id: "00000000-0000-4000-8000-000000000002",
  conversa_id: "00000000-0000-4000-8000-000000000003",
  direcao: "OUTBOUND",
  remetente: "ai@sx.com",
  destinatarios: ["cli@x.com"],
  corpo_texto: "oi",
  automatizada: true,
  criada_em: new Date().toISOString(),
});
if (!badMsg.success && badMsg.error.issues.some((i) => i.path.includes("aprovada_por"))) {
  console.log("OK HITL bloqueado");
} else {
  console.log("FAIL HITL nao foi bloqueado");
  process.exit(1);
}

const goodMsg = Mensagem.parse({
  mensagem_id: "00000000-0000-4000-8000-000000000004",
  conversa_id: "00000000-0000-4000-8000-000000000005",
  direcao: "OUTBOUND",
  remetente: "ai@sx.com",
  destinatarios: ["cli@x.com"],
  corpo_texto: "oi",
  automatizada: true,
  aprovada_por: "00000000-0000-4000-8000-000000000006",
  criada_em: new Date().toISOString(),
});
console.log(`OK Mensagem aprovada passa: ${goodMsg.mensagem_id}`);
