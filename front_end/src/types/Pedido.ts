import { Estado } from "./Estado";
import { FormaPago } from "./FormaPago";
import { DetallePedido } from "./DetallePedido";

export interface Pedido {
id: number;
usuarioId: number;
fecha: string;
estado: Estado;
formaPago: FormaPago;
detalles: DetallePedido[];
total: number;
eliminado: boolean;
}
