import type { Pedido } from "../types/Pedido";

const URL = "/data/pedidos.json";

export async function getPedidos(): Promise<Pedido[]> {
const response = await fetch(URL);

if (!response.ok) {
throw new Error("Error al cargar pedidos");
}

return await response.json();
}

export async function getPedidosByUsuario(
usuarioId: number
): Promise<Pedido[]> {

const pedidos = await getPedidos();

return pedidos.filter(
pedido =>
pedido.usuarioId === usuarioId
&&
!pedido.eliminado
);
}

export async function getPedidoById(
id: number
): Promise<Pedido | undefined> {

const pedidos = await getPedidos();

return pedidos.find(
pedido => pedido.id === id
);
}
