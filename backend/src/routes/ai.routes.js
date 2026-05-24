import { Router } from 'express'
import { summariseNote, generateFlashcards } from '../controllers/ai.controller.js'
import { protect } from '../middleware/auth.middleware.js'

const router = Router()

router.use(protect)
router.post('/summarise', summariseNote)
router.post('/flashcards', generateFlashcards)

export default router