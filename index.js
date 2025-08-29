const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))

const FULL_NAME = process.env.FULL_NAME || 'naga veera tarun chikkam'
const DOB_DDMMYYYY = process.env.DOB_DDMMYYYY || '28092004'
const EMAIL = process.env.EMAIL || 'tarun.22bce20291@vitapstudent.ac.in'
const ROLL_NUMBER = process.env.ROLL_NUMBER || '22BCE20291'

const onlyDigits = s => /^[0-9]+$/.test(s)
const onlyLetters = s => /^[A-Za-z]+$/.test(s)
const onlySpecials = s => /^[^A-Za-z0-9]+$/.test(s)

const makeUserId = (name, dob) => String(name).trim().toLowerCase().replace(/\s+/g, '_') + '_' + dob

const makeConcat = letters => {
  const rev = letters.slice().reverse().join('')
  let out = ''
  for (let i = 0; i < rev.length; i++) {
    out += i % 2 === 0 ? rev[i].toUpperCase() : rev[i].toLowerCase()
  }
  return out
}

app.post('/bfhl', (req, res) => {
  const body = req.body
  if (!body || !Array.isArray(body.data)) {
    return res.status(400).json({
      is_success: false,
      user_id: makeUserId(FULL_NAME, DOB_DDMMYYYY),
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      error: 'invalid request body'
    })
  }

  const data = body.data
  const even_numbers = []
  const odd_numbers = []
  const alphabets = []
  const special_characters = []
  const lettersCollected = []
  let total = 0

  for (const item of data) {
    const s = String(item)
    for (const ch of s) {
      if (/[A-Za-z]/.test(ch)) lettersCollected.push(ch)
    }
    if (onlyDigits(s)) {
      const n = Number(s)
      total += n
      if (n % 2 === 0) even_numbers.push(s)
      else odd_numbers.push(s)
    } else if (onlyLetters(s)) {
      alphabets.push(s.toUpperCase())
    } else if (onlySpecials(s)) {
      special_characters.push(s)
    } else {
      special_characters.push(s)
    }
  }

  const response = {
    is_success: true,
    user_id: makeUserId(FULL_NAME, DOB_DDMMYYYY),
    email: EMAIL,
    roll_number: ROLL_NUMBER,
    odd_numbers,
    even_numbers,
    alphabets,
    special_characters,
    sum: String(total),
    concat_string: makeConcat(lettersCollected)
  }

  return res.status(200).json(response)
})

app.get('/', (_req, res) => {
  res.json({ ok: true })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log('listening on', PORT)
})
