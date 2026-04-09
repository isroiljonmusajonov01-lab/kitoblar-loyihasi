
import '../styles/BookList.css';
import BookCard from "./BookCard";
const BookList = ({ books}) => {
  return (
    <div className="book-wrap">
      <div className="books-header">
        <div>
          <p className="books-title">Kitoblar ro'yxati</p>
          <p className="books-subtitle">O'zbek va jahon adabiyoti</p>
        </div>
        <div className="books-count">7 ta kitob</div>
      </div>

    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Kitob nomi / Muallifi</th>
            <th>Nashr yili</th>
            <th>Janr</th>
            <th>Amal</th>
          </tr>
        </thead>
        <tbody id="booksBody">
          {
            books.length > 0 && 
            books.map((book, index) => {
              return (
              <BookCard
               index={index}
               title={book.title} 
               year={book.year} 
               author={book.author} 
               genre={book.genre}
               key={book.id}
               />
              )
            })}
         
        </tbody>
      </table>

      <div className="footer-row">
        <div className="genre-legend">
          <div className="legend-item">
            <span className="legend-dog" style={{background: "#378add"}}></span>Roman</div>
            <div className="legend-item">
              <span className="legend-dog" style={{background: "#639922"}}></span>Hikoya</div>
              <div className="legend-item">
                <span className="legend-dog" style={{background: "#7f77dd"}}></span>She'riyat</div>
                <div className="legend-item">
                  <span className="legend-dog" style={{background: "#ba7517"}}></span>Tarixiy</div>
                  <div className="legend-item">
                    <span className="legend-dog" style={{background: "#d4537e"}}></span>Psixologik</div>
               </div>

               <span>Jadvalni tahrirlash uchun ↗</span>
              </div>
      </div>
      </div>
  );
};




export default BookList;