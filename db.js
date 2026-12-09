import 'dotenv/config'
import mysql from 'mysql2/promise'

// Conexión compartida: se abre una vez y se reutiliza en cada petición
const db = await mysql.createConnection({
  host:     process.env.DB_HOST,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  charset: 'utf8mb4',
  // Devuelve DECIMAL como número (35) y no como texto ("35.00")
  decimalNumbers: true
})

export default db
