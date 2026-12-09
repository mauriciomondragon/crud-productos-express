-- Script de la base de datos para el CRUD de productos
-- Ejecutar en MySQL 8:  mysql -u root -p < database.sql

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS tienda
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tienda;

CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id INT,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

INSERT INTO categorias (nombre) VALUES
  ('Bebidas'),
  ('Snacks'),
  ('Postres');

INSERT INTO productos (nombre, precio, categoria_id) VALUES
  ('Café', 35.00, 1),
  ('Refresco', 25.00, 1),
  ('Papas', 20.00, 2),
  ('Galletas', 18.00, 2),
  ('Flan', 30.00, 3);
