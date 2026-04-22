import { Hono } from 'hono'
import {serveStatic} from "hono/cloudflare-workers"

const app = new Hono()
app.use('/public/*', serveStatic({ root: './public' }))

export default app

