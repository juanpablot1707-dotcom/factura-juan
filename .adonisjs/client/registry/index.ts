/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'productos.index': {
    methods: ["GET","HEAD"],
    pattern: '/productos',
    tokens: [{"old":"/productos","type":0,"val":"productos","end":""}],
    types: placeholder as Registry['productos.index']['types'],
  },
  'productos.store': {
    methods: ["POST"],
    pattern: '/productos',
    tokens: [{"old":"/productos","type":0,"val":"productos","end":""}],
    types: placeholder as Registry['productos.store']['types'],
  },
  'productos.show': {
    methods: ["GET","HEAD"],
    pattern: '/productos/:id',
    tokens: [{"old":"/productos/:id","type":0,"val":"productos","end":""},{"old":"/productos/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['productos.show']['types'],
  },
  'productos.update': {
    methods: ["PUT","PATCH"],
    pattern: '/productos/:id',
    tokens: [{"old":"/productos/:id","type":0,"val":"productos","end":""},{"old":"/productos/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['productos.update']['types'],
  },
  'productos.destroy': {
    methods: ["DELETE"],
    pattern: '/productos/:id',
    tokens: [{"old":"/productos/:id","type":0,"val":"productos","end":""},{"old":"/productos/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['productos.destroy']['types'],
  },
  'clientes.index': {
    methods: ["GET","HEAD"],
    pattern: '/clientes',
    tokens: [{"old":"/clientes","type":0,"val":"clientes","end":""}],
    types: placeholder as Registry['clientes.index']['types'],
  },
  'clientes.store': {
    methods: ["POST"],
    pattern: '/clientes',
    tokens: [{"old":"/clientes","type":0,"val":"clientes","end":""}],
    types: placeholder as Registry['clientes.store']['types'],
  },
  'clientes.show': {
    methods: ["GET","HEAD"],
    pattern: '/clientes/:id',
    tokens: [{"old":"/clientes/:id","type":0,"val":"clientes","end":""},{"old":"/clientes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['clientes.show']['types'],
  },
  'clientes.update': {
    methods: ["PUT","PATCH"],
    pattern: '/clientes/:id',
    tokens: [{"old":"/clientes/:id","type":0,"val":"clientes","end":""},{"old":"/clientes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['clientes.update']['types'],
  },
  'clientes.destroy': {
    methods: ["DELETE"],
    pattern: '/clientes/:id',
    tokens: [{"old":"/clientes/:id","type":0,"val":"clientes","end":""},{"old":"/clientes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['clientes.destroy']['types'],
  },
  'facturas.index': {
    methods: ["GET","HEAD"],
    pattern: '/facturas',
    tokens: [{"old":"/facturas","type":0,"val":"facturas","end":""}],
    types: placeholder as Registry['facturas.index']['types'],
  },
  'facturas.store': {
    methods: ["POST"],
    pattern: '/facturas',
    tokens: [{"old":"/facturas","type":0,"val":"facturas","end":""}],
    types: placeholder as Registry['facturas.store']['types'],
  },
  'facturas.show': {
    methods: ["GET","HEAD"],
    pattern: '/facturas/:id',
    tokens: [{"old":"/facturas/:id","type":0,"val":"facturas","end":""},{"old":"/facturas/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['facturas.show']['types'],
  },
  'facturas.update': {
    methods: ["PUT","PATCH"],
    pattern: '/facturas/:id',
    tokens: [{"old":"/facturas/:id","type":0,"val":"facturas","end":""},{"old":"/facturas/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['facturas.update']['types'],
  },
  'facturas.destroy': {
    methods: ["DELETE"],
    pattern: '/facturas/:id',
    tokens: [{"old":"/facturas/:id","type":0,"val":"facturas","end":""},{"old":"/facturas/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['facturas.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
