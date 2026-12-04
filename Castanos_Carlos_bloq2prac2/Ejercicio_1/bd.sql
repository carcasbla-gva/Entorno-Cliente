CREATE DATABASE IF NOT EXISTS dwec_ajax CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dwec_ajax;

CREATE TABLE IF NOT EXISTS modulos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    siglas VARCHAR(10) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    horas INT NOT NULL
);

INSERT INTO modulos (siglas, nombre, horas) VALUES
('DWEC', 'Desarrollo Web en Entorno Cliente', 140),
('DWES', 'Desarrollo Web en Entorno Servidor', 160),
('DAW', 'Despliegue de Aplicaciones Web', 80),
('DIW', 'Diseño de Interfaces Web', 120);