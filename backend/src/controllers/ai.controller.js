
/*
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export const summariseNote = async (req, res) => {
  try {
    const { content } = req.body
    if (!content) return res.status(400).json({ message: 'Content is required' })

    console.log('Calling OpenAI...')
    console.log('Key starts with:', process.env.OPENAI_API_KEY?.slice(0, 10))

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Summarise the following note in 3-5 bullet points. Return only the bullet points.'
        },
        { role: 'user', content }
      ],
      max_tokens: 300
    })

    const summary = completion.choices[0].message.content
    console.log('Success:', summary.slice(0, 50))
    res.json({ summary })

  } catch (err) {
    console.error('OPENAI ERROR TYPE:', err.constructor.name)
    console.error('OPENAI ERROR MESSAGE:', err.message)
    console.error('OPENAI ERROR STATUS:', err.status)
    console.error('OPENAI ERROR CODE:', err.code)
    res.status(500).json({ 
      message: 'AI error', 
      error: err.message,
      status: err.status,
      code: err.code
    })
  }
}

export const generateFlashcards = async (req, res) => {
  try {
    const { content } = req.body
    if (!content) return res.status(400).json({ message: 'Content is required' })

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `Generate 5 flashcards from the note. Return ONLY a JSON array, no markdown:
[{"question": "...", "answer": "..."}, ...]`
        },
        { role: 'user', content }
      ],
      max_tokens: 600
    })

    const raw = completion.choices[0].message.content.trim()
    const flashcards = JSON.parse(raw)
    res.json({ flashcards })

  } catch (err) {
    console.error('OPENAI ERROR:', err.message, err.status)
    res.status(500).json({ message: 'AI error', error: err.message })
  }
}


import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })

export const summariseNote = async (req, res) => {
  try {
    const { content } = req.body
    if (!content) return res.status(400).json({ message: 'Content is required' })

    const prompt = `Summarise the following note in 3-5 clear bullet points. Return only the bullet points, no intro text:\n\n${content}`
    const result = await model.generateContent(prompt)
    const summary = result.response.text()

    res.json({ summary })
  } catch (err) {
    console.error('GEMINI ERROR:', err.message)
    res.status(500).json({ message: 'AI error', error: err.message })
  }
}

export const generateFlashcards = async (req, res) => {
  try {
    const { content } = req.body
    if (!content) return res.status(400).json({ message: 'Content is required' })

    const prompt = `Generate 5 flashcards from the following note.
Return ONLY a valid JSON array, no markdown, no extra text:
[{"question": "...", "answer": "..."}, ...]

Note:
${content}`

    const result = await model.generateContent(prompt)
    let raw = result.response.text().trim()

    raw = raw.replace(/```json/g, '').replace(/```/g, '').trim()
    const flashcards = JSON.parse(raw)

    res.json({ flashcards })
  } catch (err) {
    console.error('GEMINI ERROR:', err.message)
    res.status(500).json({ message: 'AI error', error: err.message })
  }
}
*/

import { CohereClient } from 'cohere-ai'

const cohere = new CohereClient({ token: process.env.COHERE_API_KEY })

export const summariseNote = async (req, res) => {
  try {
    const { content } = req.body
    if (!content) return res.status(400).json({ message: 'Content is required' })

    const response = await cohere.chat({
      model: 'command-a-03-2025',
      message: `Summarise the following note in 3-5 clear bullet points. Return only the bullet points, no intro text:\n\n${content}`
    })

    const summary = response.text
    res.json({ summary })
  } catch (err) {
    console.error('COHERE ERROR:', err.message)
    res.status(500).json({ message: 'AI error', error: err.message })
  }
}

export const generateFlashcards = async (req, res) => {
  try {
    const { content } = req.body
    if (!content) return res.status(400).json({ message: 'Content is required' })

    const response = await cohere.chat({
      model: 'command-a-03-2025',
      message: `Generate 5 flashcards from the following note.
Return ONLY a valid JSON array, no markdown, no extra text:
[{"question": "...", "answer": "..."}, ...]

Note:
${content}`
    })

    let raw = response.text.trim()
    raw = raw.replace(/```json/g, '').replace(/```/g, '').trim()
    const flashcards = JSON.parse(raw)

    res.json({ flashcards })
  } catch (err) {
    console.error('COHERE ERROR:', err.message)
    res.status(500).json({ message: 'AI error', error: err.message })
  }
}