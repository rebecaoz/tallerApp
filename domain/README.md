# Taller de Costura - Capa de Dominio

## 🎯 Descripción

Capa de dominio de un sistema de gestión de talleres de costura, implementada siguiendo **Domain-Driven Design (DDD)** y **Clean Architecture**. Esta capa contiene la lógica de negocio pura, desacoplada de frameworks y tecnologías específicas.

## 🏗️ Arquitectura

El proyecto sigue los principios de Clean Architecture con las siguientes capas:

- **Entities**: Entidades del dominio (Cliente, Empleado, Prenda, DetallePedido, Pedido)
- **Value Objects**: Objetos de valor inmutables con validaciones (Email, Talle, PrecioUnitario, etc.)
- **Services**: Servicios de dominio con lógica de negocio pura
- **Use Cases**: Casos de uso que orquestan las operaciones del sistema
- **Repositories**: Interfaces para persistencia (sin implementación concreta)

## 📁 Estructura del Proyecto

```
domain/
├── src/
│   ├── entities/          # Entidades del dominio
│   │   ├── Cliente.ts
│   │   ├── Empleado.ts
│   │   ├── Prenda.ts
│   │   ├── DetallePedido.ts
│   │   └── Pedido.ts
│   ├── value-objects/     # Objetos de valor
│   │   ├── Email.ts
│   │   ├── FechaEntrega.ts
│   │   ├── Talle.ts
│   │   ├── Sexo.ts
│   │   ├── PrecioUnitario.ts
│   │   ├── Cantidad.ts
│   │   └── PedidoEstado.ts
│   ├── services/          # Servicios de dominio
│   │   ├── CalcularCostoPedidoService.ts
│   │   ├── AsignarEmpleadoService.ts
│   │   └── ActualizarEstadoPedidoService.ts
│   ├── use-cases/         # Casos de uso
│   │   ├── CrearPedido.ts
│   │   ├── AsignarPedidoAEmpleado.ts
│   │   ├── ActualizarEstadoPedido.ts
│   │   ├── ListarPedidosPorCliente.ts
│   │   └── ListarPedidosPorEmpleado.ts
│   ├── repositories/      # Interfaces de repositorios
│   │   ├── ClienteRepository.ts
│   │   ├── EmpleadoRepository.ts
│   │   ├── PrendaRepository.ts
│   │   ├── PedidoRepository.ts
│   │   └── DetallePedidoRepository.ts
│   └── index.ts           # Punto de entrada del dominio
├── tests/                 # Tests unitarios
│   └── domain/
│       ├── entities/
│       └── use-cases/
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

```bash
cd domain
npm install
```

### Scripts Disponibles

```bash
# Ejecutar tests
npm test

# Ejecutar tests una sola vez
npm run test:run

# Ejecutar tests en modo watch
npm run test:watch

# Compilar TypeScript
npm run build

# Verificar tipos sin compilar
npm run type-check
```

## 🧪 Testing

El proyecto utiliza **Vitest** como framework de testing. Los tests están organizados siguiendo la misma estructura del código fuente.

### Ejecutar Tests

```bash
# Todos los tests
npm test

# Tests específicos
npm test -- Cliente.spec.ts

# Tests con cobertura
npm test -- --coverage
```

### Estructura de Tests

- **Entities**: Tests unitarios para cada entidad
- **Use Cases**: Tests de integración para casos de uso
- **Value Objects**: Tests de validación y comportamiento

## 🏪 Modelo de Negocio

### Entidades Principales

#### Cliente
- Información personal (nombre, email, teléfono, dirección)
- Relación 1:N con Pedidos

#### Empleado
- Datos del empleado (nombre, email, especialidad)
- Estado activo/inactivo
- Relación 1:N con Pedidos

#### Prenda
- Características: nombre, talle, sexo, precio unitario
- Talle permitido: s, m, l, xl
- Sexo permitido: f, m

#### DetallePedido
- Línea específica de un pedido
- Relación con Prenda + Cantidad
- Calcula subtotal automáticamente

#### Pedido
- Contiene múltiples DetallePedido
- Asignación a Empleado (opcional)
- Estados: pendiente → en_proceso → terminado → entregado
- Fecha de entrega estimada

### Casos de Uso Implementados

1. **CrearPedido**: Crear un nuevo pedido con múltiples detalles
2. **AsignarPedidoAEmpleado**: Asignar un pedido a un empleado
3. **ActualizarEstadoPedido**: Cambiar el estado de un pedido
4. **ListarPedidosPorCliente**: Obtener todos los pedidos de un cliente
5. **ListarPedidosPorEmpleado**: Obtener pedidos asignados a un empleado

## 🔌 Integración con Backend

Esta capa de dominio está diseñada para ser integrada con un backend Node.js. Para conectar:

### 1. Implementar Repositorios

```typescript
// infrastructure/repositories/ClienteRepositoryImpl.ts
export class ClienteRepositoryImpl implements ClienteRepository {
  constructor(private db: Database) {}
  
  async findById(id: string): Promise<Cliente | null> {
    // Implementación con base de datos
  }
  
  // ... otros métodos
}
```

### 2. Inyección de Dependencias

```typescript
// application/UseCaseFactory.ts
export class UseCaseFactory {
  static createCrearPedido(db: Database): CrearPedido {
    const clienteRepo = new ClienteRepositoryImpl(db);
    const prendaRepo = new PrendaRepositoryImpl(db);
    // ... otros repositorios
    
    return new CrearPedido(clienteRepo, prendaRepo, ...);
  }
}
```

### 3. Controladores REST

```typescript
// infrastructure/controllers/PedidoController.ts
export class PedidoController {
  constructor(private crearPedido: CrearPedido) {}
  
  async crear(req: Request, res: Response) {
    const result = await this.crearPedido.execute(req.body);
    res.json(result);
  }
}
```

## 🎨 Extensión del Dominio

### Agregar Nueva Entidad

1. Crear la entidad en `src/entities/`
2. Definir el repositorio en `src/repositories/`
3. Crear tests en `tests/domain/entities/`
4. Actualizar `src/index.ts`

### Agregar Nuevo Caso de Uso

1. Crear el caso de uso en `src/use-cases/`
2. Definir interfaces Request/Response
3. Crear tests en `tests/domain/use-cases/`
4. Exportar en `src/index.ts`

### Agregar Nuevo Value Object

1. Crear el value object en `src/value-objects/`
2. Implementar validaciones de negocio
3. Crear tests unitarios
4. Exportar en `src/index.ts`

## 🛡️ Principios Aplicados

- **Single Responsibility**: Cada clase tiene una responsabilidad específica
- **Open/Closed**: Abierto para extensión, cerrado para modificación
- **Dependency Inversion**: Dependencias de abstracciones, no implementaciones
- **Immutability**: Value objects son inmutables
- **Validation**: Validaciones en el lugar correcto (value objects y entidades)
- **Pure Functions**: Servicios de dominio sin efectos secundarios

## 📚 Referencias

- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Vitest Documentation](https://vitest.dev/)

## 🤝 Contribución

1. Sigue los principios de DDD y Clean Architecture
2. Escribe tests para toda nueva funcionalidad
3. Mantén la inmutabilidad de los value objects
4. Documenta los nuevos casos de uso
5. Asegúrate de que todos los tests pasen antes de hacer commit

---

**Nota**: Esta capa de dominio es independiente y puede ser reutilizada en diferentes contextos (web, móvil, desktop) manteniendo la misma lógica de negocio.
