"""Eventos canonicos SX Hub - implementacao Pydantic v2."""

from datetime import datetime
from enum import StrEnum
from typing import Any, Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from sx_hub_contract.entities import Cliente, Conversa, Documento, Mensagem, Pedido


class EventoOrigem(StrEnum):
    SX_DESK = "sx-desk"
    SX_FLOW = "sx-flow"
    SX_HUB = "sx-hub"
    CLICKUP_ADAPTER = "clickup-adapter"
    ZOHO_ADAPTER = "zoho-adapter"


class _StrictEvent(BaseModel):
    model_config = ConfigDict(extra="forbid", validate_assignment=True)

    evento_id: UUID
    ocorrido_em: datetime
    trace_id: UUID | None = None


class Envelope(_StrictEvent):
    """Envelope generico (use os tipos especificos abaixo para validacao forte)."""

    tipo: str = Field(..., pattern=r"^[a-z_]+\.[a-z_]+\.v[0-9]+$")
    origem: EventoOrigem
    dados: dict[str, Any]


class ClienteCriadoV1(_StrictEvent):
    tipo: Literal["cliente.criado.v1"] = "cliente.criado.v1"
    origem: Literal[EventoOrigem.CLICKUP_ADAPTER] = EventoOrigem.CLICKUP_ADAPTER
    dados: Cliente


class _CamposAlterados(BaseModel):
    model_config = ConfigDict(extra="allow")


class _ClienteAtualizadoDados(BaseModel):
    model_config = ConfigDict(extra="forbid")
    cliente_id: str = Field(..., pattern=r"^[0-9]{14}$")
    campos_alterados: dict[str, Any] = Field(..., min_length=1)


class ClienteAtualizadoV1(_StrictEvent):
    tipo: Literal["cliente.atualizado.v1"] = "cliente.atualizado.v1"
    origem: Literal[EventoOrigem.CLICKUP_ADAPTER] = EventoOrigem.CLICKUP_ADAPTER
    dados: _ClienteAtualizadoDados


class ConversaCriadaV1(_StrictEvent):
    tipo: Literal["conversa.criada.v1"] = "conversa.criada.v1"
    origem: Literal[EventoOrigem.SX_DESK] = EventoOrigem.SX_DESK
    dados: Conversa


class _ConversaAtribuidaDados(BaseModel):
    model_config = ConfigDict(extra="forbid")
    conversa_id: UUID
    atribuido_a: UUID
    atribuido_por: UUID


class ConversaAtribuidaV1(_StrictEvent):
    tipo: Literal["conversa.atribuida.v1"] = "conversa.atribuida.v1"
    origem: Literal[EventoOrigem.SX_DESK] = EventoOrigem.SX_DESK
    dados: _ConversaAtribuidaDados


class _ConversaFechadaDados(BaseModel):
    model_config = ConfigDict(extra="forbid")
    conversa_id: UUID
    fechada_por: UUID
    motivo: str | None = None


class ConversaFechadaV1(_StrictEvent):
    tipo: Literal["conversa.fechada.v1"] = "conversa.fechada.v1"
    origem: Literal[EventoOrigem.SX_DESK] = EventoOrigem.SX_DESK
    dados: _ConversaFechadaDados


class MensagemRecebidaV1(_StrictEvent):
    tipo: Literal["mensagem.recebida.v1"] = "mensagem.recebida.v1"
    origem: Literal[EventoOrigem.SX_DESK] = EventoOrigem.SX_DESK
    dados: Mensagem


class MensagemEnviadaV1(_StrictEvent):
    tipo: Literal["mensagem.enviada.v1"] = "mensagem.enviada.v1"
    origem: Literal[EventoOrigem.SX_DESK] = EventoOrigem.SX_DESK
    dados: Mensagem


class PedidoCriadoV1(_StrictEvent):
    tipo: Literal["pedido.criado.v1"] = "pedido.criado.v1"
    origem: Literal[EventoOrigem.SX_DESK, EventoOrigem.SX_FLOW]
    dados: Pedido


class _PedidoAtualizadoDados(BaseModel):
    model_config = ConfigDict(extra="forbid")
    pedido_id: UUID
    campos_alterados: dict[str, Any] = Field(..., min_length=1)


class PedidoAtualizadoV1(_StrictEvent):
    tipo: Literal["pedido.atualizado.v1"] = "pedido.atualizado.v1"
    origem: Literal[EventoOrigem.SX_DESK, EventoOrigem.SX_FLOW]
    dados: _PedidoAtualizadoDados


class _PedidoConcluidoDados(BaseModel):
    model_config = ConfigDict(extra="forbid")
    pedido_id: UUID
    concluido_em: datetime
    concluido_por: UUID


class PedidoConcluidoV1(_StrictEvent):
    tipo: Literal["pedido.concluido.v1"] = "pedido.concluido.v1"
    origem: Literal[EventoOrigem.SX_DESK, EventoOrigem.SX_FLOW]
    dados: _PedidoConcluidoDados


class DocumentoEmitidoV1(_StrictEvent):
    tipo: Literal["documento.emitido.v1"] = "documento.emitido.v1"
    origem: Literal[EventoOrigem.SX_FLOW] = EventoOrigem.SX_FLOW
    dados: Documento


class _DocumentoCanceladoDados(BaseModel):
    model_config = ConfigDict(extra="forbid")
    documento_id: UUID
    cancelado_em: datetime
    motivo: str | None = None


class DocumentoCanceladoV1(_StrictEvent):
    tipo: Literal["documento.cancelado.v1"] = "documento.cancelado.v1"
    origem: Literal[EventoOrigem.SX_FLOW] = EventoOrigem.SX_FLOW
    dados: _DocumentoCanceladoDados


class _CarteiraRegraAlteradaDados(BaseModel):
    model_config = ConfigDict(extra="forbid")
    cliente_id: str = Field(..., pattern=r"^[0-9]{14}$")
    campos_alterados: dict[str, Any] = Field(..., min_length=1)


class CarteiraRegraAlteradaV1(_StrictEvent):
    tipo: Literal["carteira.regra_alterada.v1"] = "carteira.regra_alterada.v1"
    origem: Literal[EventoOrigem.CLICKUP_ADAPTER] = EventoOrigem.CLICKUP_ADAPTER
    dados: _CarteiraRegraAlteradaDados
