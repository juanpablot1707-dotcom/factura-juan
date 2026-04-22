import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'productos.index': { paramsTuple?: []; params?: {} }
    'productos.store': { paramsTuple?: []; params?: {} }
    'productos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'productos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'productos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'clientes.index': { paramsTuple?: []; params?: {} }
    'clientes.store': { paramsTuple?: []; params?: {} }
    'clientes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'clientes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'clientes.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'facturas.index': { paramsTuple?: []; params?: {} }
    'facturas.store': { paramsTuple?: []; params?: {} }
    'facturas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'facturas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'facturas.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'productos.index': { paramsTuple?: []; params?: {} }
    'productos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'clientes.index': { paramsTuple?: []; params?: {} }
    'clientes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'facturas.index': { paramsTuple?: []; params?: {} }
    'facturas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'productos.index': { paramsTuple?: []; params?: {} }
    'productos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'clientes.index': { paramsTuple?: []; params?: {} }
    'clientes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'facturas.index': { paramsTuple?: []; params?: {} }
    'facturas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'productos.store': { paramsTuple?: []; params?: {} }
    'clientes.store': { paramsTuple?: []; params?: {} }
    'facturas.store': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'productos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'clientes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'facturas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'productos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'clientes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'facturas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'productos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'clientes.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'facturas.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}