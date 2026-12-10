CREATE DATABASE IF NOT EXISTS cpit405_lab10;
USE cpit405_lab10;

CREATE TABLE IF NOT EXISTS items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

INSERT INTO items (name, description) VALUES
('Sample Item 1', 'First sample item stored in MariaDB'),
('Sample Item 2', 'Second sample item stored in MariaDB');
