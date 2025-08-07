# Task 3: Book Management REST API

## 📌 Description
This project is a simple REST API built using **Node.js** and **Express** to manage a list of books (in-memory). It supports basic CRUD operations.

## ⚙️ How to Run

1. Open terminal in the project folder.
2. Install dependencies:

npm install
3. Start the server:

node index.js

4. Server runs on: `http://localhost:3000`

## 📬 API Endpoints

### GET /books
- Returns the list of all books.

### POST /books
- Adds a new book.
- Sample JSON Body:
```json
{
"id": 1,
"title": "Book Title",
"author": "Author Name"
}

PUT /books/:id
Updates an existing book by id.

DELETE /books/:id
Deletes a book by id.

🧪 Testing with Postman
Use Postman to test all the endpoints by sending appropriate requests to http://localhost:3000.