const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// In-memory book array
let books = [];

// GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

// POST a new book
app.post('/books', (req, res) => {
  const { id, title, author } = req.body;
  books.push({ id, title, author });
  res.status(201).json({ message: 'Book added successfully.' });
});

// PUT update a book by ID
app.put('/books/:id', (req, res) => {
  const bookId = req.params.id;
  const { title, author } = req.body;
  const book = books.find(b => b.id == bookId);
  
  if (book) {
    book.title = title;
    book.author = author;
    res.json({ message: 'Book updated successfully.' });
  } else {
    res.status(404).json({ message: 'Book not found.' });
  }
});

// DELETE a book by ID
app.delete('/books/:id', (req, res) => {
  const bookId = req.params.id;
  books = books.filter(b => b.id != bookId);
  res.json({ message: 'Book deleted successfully.' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
