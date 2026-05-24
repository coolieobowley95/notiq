import pkg from '@prisma/client'

const { PrismaClient } = pkg
const prisma = new PrismaClient()

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body

    if (!title || !content) {
      return res.status(400).json({
        message: 'Title and content are required'
      })
    }

    const note = await prisma.note.create({
      data: {
        title,
        content,
        userId: req.userId
      }
    })

    res.status(201).json(note)
  } catch (err) {
    res.status(500).json({
      message: 'Server error',
      error: err.message
    })
  }
}

export const getNotes = async (req, res) => {
  try {
    const notes = await prisma.note.findMany({
      where: {
        userId: req.userId
      },
      orderBy: {
        updatedAt: 'desc'
      }
    })

    res.json(notes)
  } catch (err) {
    res.status(500).json({
      message: 'Server error',
      error: err.message
    })
  }
}

export const getNote = async (req, res) => {
  try {
    const note = await prisma.note.findFirst({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    })

    if (!note) {
      return res.status(404).json({
        message: 'Note not found'
      })
    }

    res.json(note)
  } catch (err) {
    res.status(500).json({
      message: 'Server error',
      error: err.message
    })
  }
}

export const updateNote = async (req, res) => {
  try {
    const { title, content, summary } = req.body

    const existing = await prisma.note.findFirst({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    })

    if (!existing) {
      return res.status(404).json({
        message: 'Note not found'
      })
    }

    const note = await prisma.note.update({
      where: {
        id: req.params.id
      },
      data: {
        title,
        content,
        ...(summary !== undefined && { summary })
      }
    })

    res.json(note)
  } catch (err) {
    res.status(500).json({
      message: 'Server error',
      error: err.message
    })
  }
}

export const deleteNote = async (req, res) => {
  try {
    const existing = await prisma.note.findFirst({
      where: {
        id: req.params.id,
        userId: req.userId
      }
    })

    if (!existing) {
      return res.status(404).json({
        message: 'Note not found'
      })
    }

    await prisma.note.delete({
      where: {
        id: req.params.id
      }
    })

    res.json({
      message: 'Note deleted'
    })
  } catch (err) {
    res.status(500).json({
      message: 'Server error',
      error: err.message
    })
  }
}