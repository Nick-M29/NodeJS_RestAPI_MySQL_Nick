CREATE DATABASE IF NOT EXISTS n_library;
USE n_library;

CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    published_year INT,
    genre VARCHAR(100),
    price DECIMAL(10, 2),
    available BOOLEAN DEFAULT TRUE
);

INSERT INTO books (title, author, published_year, genre, price, available) VALUES
('To Kill a Mockingbird', 'Harper Lee', 1960, 'Fiction', 10.99, TRUE),
('1984', 'George Orwell', 1949, 'Dystopian', 8.99, TRUE),
('The Great Gatsby', 'F. Scott Fitzgerald', 1925, 'Classic', 12.99, FALSE),
('The Catcher in the Rye', 'J.D. Salinger', 1951, 'Fiction', 9.99, TRUE),
('Pride and Prejudice', 'Jane Austen', 1813, 'Romance', 11.99, TRUE);