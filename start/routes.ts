import router from '@adonisjs/core/services/router'

const ProductosController = () => import('#controllers/ProductosController')
const ClientesController = () => import('#controllers/ClientesController')
const FacturasController = () => import('#controllers/FacturasController')

router.resource('productos', ProductosController).apiOnly()
router.resource('clientes', ClientesController).apiOnly()
router.resource('facturas', FacturasController).apiOnly()