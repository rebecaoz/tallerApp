// Exportar todas las entidades
export { Cliente } from './entities/Cliente';
export { Empleado } from './entities/Empleado';
export { Prenda } from './entities/Prenda';
export { DetallePedido } from './entities/DetallePedido';
export { Pedido } from './entities/Pedido';

// Exportar todos los value objects
export { Email } from './value-objects/Email';
export { FechaEntrega } from './value-objects/FechaEntrega';
export { Talle, TallePermitido } from './value-objects/Talle';
export { Sexo, SexoPermitido } from './value-objects/Sexo';
export { PrecioUnitario } from './value-objects/PrecioUnitario';
export { Cantidad } from './value-objects/Cantidad';
export { PedidoEstado, EstadoPermitido } from './value-objects/PedidoEstado';

// Exportar interfaces de repositorios
export { ClienteRepository } from './repositories/ClienteRepository';
export { EmpleadoRepository } from './repositories/EmpleadoRepository';
export { PrendaRepository } from './repositories/PrendaRepository';
export { PedidoRepository } from './repositories/PedidoRepository';
export { DetallePedidoRepository } from './repositories/DetallePedidoRepository';

// Exportar servicios de dominio
export { CalcularCostoPedidoService } from './services/CalcularCostoPedidoService';
export { AsignarEmpleadoService } from './services/AsignarEmpleadoService';
export { ActualizarEstadoPedidoService } from './services/ActualizarEstadoPedidoService';

// Exportar casos de uso
export { 
  CrearPedido, 
  CrearPedidoRequest, 
  CrearPedidoResponse 
} from './use-cases/CrearPedido';

export { 
  AsignarPedidoAEmpleado, 
  AsignarPedidoRequest, 
  AsignarPedidoResponse 
} from './use-cases/AsignarPedidoAEmpleado';

export { 
  ActualizarEstadoPedido, 
  ActualizarEstadoPedidoRequest, 
  ActualizarEstadoPedidoResponse 
} from './use-cases/ActualizarEstadoPedido';

export { 
  ListarPedidosPorCliente, 
  ListarPedidosPorClienteRequest, 
  ListarPedidosPorClienteResponse 
} from './use-cases/ListarPedidosPorCliente';

export { 
  ListarPedidosPorEmpleado, 
  ListarPedidosPorEmpleadoRequest, 
  ListarPedidosPorEmpleadoResponse 
} from './use-cases/ListarPedidosPorEmpleado';
