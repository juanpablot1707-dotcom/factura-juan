import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Factura from './Factura.js'

export default class Cliente extends BaseModel {
  public static table = 'clientes'

  @column({ isPrimary: true })
  declare codigo: string

  @column()
  declare nombre: string

  @column()
  declare numeroTelefono: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => Factura, { foreignKey: 'codigo_cliente', localKey: 'codigo' })
  declare facturas: HasMany<typeof Factura>
}