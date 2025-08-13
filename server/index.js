const express = require('express');
const app = express();
const mysql = require('mysql2/promise');
const cors = require('cors');

app.use(cors());
app.use(express.json());

// Crear pool de conexiones
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'registro_estudiantes',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Función para validar notas
const isNotaValida = (n) => typeof n === "number" && !Number.isNaN(n) && n >= 0 && n <= 20;

// GET: Listar estudiantes
app.get("/estudiantes", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM estudiantes ORDER BY id DESC");
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error consultando estudiantes" });
  }
});

// POST: Crear estudiante
app.post("/estudiantes", async (req, res) => {
  try {
    const { nombre, apellido, materia, nota_1p, nota_2p } = req.body;

    if (!nombre || !apellido || !materia)
      return res.status(400).json({ error: "Campos nombre, apellido y materia son obligatorios" });

    const n1 = parseFloat(nota_1p);
    const n2 = parseFloat(nota_2p);

    if (!isNotaValida(n1) || !isNotaValida(n2))
      return res.status(400).json({ error: "Las notas deben ser numéricas entre 0 y 20" });

    const promedio = Number(((n1 + n2) / 2).toFixed(2));

    const [result] = await pool.query(
      "INSERT INTO estudiantes (nombre, apellido, materia, nota_1p, nota_2p, promedio) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, apellido, materia, n1, n2, promedio]
    );

    const [nuevo] = await pool.query("SELECT * FROM estudiantes WHERE id = ?", [result.insertId]);
    res.status(201).json(nuevo[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error creando estudiante" });
  }
});

// PUT: Actualizar estudiante
app.put("/estudiantes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, materia, nota_1p, nota_2p } = req.body;

    if (!nombre || !apellido || !materia)
      return res.status(400).json({ error: "Campos nombre, apellido y materia son obligatorios" });

    const n1 = parseFloat(nota_1p);
    const n2 = parseFloat(nota_2p);

    if (!isNotaValida(n1) || !isNotaValida(n2))
      return res.status(400).json({ error: "Las notas deben ser numéricas entre 0 y 20" });

    const promedio = Number(((n1 + n2) / 2).toFixed(2));

    const [result] = await pool.query(
      "UPDATE estudiantes SET nombre=?, apellido=?, materia=?, nota_1p=?, nota_2p=?, promedio=? WHERE id=?",
      [nombre, apellido, materia, n1, n2, promedio, id]
    );

    if (result.affectedRows === 0)
      return res.status(404).json({ error: "No existe el estudiante" });

    const [actualizado] = await pool.query("SELECT * FROM estudiantes WHERE id = ?", [id]);
    res.json(actualizado[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error actualizando estudiante" });
  }
});

// DELETE: Eliminar estudiante
app.delete("/estudiantes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM estudiantes WHERE id = ?", [id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "No existe el estudiante" });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error eliminando estudiante" });
  }
});

// Puerto de escucha
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));



