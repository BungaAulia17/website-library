import './App.css';
import { popularBooks, ourBooks } from './data/books';

function App() {
  return (
    <div className="container">

      <div className="page-title">
        🔵 Title
      </div>

      <h2 className="section-title">Popular</h2>

      <div className="books-grid">
        {popularBooks.map((book) => (
          <div className="book-card" key={book.id}>
            <img src={book.image} alt={book.title} />
            <h4>{book.title}</h4>
            <p>{book.author}</p>
            <small>{book.publisher}</small>
          </div>
        ))}
      </div>

      <h2 className="section-title">Our Books</h2>

      <div className="books-grid">
        {ourBooks.map((book) => (
          <div className="book-card" key={book.id}>
            <img src={book.image} alt={book.title} />
            <h4>{book.title}</h4>
            <p>{book.author}</p>
            <small>{book.publisher}</small>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;