CREATE DATABASE bibliofile;
USE bibliofile;

CREATE TABLE livros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  autor VARCHAR(255) NOT NULL,
  genero VARCHAR(100),
  total_paginas INT,
  tempo_leitura FLOAT,
  nota INT,
  opiniao TEXT
);
