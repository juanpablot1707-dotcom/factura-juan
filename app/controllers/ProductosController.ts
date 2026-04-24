import type { HttpContext } from '@adonisjs/core/http'
import Producto from '#models/Producto'

export default class ProductosController {

  // LISTAR
  async index({ response }: HttpContext) {
    const productos = await Producto.query().preload('facturas')
    return response.ok(productos)
  }

  // CREAR
  async store({ request, response }: HttpContext) {
    const data = request.only(['producto', 'cantidad'])

    // Validación básica
    if (!data.producto) {
      return response.badRequest({
        error: 'El campo "producto" es obligatorio'
      })
    }

    if (!data.cantidad) {
      return response.badRequest({
        error: 'El campo "cantidad" es obligatorio'
      })
    }

    const producto = await Producto.create(data)

    return response.created(producto)
  }

  // MOSTRAR UNO
  async show({ params, response }: HttpContext) {
    const producto = await Producto.query()
      .where('id', params.id)
      .preload('facturas')
      .firstOrFail()

    return response.ok(producto)
  }

  // ACTUALIZAR
  async update({ params, request, response }: HttpContext) {
    const producto = await Producto.findOrFail(params.id)

    const data = request.only(['producto', 'cantidad'])

    producto.merge(data)
    await producto.save()

    return response.ok(producto)
  }

  // ELIMINAR
  async destroy({ params, response }: HttpContext) {
    const producto = await Producto.findOrFail(params.id)
    await producto.delete()

    return response.noContent()
  }
}