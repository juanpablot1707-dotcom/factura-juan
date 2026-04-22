import type { HttpContext } from '@adonisjs/core/http'
import Factura from '#models/Factura'

export default class FacturasController {
  async index({ response }: HttpContext) {
    const facturas = await Factura.query().preload('producto').preload('cliente')
    return response.ok(facturas)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['id_producto', 'codigo_cliente'])
    const factura = await Factura.create(data)
    await factura.load('producto')
    await factura.load('cliente')
    return response.created(factura)
  }

  async show({ params, response }: HttpContext) {
    const factura = await Factura.query()
      .where('id', params.id)
      .preload('producto')
      .preload('cliente')
      .firstOrFail()
    return response.ok(factura)
  }

  async update({ params, request, response }: HttpContext) {
    const factura = await Factura.findOrFail(params.id)
    factura.merge(request.only(['id_producto', 'codigo_cliente']))
    await factura.save()
    return response.ok(factura)
  }

  async destroy({ params, response }: HttpContext) {
    const factura = await Factura.findOrFail(params.id)
    await factura.delete()
    return response.noContent()
  }
}