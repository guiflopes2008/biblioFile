import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const pool = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "senai",
  database: "bibliofile",
});

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("BiblioFile rodando");
});

app.get("/livros", async (req, res) => {
  try {
    const [results] = await pool.query("SELECT * FROM livros");
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar livros" });
  }
});

app.get("/livros/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await pool.query("SELECT * FROM livros WHERE id = ?", [id]);
    if (results.length === 0) return res.status(404).json({ message: "Livro não encontrado" });
    res.json(results[0]);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar livro" });
  }
});

app.post("/livros", async (req, res) => {
  try {
    const { titulo, autor, genero, total_paginas, tempo_leitura, nota, opiniao } = req.body;
    const [results] = await pool.query(
      "INSERT INTO livros (titulo, autor, genero, total_paginas, tempo_leitura, nota, opiniao) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [titulo, autor, genero, total_paginas, tempo_leitura, nota, opiniao]
    );
    const [livroCriado] = await pool.query("SELECT * FROM livros WHERE id = ?", [results.insertId]);
    res.status(201).json(livroCriado[0]);
  } catch (error) {
    res.status(500).json({ message: "Erro ao cadastrar livro" });
  }
});

app.put("/livros/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, autor, genero, total_paginas, tempo_leitura, nota, opiniao } = req.body;
    await pool.query(
      "UPDATE livros SET titulo=?, autor=?, genero=?, total_paginas=?, tempo_leitura=?, nota=?, opiniao=? WHERE id=?",
      [titulo, autor, genero, total_paginas, tempo_leitura, nota, opiniao, id]
    );
    const [livroAtualizado] = await pool.query("SELECT * FROM livros WHERE id=?", [id]);
    res.json(livroAtualizado[0]);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar livro" });
  }
});

app.delete("/livros/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await pool.query("DELETE FROM livros WHERE id=?", [id]);
    if (results.affectedRows === 0) return res.status(404).json({ message: "Livro não encontrado" });
    res.json({ message: "Livro deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar livro" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
