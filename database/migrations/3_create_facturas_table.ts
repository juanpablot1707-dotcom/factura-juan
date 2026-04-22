import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'facturas'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')                         

      table
        .integer('id_producto')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('productos')
        .onDelete('CASCADE')


      table
        .string('codigo_cliente', 50)
        .notNullable()
        .references('codigo')
        .inTable('clientes')
        .onDelete('CASCADE')

      table.timestamps(true, true)
    })
  }

  public async down() {
    this.schema.dropTable(this.tableName)
  }
}
