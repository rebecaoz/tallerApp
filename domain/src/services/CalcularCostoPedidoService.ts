import { Pedido } from '../entities/Pedido';
import { PrecioUnitario } from '../value-objects/PrecioUnitario';

/**
 * Servicio de dominio para calcular el costo de un pedido
 * Contiene lógica de negocio pura para cálculos de precios
 */
export class CalcularCostoPedidoService {
  /**
   * Calcula el precio total de un pedido
   */
  calcularPrecioTotal(pedido: Pedido): number {
    return pedido.calcularPrecioTotal();
  }

  /**
   * Calcula el precio con descuento si aplica
   */
  calcularPrecioConDescuento(pedido: Pedido, porcentajeDescuento: number): number {
    if (porcentajeDescuento < 0 || porcentajeDescuento > 100) {
      throw new Error('El porcentaje de descuento debe estar entre 0 y 100');
    }

    const precioTotal = this.calcularPrecioTotal(pedido);
    const descuento = precioTotal * (porcentajeDescuento / 100);
    return precioTotal - descuento;
  }

  /**
   * Verifica si un pedido califica para descuento por volumen
   */
  calificaParaDescuentoVolumen(pedido: Pedido): boolean {
    const totalItems = pedido.getDetalles().reduce((total, detalle) => {
      return total + detalle.getCantidad().getValue();
    }, 0);

    return totalItems >= 10; // Regla de negocio: 10 o más items
  }

  /**
   * Calcula el descuento automático por volumen si aplica
   */
  calcularDescuentoVolumen(pedido: Pedido): number {
    if (!this.calificaParaDescuentoVolumen(pedido)) {
      return 0;
    }

    const precioTotal = this.calcularPrecioTotal(pedido);
    return precioTotal * 0.1; // 10% de descuento por volumen
  }
}
