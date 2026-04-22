import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Producto from './Producto.js'
import Cliente from './Cliente.js'

export default class Factura extends BaseModel {
  public static table = 'facturas'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare id_producto: number

  @column()
  declare codigo_cliente: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Producto, { foreignKey: 'id_producto' })
  declare producto: BelongsTo<typeof Producto>

  @belongsTo(() => Cliente, { foreignKey: 'codigo_cliente', localKey: 'codigo' })
  declare cliente: BelongsTo<typeof Cliente>
}