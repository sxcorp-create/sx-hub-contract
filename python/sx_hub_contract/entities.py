"""Entidades canonicas SX Hub - implementacao Pydantic v2."""

from datetime import datetime
from decimal import Decimal
from typing import Any
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator, model_validator

from sx_hub_contract.enums import (
    Canal,
    CategoriaPedido,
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
    TipoPedido,
)

CnpjStr = str  # 14 digits, validado abaixo


def _normalize_cnpj(value: str) -> str:
    digits = "".join(c for c in value if c.isdigit())
    if len(digits) != 14:
        raise ValueError(f"CNPJ deve ter 14 digitos (recebeu {len(digits)})")
    return digits


class _Strict(BaseModel):
    """Base com configuracao estrita para todas as entidades canonicas."""

    model_config = ConfigDict(
        extra="forbid",
        str_strip_whitespace=True,
        frozen=False,
        validate_assignment=True,
    )


class ReferenciasExternasCliente(_Strict):
    clickup_task_id: str | None = None
    zoho_account_id: str | None = None
    flow_internal_id: str | None = None


class ReferenciasExternasMembro(_Strict):
    clickup_user_id: str | None = None
    zoho_agent_id: str | None = None
    google_workspace_email: str | None = None


class ReferenciasExternasConversa(_Strict):
    zoho_ticket_id: str | None = None
    zoho_ticket_number: str | None = None


class Cliente(_Strict):
    cliente_id: CnpjStr = Field(..., description="CNPJ digits-only, 14 caracteres")
    razao_social: str = Field(..., min_length=1)
    nome_fantasia: str | None = None
    codigo_cliente: str | None = None
    sistema: SistemaCliente
    dono_carteira_id: UUID | None = None
    regra_ciclo: RegraCiclo | None = None
    taxa_agenciamento_brl: Decimal | None = None
    prazo_vencimento_dias: int | None = Field(default=None, ge=0)
    status_contrato: StatusContrato
    vip: bool = False
    criado_em: datetime
    atualizado_em: datetime
    referencias_externas: ReferenciasExternasCliente = Field(
        default_factory=ReferenciasExternasCliente
    )

    @field_validator("cliente_id", mode="before")
    @classmethod
    def _validate_cnpj(cls, v: Any) -> str:
        if not isinstance(v, str):
            raise TypeError("cliente_id deve ser string CNPJ")
        return _normalize_cnpj(v)


class Membro(_Strict):
    membro_id: UUID
    nome: str = Field(..., min_length=1)
    email: EmailStr
    papel: PapelMembro
    ativo: bool
    referencias_externas: ReferenciasExternasMembro = Field(
        default_factory=ReferenciasExternasMembro
    )


class Conversa(_Strict):
    conversa_id: UUID
    cliente_id: CnpjStr | None = None
    canal: Canal
    assunto: str | None = None
    status: StatusConversa
    prioridade: PrioridadeConversa
    atribuido_a: UUID | None = None
    tags: list[str] = Field(default_factory=list)
    criada_em: datetime
    atualizada_em: datetime
    fechada_em: datetime | None = None
    referencias_externas: ReferenciasExternasConversa = Field(
        default_factory=ReferenciasExternasConversa
    )

    @field_validator("cliente_id", mode="before")
    @classmethod
    def _validate_cnpj(cls, v: Any) -> str | None:
        if v is None:
            return None
        if not isinstance(v, str):
            raise TypeError("cliente_id deve ser string CNPJ ou None")
        return _normalize_cnpj(v)


class Anexo(_Strict):
    nome: str
    mime: str
    url: str
    tamanho_bytes: int | None = Field(default=None, ge=0)


class Mensagem(_Strict):
    mensagem_id: UUID
    conversa_id: UUID
    direcao: str = Field(..., pattern=r"^(INBOUND|OUTBOUND)$")
    remetente: str
    destinatarios: list[str] = Field(..., min_length=1)
    corpo_texto: str
    corpo_html: str | None = None
    anexos: list[Anexo] = Field(default_factory=list)
    automatizada: bool
    aprovada_por: UUID | None = None
    criada_em: datetime

    @model_validator(mode="after")
    def _hitl_obrigatorio(self) -> "Mensagem":
        if self.automatizada and self.direcao == "OUTBOUND" and self.aprovada_por is None:
            raise ValueError(
                "aprovada_por e obrigatorio quando automatizada=True e direcao=OUTBOUND (HITL)"
            )
        return self


class Pedido(_Strict):
    pedido_id: UUID
    cliente_id: CnpjStr
    conversa_id: UUID | None = None
    tipo: TipoPedido
    categoria: CategoriaPedido
    nivel_complexidade: NivelComplexidade
    status: StatusPedido
    atribuido_a: UUID | None = None
    prazo_em: datetime | None = None
    dados_especificos: dict[str, Any] = Field(default_factory=dict)
    criado_em: datetime
    atualizado_em: datetime
    concluido_em: datetime | None = None

    @field_validator("cliente_id", mode="before")
    @classmethod
    def _validate_cnpj(cls, v: Any) -> str:
        if not isinstance(v, str):
            raise TypeError("cliente_id deve ser string CNPJ")
        return _normalize_cnpj(v)


class Documento(_Strict):
    documento_id: UUID
    cliente_id: CnpjStr
    pedido_id: UUID | None = None
    tipo: TipoDocumento
    numero: str | None = None
    arquivo_url: str
    valor_brl: Decimal | None = None
    emitido_em: datetime
    vencimento_em: datetime | None = None
    cancelado_em: datetime | None = None

    @field_validator("cliente_id", mode="before")
    @classmethod
    def _validate_cnpj(cls, v: Any) -> str:
        if not isinstance(v, str):
            raise TypeError("cliente_id deve ser string CNPJ")
        return _normalize_cnpj(v)


class Carteira(_Strict):
    carteira_id: UUID
    cliente_id: CnpjStr
    dono_carteira_id: UUID
    regra_ciclo: RegraCiclo
    tipos_documento: list[TipoDocumento] = Field(..., min_length=1)
    servicos: list[Servico] = Field(default_factory=list)
    taxa_agenciamento_brl: Decimal | None = None
    prazo_vencimento_dias: int | None = Field(default=None, ge=0)
    emails_faturamento: list[EmailStr] = Field(default_factory=list)
    emails_autorizadores: list[EmailStr] = Field(default_factory=list)
    instrucoes_especiais: str | None = None
    scdp_info: str | None = None
    atualizado_em: datetime

    @field_validator("cliente_id", mode="before")
    @classmethod
    def _validate_cnpj(cls, v: Any) -> str:
        if not isinstance(v, str):
            raise TypeError("cliente_id deve ser string CNPJ")
        return _normalize_cnpj(v)
