CREATE TABLE products (
id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
title VARCHAR(100) NOT NULL,
price NUMERIC(8,2) NOT NULL
);
CREATE TABLE users (
id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(150) UNIQUE NOT NULL
);
CREATE TABLE orders (
id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
user_id INT NOT NULL REFERENCES users(id),
product_id INT NOT NULL REFERENCES products(id),
quantity INT NOT NULL DEFAULT 1
);
INSERT INTO products (title, price) VALUES
('Monitor 27', 300.00),
('CPU-Zi', 100.00),
('Microphone', 24.00);
INSERT INTO users (name, email) VALUES
('Anna', 'anna@example.com'),
('Bernat', 'bernat@example.com'),
('Carla', 'carla@example.com');
INSERT INTO orders (user_id, product_id, quantity) VALUES
(1, 1, 1),
(1, 3, 2),
(2, 2, 1),
(3, 1, 1);