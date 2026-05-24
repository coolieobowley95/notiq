import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes.js'
import notesRoutes from './routes/notes.routes.js'
import aiRoutes from './routes/ai.routes.js'

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/notes', notesRoutes)
app.use('/api/ai', aiRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

export default app