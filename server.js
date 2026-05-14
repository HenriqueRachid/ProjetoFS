import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// =============================
// 🔌 CRIAR BANCO AUTOMATICAMENTE
// =============================
const conexaoInicial = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "ifsp"
});

conexaoInicial.connect((err) => {
  if (err) {
    console.log("Erro conexão inicial:", err);
    return;
  }

  console.log("MySQL conectado");

  conexaoInicial.query("CREATE DATABASE IF NOT EXISTS santuario", (err) => {
    if (err) {
      console.log(err);
      return;
    }

    console.log("Banco OK");

    iniciarBanco();
  });
});

// =============================
// 🚀 INICIAR BANCO + TABELAS
// =============================
let db;

function iniciarBanco() {
  db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "ifsp",
    database: "santuario"
  });

  db.connect((err) => {
    if (err) {
      console.log(err);
      return;
    }

    console.log("Conectado ao banco");

    criarTabelas();
  });
}

// =============================
// 🧱 CRIAR TABELAS
// =============================
function criarTabelas() {

  db.query(`
    CREATE TABLE IF NOT EXISTS usuario (
      id_usuario INT AUTO_INCREMENT PRIMARY KEY,
      nome_usuario VARCHAR(100),
      senha VARCHAR(100),
      email VARCHAR(100)
    )
  `);

  db.query(`
    CREATE TABLE IF NOT EXISTS animal (
      id_animal INT AUTO_INCREMENT PRIMARY KEY,
      nome VARCHAR(100),
      especie VARCHAR(100),
      raca VARCHAR(100),
      sexo VARCHAR(20),
      data_nascimento DATE,
      pelagem_cor VARCHAR(100),
      peso DECIMAL(5,2),
      condicao_chegada TEXT,
      observacoes TEXT,
      foto VARCHAR(255)
    )
  `);

  db.query(`
    CREATE TABLE IF NOT EXISTS vacina (
      id_vacina INT AUTO_INCREMENT PRIMARY KEY,
      id_animal INT,
      tipo_vacina VARCHAR(100),
      data_aplicacao DATE
    )
  `);

  db.query(`
    CREATE TABLE IF NOT EXISTS compromisso (
      id_compromisso INT AUTO_INCREMENT PRIMARY KEY,
      titulo VARCHAR(100),
      descricao TEXT,
      data DATE,
      hora TIME
    )
  `);

  db.query(`
    CREATE TABLE IF NOT EXISTS agenda (
      id_agenda INT AUTO_INCREMENT PRIMARY KEY,
      id_compromisso INT
    )
  `);

  console.log("Tabelas criadas!");

  criarAdmin();
}

// =============================
// 👤 CRIAR USUÁRIO PADRÃO
// =============================
function criarAdmin() {
  db.query(`
    INSERT INTO usuario (nome_usuario, senha, email)
    SELECT 'admin', '1234', 'admin@email.com'
    WHERE NOT EXISTS (
      SELECT 1 FROM usuario WHERE nome_usuario = 'admin'
    )
  `);
}

// =============================
// 🔐 LOGIN
// =============================
app.post("/login", (req, res) => {
  const { usuario, senha } = req.body;

  db.query(
    "SELECT * FROM usuario WHERE nome_usuario = ? AND senha = ?",
    [usuario, senha],
    (err, result) => {
      if (result.length > 0) {
        res.json({ sucesso: true });
      } else {
        res.json({ sucesso: false });
      }
    }
  );
});

// =============================
// 🐾 CADASTRAR ANIMAL
// =============================
app.post("/animal", (req, res) => {
  const {
    nome,
    especie,
    raca,
    sexo,
    data_nascimento,
    pelagem_cor,
    peso,
    condicao_chegada,
    observacoes
  } = req.body;

  const sql = `
    INSERT INTO animal 
    (nome, especie, raca, sexo, data_nascimento, pelagem_cor, peso, condicao_chegada, observacoes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      nome || null,
      especie || null,
      raca || null,
      sexo || null,
      data_nascimento || null,
      pelagem_cor || null,
      peso || null,
      condicao_chegada || null,
      observacoes || null
    ],
    (err, result) => {
      if (err) {
        console.log("ERRO SQL:", err); // 👈 MOSTRA O ERRO REAL
        res.status(500).send("Erro ao cadastrar");
      } 
      else {
        res.send("Animal cadastrado com sucesso!");
      }
    }
  );
});

// =============================
// 📋 LISTAR ANIMAIS
// =============================
app.get("/animais", (req, res) => {
  db.query("SELECT * FROM animal", (err, result) => {
    res.json(result);
  });
});

// =============================
app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});