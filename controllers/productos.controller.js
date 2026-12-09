import db from '../db.js'

// Valida los datos que llegan en el body para POST y PUT.
// Regresa un mensaje de error o null si todo está bien.
const validar = ({ nombre, precio, categoria_id }) => {
  if (typeof nombre !== 'string' || nombre.trim() === '' || nombre.length > 100) {
    return 'nombre es obligatorio (texto de máximo 100 caracteres)'
  }
  if (typeof precio !== 'number' || !Number.isFinite(precio) || precio < 0) {
    return 'precio es obligatorio y debe ser un número mayor o igual a 0'
  }
  if (!Number.isInteger(categoria_id) || categoria_id <= 0) {
    return 'categoria_id es obligatorio y debe ser un entero positivo'
  }
  return null
}

// Revisa que la categoría exista antes de insertar o actualizar
const existeCategoria = async (categoriaId) => {
  const [rows] = await db.query('SELECT id FROM categorias WHERE id = ?', [categoriaId])
  return rows.length > 0
}

// GET /productos — todos los productos con el nombre de su categoría (JOIN)
export const getAll = async (req, res) => {
  try {
    const [productos] = await db.query(`
      SELECT p.id, p.nombre, p.precio,
             c.nombre AS categoria
      FROM productos p
      LEFT JOIN categorias c
      ON p.categoria_id = c.id
      ORDER BY p.id
    `)
    res.json(productos)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al obtener los productos' })
  }
}

// GET /productos/:id — un solo producto, directo sobre la tabla (sin JOIN)
export const getOne = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM productos WHERE id = ?', [req.params.id])
    const producto = rows.at(0)
    if (!producto) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.json(producto)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al obtener el producto' })
  }
}

// POST /productos — crea un producto
export const create = async (req, res) => {
  try {
    const { nombre, precio, categoria_id } = req.body ?? {}
    const mensaje = validar({ nombre, precio, categoria_id })
    if (mensaje) {
      return res.status(400).json({ error: mensaje })
    }
    if (!(await existeCategoria(categoria_id))) {
      return res.status(400).json({ error: 'La categoría indicada no existe' })
    }

    const [result] = await db.query(
      'INSERT INTO productos (nombre, precio, categoria_id) VALUES (?, ?, ?)',
      [nombre.trim(), precio, categoria_id]
    )
    const [rows] = await db.query('SELECT * FROM productos WHERE id = ?', [result.insertId])
    res.status(201).json(rows.at(0))
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al crear el producto' })
  }
}

// PUT /productos/:id — actualiza un producto
export const update = async (req, res) => {
  try {
    const { nombre, precio, categoria_id } = req.body ?? {}
    const mensaje = validar({ nombre, precio, categoria_id })
    if (mensaje) {
      return res.status(400).json({ error: mensaje })
    }
    if (!(await existeCategoria(categoria_id))) {
      return res.status(400).json({ error: 'La categoría indicada no existe' })
    }

    const [result] = await db.query(
      'UPDATE productos SET nombre = ?, precio = ?, categoria_id = ? WHERE id = ?',
      [nombre.trim(), precio, categoria_id, req.params.id]
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.json({ actualizado: true })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al actualizar el producto' })
  }
}

// DELETE /productos/:id — borra un producto
export const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM productos WHERE id = ?', [req.params.id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.status(204).end()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al eliminar el producto' })
  }
}
