import { genreClass } from "./helpers/genreClass";

const BookCard = ({ title, author, genre, index, year}) => {
  return (
    <tr>
    <td>{index + 1}</td>
    <td className="book-title-cell">
      <span className="book-title">{title}</span>
      <span className="author-name">{author}</span>
      </td>
  <td>
    <span className="year-badge">{year}</span>
    </td>
  <td>
    <span className={`genre-pill ${genreClass(genre)}`}>{genre}</span>
    </td>
  <td className="actions-cell">
    <button className="action-btn">Ko'rish ↗</button>
    </td>
  </tr>
  );
};

export default BookCard;