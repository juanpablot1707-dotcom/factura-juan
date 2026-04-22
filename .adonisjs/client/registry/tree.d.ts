/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  productos: {
    index: typeof routes['productos.index']
    store: typeof routes['productos.store']
    show: typeof routes['productos.show']
    update: typeof routes['productos.update']
    destroy: typeof routes['productos.destroy']
  }
  clientes: {
    index: typeof routes['clientes.index']
    store: typeof routes['clientes.store']
    show: typeof routes['clientes.show']
    update: typeof routes['clientes.update']
    destroy: typeof routes['clientes.destroy']
  }
  facturas: {
    index: typeof routes['facturas.index']
    store: typeof routes['facturas.store']
    show: typeof routes['facturas.show']
    update: typeof routes['facturas.update']
    destroy: typeof routes['facturas.destroy']
  }
}
