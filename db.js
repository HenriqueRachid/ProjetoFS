import mysql from "mysql2";

const conexaoInicial = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "ifsp"
});

// CRIAR BANCO
conexaoInicial.connect((err) => {
  if (err) {
    console.log("Erro conexão inicial:", err);
    return;
  }

  console.log("Conectado ao MySQL");

  conexaoInicial.query("CREATE DATABASE IF NOT EXISTS santuario", (err) => {
    if (err) {
      console.log("Erro ao criar banco:", err);
      return;
    }

    console.log("Banco OK");

    const db = mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "ifsp",
      database: "santuario"
    });

    db.connect((err) => {
      if (err) {
        console.log("Erro ao conectar no banco:", err);
        return;
      }

      console.log("Conectado ao banco santuario");

      criarTabelas(db);
    });
  });
});

// CRIAR TABELAS
function criarTabelas(db) {

  db.query(`
    CREATE TABLE IF NOT EXISTS usuario (
      id_usuario INT AUTO_INCREMENT PRIMARY KEY,
      nome_usuario VARCHAR(100),
      senha VARCHAR(100),
      email VARCHAR(100)
    )
  `, console.log);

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
  `, console.log);

  db.query(`
    CREATE TABLE IF NOT EXISTS vacina (
      id_vacina INT AUTO_INCREMENT PRIMARY KEY,
      id_animal INT,
      tipo_vacina VARCHAR(100),
      data_aplicacao DATE
    )
  `, console.log);

  db.query(`
    CREATE TABLE IF NOT EXISTS compromisso (
      id_compromisso INT AUTO_INCREMENT PRIMARY KEY,
      titulo VARCHAR(100),
      descricao TEXT,
      data DATE,
      hora TIME
    )
  `, console.log);

  db.query(`
    CREATE TABLE IF NOT EXISTS agenda (
      id_agenda INT AUTO_INCREMENT PRIMARY KEY,
      id_compromisso INT
    )
  `, console.log);

  console.log("Tabelas verificadas/criadas!");
}