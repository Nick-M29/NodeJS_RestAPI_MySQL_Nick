import { pool } from "../db.js";

export const getBooks = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM books");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getBook = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM books WHERE id = ?", [
      req.params.id,
    ]);
    if (rows.length <= 0)
      return res.status(404).json({ message: "Book not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
  
};

export const createBooks = async (req, res) => {
  try {
    const { title, author, published_year, genre, price, available } = req.body;
    const [rows] = await pool.query(
      "INSERT INTO books (title, author, published_year, genre, price, available) VALUES (?, ?, ?, ?, ?, ?)",
      [title, author, published_year, genre, price, available]
    );
    res.send({
      id: rows.insertId,
      title,
      author,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateBooks = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, published_year, genre, price, available } = req.body;
    const [result] = await pool.query(
      "UPDATE books SET title = IFNULL(?, title), author = IFNULL(?, author), published_year = IFNULL(?, published_year), genre = IFNULL(?, genre), price = IFNULL(?, price), available = IFNULL(?, available) WHERE id = ?",
      [title, author, published_year, genre, price, available, id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Book not found" });
    else res.json({ message: "Book updated successfully" });
    console.log(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteBooks = async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM books WHERE id = ?", [
      req.params.id,
    ]);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Book not found" });
    console.log(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
