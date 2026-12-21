require('dotenv').config()
const express = require('express')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const mysql = require('mysql2/promise')

const app = express()
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({ origin: process.env.CORS_ORIGIN || true, credentials: true }))

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'halawanyelalmany',
  waitForConnections: true,
  connectionLimit: 10
})

const jwtSecret = process.env.JWT_SECRET || 'dev-secret'

async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      properties JSON NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)
}

function auth(req, res, next) {
  const token = req.cookies.token
  if (!token) return res.status(401).json({ message: 'Unauthorized' })
  try {
    const decoded = jwt.verify(token, jwtSecret)
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

app.get('/health', (req, res) => {
  res.json({ ok: true })
})

app.post('/register', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')
  if (!email || !password) return res.status(400).json({ message: 'Missing fields' })
  if (password.length < 6) return res.status(400).json({ message: 'Password too short' })

  try {
    const [rows] = await pool.query('SELECT id FROM users WHERE email = ?', [email])
    if (rows.length) return res.status(409).json({ message: 'Email already exists' })

    const hash = await bcrypt.hash(password, 10)
    await pool.query('INSERT INTO users (email, password_hash, properties) VALUES (?, ?, ?)', [email, hash, JSON.stringify({})])
    res.status(201).json({ message: 'Registration successful' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Internal Server Error' })
  }
})

app.post('/login', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')

  try {
    const [rows] = await pool.query('SELECT id, email, password_hash FROM users WHERE email = ?', [email])
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' })

    const user = rows[0]
    const ok = await bcrypt.compare(password, user.password_hash)
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' })

    const token = jwt.sign({ id: user.id, email: user.email }, jwtSecret, { expiresIn: '7d' })
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 60 * 60 * 1000 })
    res.json({ message: 'Login successful' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Internal Server Error' })
  }
})

app.get('/logout', (req, res) => {
  res.clearCookie('token')
  res.json({ message: 'Logout successful' })
})

app.get('/getuserinfo', auth, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT email, properties, created_at FROM users WHERE id = ?', [req.user.id])
    if (!rows.length) return res.status(404).json({ message: 'User not found' })
    const user = rows[0]
    res.json({ email: user.email, properties: user.properties || {}, createdAt: user.created_at })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Internal Server Error' })
  }
})

app.post('/setproperty', auth, async (req, res) => {
  const property = String(req.body.property || '').trim()
  const value = req.body.value
  if (!property) return res.status(400).json({ message: 'property is required' })

  try {
    const [rows] = await pool.query('SELECT properties FROM users WHERE id = ?', [req.user.id])
    const props = rows[0] && rows[0].properties ? rows[0].properties : {}
    props[property] = value
    await pool.query('UPDATE users SET properties = ? WHERE id = ?', [JSON.stringify(props), req.user.id])
    res.json({ message: 'Property set successfully' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Internal Server Error' })
  }
})

app.put('/updateuser', auth, async (req, res) => {
  const password = String(req.body.password || '')
  if (password.length < 6) return res.status(400).json({ message: 'Password too short' })
  try {
    const hash = await bcrypt.hash(password, 10)
    await pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [hash, req.user.id])
    res.json({ message: 'User updated successfully' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Internal Server Error' })
  }
})

app.delete('/deleteaccount', auth, async (req, res) => {
  try {
    await pool.query('DELETE FROM users WHERE id = ?', [req.user.id])
    res.clearCookie('token')
    res.json({ message: 'Account deleted successfully' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Internal Server Error' })
  }
})

const port = process.env.PORT || 3000
init()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server started on port ${port}`)
    })
  })
  .catch((err) => {
    console.error('Failed to start server', err)
    process.exit(1)
  })
