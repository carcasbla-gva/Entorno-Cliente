CREATE DATABASE IF NOT EXISTS lampdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lampdb;

CREATE TABLE IF NOT EXISTS modulos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    siglas VARCHAR(10) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    horas INT NOT NULL
);

INSERT INTO modulos (siglas, nombre, horas)
SELECT 'DWEC', 'Desarrollo Web en Entorno Cliente', 140
WHERE NOT EXISTS (SELECT 1 FROM modulos WHERE siglas = 'DWEC');

INSERT INTO modulos (siglas, nombre, horas)
SELECT 'DWES', 'Desarrollo Web en Entorno Servidor', 160
WHERE NOT EXISTS (SELECT 1 FROM modulos WHERE siglas = 'DWES');

INSERT INTO modulos (siglas, nombre, horas)
SELECT 'DAW', 'Despliegue de Aplicaciones Web', 80
WHERE NOT EXISTS (SELECT 1 FROM modulos WHERE siglas = 'DAW');

INSERT INTO modulos (siglas, nombre, horas)
SELECT 'DIW', 'Diseño de Interfaces Web', 120
WHERE NOT EXISTS (SELECT 1 FROM modulos WHERE siglas = 'DIW');