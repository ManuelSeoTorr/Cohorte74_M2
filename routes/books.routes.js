const express = require("express");
const router = express.Router();
const {getBooks, getBookbyId, createBook, updateBookbyId, deleteBookbyId} = require("../controllers/controllers.books")
// GET /books - Listar todos los libros
router.get("/", getBooks);

// POST /books - Crear nuevo libro
router.post("/", createBook);

// GET /books/:id - Obtener libro por ID
router.get("/:id", getBookbyId);

// PUT /books/:id - Actualizar libro
router.put("/:id", updateBookbyId);

// DELETE /books/:id - Eliminar libro
router.delete("/:id", deleteBookbyId);

module.exports = router;