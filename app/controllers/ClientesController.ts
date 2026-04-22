import type { HttpContext } from '@adonisjs/core/http'
import Cliente from '#models/Cliente'

export default class ClientesController {
  async index({ response }: HttpContext) {
    const clientes = await Cliente.query().preload('facturas')
    return response.ok(clientes)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['codigo', 'nombre', 'numeroTelefono'])
    const cliente = await Cliente.create(data)
    return response.created(cliente)
  }

  async show({ params, response }: HttpContext) {
    const cliente = await Cliente.query()
      .where('codigo', params.id)
      .preload('facturas')
      .firstOrFail()
    return response.ok(cliente)
  }

  async update({ params, request, response }: HttpContext) {
    const cliente = await Cliente.findOrFail(params.id)
    cliente.merge(request.only(['nombre', 'numeroTelefono']))
    await cliente.save()
    return response.ok(cliente)
  }

  async destroy({ params, response }: HttpContext) {
    const cliente = await Cliente.findOrFail(params.id)
    await cliente.delete()
    return response.noContent()
  }
}