CREATE DATABASE IF NOT EXISTS ventas;
USE ventas;

CREATE TABLE IF NOT EXISTS ventas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente VARCHAR(100) NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    fecha DATE NOT NULL
);

INSERT INTO ventas (cliente, total, fecha) VALUES 
('Juan Pérez', 150.50, '2026-06-22'),
('María López', 450.00, '2026-06-22');