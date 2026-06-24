const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// CREATE -> POST /api/products
router.post('/', async (req, res) => {
  try {
    const { nombre, precio, categoria } = req.body;
    const nuevoProducto = new Product({ nombre, precio, categoria });
    const guardado = await nuevoProducto.save();
    res.status(201).json(guardado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear producto', error: error.message });
  }
});

// READ (todos, con filtros y paginación) -> GET /api/products?nombre=&categoria=&page=&limit=
router.get('/', async (req, res) => {
  try {
    const { nombre, categoria, page = 1, limit = 6 } = req.query;

    // Construir filtro dinámico según lo que venga en la query
    const filtro = {};
    if (nombre) {
      filtro.nombre = { $regex: nombre, $options: 'i' }; // búsqueda parcial, sin importar mayúsculas
    }
    if (categoria) {
      filtro.categoria = { $regex: categoria, $options: 'i' };
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 6, 1);
    const skip = (pageNum - 1) * limitNum;

    const [productos, total] = await Promise.all([
      Product.find(filtro).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Product.countDocuments(filtro),
    ]);

    res.json({
      productos,
      total,
      page: pageNum,
      totalPages: Math.max(Math.ceil(total / limitNum), 1),
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener productos', error: error.message });
  }
});

// READ (uno por id) -> GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const producto = await Product.findById(req.params.id);
    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    res.json(producto);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener producto', error: error.message });
  }
});

// UPDATE -> PUT /api/products/:id
router.put('/:id', async (req, res) => {
  try {
    const actualizado = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // devuelve el documento ya actualizado
    );
    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar producto', error: error.message });
  }
});

// DELETE -> DELETE /api/products/:id
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Product.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    res.json({ mensaje: 'Producto eliminado correctamente', producto: eliminado });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar producto', error: error.message });
  }
});

module.exports = router;
