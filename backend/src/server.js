import 'dotenv/config'
import app from './app.js'

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  console.log('Cohere Key loaded:', process.env.COHERE_API_KEY ? 'YES ✓' : 'NO ✗')
})