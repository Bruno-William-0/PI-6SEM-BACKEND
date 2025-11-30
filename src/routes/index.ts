import { Router } from 'express'
import hostRoutes from './host/host.routes'
import addressRoutes from './address/address.routes'

const routes = Router()

routes.use('/host', hostRoutes)
routes.use('/address', addressRoutes)

export default routes