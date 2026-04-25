"""Contrato canonico SX Hub.

Entidades, eventos e validacao compartilhados entre SX Desk, SX Flow e adapters
externos (ClickUp, Zoho).

A fonte de verdade do schema esta em ../schemas/. Este pacote e a implementacao
de referencia em Python (Pydantic v2). Mudancas no schema devem ser propagadas
aqui antes de qualquer consumidor adotar.
"""

from sx_hub_contract.entities import (
    Anexo,
    Carteira,
    Cliente,
    Conversa,
    Documento,
    Membro,
    Mensagem,
    Pedido,
    ReferenciasExternasCliente,
    ReferenciasExternasConversa,
    ReferenciasExternasMembro,
)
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
from sx_hub_contract.events import (
    CarteiraRegraAlteradaV1,
    ClienteAtualizadoV1,
    ClienteCriadoV1,
    ConversaAtribuidaV1,
    ConversaCriadaV1,
    ConversaFechadaV1,
    DocumentoCanceladoV1,
    DocumentoEmitidoV1,
    Envelope,
    EventoOrigem,
    MensagemEnviadaV1,
    MensagemRecebidaV1,
    PedidoAtualizadoV1,
    PedidoConcluidoV1,
    PedidoCriadoV1,
)

__version__ = "1.0.0"

__all__ = [
    "Anexo",
    "Canal",
    "Carteira",
    "CarteiraRegraAlteradaV1",
    "CategoriaPedido",
    "Cliente",
    "ClienteAtualizadoV1",
    "ClienteCriadoV1",
    "Conversa",
    "ConversaAtribuidaV1",
    "ConversaCriadaV1",
    "ConversaFechadaV1",
    "Documento",
    "DocumentoCanceladoV1",
    "DocumentoEmitidoV1",
    "Envelope",
    "EventoOrigem",
    "Membro",
    "Mensagem",
    "MensagemEnviadaV1",
    "MensagemRecebidaV1",
    "NivelComplexidade",
    "PapelMembro",
    "Pedido",
    "PedidoAtualizadoV1",
    "PedidoConcluidoV1",
    "PedidoCriadoV1",
    "PrioridadeConversa",
    "ReferenciasExternasCliente",
    "ReferenciasExternasConversa",
    "ReferenciasExternasMembro",
    "RegraCiclo",
    "Servico",
    "SistemaCliente",
    "StatusContrato",
    "StatusConversa",
    "StatusPedido",
    "TipoDocumento",
    "TipoPedido",
]
