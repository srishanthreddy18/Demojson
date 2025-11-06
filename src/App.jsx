import React, { useEffect, useState } from "react";
import './App.css';

const App = () => {
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch("http://localhost:5000/books");
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const addBook = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, author })
      });
      const newBook = await response.json();
      setBooks([...books, newBook]);
      setTitle("");
      setAuthor("");
      setShowForm(false);
    } catch (error) {
      console.error("Add failed:", error);
    }
  };

  const updateBook = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/books/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, author })
      });
      const updatedBook = await response.json();
      setBooks(books.map(book => 
        book.id === id ? updatedBook : book
      ));
      setEditingId(null);
      setTitle("");
      setAuthor("");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const deleteBook = async (id) => {
    try {
      await fetch(`http://localhost:5000/books/${id}`, {
        method: "DELETE"
      });
      setBooks(books.filter(book => book.id !== id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <div className="container">
      <h1 className="header">Book Management System</h1>
      
      <button 
        className="add-button"
        onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "Add New Book"}
      </button>

      {showForm && (
        <form className="form" onSubmit={addBook}>
          <input
            className="input-field"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Book Title"
            required
          />
          <input
            className="input-field"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Author Name"
            required
          />
          <button className="submit-button" type="submit">Save Book</button>
        </form>
      )}

      <ul className="book-list">
        {books.map((book) => (
          <li key={book.id} className="book-item">
            {editingId === book.id ? (
              <div className="form">
                <input
                  className="input-field"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="New title"
                />
                <input
                  className="input-field"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="New author"
                />
                <button className="submit-button" onClick={() => updateBook(book.id)}>
                  Save
                </button>
                <button className="edit-button" onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setAuthor("");
                }}>
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="book-info">
                  {book.title} by {book.author}
                </div>
                <div className="button-group">
                  <button 
                    className="edit-button"
                    onClick={() => {
                      setEditingId(book.id);
                      setTitle(book.title);
                      setAuthor(book.author);
                    }}
                  >
                    Edit
                  </button>
                  <button 
                    className="delete-button"
                    onClick={() => deleteBook(book.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;