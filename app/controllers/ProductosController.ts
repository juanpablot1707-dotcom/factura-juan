import type { HttpContext } from '@adonisjs/core/http'
import Producto from '#models/Producto'

export default class ProductosController {
  async index({ response }: HttpContext) {
    const productos = await Producto.query().preload('facturas')
    return response.ok(productos)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['producto', 'cantidad'])
    const producto = await Producto.create(data)
    return response.created(producto)
  }

  async show({ params, response }: HttpContext) {
    const producto = await Producto.query()
      .where('id', params.id)
      .preload('facturas')
      .firstOrFail()
    return response.ok(producto)
  }

  async update({ params, request, response }: HttpContext) {
    const producto = await Producto.findOrFail(params.id)
    producto.merge(request.only(['producto', 'cantidad']))
    await producto.save()
    return response.ok(producto)
  }

  async destroy({ params, response }: HttpContext) {
    const producto = await Producto.findOrFail(params.id)
    await producto.delete()
    return response.noContent()
  }
}